const crypto = require('crypto');

const DEFAULT_ADMIN_CONFIG = {
  adminUid: '',
  adminEmail: '',
  adminPhoneE164: '+5511947152652',
  enableEmail: true,
  enableWhatsapp: true,
  enableSmsFallback: true,
  requestTtlMinutes: 15,
  resendCooldownSeconds: 60,
  defaultTrustDays: 7
};

/**
 * Generates an opaque 256-bit URL-safe token.
 */
function generateOpaqueToken() {
  return crypto.randomBytes(32).toString('base64url');
}

/**
 * Computes SHA-256 hex digest so raw tokens are never stored in Firestore.
 */
function sha256Hex(raw) {
  return crypto.createHash('sha256').update(String(raw || ''), 'utf8').digest('hex');
}

/**
 * Generates a short human-readable request code (e.g., HX-4829) for SMS/WhatsApp commands.
 */
function generateShortCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = crypto.randomBytes(4);
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `HX-${suffix}`;
}

/**
 * Formats an ISO date/Date in America/Sao_Paulo timezone (DD/MM/YYYY HH:mm:ss).
 */
function formatBrasiliaTimestamp(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(d);
  } catch (_e) {
    return d.toISOString();
  }
}

/**
 * Truncates client device summary safely.
 */
function sanitizeDeviceSummary(raw) {
  const cleaned = String(raw || 'Navegador Web / Mobile').replace(/[\r\n\t]+/g, ' ').trim();
  return (cleaned || 'Navegador Web / Mobile').slice(0, 80);
}

/**
 * Computes a truncated SHA-256 hash of requester IP for audit without raw PII.
 */
function hashClientIp(req) {
  const xff = (req && req.headers && (req.headers['x-forwarded-for'] || req.headers['fastly-client-ip'])) || '';
  const rawIp = String(xff).split(',')[0].trim() || (req && req.ip) || 'unknown';
  return sha256Hex(rawIp).slice(0, 20);
}

/**
 * Verifies Firebase Auth Bearer ID token via Admin Auth.
 */
async function verifyFirebaseIdToken(req, adminAuth) {
  const authHeader = (req && req.headers && req.headers.authorization) || '';
  if (!authHeader.startsWith('Bearer ')) {
    const err = new Error('Token de autenticação ausente.');
    err.statusCode = 401;
    throw err;
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken) {
    const err = new Error('Token de autenticação vazio.');
    err.statusCode = 401;
    throw err;
  }
  try {
    return await adminAuth.verifyIdToken(idToken);
  } catch (_e) {
    const err = new Error('Token de autenticação inválido ou expirado.');
    err.statusCode = 401;
    throw err;
  }
}

/**
 * Loads or bootstraps admin access configuration document (`admin_access_config/default`).
 */
async function getOrInitAdminConfig(db, fallbackAdminEmail = '') {
  const ref = db.collection('admin_access_config').doc('default');
  const snap = await ref.get();
  if (snap.exists) {
    return { ...DEFAULT_ADMIN_CONFIG, ...(snap.data() || {}) };
  }
  const initial = {
    ...DEFAULT_ADMIN_CONFIG,
    adminEmail: fallbackAdminEmail || process.env.ADMIN_EMAIL_DEFAULT || ''
  };
  await ref.set(initial, { merge: true });
  return initial;
}

/**
 * Validates Twilio webhook X-Twilio-Signature header using HMAC-SHA1.
 */
function validateTwilioSignature(authToken, signature, fullUrl, params = {}) {
  if (!authToken || !signature || !fullUrl) return false;
  const keys = Object.keys(params || {}).sort();
  let dataStr = String(fullUrl);
  for (const k of keys) {
    dataStr += k + String(params[k] !== undefined && params[k] !== null ? params[k] : '');
  }
  const expected = crypto.createHmac('sha1', authToken).update(dataStr, 'utf8').digest('base64');
  const bufA = Buffer.from(expected, 'utf8');
  const bufB = Buffer.from(String(signature), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Executes an atomic single-use decision on a login approval request inside a Firestore transaction.
 * Supports either direct opaque token lookup (`tokenHash`) OR quick command lookup (`requestId`).
 */
async function executeAtomicDecision({
  db,
  tokenHash = null,
  requestId = null,
  action,
  decidedByChannel = 'LINK_WEB',
  trustDays = 7
}) {
  if (!['APPROVE', 'DENY'].includes(action)) {
    const err = new Error('Ação inválida. Use APPROVE ou DENY.');
    err.statusCode = 400;
    throw err;
  }

  return db.runTransaction(async (tx) => {
    let resolvedRequestId = requestId;
    let tokenData = null;
    let tokenRef = null;

    if (tokenHash) {
      tokenRef = db.collection('login_approval_tokens').doc(tokenHash);
      const tokenSnap = await tx.get(tokenRef);
      if (!tokenSnap.exists) {
        const err = new Error('Token de decisão inválido ou inexistente.');
        err.statusCode = 403;
        throw err;
      }
      tokenData = tokenSnap.data() || {};
      if (tokenData.action !== action) {
        const err = new Error('Ação incompatível com este token.');
        err.statusCode = 403;
        throw err;
      }
      if (tokenData.consumedAt || tokenData.invalidatedAt) {
        const err = new Error('Solicitação já processada anteriormente (token de uso único já utilizado).');
        err.statusCode = 409;
        throw err;
      }
      resolvedRequestId = tokenData.requestId;
    }

    if (!resolvedRequestId) {
      const err = new Error('Solicitação não encontrada.');
      err.statusCode = 404;
      throw err;
    }

    const reqRef = db.collection('login_approval_requests').doc(resolvedRequestId);
    const reqSnap = await tx.get(reqRef);
    if (!reqSnap.exists) {
      const err = new Error('Solicitação de login não encontrada.');
      err.statusCode = 404;
      throw err;
    }

    const reqData = reqSnap.data() || {};
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const expMs = Date.parse(reqData.expiresAt || '') || 0;

    if (reqData.status !== 'PENDENTE') {
      const err = new Error(`Solicitação já finalizada anteriormente com status: ${reqData.status}.`);
      err.statusCode = 409;
      throw err;
    }

    if (expMs > 0 && nowMs > expMs) {
      tx.update(reqRef, { status: 'EXPIRADO' });
      if (reqData.approveTokenHash) {
        tx.set(db.collection('login_approval_tokens').doc(reqData.approveTokenHash), { invalidatedAt: nowIso }, { merge: true });
      }
      if (reqData.denyTokenHash) {
        tx.set(db.collection('login_approval_tokens').doc(reqData.denyTokenHash), { invalidatedAt: nowIso }, { merge: true });
      }
      const err = new Error('Esta solicitação expirou após o prazo limite de 15 minutos.');
      err.statusCode = 410;
      throw err;
    }

    const finalStatus = action === 'APPROVE' ? 'APROVADO' : 'NEGADO';
    const clampedTrustDays = action === 'APPROVE' ? Math.max(0, Math.min(30, parseInt(trustDays, 10) || 0)) : 0;

    let trustedSessionId = null;
    let rawTrustedDeviceToken = null;
    let trustedExpiresAt = null;

    if (action === 'APPROVE' && clampedTrustDays > 0) {
      trustedSessionId = `ts_${crypto.randomUUID()}`;
      rawTrustedDeviceToken = generateOpaqueToken();
      trustedExpiresAt = new Date(nowMs + clampedTrustDays * 86400 * 1000).toISOString();
      const tsRef = db.collection('trusted_sessions').doc(trustedSessionId);
      tx.set(tsRef, {
        sessionId: trustedSessionId,
        uid: reqData.uid,
        email: reqData.email,
        displayName: reqData.displayName || '',
        deviceTokenHash: sha256Hex(rawTrustedDeviceToken),
        deviceSummary: reqData.deviceSummary || 'Navegador',
        createdAt: nowIso,
        expiresAt: trustedExpiresAt,
        revokedAt: null,
        grantedByRequestId: resolvedRequestId
      });
    }

    // Consume used token and invalidate sibling token atomically
    if (reqData.approveTokenHash) {
      const refA = db.collection('login_approval_tokens').doc(reqData.approveTokenHash);
      tx.set(
        refA,
        action === 'APPROVE' ? { consumedAt: nowIso, invalidatedAt: nowIso } : { invalidatedAt: nowIso },
        { merge: true }
      );
    }
    if (reqData.denyTokenHash) {
      const refD = db.collection('login_approval_tokens').doc(reqData.denyTokenHash);
      tx.set(
        refD,
        action === 'DENY' ? { consumedAt: nowIso, invalidatedAt: nowIso } : { invalidatedAt: nowIso },
        { merge: true }
      );
    }

    tx.update(reqRef, {
      status: finalStatus,
      trustedSessionId,
      // Stored temporarily until status polling retrieves it once (cleared immediately on first claim)
      pendingTrustedToken: rawTrustedDeviceToken,
      pendingTrustedExpiresAt: trustedExpiresAt,
      decision: {
        action,
        decidedAt: nowIso,
        decidedAtBrasilia: formatBrasiliaTimestamp(nowIso),
        decidedByChannel,
        trustDaysGranted: clampedTrustDays
      }
    });

    return {
      requestId: resolvedRequestId,
      shortCode: reqData.shortCode,
      email: reqData.email,
      displayName: reqData.displayName,
      status: finalStatus,
      decidedAt: nowIso,
      trustedSessionId,
      trustDaysGranted: clampedTrustDays
    };
  });
}

module.exports = {
  DEFAULT_ADMIN_CONFIG,
  generateOpaqueToken,
  sha256Hex,
  generateShortCode,
  formatBrasiliaTimestamp,
  sanitizeDeviceSummary,
  hashClientIp,
  verifyFirebaseIdToken,
  getOrInitAdminConfig,
  validateTwilioSignature,
  executeAtomicDecision
};
