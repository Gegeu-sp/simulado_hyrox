const { defineSecret } = require('firebase-functions/params');

const RESEND_API_KEY = defineSecret('RESEND_API_KEY');
const EMAIL_FROM = defineSecret('EMAIL_FROM');
const TWILIO_ACCOUNT_SID = defineSecret('TWILIO_ACCOUNT_SID');
const TWILIO_AUTH_TOKEN = defineSecret('TWILIO_AUTH_TOKEN');
const TWILIO_WHATSAPP_FROM = defineSecret('TWILIO_WHATSAPP_FROM');
const TWILIO_SMS_FROM = defineSecret('TWILIO_SMS_FROM');
const ADMIN_EMAIL_DEFAULT = defineSecret('ADMIN_EMAIL_DEFAULT');

const APPROVAL_SECRETS = [
  RESEND_API_KEY,
  EMAIL_FROM,
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_WHATSAPP_FROM,
  TWILIO_SMS_FROM,
  ADMIN_EMAIL_DEFAULT
];

function safeReadSecret(secretObj, envName) {
  try {
    const val = secretObj && typeof secretObj.value === 'function' ? secretObj.value() : '';
    if (val) return String(val).trim();
  } catch (_e) {}
  return String(process.env[envName] || '').trim();
}

function buildEmailApprovalHtml({ requestDoc, approveUrl, denyUrl }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background:#020617;color:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:540px;margin:0 auto;background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
      <div style="background:#facc15;color:#020617;font-weight:900;padding:8px 12px;border-radius:10px;font-size:16px;">HX</div>
      <div>
        <h2 style="margin:0;color:#ffffff;font-size:18px;">Solicitação de Aprovação de Login</h2>
        <p style="margin:2px 0 0;color:#94a3b8;font-size:12px;">HYROX Periodização • Controle de Acesso (${requestDoc.shortCode})</p>
      </div>
    </div>
    <div style="background:#020617;border:1px solid #1e293b;border-radius:12px;padding:16px;font-size:13px;line-height:1.6;">
      <p style="margin:0 0 6px;"><strong>Quem está tentando entrar:</strong> ${requestDoc.displayName || 'Usuário'} (${requestDoc.email})</p>
      <p style="margin:0 0 6px;"><strong>Data e Hora (Brasília):</strong> ${requestDoc.requestedAtBrasilia}</p>
      <p style="margin:0 0 6px;"><strong>Dispositivo:</strong> ${requestDoc.deviceSummary}</p>
      <p style="margin:0;"><strong>Código da Solicitação:</strong> <span style="color:#facc15;font-weight:bold;">${requestDoc.shortCode}</span> (expira em 15 minutos)</p>
    </div>
    <div style="margin-top:20px;text-align:center;">
      <a href="${approveUrl}" style="display:inline-block;background:#10b981;color:#020617;font-weight:900;text-decoration:none;padding:12px 22px;border-radius:10px;margin:0 8px 10px;">
        ✓ APROVAR ACESSO
      </a>
      <a href="${denyUrl}" style="display:inline-block;background:#f43f5e;color:#ffffff;font-weight:900;text-decoration:none;padding:12px 22px;border-radius:10px;margin:0 8px 10px;">
        ✕ NEGAR ACESSO
      </a>
    </div>
    <p style="margin:16px 0 0;color:#64748b;font-size:11px;text-align:center;">
      Links de uso único. Você também pode responder por SMS/WhatsApp com <strong>APROVAR ${requestDoc.shortCode}</strong> ou <strong>NEGAR ${requestDoc.shortCode}</strong>.
    </p>
  </div>
</body>
</html>`;
}

function buildMessageText({ requestDoc, approveUrl, denyUrl }) {
  return [
    `🔐 *HYROX Periodização • Aprovação de Login*`,
    `• Usuário: ${requestDoc.displayName || 'Atleta'} (${requestDoc.email})`,
    `• Data/Hora: ${requestDoc.requestedAtBrasilia}`,
    `• Dispositivo: ${requestDoc.deviceSummary}`,
    `• Código: ${requestDoc.shortCode} (expira em 15 min)`,
    ``,
    `✅ Aprovar: ${approveUrl}`,
    `⛔ Negar: ${denyUrl}`,
    ``,
    `Ou responda: APROVAR ${requestDoc.shortCode} | NEGAR ${requestDoc.shortCode}`
  ].join('\n');
}

async function sendEmailViaResend({ toEmail, requestDoc, approveUrl, denyUrl }) {
  const apiKey = safeReadSecret(RESEND_API_KEY, 'RESEND_API_KEY');
  const fromEmail = safeReadSecret(EMAIL_FROM, 'EMAIL_FROM') || 'HYROX Periodização <onboarding@resend.dev>';
  if (!apiKey || !toEmail) {
    return { status: 'SKIPPED', reason: !toEmail ? 'E-mail do administrador não configurado.' : 'RESEND_API_KEY não configurada.' };
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `[HYROX] Aprovação de Login (${requestDoc.shortCode}): ${requestDoc.displayName || requestDoc.email}`,
      html: buildEmailApprovalHtml({ requestDoc, approveUrl, denyUrl })
    })
  });
  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`Resend HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
  }
  return { status: 'SENT', at: new Date().toISOString(), to: toEmail };
}

async function sendTwilioMessage({ channel, toE164, bodyText }) {
  const accountSid = safeReadSecret(TWILIO_ACCOUNT_SID, 'TWILIO_ACCOUNT_SID');
  const authToken = safeReadSecret(TWILIO_AUTH_TOKEN, 'TWILIO_AUTH_TOKEN');
  const whatsappFrom = safeReadSecret(TWILIO_WHATSAPP_FROM, 'TWILIO_WHATSAPP_FROM');
  const smsFrom = safeReadSecret(TWILIO_SMS_FROM, 'TWILIO_SMS_FROM');

  if (!accountSid || !authToken || !toE164) {
    return { status: 'SKIPPED', reason: 'Credenciais Twilio não configuradas.' };
  }

  const normalizedPhone = toE164.startsWith('+') ? toE164 : `+55${toE164.replace(/\D/g, '')}`;
  const isWhats = channel === 'whatsapp';
  const fromField = isWhats ? (whatsappFrom.startsWith('whatsapp:') ? whatsappFrom : (whatsappFrom ? `whatsapp:${whatsappFrom}` : '')) : smsFrom;
  if (!fromField) {
    return { status: 'SKIPPED', reason: `Remetente ${channel.toUpperCase()} não configurado.` };
  }

  const toField = isWhats ? `whatsapp:${normalizedPhone}` : normalizedPhone;
  const params = new URLSearchParams({ From: fromField, To: toField, Body: bodyText });
  const authHeader = Buffer.from(`${accountSid}:${authToken}`).toString('base64');

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(accountSid)}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authHeader}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });
  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`Twilio ${channel} HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
  }
  return { status: 'SENT', at: new Date().toISOString(), to: normalizedPhone };
}

/**
 * Dispatches multi-channel approval notifications (Admin Email + WhatsApp/SMS +5511947152652) in parallel.
 */
async function dispatchAdminApprovalNotifications({ requestDoc, approveUrl, denyUrl, adminConfig }) {
  const toEmail = (adminConfig && adminConfig.adminEmail) || safeReadSecret(ADMIN_EMAIL_DEFAULT, 'ADMIN_EMAIL_DEFAULT');
  const toPhone = (adminConfig && adminConfig.adminPhoneE164) || '+5511947152652';
  const msgText = buildMessageText({ requestDoc, approveUrl, denyUrl });

  const tasks = [];
  if (adminConfig && adminConfig.enableEmail !== false) {
    tasks.push(
      sendEmailViaResend({ toEmail, requestDoc, approveUrl, denyUrl })
        .then((r) => ({ key: 'email', result: r }))
        .catch((err) => ({ key: 'email', result: { status: 'FAILED', error: err.message } }))
    );
  } else {
    tasks.push(Promise.resolve({ key: 'email', result: { status: 'SKIPPED', reason: 'Canal desabilitado.' } }));
  }

  const sendWhatsAndMaybeSms = async () => {
    let whatsappRes = { status: 'SKIPPED', reason: 'Canal desabilitado.' };
    let smsRes = { status: 'SKIPPED', reason: 'Não necessário.' };

    if (adminConfig && adminConfig.enableWhatsapp !== false) {
      try {
        whatsappRes = await sendTwilioMessage({ channel: 'whatsapp', toE164: toPhone, bodyText: msgText });
      } catch (err) {
        whatsappRes = { status: 'FAILED', error: err.message };
      }
    }

    if (whatsappRes.status !== 'SENT' && adminConfig && adminConfig.enableSmsFallback !== false) {
      try {
        smsRes = await sendTwilioMessage({ channel: 'sms', toE164: toPhone, bodyText: msgText });
      } catch (err) {
        smsRes = { status: 'FAILED', error: err.message };
      }
    }

    return { whatsappRes, smsRes };
  };

  tasks.push(sendWhatsAndMaybeSms().then((res) => ({ key: 'messaging', result: res })));

  const settled = await Promise.all(tasks);
  const channelsNotified = {
    email: { status: 'SKIPPED' },
    whatsapp: { status: 'SKIPPED' },
    sms: { status: 'SKIPPED' }
  };

  for (const item of settled) {
    if (item.key === 'email') channelsNotified.email = item.result;
    if (item.key === 'messaging') {
      channelsNotified.whatsapp = item.result.whatsappRes;
      channelsNotified.sms = item.result.smsRes;
    }
  }

  return channelsNotified;
}

module.exports = {
  APPROVAL_SECRETS,
  buildEmailApprovalHtml,
  buildMessageText,
  dispatchAdminApprovalNotifications,
  safeReadSecret
};
