const crypto = require('crypto');
const { onRequest } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
const {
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
} = require('./approvalService');
const {
  APPROVAL_SECRETS,
  dispatchAdminApprovalNotifications,
  safeReadSecret
} = require('./notificationService');

if (!admin.apps.length) {
  admin.initializeApp();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderDecideConfirmationHtml({ token, action, reqDoc, errorMessage = '' }) {
  const isApprove = action === 'APPROVE';
  const accent = isApprove ? '#10b981' : '#f43f5e';
  const titleText = isApprove ? 'Confirmar Aprovação de Login' : 'Confirmar Bloqueio / Negação de Login';
  const actionLabel = isApprove ? '✓ APROVAR ACESSO AGORA' : '✕ NEGAR E BLOQUEAR ACESSO';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HYROX Periodização • ${escapeHtml(titleText)}</title>
  <style>
    body { margin:0; padding:20px; background:#020617; color:#f8fafc; font-family:system-ui,-apple-system,sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; }
    .card { max-width:460px; width:100%; background:#0f172a; border:1px solid #334155; border-radius:20px; padding:24px; box-shadow:0 20px 35px rgba(0,0,0,0.6); }
    .badge { display:inline-block; background:#facc15; color:#020617; font-weight:900; padding:6px 10px; border-radius:10px; font-size:14px; }
    .info { background:#020617; border:1px solid #1e293b; border-radius:14px; padding:14px; margin:16px 0; font-size:13px; line-height:1.6; }
    .btn { width:100%; padding:14px; border:none; border-radius:12px; font-weight:900; font-size:14px; cursor:pointer; background:${accent}; color:${isApprove ? '#020617' : '#ffffff'}; }
    .btn:disabled { opacity:0.6; cursor:not-allowed; }
    .select { width:100%; padding:10px; border-radius:10px; background:#020617; color:#f8fafc; border:1px solid #334155; margin-bottom:14px; font-size:13px; }
    .status { margin-top:14px; padding:12px; border-radius:12px; font-size:13px; font-weight:700; display:none; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">HX • CONTROLE DE ACESSO</span>
    <h1 style="font-size:20px;margin:12px 0 4px;">${escapeHtml(titleText)}</h1>
    <p style="font-size:12px;color:#94a3b8;margin:0;">Confirme abaixo para finalizar a solicitação com token de uso único.</p>
    ${errorMessage ? `<div class="status" style="display:block;background:rgba(244,63,94,0.18);border:1px solid #f43f5e;color:#fecdd3;">${escapeHtml(errorMessage)}</div>` : `
      <div class="info">
        <div><strong>Usuário:</strong> ${escapeHtml(reqDoc.displayName || 'Atleta')} (${escapeHtml(reqDoc.email)})</div>
        <div><strong>Data/Hora (Brasília):</strong> ${escapeHtml(reqDoc.requestedAtBrasilia)}</div>
        <div><strong>Dispositivo:</strong> ${escapeHtml(reqDoc.deviceSummary)}</div>
        <div><strong>Código:</strong> <span style="color:#facc15;font-weight:900;">${escapeHtml(reqDoc.shortCode)}</span></div>
      </div>
      ${isApprove ? `
        <label style="display:block;font-size:12px;color:#cbd5e1;font-weight:700;margin-bottom:6px;">Política de Sessão Confiável:</label>
        <select id="trustDays" class="select">
          <option value="7">Aprovar e confiar neste dispositivo por 7 dias</option>
          <option value="0">Aprovar somente este acesso (pedir aprovação no próximo login)</option>
          <option value="30">Aprovar e confiar neste dispositivo por 30 dias</option>
        </select>
      ` : ''}
      <button id="confirmBtn" class="btn" onclick="submitDecision()">${escapeHtml(actionLabel)}</button>
      <div id="statusBox" class="status"></div>
    `}
  </div>
  <script>
    async function submitDecision() {
      var btn = document.getElementById('confirmBtn');
      var box = document.getElementById('statusBox');
      var trustEl = document.getElementById('trustDays');
      var trustDays = trustEl ? parseInt(trustEl.value, 10) : 0;
      btn.disabled = true;
      btn.textContent = 'Processando...';
      try {
        var res = await fetch('/api/auth-approval/decide', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: ${JSON.stringify(token)}, action: ${JSON.stringify(action)}, trustDays: trustDays })
        });
        var json = await res.json();
        box.style.display = 'block';
        if (res.ok) {
          box.style.background = 'rgba(16,185,129,0.18)';
          box.style.border = '1px solid #10b981';
          box.style.color = '#a7f3d0';
          box.textContent = 'Decisão registrada com sucesso (' + json.status + '). A tela do usuário será atualizada automaticamente.';
          btn.textContent = '✓ Concluído (' + json.status + ')';
        } else {
          box.style.background = 'rgba(244,63,94,0.18)';
          box.style.border = '1px solid #f43f5e';
          box.style.color = '#fecdd3';
          box.textContent = json.error || 'Não foi possível concluir a operação.';
          btn.textContent = 'Já processado / Indisponível';
        }
      } catch (err) {
        box.style.display = 'block';
        box.style.background = 'rgba(244,63,94,0.18)';
        box.style.border = '1px solid #f43f5e';
        box.style.color = '#fecdd3';
        box.textContent = 'Erro de conexão: ' + err.message;
        btn.disabled = false;
      }
    }
  </script>
</body>
</html>`;
}

function getBaseOrigin(req) {
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || 'hyrox-simulado-26d.web.app').split(',')[0].trim();
  return `${proto}://${host}`;
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) {
    try { return JSON.parse(req.body); } catch (_e) {
      return Object.fromEntries(new URLSearchParams(req.body));
    }
  }
  return {};
}

function createAuthApprovalHandler({
  db = admin.firestore(),
  adminAuth = admin.auth(),
  dispatcher = dispatchAdminApprovalNotifications
} = {}) {
  return async (req, res) => {
    const path = (req.path || req.url || '/').split('?')[0];
    const method = String(req.method || 'GET').toUpperCase();

    try {
      // 1. POST /api/auth-approval/request
      if (method === 'POST' && path.endsWith('/request')) {
        const decoded = await verifyFirebaseIdToken(req, adminAuth);
        const body = parseBody(req);
        const uid = decoded.uid;
        const email = String(decoded.email || '').toLowerCase();
        const displayName = String(decoded.name || body.displayName || (email ? email.split('@')[0] : 'Atleta')).slice(0, 80);
        const deviceSummary = sanitizeDeviceSummary(body.deviceSummary);
        const adminConfig = await getOrInitAdminConfig(db, email);

        // Bootstrap adminUid automatically if not yet assigned and matches default admin email or first account
        if (!adminConfig.adminUid && adminConfig.adminEmail && email === String(adminConfig.adminEmail).toLowerCase()) {
          await db.collection('admin_access_config').doc('default').set({ adminUid: uid }, { merge: true });
          adminConfig.adminUid = uid;
        }

        // Política anti-bloqueio para o próprio Administrador
        if (adminConfig.adminUid && adminConfig.adminUid === uid) {
          return res.status(200).json({ mode: 'ADMIN_BYPASS', approved: true });
        }

        // Verifica Sessão Confiável prévia (se fornecida)
        if (body.trustedDeviceToken) {
          const dtHash = sha256Hex(body.trustedDeviceToken);
          const tsSnap = await db
            .collection('trusted_sessions')
            .where('uid', '==', uid)
            .where('deviceTokenHash', '==', dtHash)
            .limit(1)
            .get();
          if (!tsSnap.empty) {
            const ts = tsSnap.docs[0].data() || {};
            const expMs = Date.parse(ts.expiresAt || '') || 0;
            if (!ts.revokedAt && expMs > Date.now()) {
              return res.status(200).json({ mode: 'TRUSTED_SESSION', approved: true, sessionId: ts.sessionId });
            }
          }
        }

        // Verifica pendências existentes do mesmo UID (cooldown anti-spam + cancelamento de solicitação anterior)
        const nowMs = Date.now();
        const nowIso = new Date(nowMs).toISOString();
        const existingPendingSnap = await db
          .collection('login_approval_requests')
          .where('uid', '==', uid)
          .where('status', '==', 'PENDENTE')
          .get();

        let latestReqMs = 0;
        const batch = db.batch();
        existingPendingSnap.forEach((docSnap) => {
          const d = docSnap.data() || {};
          const rMs = Date.parse(d.requestedAt || '') || 0;
          if (rMs > latestReqMs) latestReqMs = rMs;
          batch.update(docSnap.ref, { status: 'CANCELADO' });
          if (d.approveTokenHash) {
            batch.set(db.collection('login_approval_tokens').doc(d.approveTokenHash), { invalidatedAt: nowIso }, { merge: true });
          }
          if (d.denyTokenHash) {
            batch.set(db.collection('login_approval_tokens').doc(d.denyTokenHash), { invalidatedAt: nowIso }, { merge: true });
          }
        });

        const cooldownMs = (Number(adminConfig.resendCooldownSeconds) || 60) * 1000;
        if (body.forceResend && latestReqMs > 0 && nowMs - latestReqMs < cooldownMs) {
          const waitSec = Math.ceil((cooldownMs - (nowMs - latestReqMs)) / 1000);
          return res.status(429).json({
            error: `Aguarde ${waitSec}s antes de reenviar uma nova solicitação.`,
            retryAfterSec: waitSec
          });
        }

        const requestId = `req_${crypto.randomUUID()}`;
        const shortCode = generateShortCode();
        const ttlMin = Math.max(5, Math.min(60, Number(adminConfig.requestTtlMinutes) || 15));
        const expiresAt = new Date(nowMs + ttlMin * 60 * 1000).toISOString();
        const resendAvailableAt = new Date(nowMs + cooldownMs).toISOString();

        const approveToken = generateOpaqueToken();
        const denyToken = generateOpaqueToken();
        const approveTokenHash = sha256Hex(approveToken);
        const denyTokenHash = sha256Hex(denyToken);

        const requestDoc = {
          requestId,
          shortCode,
          uid,
          email,
          displayName,
          requestedAt: nowIso,
          requestedAtBrasilia: formatBrasiliaTimestamp(nowMs),
          expiresAt,
          deviceSummary,
          ipHash: hashClientIp(req),
          status: 'PENDENTE',
          approveTokenHash,
          denyTokenHash,
          channelsNotified: { email: { status: 'SKIPPED' }, whatsapp: { status: 'SKIPPED' }, sms: { status: 'SKIPPED' } },
          decision: null,
          trustedSessionId: null
        };

        batch.set(db.collection('login_approval_requests').doc(requestId), requestDoc);
        batch.set(db.collection('login_approval_tokens').doc(approveTokenHash), {
          tokenHash: approveTokenHash,
          requestId,
          action: 'APPROVE',
          expiresAt,
          consumedAt: null,
          invalidatedAt: null
        });
        batch.set(db.collection('login_approval_tokens').doc(denyTokenHash), {
          tokenHash: denyTokenHash,
          requestId,
          action: 'DENY',
          expiresAt,
          consumedAt: null,
          invalidatedAt: null
        });
        await batch.commit();

        const origin = getBaseOrigin(req);
        const approveUrl = `${origin}/api/auth-approval/decide?token=${encodeURIComponent(approveToken)}&action=APPROVE`;
        const denyUrl = `${origin}/api/auth-approval/decide?token=${encodeURIComponent(denyToken)}&action=DENY`;

        const channelsNotified = await dispatcher({ requestDoc, approveUrl, denyUrl, adminConfig });
        await db.collection('login_approval_requests').doc(requestId).update({ channelsNotified });

        const channelsDispatched = Object.entries(channelsNotified)
          .filter(([, v]) => v && v.status === 'SENT')
          .map(([k]) => k);

        return res.status(200).json({
          mode: 'PENDING_APPROVAL',
          requestId,
          shortCode,
          status: 'PENDENTE',
          expiresAt,
          resendAvailableAt,
          channelsDispatched
        });
      }

      // 2. GET /api/auth-approval/status/:requestId
      if (method === 'GET' && /\/status\/[^/]+$/.test(path)) {
        const decoded = await verifyFirebaseIdToken(req, adminAuth);
        const requestId = path.split('/').pop();
        const reqRef = db.collection('login_approval_requests').doc(requestId);
        const snap = await reqRef.get();
        if (!snap.exists) {
          return res.status(404).json({ error: 'Solicitação não encontrada.' });
        }
        const data = snap.data() || {};
        if (data.uid !== decoded.uid) {
          return res.status(403).json({ error: 'Sem permissão para consultar esta solicitação.' });
        }

        let currentStatus = data.status;
        const expMs = Date.parse(data.expiresAt || '') || 0;
        if (currentStatus === 'PENDENTE' && expMs > 0 && Date.now() > expMs) {
          const nowIso = new Date().toISOString();
          currentStatus = 'EXPIRADO';
          await reqRef.update({ status: 'EXPIRADO' });
          if (data.approveTokenHash) {
            await db.collection('login_approval_tokens').doc(data.approveTokenHash).set({ invalidatedAt: nowIso }, { merge: true });
          }
          if (data.denyTokenHash) {
            await db.collection('login_approval_tokens').doc(data.denyTokenHash).set({ invalidatedAt: nowIso }, { merge: true });
          }
        }

        let trustedDeviceToken = null;
        let trustedExpiresAt = null;
        if (currentStatus === 'APROVADO' && data.pendingTrustedToken) {
          trustedDeviceToken = data.pendingTrustedToken;
          trustedExpiresAt = data.pendingTrustedExpiresAt || null;
          // Clear one-time raw device token once claimed by waiting screen
          await reqRef.update({ pendingTrustedToken: null });
        }

        return res.status(200).json({
          requestId: data.requestId,
          shortCode: data.shortCode,
          status: currentStatus,
          expiresAt: data.expiresAt,
          decidedAt: data.decision ? data.decision.decidedAt : null,
          trustedDeviceToken,
          trustedExpiresAt
        });
      }

      // 3. POST /api/auth-approval/cancel/:requestId
      if (method === 'POST' && /\/cancel\/[^/]+$/.test(path)) {
        const decoded = await verifyFirebaseIdToken(req, adminAuth);
        const requestId = path.split('/').pop();
        const reqRef = db.collection('login_approval_requests').doc(requestId);
        const snap = await reqRef.get();
        if (!snap.exists) {
          return res.status(404).json({ error: 'Solicitação não encontrada.' });
        }
        const data = snap.data() || {};
        if (data.uid !== decoded.uid) {
          return res.status(403).json({ error: 'Sem permissão para cancelar esta solicitação.' });
        }
        const nowIso = new Date().toISOString();
        if (data.status === 'PENDENTE') {
          await reqRef.update({ status: 'CANCELADO' });
          if (data.approveTokenHash) {
            await db.collection('login_approval_tokens').doc(data.approveTokenHash).set({ invalidatedAt: nowIso }, { merge: true });
          }
          if (data.denyTokenHash) {
            await db.collection('login_approval_tokens').doc(data.denyTokenHash).set({ invalidatedAt: nowIso }, { merge: true });
          }
        }
        return res.status(200).json({ requestId, status: 'CANCELADO' });
      }

      // 4. GET /api/auth-approval/decide (Safe confirmation page - NEVER consumes token on GET!)
      if (method === 'GET' && path.endsWith('/decide')) {
        const token = String((req.query && req.query.token) || '');
        const action = String((req.query && req.query.action) || 'APPROVE').toUpperCase();
        if (!token || !['APPROVE', 'DENY'].includes(action)) {
          return res.status(400).send(renderDecideConfirmationHtml({ token: '', action: 'DENY', reqDoc: {}, errorMessage: 'Link de decisão inválido ou incompleto.' }));
        }
        const tHash = sha256Hex(token);
        const tokenSnap = await db.collection('login_approval_tokens').doc(tHash).get();
        if (!tokenSnap.exists) {
          return res.status(403).send(renderDecideConfirmationHtml({ token, action, reqDoc: {}, errorMessage: 'Token de segurança inválido ou não encontrado.' }));
        }
        const tData = tokenSnap.data() || {};
        if (tData.consumedAt || tData.invalidatedAt) {
          return res.status(409).send(renderDecideConfirmationHtml({ token, action, reqDoc: {}, errorMessage: 'Esta solicitação já foi processada anteriormente (token de uso único já utilizado).' }));
        }
        const reqSnap = await db.collection('login_approval_requests').doc(tData.requestId).get();
        const reqDoc = reqSnap.exists ? (reqSnap.data() || {}) : {};
        if (reqDoc.status !== 'PENDENTE') {
          return res.status(409).send(renderDecideConfirmationHtml({ token, action, reqDoc, errorMessage: `Solicitação já finalizada (${reqDoc.status}).` }));
        }
        if ((Date.parse(reqDoc.expiresAt || '') || 0) < Date.now()) {
          return res.status(410).send(renderDecideConfirmationHtml({ token, action, reqDoc, errorMessage: 'Esta solicitação expirou após o prazo de 15 minutos.' }));
        }
        return res.status(200).send(renderDecideConfirmationHtml({ token, action, reqDoc }));
      }

      // 5. POST /api/auth-approval/decide (Atomic single-use execution)
      if (method === 'POST' && path.endsWith('/decide')) {
        const body = parseBody(req);
        if (body.token) {
          const action = String(body.action || '').toUpperCase();
          const result = await executeAtomicDecision({
            db,
            tokenHash: sha256Hex(body.token),
            action,
            decidedByChannel: 'LINK_USO_UNICO',
            trustDays: body.trustDays !== undefined ? body.trustDays : 7
          });
          return res.status(200).json(result);
        }

        // In-app Admin approval using Firebase Bearer Auth + requestId
        const decoded = await verifyFirebaseIdToken(req, adminAuth);
        const adminConfig = await getOrInitAdminConfig(db);
        if (!adminConfig.adminUid || adminConfig.adminUid !== decoded.uid) {
          return res.status(403).json({ error: 'Apenas o Administrador pode aprovar diretamente pelo painel.' });
        }
        const result = await executeAtomicDecision({
          db,
          requestId: body.requestId,
          action: String(body.action || '').toUpperCase(),
          decidedByChannel: 'PAINEL_ADMIN',
          trustDays: body.trustDays !== undefined ? body.trustDays : adminConfig.defaultTrustDays
        });
        return res.status(200).json(result);
      }

      // 6. POST /api/auth-approval/webhook/message (SMS / WhatsApp quick command receiver)
      if (method === 'POST' && path.endsWith('/webhook/message')) {
        const body = parseBody(req);
        const authToken = safeReadSecret(null, 'TWILIO_AUTH_TOKEN');
        const sig = req.headers['x-twilio-signature'];
        const fullUrl = `${getBaseOrigin(req)}${req.originalUrl || path}`;
        if (authToken && !validateTwilioSignature(authToken, sig, fullUrl, body)) {
          return res.status(403).type('text/plain').send('Assinatura webhook inválida.');
        }

        const adminConfig = await getOrInitAdminConfig(db);
        const expectedDigits = String(adminConfig.adminPhoneE164 || '+5511947152652').replace(/\D/g, '');
        const fromDigits = String(body.From || body.from || '').replace(/\D/g, '');
        if (!fromDigits || !fromDigits.endsWith(expectedDigits.slice(-10))) {
          return res.status(403).type('text/plain').send('Remetente não autorizado.');
        }

        const rawMsg = String(body.Body || body.body || '').trim().toUpperCase();
        const match = rawMsg.match(/^(APROVAR|NEGAR)\s+([A-Z0-9-]+)$/);
        if (!match) {
          return res.status(200).type('text/plain').send('Comando não reconhecido. Envie: APROVAR HX-XXXX ou NEGAR HX-XXXX.');
        }

        const action = match[1] === 'APROVAR' ? 'APPROVE' : 'DENY';
        const shortCode = match[2];
        const reqQuery = await db
          .collection('login_approval_requests')
          .where('shortCode', '==', shortCode)
          .limit(1)
          .get();

        if (reqQuery.empty) {
          return res.status(404).type('text/plain').send(`Solicitação ${shortCode} não encontrada.`);
        }

        const result = await executeAtomicDecision({
          db,
          requestId: reqQuery.docs[0].id,
          action,
          decidedByChannel: 'COMANDO_MENSAGEM_ADMIN',
          trustDays: adminConfig.defaultTrustDays
        });

        return res.status(200).type('text/plain').send(`HYROX: Solicitação ${shortCode} (${result.email}) -> ${result.status}.`);
      }

      // 7. Admin endpoints: audit, config, revoke-session
      if (path.includes('/admin/')) {
        const decoded = await verifyFirebaseIdToken(req, adminAuth);
        const adminConfig = await getOrInitAdminConfig(db, decoded.email);
        if (!adminConfig.adminUid) {
          await db.collection('admin_access_config').doc('default').set({ adminUid: decoded.uid, adminEmail: decoded.email || adminConfig.adminEmail }, { merge: true });
          adminConfig.adminUid = decoded.uid;
        }
        if (adminConfig.adminUid !== decoded.uid) {
          return res.status(403).json({ error: 'Acesso restrito ao Administrador.' });
        }

        if (method === 'GET' && path.endsWith('/admin/audit')) {
          const reqsSnap = await db.collection('login_approval_requests').orderBy('requestedAt', 'desc').limit(30).get();
          const sessionsSnap = await db.collection('trusted_sessions').orderBy('createdAt', 'desc').limit(30).get();
          return res.status(200).json({
            config: adminConfig,
            requests: reqsSnap.docs.map((d) => {
              const x = d.data() || {};
              return {
                requestId: x.requestId,
                shortCode: x.shortCode,
                uid: x.uid,
                email: x.email,
                displayName: x.displayName,
                requestedAt: x.requestedAt,
                requestedAtBrasilia: x.requestedAtBrasilia,
                expiresAt: x.expiresAt,
                deviceSummary: x.deviceSummary,
                status: x.status,
                channelsNotified: x.channelsNotified,
                decision: x.decision
              };
            }),
            trustedSessions: sessionsSnap.docs.map((d) => {
              const s = d.data() || {};
              return {
                sessionId: s.sessionId,
                uid: s.uid,
                email: s.email,
                displayName: s.displayName,
                deviceSummary: s.deviceSummary,
                createdAt: s.createdAt,
                expiresAt: s.expiresAt,
                revokedAt: s.revokedAt
              };
            })
          });
        }

        if (method === 'PUT' && path.endsWith('/admin/config')) {
          const body = parseBody(req);
          const nextConfig = {
            adminUid: adminConfig.adminUid,
            adminEmail: typeof body.adminEmail === 'string' ? body.adminEmail.trim().toLowerCase() : adminConfig.adminEmail,
            adminPhoneE164: typeof body.adminPhoneE164 === 'string' && body.adminPhoneE164.trim()
              ? body.adminPhoneE164.trim()
              : DEFAULT_ADMIN_CONFIG.adminPhoneE164,
            enableEmail: body.enableEmail !== undefined ? Boolean(body.enableEmail) : adminConfig.enableEmail,
            enableWhatsapp: body.enableWhatsapp !== undefined ? Boolean(body.enableWhatsapp) : adminConfig.enableWhatsapp,
            enableSmsFallback: body.enableSmsFallback !== undefined ? Boolean(body.enableSmsFallback) : adminConfig.enableSmsFallback,
            requestTtlMinutes: Math.max(5, Math.min(60, parseInt(body.requestTtlMinutes, 10) || adminConfig.requestTtlMinutes || 15)),
            defaultTrustDays: Math.max(0, Math.min(30, parseInt(body.defaultTrustDays, 10) ?? adminConfig.defaultTrustDays ?? 7))
          };
          await db.collection('admin_access_config').doc('default').set(nextConfig, { merge: true });
          return res.status(200).json({ config: nextConfig });
        }

        if (method === 'POST' && path.endsWith('/admin/revoke-session')) {
          const body = parseBody(req);
          if (!body.sessionId) return res.status(400).json({ error: 'sessionId obrigatório.' });
          const nowIso = new Date().toISOString();
          await db.collection('trusted_sessions').doc(String(body.sessionId)).update({ revokedAt: nowIso });
          return res.status(200).json({ sessionId: body.sessionId, revokedAt: nowIso });
        }
      }

      return res.status(404).json({ error: 'Rota não encontrada.' });
    } catch (err) {
      const status = err.statusCode || 500;
      return res.status(status).json({ error: err.message || 'Erro interno no controle de acesso.' });
    }
  };
}

exports.authApprovalApi = onRequest(
  {
    region: 'us-central1',
    cors: true,
    secrets: APPROVAL_SECRETS
  },
  createAuthApprovalHandler()
);

exports.createAuthApprovalHandler = createAuthApprovalHandler;
