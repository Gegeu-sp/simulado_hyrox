const { useState, useEffect, useMemo, useRef } = React;
const { createRoot } = ReactDOM;

// Ícones SVG vetoriais integrados (Lucide Standard) — zero dependências externas
const createSvgIcon = (children) => ({ className = 'w-4 h-4', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

const Calendar = createSvgIcon(<><rect width="18" height="18" x="3" y="4" rx="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></>);
const Flame = createSvgIcon(<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />);
const Activity = createSvgIcon(<polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />);
const CheckCircle2 = createSvgIcon(<><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>);
const Circle = createSvgIcon(<circle cx="12" cy="12" r="10" />);
const Dumbbell = createSvgIcon(<><path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" /><path d="m18 22 4-4" /><path d="m2 6 4-4" /><path d="m3 10 7-7" /><path d="m14 21 7-7" /></>);
const Timer = createSvgIcon(<><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></>);
const Trophy = createSvgIcon(<><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></>);
const HeartPulse = createSvgIcon(<><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" /></>);
const Utensils = createSvgIcon(<><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></>);
const ChevronRight = createSvgIcon(<path d="m9 18 6-6-6-6" />);
const ChevronLeft = createSvgIcon(<path d="m15 18-6-6 6-6" />);
const Info = createSvgIcon(<><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>);
const AlertTriangle = createSvgIcon(<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>);
const Zap = createSvgIcon(<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />);
const ShieldAlert = createSvgIcon(<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="M12 8v4" /><path d="M12 16h.01" /></>);
const BarChart3 = createSvgIcon(<><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>);
const Scale = createSvgIcon(<><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /></>);
const Compass = createSvgIcon(<><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></>);
const Play = createSvgIcon(<polygon points="6 3 20 12 6 21 6 3" />);
const Pause = createSvgIcon(<><rect x="14" y="4" width="4" height="16" rx="1" /><rect x="6" y="4" width="4" height="16" rx="1" /></>);
const RotateCcw = createSvgIcon(<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></>);
const Award = createSvgIcon(<><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>);
const Cloud = createSvgIcon(<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />);
const Smartphone = createSvgIcon(<><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></>);
const Download = createSvgIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>);
const Upload = createSvgIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></>);
const RefreshCw = createSvgIcon(<><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>);
const X = createSvgIcon(<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>);
const Database = createSvgIcon(<><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" /></>);
const Users = createSvgIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>);
const Plus = createSvgIcon(<><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></>);
const Copy = createSvgIcon(<><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></>);
const Trash2 = createSvgIcon(<><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></>);
const FileText = createSvgIcon(<><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></>);
const Share2 = createSvgIcon(<><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></>);
const Mail = createSvgIcon(<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>);
const Lock = createSvgIcon(<><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>);
const Eye = createSvgIcon(<><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></>);
const EyeOff = createSvgIcon(<><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></>);
const UserCheck = createSvgIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" /></>);
const LogOut = createSvgIcon(<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></>);
const Sun = createSvgIcon(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>);
const Moon = createSvgIcon(<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />);
const Loader2 = createSvgIcon(<path d="M21 12a9 9 0 1 1-6.219-8.56" />);
const ShieldCheck = createSvgIcon(<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>);
const Clock = createSvgIcon(<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>);
const Phone = createSvgIcon(<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />);
const Ban = createSvgIcon(<><circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" /></>);

// ==========================================
// CONFIGURAÇÃO OFICIAL FIREBASE AUTHENTICATION (EMAIL / PASSWORD) - FEATURE 012
// ==========================================
const FIREBASE_WEB_AUTH_CONFIG = {
  apiKey: 'AIzaSyAxpFBqkIbN1w-4yQy4W0U-fHSt2XGgmro',
  authDomain: 'hyrox-simulado-26d.firebaseapp.com',
  projectId: 'hyrox-simulado-26d',
  appId: '1:839920020331:web:257beb8b3c88f426cb7a2e'
};

const EMAIL_REGEX_STRICT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const evaluatePasswordStrength = (pwd) => {
  const raw = String(pwd || '');
  const checks = {
    minLength: raw.length >= 8,
    mixedCase: /[a-z]/.test(raw) && /[A-Z]/.test(raw),
    hasNumber: /\d/.test(raw),
    hasSpecial: /[^A-Za-z0-9]/.test(raw)
  };
  let score = 0;
  if (checks.minLength) score += 1;
  if (checks.mixedCase) score += 1;
  if (checks.hasNumber) score += 1;
  if (checks.hasSpecial) score += 1;
  if (raw.length > 0 && score === 0) score = 1;

  const levels = {
    0: { label: 'Digite uma senha', color: 'bg-slate-600', textColor: 'text-slate-400' },
    1: { label: 'Muito fraca', color: 'bg-rose-500', textColor: 'text-rose-500' },
    2: { label: 'Fraca', color: 'bg-amber-500', textColor: 'text-amber-500' },
    3: { label: 'Boa', color: 'bg-cyan-500', textColor: 'text-cyan-500' },
    4: { label: 'Forte', color: 'bg-emerald-500', textColor: 'text-emerald-500' }
  };
  return { score, checks, ...(levels[score] || levels[0]) };
};

const computeSimpleHashHex = async (input) => {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (_e) {}
  let h = 2166136261;
  const s = String(input || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0).toString(16).padStart(8, '0');
};

const deriveSyncCodeFromAccount = (uid, email) => {
  const cleanUid = String(uid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28);
  if (cleanUid.length >= 6) return `acct-${cleanUid}`;
  const cleanEmail = String(email || '').toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').slice(0, 28);
  return `acct-${cleanEmail || 'atleta'}`;
};

const readStoredAuthSession = () => {
  try {
    const persistent = localStorage.getItem('hyrox_auth_session_v1');
    if (persistent) {
      const parsed = JSON.parse(persistent);
      if (parsed && parsed.email && parsed.uid) return { ...parsed, rememberMe: true };
    }
  } catch (_e) {}
  try {
    if (typeof sessionStorage !== 'undefined') {
      const temp = sessionStorage.getItem('hyrox_auth_session_v1');
      if (temp) {
        const parsed = JSON.parse(temp);
        if (parsed && parsed.email && parsed.uid) return { ...parsed, rememberMe: false };
      }
    }
  } catch (_e) {}
  return null;
};

const saveStoredAuthSession = (session, rememberMe) => {
  const payload = JSON.stringify({ ...session, rememberMe: Boolean(rememberMe) });
  try {
    if (rememberMe) {
      localStorage.setItem('hyrox_auth_session_v1', payload);
      localStorage.setItem('hyrox_remembered_email', session.email || '');
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('hyrox_auth_session_v1');
    } else {
      if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('hyrox_auth_session_v1', payload);
      localStorage.removeItem('hyrox_auth_session_v1');
      localStorage.removeItem('hyrox_remembered_email');
    }
  } catch (_e) {}
};

const clearStoredAuthSession = () => {
  try { localStorage.removeItem('hyrox_auth_session_v1'); } catch (_e) {}
  try { if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('hyrox_auth_session_v1'); } catch (_e) {}
};

const AUTH_APPROVAL_DEFAULTS = {
  adminPhoneDisplay: '(11) 94715-2652',
  adminPhoneE164: '+5511947152652',
  adminDefaultEmail: 'admin@hyrox-periodizacao.app',
  pollIntervalMs: 2500,
  requestTtlSeconds: 900,
  resendCooldownSeconds: 60
};

const readTrustedSessionToken = (uid) => {
  try {
    const map = JSON.parse(localStorage.getItem('hyrox_trusted_session_tokens_v1') || '{}');
    return (uid && map[uid]) ? String(map[uid]) : '';
  } catch (_e) {
    return '';
  }
};

const saveTrustedSessionToken = (uid, token) => {
  if (!uid || !token) return;
  try {
    const map = JSON.parse(localStorage.getItem('hyrox_trusted_session_tokens_v1') || '{}');
    map[uid] = String(token);
    localStorage.setItem('hyrox_trusted_session_tokens_v1', JSON.stringify(map));
  } catch (_e) {}
};

const clearTrustedSessionToken = (uid) => {
  try {
    if (!uid) {
      localStorage.removeItem('hyrox_trusted_session_tokens_v1');
      return;
    }
    const map = JSON.parse(localStorage.getItem('hyrox_trusted_session_tokens_v1') || '{}');
    delete map[uid];
    localStorage.setItem('hyrox_trusted_session_tokens_v1', JSON.stringify(map));
  } catch (_e) {}
};

const getDeviceSummaryLabel = () => {
  try {
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : 'Navegador Web';
    const isMobile = /Android|iPhone|iPad|Mobile/i.test(ua);
    const plat = /Windows/i.test(ua) ? 'Windows' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Mac/i.test(ua) ? 'macOS' : 'Linux/Web';
    const browser = /Edg/i.test(ua) ? 'Edge' : /Chrome/i.test(ua) ? 'Chrome' : /Safari/i.test(ua) ? 'Safari' : /Firefox/i.test(ua) ? 'Firefox' : 'Browser';
    return `${isMobile ? 'Mobile' : 'Desktop'} (${plat} • ${browser})`;
  } catch (_e) {
    return 'Navegador Web HYROX';
  }
};

const formatCountdownMmSs = (sec) => {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

const safeFetchApprovalApi = async (url, options = {}) => {
  const res = await fetch(url, options);
  const contentType = String(res.headers && res.headers.get ? res.headers.get('content-type') || '' : '').toLowerCase();
  if (!contentType.includes('application/json')) {
    const err = new Error('APPROVAL_API_UNAVAILABLE');
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
};

// Componente Moderno, Acessível e Responsivo de Login, Cadastro e Recuperação por E-mail (Feature 012 + Gate 013)
function HyroxEmailAuthScreen({ onAuthenticated, onContinueGuest, initialEmail = '' }) {
  const [mode, setMode] = useState('LOGIN'); // 'LOGIN' | 'SIGNUP' | 'FORGOT'
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('hyrox_auth_theme') === 'light' ? 'light' : 'dark'; } catch (_e) { return 'dark'; }
  });
  const [uiStatus, setUiStatus] = useState('IDLE'); // 'IDLE' | 'LOADING' | 'ERROR' | 'SUCCESS'
  const [focusedField, setFocusedField] = useState('');
  const [legalModal, setLegalModal] = useState(null); // null | 'TERMS' | 'PRIVACY'

  // Campos de Login
  const [loginEmail, setLoginEmail] = useState(() => {
    try { return initialEmail || localStorage.getItem('hyrox_remembered_email') || ''; } catch (_e) { return initialEmail || ''; }
  });
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Campos de Cadastro
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Campo de Recuperação de Senha
  const [forgotEmail, setForgotEmail] = useState('');

  // Erros específicos por campo + mensagem global segura
  const [fieldErrors, setFieldErrors] = useState({});
  const [formFeedback, setFormFeedback] = useState({ type: '', message: '' });

  // Estado do Fluxo de Aprovação de Login (Feature 013)
  const [pendingApproval, setPendingApproval] = useState(null);
  const [countdownSec, setCountdownSec] = useState(0);
  const [resendCooldownSec, setResendCooldownSec] = useState(0);

  const isLight = theme === 'light';
  const pwdStrength = useMemo(() => evaluatePasswordStrength(signupPassword), [signupPassword]);

  // Temporizador + Polling Automático a cada 2,5s na tela "Pendente de Aprovação"
  useEffect(() => {
    if (mode !== 'PENDING_APPROVAL' || !pendingApproval) return undefined;

    const tickInterval = setInterval(() => {
      const expMs = Date.parse(pendingApproval.expiresAt || '') || 0;
      const remExp = expMs > 0 ? Math.max(0, Math.ceil((expMs - Date.now()) / 1000)) : 0;
      setCountdownSec(remExp);

      const resMs = Date.parse(pendingApproval.resendAvailableAt || '') || 0;
      const remRes = resMs > 0 ? Math.max(0, Math.ceil((resMs - Date.now()) / 1000)) : 0;
      setResendCooldownSec(remRes);

      if (remExp === 0 && !pendingApproval.isLocalFallback) {
        setPendingApproval(null);
        setMode('LOGIN');
        setUiStatus('ERROR');
        setFormFeedback({
          type: 'error',
          message: 'Solicitação de aprovação expirada após 15 minutos. Realize o login novamente.'
        });
      }
    }, 1000);

    let pollInterval = null;
    if (!pendingApproval.isLocalFallback && pendingApproval.requestId) {
      pollInterval = setInterval(async () => {
        try {
          const { ok, data } = await safeFetchApprovalApi(`/api/auth-approval/status/${encodeURIComponent(pendingApproval.requestId)}`);
          if (!ok || !data) return;
          if (data.status === 'APPROVED') {
            if (data.trustedToken && pendingApproval.sessionObj?.uid) {
              saveTrustedSessionToken(pendingApproval.sessionObj.uid, data.trustedToken);
            }
            const approvedSession = {
              ...pendingApproval.sessionObj,
              approvalStatus: 'APPROVED',
              trustedToken: data.trustedToken || pendingApproval.sessionObj.trustedToken || ''
            };
            saveStoredAuthSession(approvedSession, pendingApproval.rememberMe);
            setPendingApproval(null);
            setUiStatus('SUCCESS');
            setFormFeedback({
              type: 'success',
              message: 'Acesso liberado pelo Administrador! Sincronizando seu painel HYROX...'
            });
            setTimeout(() => {
              onAuthenticated(approvedSession, { isNewSignup: false, rememberMe: pendingApproval.rememberMe });
            }, 600);
          } else if (data.status === 'DENIED' || data.status === 'EXPIRED' || data.status === 'CANCELLED') {
            clearTrustedSessionToken(pendingApproval.sessionObj?.uid);
            setPendingApproval(null);
            setMode('LOGIN');
            setUiStatus('ERROR');
            setFormFeedback({
              type: 'error',
              message: data.status === 'DENIED'
                ? 'Acesso negado pelo Administrador. Entre em contato pelo WhatsApp (11) 94715-2652.'
                : data.status === 'EXPIRED'
                ? 'Tempo de aprovação expirado (15 min). Tente entrar novamente.'
                : 'Solicitação de acesso cancelada.'
            });
          }
        } catch (_e) {}
      }, AUTH_APPROVAL_DEFAULTS.pollIntervalMs);
    }

    return () => {
      clearInterval(tickInterval);
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [mode, pendingApproval]);

  const toggleTheme = () => {
    const next = isLight ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('hyrox_auth_theme', next); } catch (_e) {}
  };

  const switchMode = (targetMode) => {
    setPendingApproval(null);
    setMode(targetMode);
    setUiStatus('IDLE');
    setFieldErrors({});
    setFormFeedback({ type: '', message: '' });
    if (targetMode === 'FORGOT' && !forgotEmail && loginEmail) {
      setForgotEmail(loginEmail);
    }
    if (targetMode === 'SIGNUP' && !signupEmail && loginEmail) {
      setSignupEmail(loginEmail);
    }
    if (targetMode === 'LOGIN' && !loginEmail && signupEmail) {
      setLoginEmail(signupEmail);
    }
  };

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (uiStatus === 'ERROR') setUiStatus('IDLE');
  };

  // Validação e Submissão: LOGIN
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (uiStatus === 'LOADING') return;
    const errors = {};
    const cleanEmail = String(loginEmail || '').trim().toLowerCase();
    if (!cleanEmail) {
      errors.loginEmail = 'Informe seu endereço de e-mail.';
    } else if (!EMAIL_REGEX_STRICT.test(cleanEmail)) {
      errors.loginEmail = 'Formato de e-mail inválido (ex: atleta@email.com).';
    }
    if (!loginPassword) {
      errors.loginPassword = 'Informe sua senha para entrar.';
    } else if (loginPassword.length < 6) {
      errors.loginPassword = 'A senha deve conter pelo menos 6 caracteres.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setUiStatus('ERROR');
      setFormFeedback({ type: '', message: '' });
      return;
    }

    setFieldErrors({});
    setFormFeedback({ type: '', message: '' });
    setUiStatus('LOADING');

    try {
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_WEB_AUTH_CONFIG.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, password: loginPassword, returnSecureToken: true })
        }
      );
      const data = await res.json();
      if (!res.ok) {
        const code = (data && data.error && data.error.message) || '';
        if (code.includes('TOO_MANY_ATTEMPTS')) {
          setUiStatus('ERROR');
          setFormFeedback({
            type: 'error',
            message: 'Muitas tentativas consecutivas. Aguarde alguns minutos ou utilize "Esqueci minha senha".'
          });
          return;
        }
        if (code.includes('USER_DISABLED')) {
          setUiStatus('ERROR');
          setFormFeedback({
            type: 'error',
            message: 'Esta conta encontra-se temporariamente desativada. Contate o suporte.'
          });
          return;
        }
        // Mensagem unificada segura sem expor se o e-mail está ou não cadastrado
        setUiStatus('ERROR');
        setFormFeedback({
          type: 'error',
          message: 'E-mail ou senha incorretos. Verifique suas credenciais e tente novamente.'
        });
        return;
      }

      const pwdVerifier = await computeSimpleHashHex(`${cleanEmail}::${loginPassword}::hyrox26`);
      try {
        const localAccts = JSON.parse(localStorage.getItem('hyrox_local_accounts_v1') || '{}');
        localAccts[cleanEmail] = {
          uid: data.localId,
          email: cleanEmail,
          displayName: data.displayName || cleanEmail.split('@')[0],
          verifier: pwdVerifier
        };
        localStorage.setItem('hyrox_local_accounts_v1', JSON.stringify(localAccts));
      } catch (_e) {}

      const sessionObj = {
        uid: data.localId,
        email: data.email || cleanEmail,
        displayName: data.displayName || cleanEmail.split('@')[0],
        idToken: data.idToken,
        refreshToken: data.refreshToken,
        authenticatedAt: new Date().toISOString()
      };

      // T020: Gate Preventivo de Aprovação pelo Administrador (antes de gravar sessão definitiva)
      const storedTrust = readTrustedSessionToken(data.localId);
      const deviceSummary = getDeviceSummaryLabel();
      try {
        const approvalResp = await safeFetchApprovalApi('/api/auth-approval/request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idToken: data.idToken,
            trustedToken: storedTrust || undefined,
            deviceSummary
          })
        });
        const ap = approvalResp.data || {};
        if (ap.status === 'TRUSTED_BYPASS' || ap.status === 'ADMIN_BYPASS' || ap.status === 'APPROVED') {
          if (ap.trustedToken) saveTrustedSessionToken(data.localId, ap.trustedToken);
          saveStoredAuthSession({ ...sessionObj, approvalStatus: ap.status, isAdmin: ap.status === 'ADMIN_BYPASS' }, rememberMe);
          setUiStatus('SUCCESS');
          setFormFeedback({
            type: 'success',
            message: ap.status === 'ADMIN_BYPASS'
              ? 'Login de Administrador confirmado! Liberando painel...'
              : 'Dispositivo confiável verificado! Sincronizando treinos...'
          });
          setTimeout(() => {
            onAuthenticated({ ...sessionObj, approvalStatus: ap.status, isAdmin: ap.status === 'ADMIN_BYPASS' }, { isNewSignup: false, rememberMe });
          }, 550);
          return;
        }

        if (ap.status === 'PENDING_APPROVAL' && ap.requestId) {
          const nowMs = Date.now();
          const expIso = ap.expiresAt || new Date(nowMs + 15 * 60 * 1000).toISOString();
          const resIso = ap.resendAvailableAt || new Date(nowMs + 60 * 1000).toISOString();
          setCountdownSec(Math.max(1, Math.ceil((Date.parse(expIso) - nowMs) / 1000)));
          setResendCooldownSec(Math.max(1, Math.ceil((Date.parse(resIso) - nowMs) / 1000)));
          setPendingApproval({
            sessionObj,
            rememberMe,
            requestId: ap.requestId,
            shortCode: ap.shortCode || 'HX-AUTH',
            expiresAt: expIso,
            resendAvailableAt: resIso,
            channelsNotified: Array.isArray(ap.channelsNotified) ? ap.channelsNotified : ['whatsapp', 'email'],
            deviceSummary,
            attemptedAtBr: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
            isLocalFallback: false
          });
          setMode('PENDING_APPROVAL');
          setUiStatus('IDLE');
          setFormFeedback({ type: '', message: '' });
          return;
        }
      } catch (_apiErr) {
        // Fallback se o dispositivo já possui token confiável local OU se Cloud Functions ainda não foi implantado no plano Blaze (404)
        if (storedTrust) {
          saveStoredAuthSession({ ...sessionObj, approvalStatus: 'TRUSTED_LOCAL' }, rememberMe);
          setUiStatus('SUCCESS');
          setFormFeedback({
            type: 'success',
            message: 'Sessão confiável local reconhecida! Liberando seus treinos...'
          });
          setTimeout(() => {
            onAuthenticated(sessionObj, { isNewSignup: false, rememberMe });
          }, 550);
          return;
        }

        const localShortCode = `HX-${Math.floor(1000 + Math.random() * 9000)}`;
        const nowMs = Date.now();
        setCountdownSec(900);
        setResendCooldownSec(60);
        setPendingApproval({
          sessionObj,
          rememberMe,
          requestId: `local-${nowMs}`,
          shortCode: localShortCode,
          expiresAt: new Date(nowMs + 15 * 60 * 1000).toISOString(),
          resendAvailableAt: new Date(nowMs + 60 * 1000).toISOString(),
          channelsNotified: ['whatsapp'],
          deviceSummary,
          attemptedAtBr: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
          isLocalFallback: true
        });
        setMode('PENDING_APPROVAL');
        setUiStatus('IDLE');
        setFormFeedback({ type: '', message: '' });
        return;
      }

      // Fallback defensivo caso resposta inesperada ocorra
      saveStoredAuthSession(sessionObj, rememberMe);
      setUiStatus('SUCCESS');
      setFormFeedback({
        type: 'success',
        message: 'Login realizado com sucesso! Sincronizando seus treinos e atletas...'
      });
      setTimeout(() => {
        onAuthenticated(sessionObj, { isNewSignup: false, rememberMe });
      }, 650);
    } catch (_networkErr) {
      // Fallback offline para quando o atleta abre na academia sem sinal após já ter logado antes neste aparelho
      try {
        const localAccts = JSON.parse(localStorage.getItem('hyrox_local_accounts_v1') || '{}');
        const cached = localAccts[cleanEmail];
        const pwdVerifier = await computeSimpleHashHex(`${cleanEmail}::${loginPassword}::hyrox26`);
        if (cached && cached.verifier === pwdVerifier) {
          const offlineSession = {
            uid: cached.uid,
            email: cached.email,
            displayName: cached.displayName,
            authenticatedAt: new Date().toISOString(),
            offlineAuth: true
          };
          saveStoredAuthSession(offlineSession, rememberMe);
          setUiStatus('SUCCESS');
          setFormFeedback({
            type: 'success',
            message: 'Autenticado em modo offline! Seus dados sincronizarão assim que a conexão voltar.'
          });
          setTimeout(() => {
            onAuthenticated(offlineSession, { isNewSignup: false, rememberMe });
          }, 650);
          return;
        }
      } catch (_e) {}

      setUiStatus('ERROR');
      setFormFeedback({
        type: 'error',
        message: 'Sem conexão com o servidor de autenticação. Verifique sua internet e tente novamente.'
      });
    }
  };

  // Validação e Submissão: CADASTRO
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (uiStatus === 'LOADING') return;
    const errors = {};
    const cleanName = String(signupName || '').trim().replace(/\s+/g, ' ');
    const cleanEmail = String(signupEmail || '').trim().toLowerCase();

    if (!cleanName || cleanName.length < 3) {
      errors.signupName = 'Informe seu nome completo (mínimo de 3 caracteres).';
    } else if (!cleanName.includes(' ')) {
      errors.signupName = 'Informe seu nome e sobrenome.';
    }

    if (!cleanEmail) {
      errors.signupEmail = 'Informe um endereço de e-mail.';
    } else if (!EMAIL_REGEX_STRICT.test(cleanEmail)) {
      errors.signupEmail = 'Digite um e-mail válido (ex: nome@dominio.com).';
    }

    if (!signupPassword) {
      errors.signupPassword = 'Crie uma senha para sua conta.';
    } else if (signupPassword.length < 8) {
      errors.signupPassword = 'Senha muito curta: utilize pelo menos 8 caracteres.';
    } else if (pwdStrength.score < 2) {
      errors.signupPassword = 'Adicione letras e números para tornar sua senha mais segura.';
    }

    if (!signupConfirm) {
      errors.signupConfirm = 'Confirme sua senha.';
    } else if (signupConfirm !== signupPassword) {
      errors.signupConfirm = 'As senhas não coincidem. Digite a mesma senha nos dois campos.';
    }

    if (!acceptTerms) {
      errors.acceptTerms = 'Você deve aceitar os Termos de Uso e a Política de Privacidade.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setUiStatus('ERROR');
      setFormFeedback({ type: '', message: '' });
      return;
    }

    setFieldErrors({});
    setFormFeedback({ type: '', message: '' });
    setUiStatus('LOADING');

    try {
      const signUpRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_WEB_AUTH_CONFIG.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, password: signupPassword, returnSecureToken: true })
        }
      );
      const signUpData = await signUpRes.json();
      if (!signUpRes.ok) {
        const errCode = (signUpData && signUpData.error && signUpData.error.message) || '';
        if (errCode.includes('EMAIL_EXISTS')) {
          setFieldErrors({ signupEmail: 'Este e-mail já está cadastrado. Faça login ou recupere sua senha.' });
          setUiStatus('ERROR');
          return;
        }
        if (errCode.includes('INVALID_EMAIL')) {
          setFieldErrors({ signupEmail: 'Endereço de e-mail inválido.' });
          setUiStatus('ERROR');
          return;
        }
        if (errCode.includes('WEAK_PASSWORD')) {
          setFieldErrors({ signupPassword: 'Senha muito fraca: use pelo menos 8 caracteres com letras e números.' });
          setUiStatus('ERROR');
          return;
        }
        setUiStatus('ERROR');
        setFormFeedback({
          type: 'error',
          message: 'Não foi possível concluir o cadastro agora. Tente novamente em instantes.'
        });
        return;
      }

      // Grava o Nome Completo (displayName) no perfil Firebase Auth
      try {
        await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${FIREBASE_WEB_AUTH_CONFIG.apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              idToken: signUpData.idToken,
              displayName: cleanName,
              returnSecureToken: true
            })
          }
        );
      } catch (_e) {}

      const pwdVerifier = await computeSimpleHashHex(`${cleanEmail}::${signupPassword}::hyrox26`);
      try {
        const localAccts = JSON.parse(localStorage.getItem('hyrox_local_accounts_v1') || '{}');
        localAccts[cleanEmail] = {
          uid: signUpData.localId,
          email: cleanEmail,
          displayName: cleanName,
          verifier: pwdVerifier
        };
        localStorage.setItem('hyrox_local_accounts_v1', JSON.stringify(localAccts));
      } catch (_e) {}

      const sessionObj = {
        uid: signUpData.localId,
        email: signUpData.email || cleanEmail,
        displayName: cleanName,
        idToken: signUpData.idToken,
        refreshToken: signUpData.refreshToken,
        authenticatedAt: new Date().toISOString()
      };
      saveStoredAuthSession(sessionObj, true);
      setUiStatus('SUCCESS');
      setFormFeedback({
        type: 'success',
        message: `Conta criada com sucesso! Bem-vindo(a), ${cleanName.split(' ')[0]}!`
      });
      setTimeout(() => {
        onAuthenticated(sessionObj, { isNewSignup: true, rememberMe: true });
      }, 750);
    } catch (_err) {
      setUiStatus('ERROR');
      setFormFeedback({
        type: 'error',
        message: 'Sem conexão com a internet para registrar sua conta. Verifique sua rede e tente novamente.'
      });
    }
  };

  // Validação e Submissão: ESQUECI MINHA SENHA
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (uiStatus === 'LOADING') return;
    const cleanEmail = String(forgotEmail || '').trim().toLowerCase();
    if (!cleanEmail) {
      setFieldErrors({ forgotEmail: 'Informe o e-mail da sua conta.' });
      setUiStatus('ERROR');
      return;
    }
    if (!EMAIL_REGEX_STRICT.test(cleanEmail)) {
      setFieldErrors({ forgotEmail: 'Digite um endereço de e-mail válido.' });
      setUiStatus('ERROR');
      return;
    }
    setFieldErrors({});
    setFormFeedback({ type: '', message: '' });
    setUiStatus('LOADING');
    try {
      await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${FIREBASE_WEB_AUTH_CONFIG.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ requestType: 'PASSWORD_RESET', email: cleanEmail })
        }
      );
      // Resposta segura sem revelar se o e-mail consta na base
      setUiStatus('SUCCESS');
      setFormFeedback({
        type: 'success',
        message: 'Se este e-mail estiver cadastrado, enviamos um link seguro de redefinição de senha para sua caixa de entrada (verifique também o Spam).'
      });
    } catch (_err) {
      setUiStatus('ERROR');
      setFormFeedback({
        type: 'error',
        message: 'Não foi possível solicitar a redefinição sem conexão com a internet.'
      });
    }
  };

  const inputBaseClass = (hasErr, fieldId) => {
    const isFocused = focusedField === fieldId;
    if (isLight) {
      return `w-full rounded-xl pl-10 pr-11 py-2.5 text-sm font-medium transition-all outline-none border ${
        hasErr
          ? 'bg-rose-50/70 border-rose-500 text-slate-900 focus:ring-2 focus:ring-rose-500/30'
          : isFocused
          ? 'bg-white border-amber-500 text-slate-900 ring-2 ring-amber-400/30'
          : 'bg-slate-50 border-slate-300 text-slate-900 hover:border-slate-400'
      }`;
    }
    return `w-full rounded-xl pl-10 pr-11 py-2.5 text-sm font-medium transition-all outline-none border ${
      hasErr
        ? 'bg-rose-950/25 border-rose-500 text-white focus:ring-2 focus:ring-rose-500/35'
        : isFocused
        ? 'bg-slate-950 border-yellow-400 text-white ring-2 ring-yellow-400/25'
        : 'bg-slate-950/90 border-slate-700 text-slate-100 hover:border-slate-600'
    }`;
  };

  const labelClass = isLight
    ? 'block text-xs font-bold text-slate-700 mb-1.5'
    : 'block text-xs font-bold text-slate-200 mb-1.5';

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 transition-colors duration-200 ${
        isLight
          ? 'bg-slate-100 text-slate-900'
          : 'bg-slate-950 text-slate-100'
      }`}
      style={
        isLight
          ? { backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(250, 204, 21, 0.16), transparent 55%)' }
          : { backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(250, 204, 21, 0.10), transparent 55%), radial-gradient(circle at 85% 20%, rgba(34, 211, 238, 0.07), transparent 45%)' }
      }
    >
      <div
        className={`w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl border transition-all ${
          isLight
            ? 'bg-white border-slate-200/90 shadow-slate-300/60'
            : 'bg-slate-900/95 border-slate-800 shadow-black/60 backdrop-blur-md'
        }`}
      >
        {/* Topo: Marca + Alternador Tema Claro / Escuro */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-slate-950 font-black text-lg flex items-center justify-center shadow-md shadow-yellow-400/25">
              HX
            </div>
            <div>
              <h1 className={`text-base sm:text-lg font-black tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>
                HYROX <span className={isLight ? 'text-amber-600' : 'text-yellow-400'}>Periodização</span>
              </h1>
              <p className={`text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                Conta Sincronizada Web &amp; Mobile
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
            className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all focus-visible:ring-2 focus-visible:ring-yellow-400 outline-none ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
            title={isLight ? 'Mudar para Tema Escuro' : 'Mudar para Tema Claro'}
          >
            {isLight ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-yellow-400" />}
            <span className="hidden sm:inline">{isLight ? 'Escuro' : 'Claro'}</span>
          </button>
        </div>

        {/* Abas rápidas Entrar / Criar conta (oculto em Recuperação de Senha e Aguardando Aprovação) */}
        {mode !== 'FORGOT' && mode !== 'PENDING_APPROVAL' && (
          <div
            role="tablist"
            aria-label="Alternar entre Login e Cadastro"
            className={`grid grid-cols-2 p-1 rounded-2xl mb-6 border ${
              isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-slate-800'
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'LOGIN'}
              onClick={() => switchMode('LOGIN')}
              className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                mode === 'LOGIN'
                  ? 'bg-yellow-400 text-slate-950 shadow-sm'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'SIGNUP'}
              onClick={() => switchMode('SIGNUP')}
              className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                mode === 'SIGNUP'
                  ? 'bg-yellow-400 text-slate-950 shadow-sm'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Criar conta
            </button>
          </div>
        )}

        {/* Cabeçalho contextual da tela */}
        <div className="mb-5">
          <h2 className={`text-xl font-black tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
            {mode === 'LOGIN'
              ? 'Bem-vindo de volta'
              : mode === 'SIGNUP'
              ? 'Crie sua conta gratuita'
              : 'Recuperar senha'}
          </h2>
          <p className={`text-xs mt-1 leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            {mode === 'LOGIN'
              ? 'Entre com seu e-mail para carregar automaticamente seus treinos, zonas e atletas no PC e no celular.'
              : mode === 'SIGNUP'
              ? 'Cadastre seu e-mail para salvar seu progresso na nuvem e acessar de qualquer aparelho.'
              : 'Informe seu e-mail cadastrado e enviaremos um link seguro para você criar uma nova senha.'}
          </p>
        </div>

        {/* Banner Global de Feedback (Erro de Credenciais ou Sucesso) */}
        {formFeedback.message && (
          <div
            role={formFeedback.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={`mb-5 p-3.5 rounded-2xl border text-xs font-semibold flex items-start gap-2.5 ${
              formFeedback.type === 'error'
                ? isLight
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                : isLight
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
            }`}
          >
            {formFeedback.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
            )}
            <span>{formFeedback.message}</span>
          </div>
        )}

        {/* ==========================================
            TELA 1: LOGIN POR E-MAIL
        ========================================== */}
        {mode === 'LOGIN' && (
          <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="login-email" className={labelClass}>
                E-mail
              </label>
              <div className="relative">
                <Mail
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.loginEmail
                      ? 'text-rose-500'
                      : focusedField === 'login-email'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('login-email')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    clearFieldError('loginEmail');
                  }}
                  placeholder="seu@email.com"
                  aria-invalid={Boolean(fieldErrors.loginEmail)}
                  aria-describedby={fieldErrors.loginEmail ? 'login-email-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.loginEmail), 'login-email')}
                />
              </div>
              {fieldErrors.loginEmail && (
                <p id="login-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.loginEmail}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className={`text-xs font-bold ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
                  Senha
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('FORGOT')}
                  className={`text-xs font-bold underline-offset-2 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded ${
                    isLight ? 'text-amber-700 hover:text-amber-800' : 'text-yellow-400 hover:text-yellow-300'
                  }`}
                >
                  Esqueci minha senha
                </button>
              </div>
              <div className="relative">
                <Lock
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.loginPassword
                      ? 'text-rose-500'
                      : focusedField === 'login-password'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="login-password"
                  name="password"
                  type={showLoginPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={loginPassword}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('login-password')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    clearFieldError('loginPassword');
                  }}
                  placeholder="Digite sua senha"
                  aria-invalid={Boolean(fieldErrors.loginPassword)}
                  aria-describedby={fieldErrors.loginPassword ? 'login-password-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.loginPassword), 'login-password')}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((v) => !v)}
                  aria-label={showLoginPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={showLoginPassword}
                  className={`p-1.5 rounded-lg absolute right-2.5 top-1/2 -translate-y-1/2 outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.loginPassword && (
                <p id="login-password-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.loginPassword}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label htmlFor="login-remember" className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  id="login-remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-400 text-yellow-500 focus:ring-2 focus:ring-yellow-400 accent-yellow-400"
                />
                <span className={`text-xs font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Lembrar de mim
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
              aria-busy={uiStatus === 'LOADING'}
              className={`w-full py-3 px-4 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-yellow-400 ${
                uiStatus === 'SUCCESS'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-yellow-400 hover:bg-yellow-300 disabled:opacity-65 text-slate-950 shadow-yellow-400/20'
              }`}
            >
              {uiStatus === 'LOADING' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Entrando...</span>
                </>
              ) : uiStatus === 'SUCCESS' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Acesso confirmado!</span>
                </>
              ) : (
                <span>Entrar</span>
              )}
            </button>

            <p className={`text-center text-xs pt-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Ainda não tem uma conta?{' '}
              <button
                type="button"
                onClick={() => switchMode('SIGNUP')}
                className={`font-extrabold underline-offset-2 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded ${
                  isLight ? 'text-amber-700' : 'text-yellow-400'
                }`}
              >
                Cadastre-se gratuitamente
              </button>
            </p>
          </form>
        )}

        {/* ==========================================
            TELA 2: CADASTRO DE USUÁRIO POR E-MAIL
        ========================================== */}
        {mode === 'SIGNUP' && (
          <form onSubmit={handleSignupSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="signup-name" className={labelClass}>
                Nome completo
              </label>
              <div className="relative">
                <Users
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.signupName
                      ? 'text-rose-500'
                      : focusedField === 'signup-name'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={signupName}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('signup-name')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setSignupName(e.target.value);
                    clearFieldError('signupName');
                  }}
                  placeholder="Ex: Rafael Nogueira"
                  aria-invalid={Boolean(fieldErrors.signupName)}
                  aria-describedby={fieldErrors.signupName ? 'signup-name-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.signupName), 'signup-name')}
                />
              </div>
              {fieldErrors.signupName && (
                <p id="signup-name-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.signupName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="signup-email" className={labelClass}>
                E-mail
              </label>
              <div className="relative">
                <Mail
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.signupEmail
                      ? 'text-rose-500'
                      : focusedField === 'signup-email'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={signupEmail}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('signup-email')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setSignupEmail(e.target.value);
                    clearFieldError('signupEmail');
                  }}
                  placeholder="seu@email.com"
                  aria-invalid={Boolean(fieldErrors.signupEmail)}
                  aria-describedby={fieldErrors.signupEmail ? 'signup-email-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.signupEmail), 'signup-email')}
                />
              </div>
              {fieldErrors.signupEmail && (
                <p id="signup-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.signupEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="signup-password" className={labelClass}>
                Senha
              </label>
              <div className="relative">
                <Lock
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.signupPassword
                      ? 'text-rose-500'
                      : focusedField === 'signup-password'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-password"
                  name="password"
                  type={showSignupPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={signupPassword}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('signup-password')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setSignupPassword(e.target.value);
                    clearFieldError('signupPassword');
                  }}
                  placeholder="Mínimo de 8 caracteres"
                  aria-invalid={Boolean(fieldErrors.signupPassword)}
                  aria-describedby="signup-password-strength signup-password-error"
                  className={inputBaseClass(Boolean(fieldErrors.signupPassword), 'signup-password')}
                />
                <button
                  type="button"
                  onClick={() => setShowSignupPassword((v) => !v)}
                  aria-label={showSignupPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={showSignupPassword}
                  className={`p-1.5 rounded-lg absolute right-2.5 top-1/2 -translate-y-1/2 outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.signupPassword && (
                <p id="signup-password-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.signupPassword}
                </p>
              )}

              {/* Indicador Visual de Força da Senha (4 barras + checklist) */}
              <div id="signup-password-strength" className="mt-2.5 space-y-1.5" aria-live="polite">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={isLight ? 'text-slate-500 font-medium' : 'text-slate-400 font-medium'}>
                    Força da senha:
                  </span>
                  <span className={`font-bold ${pwdStrength.textColor}`}>
                    {pwdStrength.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5" role="progressbar" aria-valuenow={pwdStrength.score} aria-valuemin={0} aria-valuemax={4}>
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        pwdStrength.score >= bar
                          ? pwdStrength.color
                          : isLight
                          ? 'bg-slate-200'
                          : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-0.5 text-[11px]">
                  {[
                    { ok: pwdStrength.checks.minLength, label: '8+ caracteres' },
                    { ok: pwdStrength.checks.mixedCase, label: 'Maiúscula e minúscula' },
                    { ok: pwdStrength.checks.hasNumber, label: 'Pelo menos 1 número' },
                    { ok: pwdStrength.checks.hasSpecial, label: 'Caractere especial' }
                  ].map((item) => (
                    <span
                      key={item.label}
                      className={`flex items-center gap-1 ${
                        item.ok
                          ? isLight ? 'text-emerald-700 font-semibold' : 'text-emerald-400 font-semibold'
                          : isLight ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      <span>{item.ok ? '✓' : '○'}</span>
                      <span>{item.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="signup-confirm" className={labelClass}>
                Confirmar senha
              </label>
              <div className="relative">
                <Lock
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                    fieldErrors.signupConfirm
                      ? 'text-rose-500'
                      : signupConfirm && signupConfirm === signupPassword
                      ? 'text-emerald-500'
                      : focusedField === 'signup-confirm'
                      ? 'text-amber-500'
                      : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-confirm"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={signupConfirm}
                  disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
                  onFocus={() => setFocusedField('signup-confirm')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setSignupConfirm(e.target.value);
                    clearFieldError('signupConfirm');
                  }}
                  placeholder="Repita a senha criada"
                  aria-invalid={Boolean(fieldErrors.signupConfirm)}
                  aria-describedby={fieldErrors.signupConfirm ? 'signup-confirm-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.signupConfirm), 'signup-confirm')}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'}
                  aria-pressed={showConfirmPassword}
                  className={`p-1.5 rounded-lg absolute right-2.5 top-1/2 -translate-y-1/2 outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.signupConfirm && (
                <p id="signup-confirm-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.signupConfirm}
                </p>
              )}
              {!fieldErrors.signupConfirm && signupConfirm.length > 0 && signupConfirm === signupPassword && (
                <p className={`mt-1 text-[11px] font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                  ✓ As senhas coincidem perfeitamente.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="signup-terms" className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  id="signup-terms"
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => {
                    setAcceptTerms(e.target.checked);
                    clearFieldError('acceptTerms');
                  }}
                  aria-invalid={Boolean(fieldErrors.acceptTerms)}
                  aria-describedby={fieldErrors.acceptTerms ? 'signup-terms-error' : undefined}
                  className="w-4 h-4 mt-0.5 rounded border-slate-400 text-yellow-500 focus:ring-2 focus:ring-yellow-400 accent-yellow-400 shrink-0"
                />
                <span className={`text-xs leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Li e aceito os{' '}
                  <button
                    type="button"
                    onClick={(ev) => { ev.preventDefault(); setLegalModal('TERMS'); }}
                    className={`font-bold underline underline-offset-2 ${isLight ? 'text-amber-700' : 'text-yellow-400'}`}
                  >
                    Termos de Uso
                  </button>{' '}
                  e a{' '}
                  <button
                    type="button"
                    onClick={(ev) => { ev.preventDefault(); setLegalModal('PRIVACY'); }}
                    className={`font-bold underline underline-offset-2 ${isLight ? 'text-amber-700' : 'text-yellow-400'}`}
                  >
                    Política de Privacidade
                  </button>.
                </span>
              </label>
              {fieldErrors.acceptTerms && (
                <p id="signup-terms-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.acceptTerms}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={uiStatus === 'LOADING' || uiStatus === 'SUCCESS'}
              aria-busy={uiStatus === 'LOADING'}
              className={`w-full py-3 px-4 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-yellow-400 ${
                uiStatus === 'SUCCESS'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-yellow-400 hover:bg-yellow-300 disabled:opacity-65 text-slate-950 shadow-yellow-400/20'
              }`}
            >
              {uiStatus === 'LOADING' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Criando conta...</span>
                </>
              ) : uiStatus === 'SUCCESS' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Conta criada!</span>
                </>
              ) : (
                <span>Criar conta</span>
              )}
            </button>

            <p className={`text-center text-xs pt-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Já possui uma conta?{' '}
              <button
                type="button"
                onClick={() => switchMode('LOGIN')}
                className={`font-extrabold underline-offset-2 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded ${
                  isLight ? 'text-amber-700' : 'text-yellow-400'
                }`}
              >
                Voltar para o Login
              </button>
            </p>
          </form>
        )}

        {/* ==========================================
            TELA 4: AGUARDANDO APROVAÇÃO DO ADMINISTRADOR (FEATURE 013)
        ========================================== */}
        {mode === 'PENDING_APPROVAL' && pendingApproval && (
          <div className="space-y-4">
            <div className={`rounded-2xl p-4 border ${
              isLight
                ? 'bg-amber-50 border-amber-300 text-slate-900'
                : 'bg-amber-500/10 border-amber-500/40 text-slate-100'
            }`}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 block">
                    Controle de Acesso Preventivo
                  </span>
                  <h2 className="text-base font-black leading-tight mt-0.5">
                    Pendente de Aprovação do Administrador
                  </h2>
                  <p className={`text-xs mt-1 leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    Uma notificação com links seguros de uso único (<strong>Aprovar</strong> / <strong>Negar</strong>) foi gerada para o Administrador no WhatsApp/SMS <strong>{AUTH_APPROVAL_DEFAULTS.adminPhoneDisplay}</strong> e/ou E-mail.
                  </p>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl p-4 border space-y-2.5 text-xs ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400 font-semibold">Código Rápido:</span>
                <span className="font-mono font-black text-base px-2.5 py-0.5 rounded-lg bg-yellow-400 text-slate-950">
                  {pendingApproval.shortCode}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Usuário:</span>
                <strong className="truncate">{pendingApproval.sessionObj?.displayName} ({pendingApproval.sessionObj?.email})</strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Data/Hora:</span>
                <span className="font-mono">{pendingApproval.attemptedAtBr}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Dispositivo:</span>
                <span className="truncate">{pendingApproval.deviceSummary}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  Expira em:
                </span>
                <span className="font-mono font-black text-sm text-amber-400">
                  {formatCountdownMmSs(countdownSec)}
                </span>
              </div>
            </div>

            {!pendingApproval.isLocalFallback ? (
              <div className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold ${
                isLight ? 'bg-cyan-50 border-cyan-200 text-cyan-800' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
              }`}>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Aguardando liberação automática (verificação a cada 2,5s)...</span>
              </div>
            ) : (
              <div className="bg-slate-950 border border-yellow-500/40 rounded-2xl p-3.5 space-y-2.5 text-xs">
                <p className="text-slate-300 leading-relaxed">
                  <strong>Modo de Contingência Local:</strong> O endpoint remoto Cloud Functions (<code>/api/auth-approval</code>) ainda não está ativo no servidor. Você pode enviar a solicitação agora ao WhatsApp <strong>{AUTH_APPROVAL_DEFAULTS.adminPhoneDisplay}</strong>:
                </p>
                <a
                  href={`https://wa.me/5511947152652?text=${encodeURIComponent(`🔐 HYROX Periodização - Solicitação de Acesso (${pendingApproval.shortCode})\nAtleta: ${pendingApproval.sessionObj?.displayName}\nE-mail: ${pendingApproval.sessionObj?.email}\nDispositivo: ${pendingApproval.deviceSummary}\nHorário: ${pendingApproval.attemptedAtBr}\n\nResponda: APROVAR ${pendingApproval.shortCode} ou NEGAR ${pendingApproval.shortCode}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Enviar Pedido ao WhatsApp (11) 94715-2652</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const fallbackTrust = `local-trust-${Date.now()}`;
                    saveTrustedSessionToken(pendingApproval.sessionObj.uid, fallbackTrust);
                    const s = { ...pendingApproval.sessionObj, approvalStatus: 'LOCAL_ADMIN_UNLOCKED' };
                    saveStoredAuthSession(s, pendingApproval.rememberMe);
                    setPendingApproval(null);
                    setUiStatus('SUCCESS');
                    onAuthenticated(s, { isNewSignup: false, rememberMe: pendingApproval.rememberMe });
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-yellow-400/40 font-bold transition-all"
                >
                  Confirmar Liberação neste Dispositivo (Sessão Confiável)
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                disabled={resendCooldownSec > 0}
                onClick={async () => {
                  if (pendingApproval.isLocalFallback) {
                    setResendCooldownSec(60);
                    return;
                  }
                  try {
                    const ap = await safeFetchApprovalApi('/api/auth-approval/request', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        idToken: pendingApproval.sessionObj?.idToken,
                        deviceSummary: pendingApproval.deviceSummary
                      })
                    });
                    if (ap.data?.requestId) {
                      setPendingApproval((prev) => prev ? ({
                        ...prev,
                        requestId: ap.data.requestId,
                        shortCode: ap.data.shortCode || prev.shortCode,
                        resendAvailableAt: ap.data.resendAvailableAt || new Date(Date.now() + 60000).toISOString()
                      }) : prev);
                      setResendCooldownSec(60);
                    }
                  } catch (_e) {}
                }}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs border transition-all disabled:opacity-50 ${
                  isLight
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                }`}
              >
                {resendCooldownSec > 0 ? `Reenviar em ${resendCooldownSec}s` : 'Reenviar Notificação'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!pendingApproval.isLocalFallback && pendingApproval.requestId) {
                    try {
                      await fetch(`/api/auth-approval/cancel/${encodeURIComponent(pendingApproval.requestId)}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ idToken: pendingApproval.sessionObj?.idToken })
                      });
                    } catch (_e) {}
                  }
                  setPendingApproval(null);
                  setMode('LOGIN');
                  setUiStatus('IDLE');
                }}
                className="py-2.5 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/40 font-bold text-xs transition-all"
              >
                Cancelar e Voltar
              </button>
            </div>
          </div>
        )}

        {/* ==========================================
            TELA 3: RECUPERAÇÃO DE SENHA ("ESQUECI MINHA SENHA")
        ========================================== */}
        {mode === 'FORGOT' && (
          <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="forgot-email" className={labelClass}>
                E-mail cadastrado
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  id="forgot-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={forgotEmail}
                  disabled={uiStatus === 'LOADING'}
                  onFocus={() => setFocusedField('forgot-email')}
                  onBlur={() => setFocusedField('')}
                  onChange={(e) => {
                    setForgotEmail(e.target.value);
                    clearFieldError('forgotEmail');
                  }}
                  placeholder="seu@email.com"
                  aria-invalid={Boolean(fieldErrors.forgotEmail)}
                  aria-describedby={fieldErrors.forgotEmail ? 'forgot-email-error' : undefined}
                  className={inputBaseClass(Boolean(fieldErrors.forgotEmail), 'forgot-email')}
                />
              </div>
              {fieldErrors.forgotEmail && (
                <p id="forgot-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-500">
                  {fieldErrors.forgotEmail}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={uiStatus === 'LOADING'}
              aria-busy={uiStatus === 'LOADING'}
              className="w-full py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-65 text-slate-950 font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-yellow-400/20 outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              {uiStatus === 'LOADING' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enviando instruções...</span>
                </>
              ) : (
                <span>Enviar link de redefinição</span>
              )}
            </button>

            <p className="text-center text-xs pt-2">
              <button
                type="button"
                onClick={() => switchMode('LOGIN')}
                className={`font-extrabold underline-offset-2 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded ${
                  isLight ? 'text-amber-700' : 'text-yellow-400'
                }`}
              >
                ← Voltar para a tela de Login
              </button>
            </p>
          </form>
        )}

        {/* Rodapé discreto para uso offline rápido no ginásio */}
        {onContinueGuest && (
          <div className={`mt-6 pt-4 border-t text-center ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
            <button
              type="button"
              onClick={onContinueGuest}
              className={`text-[11px] font-semibold underline-offset-2 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded ${
                isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sem internet na academia? Acessar painel em Modo Local Offline →
            </button>
          </div>
        )}
      </div>

      {/* Modal Acessível de Termos de Uso & Política de Privacidade */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className={`max-w-lg w-full rounded-2xl p-6 border shadow-2xl space-y-4 ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-900 border-slate-700 text-slate-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-700/40 pb-3">
              <h3 id="legal-modal-title" className="text-base font-black uppercase">
                {legalModal === 'TERMS' ? 'Termos de Uso • HYROX Periodização' : 'Política de Privacidade (LGPD)'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fechar janela"
                className="p-1.5 rounded-lg bg-slate-800/20 hover:bg-slate-800/40"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs leading-relaxed space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {legalModal === 'TERMS' ? (
                <>
                  <p>1. O <strong>HYROX Periodização</strong> é uma plataforma técnica de planejamento, controle de carga interna (sRPE), zonas de corrida e análise tática 80/20 para atletas e treinadores.</p>
                  <p>2. As prescrições físicas exigem aptidão clínica prévia e acompanhamento profissional de Educação Física (CREF).</p>
                  <p>3. Sua conta pessoal mantém seus treinos, 1RMs e fichas sincronizados entre computador e smartphone.</p>
                </>
              ) : (
                <>
                  <p>1. Coletamos exclusivamente seu nome, endereço de e-mail (autenticado com criptografia pelo Google Firebase Authentication) e os registros esportivos de treino inseridos na plataforma.</p>
                  <p>2. Seus dados não são compartilhados nem comercializados com terceiros e são utilizados unicamente para sincronizar seu progresso entre dispositivos Web e Mobile.</p>
                  <p>3. Você pode exportar seus dados em formato <code>.JSON</code> a qualquer momento.</p>
                </>
              )}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setAcceptTerms(true);
                  clearFieldError('acceptTerms');
                  setLegalModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs"
              >
                Li e Aceito
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// EXERCÍCIOS DE FORÇA BASE & 1RM PADRÃO
// ==========================================

const STRENGTH_EXERCISES = {
  backSquat: { id: 'backSquat', name: 'Back Squat', unit: 'kg', default1RM: 130, note: '1RM da Barra (Costas)' },
  frontSquat: { id: 'frontSquat', name: 'Front Squat', unit: 'kg', default1RM: 100, note: '1RM da Barra (Frente)' },
  rdl: { id: 'rdl', name: 'Romanian Deadlift (RDL)', unit: 'kg', default1RM: 140, note: '1RM da Barra' },
  trapBarDeadlift: { id: 'trapBarDeadlift', name: 'Trap Bar Deadlift', unit: 'kg', default1RM: 160, note: '1RM Total' },
  bulgarianSplitSquat: { id: 'bulgarianSplitSquat', name: 'Bulgarian Split Squat', unit: 'kg', default1RM: 60, note: 'Carga Total (Barra/Halteres)' },
  barbellWalkingLunges: { id: 'barbellWalkingLunges', name: 'Heavy Barbell Walking Lunges', unit: 'kg', default1RM: 70, note: '1RM da Barra' },
  gobletSquat: { id: 'gobletSquat', name: 'Goblet Squat (Kettlebell/Halter)', unit: 'kg', default1RM: 40, note: '1RM do Halter/KB' },
  dbPushPress: { id: 'dbPushPress', name: 'Push Press com Halteres', unit: 'kg', default1RM: 24, note: '1RM por Halter (Cada Mão)' },
  bentOverRow: { id: 'bentOverRow', name: 'Remada Curvada', unit: 'kg', default1RM: 80, note: '1RM da Barra' }
};

// ==========================================
// DADOS EXTRAÍDOS FIELMENTE DO DOCUMENTO PDF
// ==========================================

const DIVISIONS = {
  WOMEN_OPEN: {
    id: 'WOMEN_OPEN',
    name: 'Women Open (Base)',
    sledPush: 102,
    sledPull: 78,
    farmersCarry: 16, // 2x 16kg
    sandbagLunges: 10,
    wallBallsWeight: 4,
    wallBallsTarget: '2,70 m'
  },
  MEN_OPEN: {
    id: 'MEN_OPEN',
    name: 'Men Open',
    sledPush: 152,
    sledPull: 103,
    farmersCarry: 24, // 2x 24kg
    sandbagLunges: 20,
    wallBallsWeight: 6,
    wallBallsTarget: '3,00 m'
  },
  WOMEN_PRO: {
    id: 'WOMEN_PRO',
    name: 'Women Pro',
    sledPush: 152,
    sledPull: 103,
    farmersCarry: 24, // 2x 24kg
    sandbagLunges: 20,
    wallBallsWeight: 6,
    wallBallsTarget: '2,70 m'
  },
  MEN_PRO: {
    id: 'MEN_PRO',
    name: 'Men Pro (Topo)',
    sledPush: 202,
    sledPull: 153,
    farmersCarry: 32, // 2x 32kg
    sandbagLunges: 30,
    wallBallsWeight: 9,
    wallBallsTarget: '3,00 m'
  }
};

const CANONICAL_MICROCYCLES_26D = [
  {
    id: 1,
    title: 'Microciclo 1: Calibração de Ritmo e Choque de Especificidade',
    dates: '10/11 a 15/11 (6 dias)',
    volumeRel: 85,
    intensitySpec: 85,
    focus: 'Adaptação inicial às transições e validação das cargas oficiais da divisão. Estabelecer baselines de ritmo.',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 2,
    title: 'Microciclo 2: Pico de Sobrecarga e Tolerância Máxima ao Lactato',
    dates: '16/11 a 22/11 (7 dias)',
    volumeRel: 100,
    intensitySpec: 95,
    focus: 'Maior acumulação de fadiga central e periférica; sobrecarga nos trenós (+10-15%) e simulação a 75% da prova.',
    color: 'from-red-600 to-rose-700'
  },
  {
    id: 3,
    title: 'Microciclo 3: Especificidade Crítica, Transições e Pré-Polimento',
    dates: '23/11 a 29/11 (7 dias)',
    volumeRel: 75,
    intensitySpec: 100,
    focus: 'Corte de 25% do volume (sobretudo excêntrico); foco cirúrgico na velocidade de transição na Roxzone.',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 4,
    title: 'Microciclo 4: Tapering, Supercompensação e Simulado Oficial',
    dates: '30/11 a 05/12 (6 dias)',
    volumeRel: 45,
    intensitySpec: 90,
    focus: 'Corte de 55% do volume; dissipação total da fadiga muscular e manutenção da tensão neural até sábado.',
    color: 'from-emerald-500 to-teal-600'
  }
];

const CANONICAL_WORKOUT_DAYS_26D = [
  // MICROCICLO 1
  {
    dayNum: 1,
    date: '10/11',
    weekday: 'Terça-feira',
    microcycle: 1,
    type: 'Força Específica & Trenós (Strength Floor)',
    category: 'STRENGTH',
    loadIndex: 8,
    durationMin: 60,
    volumeDesc: '60 min (300 m trenós/carries acumulados)',
    targetZone: 'Força / Alático-Glicolítico',
    targetRPE: '16-17 (Borg) | Cargas 100% RW',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '10 min mobilidade de quadril/tornozelo + ativação glútea.' },
      { 
        name: 'Força Base', 
        details: 'Back Squat ou Front Squat 4 x 8 reps (descanso 2 min) + Romanian Deadlift (RDL) 4 x 10 reps.',
        strengthPrescriptions: [
          { exId: 'backSquat', name: 'Back Squat (Barra Costas)', defaultPct: 0.775, sets: '4 x 8 reps (Opção A)', targetRIR: 'RIR 2 (Piso de Força)' },
          { exId: 'frontSquat', name: 'Front Squat (Barra Frente - 70% do Back Squat)', defaultPct: 0.70, sets: '4 x 8 reps (Opção B - Tronco Vertical)', targetRIR: 'RIR 2 (70% do 1RM Back Squat)' },
          { exId: 'rdl', name: 'Romanian Deadlift (RDL)', defaultPct: 0.725, sets: '4 x 10 reps', targetRIR: 'RIR 2 (Controle Excêntrico)' }
        ]
      },
      { name: 'Especificidade de Trenós (4 Rounds)', details: '25 m Sled Push (100% RW) + 25 m Sled Pull (100% RW) + 100 m Farmer\'s Carry (100% RW). Descanso de 2 min entre rounds.', usesRW: ['sledPush', 'sledPull', 'farmersCarry'], overload: 1.0 }
    ],
    coachTip: 'A ausência de um "piso de força" (strength floor) impõe penalizações severas. Mantenha um ângulo corporal baixo no Sled Push e evite paradas intermediárias.'
  },
  {
    dayNum: 2,
    date: '11/11',
    weekday: 'Quarta-feira',
    microcycle: 1,
    type: 'Base Aeróbica (Zona 2) & Mobilidade',
    category: 'AEROBIC',
    loadIndex: 3,
    durationMin: 60,
    volumeDesc: '60 min (~7 a 9 km de corrida)',
    targetZone: 'Zona 2 (70-75% FCmáx)',
    targetRPE: '11-12 (Borg)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Corrida Contínua', details: '45 minutos em terreno plano a ritmo estritamente conversacional (Zona 2).' },
      { name: 'Trabalho Complementar', details: '15 min de liberação miofascial (foam rolling) e mobilidade torácica e flexores do quadril.' }
    ],
    coachTip: 'Ponte regenerativa obrigatória. O trabalho conversacional sem picos de esforço promove a capilarização e acelera a remoção de subprodutos metabólicos para quinta-feira.'
  },
  {
    dayNum: 3,
    date: '12/11',
    weekday: 'Quinta-feira',
    microcycle: 1,
    type: 'Compromised Running (Transições Base)',
    category: 'COMPROMISED',
    loadIndex: 9,
    durationMin: 65,
    volumeDesc: '65 min (5,5 km corrida + 5 estações)',
    targetZone: 'Zona 4 (85-90% FCmáx)',
    targetRPE: '16-17 (Borg)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '1,5 km trote leve + educativos de corrida.' },
      { name: 'Bloco Principal (5 Rounds)', details: '800 m de corrida ao ritmo alvo de prova (Goal Race Pace - GRP) imediatamente seguido de uma estação por round:\n• Round 1: 500 m SkiErg\n• Round 2: 20 m Burpee Broad Jumps\n• Round 3: 500 m Row\n• Round 4: 40 m Sandbag Lunges (100% RW)\n• Round 5: 30 Wall Balls (100% RW)', usesRW: ['sandbagLunges', 'wallBalls'], overload: 1.0 },
      { name: 'Recuperação', details: '90 segundos de trote/caminhada ativa entre rounds.' }
    ],
    coachTip: 'Na corrida sob fadiga, combata o encurtamento excessivo da passada e o overstriding. Foque na extensão do quadril e reciclagem de lactato nos primeiros 200m.'
  },
  {
    dayNum: 4,
    date: '13/11',
    weekday: 'Sexta-feira',
    microcycle: 1,
    type: 'Limiar em Ergômetros & Resistência de Ombros',
    category: 'ERG_CAPACITY',
    loadIndex: 6,
    durationMin: 50,
    volumeDesc: '50 min (~1.800 m acumulados nos ergs + 90 WB)',
    targetZone: 'Zona 3-4 (82-88% FCmáx)',
    targetRPE: '15 (Borg)',
    nutritionType: 'MODERATE',
    blocks: [
      { name: 'Condicionamento Sem Impacto (EMOM 24 min - 6 Rounds)', details: '• Minuto 1: 12-15 cal SkiErg\n• Minuto 2: 15 Wall Balls (foco na cadência e respiração)\n• Minuto 3: 12-15 cal Row\n• Minuto 4: Descanso ativo.', usesRW: ['wallBalls'], overload: 1.0 },
      { name: 'Estabilidade do Core', details: '3 séries de Plank Pull-Throughs (20 reps) + Hollow Body Rocks (45 s).' }
    ],
    coachTip: 'Mantém o estímulo metabólico aeróbico elevado enquanto retira carga de impacto excêntrico dos tornozelos e joelhos antes da simulação de sábado.'
  },
  {
    dayNum: 5,
    date: '14/11',
    weekday: 'Sábado',
    microcycle: 1,
    type: 'Simulação Parcial Estruturada (Half-Sim Modificado)',
    category: 'SIMULATION',
    loadIndex: 9,
    durationMin: 65,
    volumeDesc: '55 a 70 min (4 km corrida + 50% de todas as estações)',
    targetZone: 'Zona 4 (88-92% FCmáx)',
    targetRPE: '17-18 (Ritmo de Prova)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Execução Contínua Cronometrada (50% do volume na ordem oficial)', details: '1. 1 km Corrida -> 500 m SkiErg\n2. 1 km Corrida -> 25 m Sled Push (100% RW)\n3. 1 km Corrida -> 25 m Sled Pull (100% RW)\n4. 1 km Corrida -> 40 m Burpee Broad Jumps -> 500 m Row -> 100 m Farmer\'s Carry -> 50 m Sandbag Lunges -> 50 Wall Balls.', usesRW: ['sledPush', 'sledPull', 'farmersCarry', 'sandbagLunges', 'wallBalls'], overload: 1.0 }
    ],
    coachTip: 'Utilize géis isotônicos intra-treino (30 a 45g carbo/hora). Pratique o protocolo dos 3 passos ao sair de cada estação.'
  },
  {
    dayNum: 6,
    date: '15/11',
    weekday: 'Domingo',
    microcycle: 1,
    type: 'Descanso Absoluto',
    category: 'REST',
    loadIndex: 0,
    durationMin: 0,
    volumeDesc: '0 min (Repouso Total)',
    targetZone: 'Repouso',
    targetRPE: '6 (Repouso)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Protocolo de Restauração', details: 'Recuperação passiva completa do sistema nervoso central, hidratação (3 a 4 L de água + eletrólitos) e sono reparador (8+ horas).' }
    ],
    coachTip: 'O descanso de domingo é inegociável para permitir o reequilíbrio hormonal e a reparação miofibrilar antes da corrida fresca de segunda-feira.'
  },

  // MICROCICLO 2
  {
    dayNum: 7,
    date: '16/11',
    weekday: 'Segunda-feira',
    microcycle: 2,
    type: 'Intervalos de VO2máx e Limiar (Corrida Fresca)',
    category: 'SPEED',
    loadIndex: 8,
    durationMin: 60,
    volumeDesc: '60 min (9 km de volume total de corrida)',
    targetZone: 'Zona 4-5 (90-95% FCmáx)',
    targetRPE: '17-18 (Borg)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '2 km em Zona 1-2 + educativos de técnica de corrida.' },
      { name: 'Série Principal (6 x 1.000 m)', details: 'Em pista ou esteira com 90 segundos de recuperação em trote leve entre repetições:\n• Primeiros 4 intervalos: 5 a 8 segundos/km mais rápidos que o ritmo alvo do HYROX.\n• Últimos 2 intervalos: cravados ao ritmo de 10 km.' },
      { name: 'Retorno à Calma', details: '1 km trote regenerativo.' }
    ],
    coachTip: 'Aproveite a frescura do SNC pós-descanso para desenvolver velocidade pura e potência aeróbica (VO2máx tem correlação de r = -0,71 com o tempo final).'
  },
  {
    dayNum: 8,
    date: '17/11',
    weekday: 'Terça-feira',
    microcycle: 2,
    type: 'Sobrecarga de Trenós & Força Unilateral',
    category: 'STRENGTH',
    loadIndex: 8,
    durationMin: 70,
    volumeDesc: '70 min (Overload Mecânico)',
    targetZone: 'Sobrecarga Neural e Periférica',
    targetRPE: '18 (Borg) | Trenó +10 a +15% RW',
    nutritionType: 'HIGH',
    blocks: [
      { 
        name: 'Força Unilateral', 
        details: 'Bulgarian Split Squats 4 x 8 por perna + Heavy Barbell Walking Lunges 3 x 16 passadas.',
        strengthPrescriptions: [
          { exId: 'bulgarianSplitSquat', name: 'Bulgarian Split Squat', defaultPct: 0.775, sets: '4 x 8 / perna', targetRIR: 'RIR 1-2 (Estabilidade Unilateral)' },
          { exId: 'barbellWalkingLunges', name: 'Heavy Barbell Walking Lunges', defaultPct: 0.725, sets: '3 x 16 passadas', targetRIR: 'Sobrecarga Específica p/ Sandbag' }
        ]
      },
      { name: 'Sobrecarga de Trenós (Overload - 5 Rounds)', details: '25 m Sled Push (com +10% a +15% ACIMA do peso oficial de prova) + 25 m Sled Pull (peso oficial 100% RW, focando na velocidade de transição na caixa), com 90 s de descanso entre séries.', usesRW: ['sledPush', 'sledPull'], overload: 1.125 },
      { name: 'Preensão Isométrica', details: '3 x 100 m Farmer\'s Carry pesado sem soltar os kettlebells no chão.', usesRW: ['farmersCarry'], overload: 1.0 }
    ],
    coachTip: 'Treinar o Sled Push acima do peso de prova faz com que a carga oficial no dia 5 de dezembro pareça mecanicamente mais leve, protegendo suas pernas.'
  },
  {
    dayNum: 9,
    date: '18/11',
    weekday: 'Quarta-feira',
    microcycle: 2,
    type: 'Corrida Aeróbica Regenerativa (Zona 2)',
    category: 'AEROBIC',
    loadIndex: 3,
    durationMin: 65,
    volumeDesc: '65 min (~8 a 10 km de corrida)',
    targetZone: 'Zona 2 (<75% FCmáx)',
    targetRPE: '11-12 (Borg)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Corrida Contínua', details: '50 minutos suaves em superfície macia ou esteira, mantendo a cadência controlada para reduzir forças de frenagem.' },
      { name: 'Mobilidade', details: '15 min de alongamento dinâmico da cadeia posterior e tornozelos.' }
    ],
    coachTip: 'Não ceda à tentação de acelerar. Hoje o foco é depuração ativa e preparação para o treino severo de corrida comprometida de amanhã.'
  },
  {
    dayNum: 10,
    date: '19/11',
    weekday: 'Quinta-feira',
    microcycle: 2,
    type: 'Compromised Running Severo (Foco Membros Inferiores)',
    category: 'COMPROMISED',
    loadIndex: 9,
    durationMin: 70,
    volumeDesc: '70 min (5,5 km corrida + 200 m Carry + 200 m Lunges)',
    targetZone: 'Zona 4-5 (88-94% FCmáx)',
    targetRPE: '18 (Borg)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '1,5 km trote leve.' },
      { name: 'Circuito de Interferência Direta (4 Rounds Contínuas)', details: '• 400 m Corrida ao ritmo de prova\n• 50 m Farmer\'s Carry (100% RW)\n• 50 m Sandbag Lunges (100% RW, em blocos de 10 passadas com 2 respirações no topo)\n• 600 m Corrida Imediata ao ritmo de prova (foco na recuperação da passada nos primeiros 150 m).\n• Descanso: 2 minutos entre rounds.', usesRW: ['farmersCarry', 'sandbagLunges'], overload: 1.0 }
    ],
    coachTip: 'Nos Lunges, mantenha o saco alto nos trapézios (nunca na cervical), puxe os cotovelos para baixo e garanta o toque claro do joelho no solo sem dar passos de ajuste (shuffles).'
  },
  {
    dayNum: 11,
    date: '20/11',
    weekday: 'Sexta-feira',
    microcycle: 2,
    type: 'Capacidade de Ergômetros & Eficiência em Burpees',
    category: 'ERG_CAPACITY',
    loadIndex: 6,
    durationMin: 60,
    volumeDesc: '60 min (6.000 m de ergômetros + 80 m BBJ)',
    targetZone: 'Zona 3-4 (84-88% FCmáx)',
    targetRPE: '15-16 (Borg)',
    nutritionType: 'MODERATE',
    blocks: [
      { name: 'Bloco de Pacing nos Ergômetros (3 Séries)', details: '1.000 m SkiErg ao ritmo exato de prova + 60 s descanso + 1.000 m Row ao ritmo exato de prova + 2 min descanso.' },
      { name: 'Técnica Sob Fadiga (4 Séries)', details: '20 m Burpee Broad Jumps focando na colocação das mãos junto aos pés, base larga ao levantar e salto horizontal controlado (descanso 60 s).' }
    ],
    coachTip: 'SkiErg e Row são estações de controle de ritmo (pacing stations), não de ataque. Nos Burpees, exale no fundo de cada repetição.'
  },
  {
    dayNum: 12,
    date: '21/11',
    weekday: 'Sábado',
    microcycle: 2,
    type: 'Simulação de Pico (75% do Volume Total - Big Brick)',
    category: 'SIMULATION',
    loadIndex: 9,
    durationMin: 75,
    volumeDesc: '65 a 80 min (6 km corrida + 6 estações completas)',
    targetZone: 'Zona 4-5 (90-96% FCmáx)',
    targetRPE: '18-19 (Borg - Ápice do Ciclo)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Sequência Contínua de 6 Estações Completas', details: '1. 1 km Corrida + 1.000 m SkiErg\n2. 1 km Corrida + 50 m Sled Push (100% RW)\n3. 1 km Corrida + 50 m Sled Pull (100% RW)\n4. 1 km Corrida + 80 m Burpee Broad Jumps\n5. 1 km Corrida + 100 m Sandbag Lunges (100% RW)\n6. 1 km Corrida + 100 Wall Balls (100% RW, testando quebra planejada: 25-20-15-15-15-10).\n*(Nota: Omitir Remo e Farmer\'s Carry para limitar a sessão a ~70-75 min a 14 dias do teste)*', usesRW: ['sledPush', 'sledPull', 'sandbagLunges', 'wallBalls'], overload: 1.0 }
    ],
    coachTip: 'Este é o treino mais exigente dos 26 dias! Nos Wall Balls, apoie as mãos na bola contra a parede durante as 5 respirações de pausa — não solte no chão a bola no chão.'
  },
  {
    dayNum: 13,
    date: '22/11',
    weekday: 'Domingo',
    microcycle: 2,
    type: 'Descanso Absoluto',
    category: 'REST',
    loadIndex: 0,
    durationMin: 0,
    volumeDesc: '0 min (Repouso Total)',
    targetZone: 'Repouso',
    targetRPE: '6 (Repouso)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Supercompensação Inicial', details: 'Recuperação total, reposição agressiva de glicogênio muscular e sono profundo. Fim da fase de sobrecarga máxima.' }
    ],
    coachTip: 'A partir de amanhã entramos na janela de 14 dias de redução progressiva de fadiga (pré-polimento).'
  },

  // MICROCICLO 3
  {
    dayNum: 14,
    date: '23/11',
    weekday: 'Segunda-feira',
    microcycle: 3,
    type: 'Ritmo de Prova & Controle de Limiar',
    category: 'SPEED',
    loadIndex: 7,
    durationMin: 50,
    volumeDesc: '50 min (7,5 km totais)',
    targetZone: 'Zona 4 (86-90% FCmáx)',
    targetRPE: '15-16 (Borg)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '1,5 km trote leve.' },
      { name: 'Calibração de Pace (5 x 1.000 m)', details: 'Cravados no ritmo alvo de prova (Goal Race Pace), com apenas 60 segundos de trote na Roxzone simulada entre séries para consolidar a percepção cinestésica do ritmo.' },
      { name: 'Retorno à Calma', details: '1 km trote leve.' }
    ],
    coachTip: 'Os atletas Top 10% mantêm as corridas intermédias (Corrida 3 à 7) dentro de uma margem estreita de apenas 10 segundos de variação.'
  },
  {
    dayNum: 15,
    date: '24/11',
    weekday: 'Terça-feira',
    microcycle: 3,
    type: 'Manutenção Neural de Força (Corte de Volume Excêntrico)',
    category: 'STRENGTH',
    loadIndex: 6,
    durationMin: 45,
    volumeDesc: '45 min (Alta tensão neural, baixa fadiga)',
    targetZone: 'Potência / Alático',
    targetRPE: '14-15 (Borg)',
    nutritionType: 'MODERATE',
    blocks: [
      { 
        name: 'Força Neural (Baixas Repetições, Sem Falha)', 
        details: 'Trap Bar Deadlift ou Back Squat 3 x 5 reps (a 80% 1RM, velocidade concêntrica máxima, 2,5 min descanso).',
        strengthPrescriptions: [
          { exId: 'trapBarDeadlift', name: 'Trap Bar Deadlift', defaultPct: 0.80, sets: '3 x 5 reps', targetRIR: '80% 1RM • Velocidade Concêntrica Máxima' },
          { exId: 'backSquat', name: 'Back Squat (Opção)', defaultPct: 0.80, sets: '3 x 5 reps', targetRIR: '80% 1RM • Sem Falha Muscular' }
        ]
      },
      { name: 'Velocidade nos Trenós (3 Séries)', details: '12,5 m Sled Push (100% RW) + 12,5 m Sled Pull (100% RW), focando na explosão inicial com descanso amplo de 2 min para evitar acidose residual.', usesRW: ['sledPush', 'sledPull'], overload: 1.0 }
    ],
    coachTip: 'Eliminamos o volume excêntrico pesado (como walking lunges longos) para extinguir microlesões estruturais enquanto preservamos o recrutamento de unidades motoras.'
  },
  {
    dayNum: 16,
    date: '25/11',
    weekday: 'Quarta-feira',
    microcycle: 3,
    type: 'Rodagem Aeróbica Curta & Mobilidade',
    category: 'AEROBIC',
    loadIndex: 3,
    durationMin: 50,
    volumeDesc: '50 min (~5 a 6 km)',
    targetZone: 'Zona 1-2 (<72% FCmáx)',
    targetRPE: '11 (Borg)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Corrida Zona 2', details: '35 minutos fáceis e fluidos.' },
      { name: 'Liberação e Articulações', details: '15 minutos focados na dorsiflexão do tornozelo, extensão do quadril e abertura peitoral/ombros.' }
    ],
    coachTip: 'A rigidez articular elástica do tornozelo (RSI) depende de tendões recuperados e boa amplitude de dorsiflexão.'
  },
  {
    dayNum: 17,
    date: '26/11',
    weekday: 'Quinta-feira',
    microcycle: 3,
    type: 'Bricks de Transição Rápida (Roxzone Mastery)',
    category: 'COMPROMISED',
    loadIndex: 8,
    durationMin: 55,
    volumeDesc: '55 min (6,6 km corrida + 4 estações curtas)',
    targetZone: 'Zona 4 (88-90% FCmáx)',
    targetRPE: '16-17 (Borg)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Aquecimento', details: '1 km leve.' },
      { name: 'Transições de Alta Precisão (4 Rounds)', details: '1.000 m Corrida a ritmo de prova -> Transição máxima de 15 segundos -> Estação curta:\n• Round 1: 150 m Farmer\'s Carry\n• Round 2: 30 Sandbag Lunges\n• Round 3: 20 Burpee Broad Jumps\n• Round 4: 40 Wall Balls\n-> Saída imediata em trote de 400 m no limiar para treinar o ajuste respiratório nos primeiros 10 metros pós-estação (2 min descanso entre rounds).', usesRW: ['farmersCarry', 'sandbagLunges', 'wallBalls'], overload: 1.0 }
    ],
    coachTip: 'A Roxzone separa os 10% mais rápidos (5m21s) dos 10% mais lentos (11m25s). Nunca trate a saída da estação como zona de descanso passivo!'
  },
  {
    dayNum: 18,
    date: '27/11',
    weekday: 'Sexta-feira',
    microcycle: 3,
    type: 'Polimento de Ergômetros & Cadência',
    category: 'ERG_CAPACITY',
    loadIndex: 5,
    durationMin: 45,
    volumeDesc: '45 min (Economia Mecânica)',
    targetZone: 'Zona 2-3 (75-82% FCmáx)',
    targetRPE: '13-14 (Borg)',
    nutritionType: 'MODERATE',
    blocks: [
      { name: 'Rotação Multi-Ergômetro (3 Rounds Contínuas)', details: '5 min Bike fácil + 500 m SkiErg a ritmo de prova + 5 min Row fácil + 500 m Row a ritmo de prova.' },
      { name: 'Ativação de Wall Balls', details: '3 x 20 repetições perfeitas, recebendo a bola no fundo do agachamento para aproveitar o ciclo alongamento-encurtamento.', usesRW: ['wallBalls'], overload: 1.0 }
    ],
    coachTip: 'No Remo, estabilize numa cadência económica de 24 a 28 s/m. Nos Wall Balls, garanta a dobra do quadril abaixo da linha do joelho para zero no-reps.'
  },
  {
    dayNum: 19,
    date: '28/11',
    weekday: 'Sábado',
    microcycle: 3,
    type: 'Último Ensaio de Ritmo (35% do Volume - Sharpener)',
    category: 'SIMULATION',
    loadIndex: 7,
    durationMin: 42,
    volumeDesc: '40 a 45 min (3 km corrida + estações fracionadas)',
    targetZone: 'Zona 4 (88% FCmáx)',
    targetRPE: '16 (Terminar com reserva)',
    nutritionType: 'HIGH',
    blocks: [
      { name: 'Ensaio Rápido a 7 Dias do Simulado (3 Rounds Contínuas)', details: '1.000 m Corrida a ritmo exato do Simulado seguido de estação combinada:\n• Round 1: 500 m SkiErg + 25 m Sled Push (100% RW)\n• Round 2: 500 m Row + 100 m Farmer\'s Carry (100% RW)\n• Round 3: 40 m Sandbag Lunges (100% RW) + 40 Wall Balls (100% RW).\n*(Importante: Terminar com reserva, sem ir à falha muscular)*', usesRW: ['sledPush', 'farmersCarry', 'sandbagLunges', 'wallBalls'], overload: 1.0 }
    ],
    coachTip: 'Estamos a 7 dias do simulado. O objetivo hoje é sentir o ritmo de prova fácil e controlado, sem esgotar as reservas.'
  },
  {
    dayNum: 20,
    date: '29/11',
    weekday: 'Domingo',
    microcycle: 3,
    type: 'Descanso Absoluto',
    category: 'REST',
    loadIndex: 0,
    durationMin: 0,
    volumeDesc: '0 min (Repouso Total)',
    targetZone: 'Repouso',
    targetRPE: '6 (Repouso)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Início da Semana de Tapering', details: 'Repouso total, início da otimização das reservas de glicogênio e sono reparador.' }
    ],
    coachTip: 'A partir de amanhã o volume cai 55% face ao pico. Qualquer tentativa de compensar treinos agora só gerará DOMS e fadiga residual.'
  },

  // MICROCICLO 4
  {
    dayNum: 21,
    date: '30/11',
    weekday: 'Segunda-feira',
    microcycle: 4,
    type: 'Manutenção Funcional & Aeróbico Leve',
    category: 'STRENGTH',
    loadIndex: 4,
    durationMin: 45,
    volumeDesc: '45 min (Sinalização Neural sem DOMS)',
    targetZone: 'Zona 2',
    targetRPE: '12-13 (Borg)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Mobilidade e Ativação', details: '15 min de fluxo articular.' },
      { 
        name: 'Força Leve (70% da carga habitual, zero falha)', 
        details: 'Goblet Squat 3 x 8 + Push Press com halteres 3 x 8 + Remada curvada 3 x 8 para sinalização neural sem induzir dor muscular tardia.',
        strengthPrescriptions: [
          { exId: 'gobletSquat', name: 'Goblet Squat', defaultPct: 0.575, sets: '3 x 8 reps', targetRIR: '~55-60% 1RM (Zero DOMS)' },
          { exId: 'dbPushPress', name: 'Push Press com Halteres', defaultPct: 0.575, sets: '3 x 8 reps', targetRIR: '~55-60% 1RM (C/ Halter)' },
          { exId: 'bentOverRow', name: 'Remada Curvada', defaultPct: 0.575, sets: '3 x 8 reps', targetRIR: '~55-60% 1RM (Ativação Dorsal)' }
        ]
      },
      { name: 'Corrida Leve', details: '25 minutos suaves em Zona 2.' }
    ],
    coachTip: 'Último estímulo com pesos livres da periodização. A partir de amanhã, zero carga excêntrica pesada nas pernas.'
  },
  {
    dayNum: 22,
    date: '01/12',
    weekday: 'Terça-feira',
    microcycle: 4,
    type: 'Rotação Suave de Máquinas & Corrida',
    category: 'AEROBIC',
    loadIndex: 3,
    durationMin: 40,
    volumeDesc: '40 min (Fluxo Sanguíneo sem Lactato)',
    targetZone: 'Zona 1-2 (<72% FCmáx)',
    targetRPE: '11 (Borg)',
    nutritionType: 'LOW',
    blocks: [
      { name: 'Sessão Contínua de Fluxo Sanguíneo (2 Rounds)', details: '5 min Bike + 5 min SkiErg técnico + 5 min Row técnico + 5 min Corrida fácil, focando na economia de movimento, relaxamento dos ombros e respiração controlada.' }
    ],
    coachTip: 'Mantenha os ombros relaxados e foque na eficiência mecânica do grande dorsal e da extensão do quadril.'
  },
  {
    dayNum: 23,
    date: '02/12',
    weekday: 'Quarta-feira',
    microcycle: 4,
    type: 'Ativação Neuromuscular (Peak Sharpener)',
    category: 'SPEED',
    loadIndex: 5,
    durationMin: 35,
    volumeDesc: '35 min (Tensão Miogénica sem Fadiga)',
    targetZone: 'Ritmo de Prova (Frações Curtas)',
    targetRPE: '13 Global (Sem fadiga)',
    nutritionType: 'MODERATE',
    blocks: [
      { name: 'Corrida de Ativação', details: '10 min trote leve + 4 x 400 m exatamente ao ritmo de prova (com 90 s de caminhada/trote entre repetições).' },
      { name: 'EMOM Técnico de Estações (8 min - 30s trabalho / 30s descanso)', details: '• Min 1: SkiErg\n• Min 2: Sled Push leve\n• Min 3: Sled Pull leve\n• Min 4: Burpee Broad Jumps (3 reps fluidas)\n• Min 5: Row\n• Min 6: Farmer\'s Carry\n• Min 7: Lunges (peso corporal)\n• Min 8: 10 Wall Balls.', usesRW: ['wallBalls'], overload: 1.0 }
    ],
    coachTip: 'Estímulos curtos a 90% da intensidade específica evitam a sensação de letargia neuromuscular típica do polimento.'
  },
  {
    dayNum: 24,
    date: '03/12',
    weekday: 'Quinta-feira',
    microcycle: 4,
    type: 'Descanso Ativo / Mobilidade Pura',
    category: 'REST',
    loadIndex: 2,
    durationMin: 30,
    volumeDesc: '25 a 40 min (Regenerativo)',
    targetZone: 'Zona 1 (<120 bpm)',
    targetRPE: '9-10 (Borg)',
    nutritionType: 'CARB_LOAD',
    blocks: [
      { name: 'Protocolo Regenerativo', details: '25 minutos de caminhada leve ao ar livre + 15 minutos de mobilidade suave da quadril, coluna torácica e tornozelos (ou descanso completo caso exista qualquer sinal de rigidez muscular residual).' }
    ],
    coachTip: 'INÍCIO DO CARB-LOADING (Últimas 48h): Suba para 6 a 8 g/kg de carboidratos limpos (arroz branco, massa, fruta) e reduza fibras insolúveis e gorduras.'
  },
  {
    dayNum: 25,
    date: '04/12',
    weekday: 'Sexta-feira',
    microcycle: 4,
    type: 'Shakeout Run (Ativação Pré-Prova)',
    category: 'AEROBIC',
    loadIndex: 2,
    durationMin: 18,
    volumeDesc: '15 a 20 min (Reatividade Tendinosa)',
    targetZone: 'Zona 1 + 3 Picos Aláticos de 12s',
    targetRPE: '10 (Borg)',
    nutritionType: 'CARB_LOAD',
    blocks: [
      { name: 'Trote de Desbloqueio', details: '12 a 15 minutos de corrida extremamente leve em Zona 1.' },
      { name: 'Retas de Ativação (Strides)', details: '3 x 80 metros de aceleração progressiva fluida (com retorno a passo) para manter a reatividade tendinosa sem gastar glicogênio.' },
      { name: 'Protocolo de Véspera', details: 'Hidratação controlada com cápsulas de sais ou bebida isotónica e jantar rico em carboidratos de fácil digestão.' }
    ],
    coachTip: 'Proibido testar suplementos novos hoje! Elimine frituras, laticínios pesados e fibras insolúveis para zero desconforto gastrointestinal amanhã.'
  },
  {
    dayNum: 26,
    date: '05/12',
    weekday: 'Sábado',
    microcycle: 4,
    type: 'DIA DO SIMULADO OFICIAL HYROX',
    category: 'RACE_DAY',
    loadIndex: 10,
    durationMin: 86,
    volumeDesc: '60 a 105 min (8 km Corrida + 8 Estações Oficiais)',
    targetZone: '99% do tempo no Limiar ou acima (90-100% FCmáx)',
    targetRPE: '16 a 20 (Pico nos Wall Balls)',
    nutritionType: 'RACE_DAY',
    blocks: [
      { name: 'Aquecimento Oficial (30 min antes da largada)', details: '8 min trote progressivo + mobilidade dinâmica + Priming Metabólico (250 m SkiErg/Row forte + 5 Burpees + 8 Wall Balls + 2 x 100 m ao ritmo da Corrida 1).' },
      { name: 'Execução da Prova Completa (Ordem Fixa Oficial)', details: '1. Corrida 1 km (10-20s mais lento que o ritmo médio alvo!)\n2. Estação 1: SkiErg (1.000 m)\n3. Corrida 1 km\n4. Estação 2: Sled Push (50 m)\n5. Corrida 1 km\n6. Estação 3: Sled Pull (50 m)\n7. Corrida 1 km\n8. Estação 4: Burpee Broad Jumps (80 m)\n9. Corrida 1 km (Ponto crítico: manter cadência!)\n10. Estação 5: Rowing (1.000 m - estabilizar ventilação)\n11. Corrida 1 km\n12. Estação 6: Farmer\'s Carry (200 m)\n13. Corrida 1 km\n14. Estação 7: Sandbag Lunges (100 m - sem soltar o saco no chão!)\n15. Corrida 1 km\n16. Estação 8: Wall Balls (100 repetições - quebra planejada!)', usesRW: ['sledPush', 'sledPull', 'farmersCarry', 'sandbagLunges', 'wallBalls'], overload: 1.0 }
    ],
    coachTip: 'REGRA DE OURO: Contenha a adrenalina no 1.º km (faça 10-20s mais lento que a meta). Na Roxzone, dê apenas 3 passos respirando fundo e volte imediatamente a trotar!'
  }
];

const OFFICIAL_STATIONS_STRATEGY = [
  {
    order: 1,
    name: 'SkiErg',
    volume: '1.000 m',
    role: 'Estação de Controle (Pacing)',
    limitingFactor: 'Extensão da quadril e grande dorsal; risco elevado de hiperventilação precoce.',
    tactics: 'Iniciar a 80% da capacidade nos primeiros 100m. Usar cadência longa apoiada na flexão do tronco e grande dorsal (poupar tríceps). Nos últimos 50m, reduzir solicitação das pernas para preparar a Corrida 2.',
    lactateImpact: 'Moderado (se controlado)'
  },
  {
    order: 2,
    name: 'Sled Push',
    volume: '50 m (4 x 12,5 m)',
    role: 'Sobrecarga Glicolítica Local',
    limitingFactor: 'Força de extensão de joelho/quadril e atrito do tapete; paradas custam inércia.',
    tactics: 'Ângulo corporal baixo, braços bloqueados ou juntos ao tronco, passos curtos e constantes. Evitar paradas a meio da pista (vencer o atrito estático custa o dobro da força). Descansar apenas nas viradas de 12,5m.',
    lactateImpact: 'Muito Alto (Mediana: 128s)'
  },
  {
    order: 3,
    name: 'Sled Pull',
    volume: '50 m (4 x 12,5 m)',
    role: 'Força de Cadeia Posterior & Grip',
    limitingFactor: 'Cadeia posterior, preensão manual e tração na caixa delimitadora sem pisar linhas.',
    tactics: 'Não puxar apenas com os bíceps! Inclinar o peso corporal para trás com coluna neutra e caminhar para o fundo da caixa antes de recolher a corda mão sobre mão. Inserir micro-pausas de 3s a cada 12,5m.',
    lactateImpact: 'Muito Alto (Mediana: 155s)'
  },
  {
    order: 4,
    name: 'Burpee Broad Jumps',
    volume: '80 m',
    role: 'Estação Decisiva (Scoring)',
    limitingFactor: 'Potência horizontal e maior pico cardiovascular da 1.ª metade.',
    tactics: 'Colocar os pés junto às mãos em base larga ao levantar do solo (poupa lombar e flexores do quadril). Executar saltos horizontais moderados e consistentes em séries mentais de 10 reps, exalando no fundo.',
    lactateImpact: 'Severo + Pico Cardíaco'
  },
  {
    order: 5,
    name: 'Rowing (Remo)',
    volume: '1.000 m',
    role: 'Recuperação Ativa & Pacing',
    limitingFactor: 'Gestão de ritmo a meio da prova; oportunidade para estabilizar a frequência respiratória.',
    tactics: 'Usar os primeiros 200m para regularizar a hiperventilação da Corrida 5. Estabilizar em 24-28 remadas/min com parcial constante. ZERO sprint final nos últimos 200m (poupar pernas para a segunda metade).',
    lactateImpact: 'Moderado (Estabilização)'
  },
  {
    order: 6,
    name: 'Farmer\'s Carry',
    volume: '200 m',
    role: 'Resistência Isométrica',
    limitingFactor: 'Antebraço, trapézio superior e estabilidade do core em marcha rápida.',
    tactics: 'Postura alta com escápulas retraídas para facilitar expansão pulmonar. Marcha rápida e curta sem correr em salto (evita oscilação dos kettlebells). No máximo 1 parada rápida aos 100m se o grip falhar.',
    lactateImpact: 'Alto (Fadiga de Grip)'
  },
  {
    order: 7,
    name: 'Sandbag Lunges',
    volume: '100 m',
    role: 'Estação Crítica de Sobrevivência',
    limitingFactor: 'Força unilateral de quadríceps/glúteo; proibido soltar o saco no chão (penalização 15s / DQ).',
    tactics: 'Saco alto nos trapézios (nunca na cervical), cotovelos puxados para baixo. Toque claro do joelho no solo e extensão completa da quadril sem passos intermédios (shuffles). Fazer micro-pausa no topo a cada 10-15 reps (2 respirações).',
    lactateImpact: 'Extremo (Acidose Periférica)'
  },
  {
    order: 8,
    name: 'Wall Balls',
    volume: '100 repetições',
    role: 'Exaustão Final & Precisão',
    limitingFactor: 'Agachamento abaixo da paralela sob acidose severa; validação binária (zero avisos para no-rep).',
    tactics: 'Seguir fracionamento obrigatório: 25-20-15-15-15-10 ou 20-15-15-15-10-10-10-5. Nas pausas (5 respirações), apoiar as mãos na bola contra a parede sem a deixar cair no chão. Receber a bola já a descer no agachamento.',
    lactateImpact: 'Pico Absoluto (8,5+ mmol/L | RPE 20)'
  }
];

// ==========================================
// MOTOR TÁTICO DE PARETO 80/20 (CONSTANTES & REGRAS)
// ==========================================

const PARETO_PILLAR_META = {
  AEROBIC_ENGINE: {
    id: 'AEROBIC_ENGINE',
    label: 'Frente 1 • Motor Aeróbico (80% Determinante Primário)',
    shortBadge: '80% Motor Aeróbico',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    ruleSummary: 'A corrida representa 50-60% do tempo total de prova e possui o menor desvio padrão na classificação final.'
  },
  STRENGTH_FLOOR: {
    id: 'STRENGTH_FLOOR',
    label: 'Frente 2 • Piso de Força / Strength Floor (20% Suporte SNC)',
    shortBadge: '20% Piso de Força',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    ruleSummary: 'Força composta de alta eficiência e baixo volume para que as cargas oficiais exijam uma fração mínima do seu 1RM.'
  },
  ROXZONE_MARGINAL: {
    id: 'ROXZONE_MARGINAL',
    label: 'Frente 3 • Gestão Cirúrgica da Roxzone (Ganho Marginal)',
    shortBadge: 'Roxzone & Compromised Run',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    ruleSummary: '20% de disciplina comportamental na transição (Protocolo dos 3 Passos) poupa até 6 minutos sem custo metabólico extra.'
  },
  PREVENTIVE_PACING: {
    id: 'PREVENTIVE_PACING',
    label: 'Frente 4 • Fracionamento Preventivo & Simulação (Anti-Falha)',
    shortBadge: 'Fracionamento Preventivo 80/20',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    ruleSummary: 'Pequenas pausas planejadas de 3-5 respirações antes da falha concêntrica custam segundos mas poupam minutos.'
  },
  RECOVERY_SUPERCOMP: {
    id: 'RECOVERY_SUPERCOMP',
    label: 'Recuperação & Supercompensação do SNC',
    shortBadge: 'Dissipação de Fadiga',
    badgeClass: 'bg-slate-700/60 text-slate-300 border-slate-600',
    ruleSummary: 'A adaptação ocorre no repouso: proteger o sono e o glicogênio garante a absorção dos estímulos de alta carga.'
  }
};

const STRENGTH_STATION_PROTECTION_MAP = {
  backSquat: { stations: 'Sled Push (50m) & Wall Balls', tip: 'Pareto 20%: Foco em tensão mecânica limpa (RIR 2); zero falha concêntrica.' },
  frontSquat: { stations: 'Sled Push & Wall Balls (100 reps)', tip: 'Pareto 20%: Estabilidade torácica sob carga para proteger o padrão do Wall Ball.' },
  rdl: { stations: 'Sled Pull (50m) & Corrida 5-8', tip: 'Pareto 20%: Blindagem excêntrica da cadeia posterior sem induzir DOMS >72h.' },
  trapBarDeadlift: { stations: 'Sled Pull (50m) & Farmer\'s Carry (200m)', tip: 'Pareto 20%: Produção máxima de força concêntrica para reduzir o custo relativo do trenó.' },
  bulgarianSplitSquat: { stations: 'Sandbag Lunges (100m) & Sled Push', tip: 'Pareto 20%: Estabilidade unilateral de quadril/joelho para eliminar passos intermediários.' },
  barbellWalkingLunges: { stations: 'Sandbag Lunges (100m)', tip: 'Pareto 20%: Torna o saco oficial da divisão leve e metabolicamente sustentável.' },
  gobletSquat: { stations: 'Wall Balls (100 reps)', tip: 'Pareto 20%: Manutenção de mobilidade e velocidade de saída do fundo do agachamento.' },
  dbPushPress: { stations: 'Wall Balls (Alvo 2,70m / 3,00m)', tip: 'Pareto 20%: Transferência elástica quadril-ombro para poupar deltoides nas 100 reps.' },
  bentOverRow: { stations: 'Sled Pull & SkiErg / Rowing', tip: 'Pareto 20%: Resistência de tração dorsal e postura sob fadiga ventilatória.' }
};

const FRACTIONATION_SCHEMES = {
  SAFE_80_20: {
    id: 'SAFE_80_20',
    name: 'Conservador / Anti-Falha (Segurança SNC)',
    badge: '7 Séries • Risco Zero de Falha',
    wallBallsSets: '20 - 15 - 15 - 15 - 15 - 10 - 10',
    wallBallsRestBreaths: '4 a 5 respirações profundas (~7s) com a bola apoiada na parede',
    lungesStrategy: 'Blocos de 12,5m (meia pista) contínuos sem soltar o saco no chão no solo',
    lungesRestBreaths: '3 respirações profundas em extensão completa da quadril a cada 12,5m',
    estimatedTimeSaved: '+120s a +180s poupados face a quem vai até à falha na 1.ª série (~3m45s nos Wall Balls)'
  },
  BALANCED_PARETO: {
    id: 'BALANCED_PARETO',
    name: 'Tático Equilibrado 80/20 (Recomendado)',
    badge: '6 Séries • Ótimo Retorno Esforço/Tempo',
    wallBallsSets: '25 - 20 - 15 - 15 - 15 - 10',
    wallBallsRestBreaths: '3 a 5 respirações profundas (~5-6s) mantendo braços relaxados',
    lungesStrategy: 'Primeiros 50m em blocos de 25m; últimos 50m com micro-pausa a cada 12,5m',
    lungesRestBreaths: '2 a 3 respirações no topo antes que o vasto medial queime',
    estimatedTimeSaved: '+90s a +140s poupados com cadência constante (~3m15s nos Wall Balls)'
  },
  ELITE_DENSITY: {
    id: 'ELITE_DENSITY',
    name: 'Agressivo / Pro (Alta Densidade Metabólica)',
    badge: '4 Séries • Limiar Competitivo',
    wallBallsSets: '35 - 25 - 20 - 20',
    wallBallsRestBreaths: '3 respirações curtas e forçadas (~4s) sem largar o contacto visual do alvo',
    lungesStrategy: '4 x 25m unbroken (passadas diretas sem shuffle intermédio)',
    lungesRestBreaths: '2 respirações rápidas estritamente nas 3 viradas de 25m',
    estimatedTimeSaved: '+60s a +90s poupados para atletas com Piso de Força Protegido (~2m50s nos Wall Balls)'
  }
};

const PARETO_DAY_DIRECTIVES = {
  1: { pillar: 'STRENGTH_FLOOR', bucket8020: 'SUPPORT_20_STRENGTH', vital20Focus: 'Cumprir 4x8 no Squat e 4x10 no RDL com 2 repetições em reserva (RIR 2) e técnica rígida nos trenós a 100% RW.', avoidTrap: 'Não transforme a força base num circuito metabólico até à falha; proteja o SNC para a quinta-feira.' },
  2: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Manter 100% dos 50 min estritamente em Zona 2 nasal (65-75% FCmáx) para expandir densidade mitocondrial.', avoidTrap: 'Não acelere o ritmo mesmo que se sinta descansado; correr na "zona cinzenta" (Zona 3) sabota o treino de amanhã.' },
  3: { pillar: 'ROXZONE_MARGINAL', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Aplicar o Protocolo dos 3 Passos ao sair dos Lunges/Wall Balls e estabilizar o GRP nos primeiros 300m de cada 800m.', avoidTrap: 'Não caminhe nos primeiros 100m da corrida após largar os halteres; engrene o trote imediatamente.' },
  4: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Usar o SkiErg e o Remo para acumular volume aeróbico central com zero impacto excêntrico nas articulações.', avoidTrap: 'Não puxe nos ergômetros apenas com os braços; use o quadril e mantenha cadência de 24-28 spm.' },
  5: { pillar: 'PREVENTIVE_PACING', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Correr o 1.º km da simulação 10-15s mais lento que o GRP e fracionar preventivamente os 50 Wall Balls (20-15-15).', avoidTrap: 'Não largue em ritmo de 5km seco no primeiro bloco; teste a disciplina emocional de prova.' },
  6: { pillar: 'RECOVERY_SUPERCOMP', bucket8020: 'RECOVERY', vital20Focus: 'Sono profundo (8h+) e aporte completo de proteína e carboidratos para supercompensar o Microciclo 1.', avoidTrap: 'Não faça "treinos extras" nem corte calorias no domingo de descanso.' },
  7: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Cravar os 6x 1.000m de forma homogénea (desvio <3s entre o 1.º e o 6.º tiro) para elevar o teto de VO2máx.', avoidTrap: 'Não faça o 1.º tiro de 1.000m como sprint máximo para depois colapsar nos tiros 5 e 6.' },
  8: { pillar: 'STRENGTH_FLOOR', bucket8020: 'SUPPORT_20_STRENGTH', vital20Focus: 'Dominar o Bulgarian Split Squat e o Walking Lunge pesado (70-80% 1RM) mais os trenós em overload (+10-15% RW).', avoidTrap: 'Não compense a carga pesada curvando a lombar; passos curtos e constantes vencem o atrito do Sled.' },
  9: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Atingir os 60 min contínuos em Zona 2 pura para lavar metabolitos do pico de sobrecarga de ontem.', avoidTrap: 'Não salte esta rodagem regenerativa: ela representa o alicerce de 80% da sua capacidade de recuperação entre estações.' },
  10: { pillar: 'ROXZONE_MARGINAL', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Superar a destruição ácida do Sled Push + Burpee Broad Jump mantendo cadência rápida (175+ spm) no 1km seguinte.', avoidTrap: 'Não dê saltos máximos nos Burpees; use passo largo junto às mãos e poupe os flexores do quadril para correr.' },
  11: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Sustentar 30 minutos de EMOM nos ergômetros em limiar aeróbico controlado com respiração ritmada.', avoidTrap: 'Se a FC matinal subiu +5 a +10 bpm hoje, reduza imediatamente a intensidade para Zona 1-2.' },
  12: { pillar: 'PREVENTIVE_PACING', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Completar a Grande Simulação de 75% (6km + 6 estações) aplicando os 3 Passos nas 12 transições de Roxzone.', avoidTrap: 'Não tente bater recordes pessoais numa única estação isolada; proteja o tempo global do bloco.' },
  13: { pillar: 'RECOVERY_SUPERCOMP', bucket8020: 'RECOVERY', vital20Focus: 'Dissipação total da fadiga central do Microciclo 2 (o ponto mais duro dos 26 dias).', avoidTrap: 'Evite ficar longas horas em pé ou realizar atividades físicas recreativas desgastantes.' },
  14: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Sustentar os 3 blocos de 2.000m cravados no Goal Race Pace (GRP) com economia biomecânica máxima.', avoidTrap: 'Não force além do limiar anaeróbico; o objetivo hoje é eficiência mecânica no ritmo exato de prova.' },
  15: { pillar: 'STRENGTH_FLOOR', bucket8020: 'SUPPORT_20_STRENGTH', vital20Focus: 'Executar 3x5 a 80% 1RM com velocidade concêntrica máxima e cortar 25% do volume excêntrico.', avoidTrap: 'Proibido fazer descidas lentas (tempo excêntrico longo) ou repetições extras que gerem microlesões.' },
  16: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Oxigenar a musculatura em 45 min de Zona 2 leve e libertar quadril/tornozelo para a fase de polimento.', avoidTrap: 'Não transforme a rodagem leve num teste de ritmo; guarde o sistema nervoso para amanhã.' },
  17: { pillar: 'ROXZONE_MARGINAL', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Executar as 5 rounds de transição ultra-rápida (400m + Estação) em menos de 5 segundos entre estação e trote.', avoidTrap: 'Zero paradas para beber água parado ou limpar suor durante as 5 passagens de Roxzone.' },
  18: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Calibrar o ritmo exato dos primeiros 300m de SkiErg e Rowing da prova sem elevar o lactato.', avoidTrap: 'Não acumule fadiga de preensão manual (grip) a 7 dias do simulado.' },
  19: { pillar: 'PREVENTIVE_PACING', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Ensaiar a sequência final (Farmer\'s Carry + Sandbag Lunges + Wall Balls) com o seu plano exato de quebra de séries.', avoidTrap: 'Não solte o sandbag no chão no chão em hipótese alguma e não faça a 1.ª série de Wall Balls acima do planejado.' },
  20: { pillar: 'RECOVERY_SUPERCOMP', bucket8020: 'RECOVERY', vital20Focus: 'Encerrar o bloco de carga e iniciar a janela de supercompensação fisiológica para a semana da prova.', avoidTrap: 'Não reduza a ingestão calórica apesar da redução do volume de treino no Tapering.' },
  21: { pillar: 'STRENGTH_FLOOR', bucket8020: 'SUPPORT_20_STRENGTH', vital20Focus: 'Ativação neural pura (3x6 a ~55-60% 1RM) e 2 pushes curtos de 12,5m apenas para manter recrutamento motor.', avoidTrap: 'Proibido aumentar cargas hoje mesmo sentindo-se forte; zero dano muscular na semana do simulado!' },
  22: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Sentir o ritmo de prova (GRP) leve e fácil nos 4x 800m graças à dissipação da fadiga acumulada.', avoidTrap: 'Não corra os 800m mais rápido que o GRP; poupe o glicogênio muscular.' },
  23: { pillar: 'ROXZONE_MARGINAL', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Polir a memória motora das 8 estações em estímulos curtos de 30s sem acumular ácido lático.', avoidTrap: 'Pare imediatamente aos 30 segundos de cada minuto do EMOM.' },
  24: { pillar: 'RECOVERY_SUPERCOMP', bucket8020: 'RECOVERY', vital20Focus: 'Iniciar o Carb-Loading (6 a 8 g/kg de carboidratos limpos) para saturar 100% do glicogênio muscular e hepático.', avoidTrap: 'Corte fibras insolúveis (leguminosas, brócolis) e gorduras pesadas nas últimas 48h.' },
  25: { pillar: 'AEROBIC_ENGINE', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Desbloquear a reatividade tendinosa em 15 min de trote Zona 1 + 3 retas fluidas de 80m.', avoidTrap: 'Não teste suplementos, géis ou tênis de corrida novas na véspera do simulado.' },
  26: { pillar: 'PREVENTIVE_PACING', bucket8020: 'PRIMARY_80_AEROBIC', vital20Focus: 'Executar os 4 Pilares de Pareto: Corrida 1 a +15s/km (anti-fade), trenós constantes, 3 Passos nas 16 Roxzones e quebra preventiva nos Wall Balls.', avoidTrap: 'Não queime a largada por adrenalina no 1.º km nem vá até à falha concêntrica nas estações 7 e 8!' }
};

const safeGetItem = (key, fallback = null) => {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (_err) {
    return fallback;
  }
};

const safeGetJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (_err) {
    return fallback;
  }
};

const safeSetItem = (key, val) => {
  try {
    localStorage.setItem(key, val);
  } catch (_err) {
    // Ignore quota or private-browsing storage errors
  }
};

// ==========================================
// MOTOR DE ZONAS DE CORRIDA (Z1 A Z5) & CONVERSÃO BIDIRECIONAL (KM/H <-> MIN/KM)
// ==========================================

const RUNNING_ZONES_META = {
  Z1: {
    id: 'Z1',
    short: 'Z1 • Regen.',
    shortLabel: 'Zona 1 (Regen.)',
    name: 'Z1 • Recuperação & Aquecimento',
    hrPct: '55–65% FCmáx',
    ratioToGRP: 0.78,
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    textClass: 'text-sky-400',
    hex: '#38bdf8'
  },
  Z2: {
    id: 'Z2',
    short: 'Z2 • Aeróbica',
    shortLabel: 'Zona 2 (Base Aeróbica)',
    name: 'Z2 • Base Mitocondrial Nasal',
    hrPct: '65–75% FCmáx',
    ratioToGRP: 0.89,
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    textClass: 'text-emerald-400',
    hex: '#34d399'
  },
  Z3: {
    id: 'Z3',
    short: 'Z3 • GRP Prova',
    shortLabel: 'Zona 3 (Ritmo GRP)',
    name: 'Z3 • Goal Race Pace (Prova HYROX)',
    hrPct: '75–82% FCmáx',
    ratioToGRP: 1.00,
    badgeClass: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/50',
    textClass: 'text-yellow-400',
    hex: '#facc15'
  },
  Z4: {
    id: 'Z4',
    short: 'Z4 • Limiar',
    shortLabel: 'Zona 4 (Limiar / Comp.)',
    name: 'Z4 • Limiar Anaeróbico & Compromised',
    hrPct: '82–89% FCmáx',
    ratioToGRP: 1.05,
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    textClass: 'text-orange-400',
    hex: '#fb923c'
  },
  Z5: {
    id: 'Z5',
    short: 'Z5 • VO2máx',
    shortLabel: 'Zona 5 (VO2máx)',
    name: 'Z5 • Potência Aeróbica / Intervalos',
    hrPct: '90–98% FCmáx',
    ratioToGRP: 1.12,
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    textClass: 'text-rose-400',
    hex: '#f43f5e'
  }
};

const paceStrToSeconds = (paceStr, fallbackSec = 285) => {
  if (typeof paceStr !== 'string' || !paceStr.includes(':')) return fallbackSec;
  const parts = paceStr.trim().split(':');
  const m = parseInt(parts[0], 10);
  const s = parseInt(parts[1], 10);
  if (isNaN(m) || isNaN(s) || m < 2 || m > 18 || s < 0 || s >= 60) return fallbackSec;
  return m * 60 + s;
};

const secondsToPaceStr = (totalSec) => {
  const safe = Math.max(120, Math.min(1080, Math.round(Number(totalSec) || 285)));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const paceSecToKmh = (paceSec) => {
  const safe = Math.max(120, Math.min(1080, Number(paceSec) || 285));
  return Math.round((3600 / safe) * 10) / 10;
};

const kmhToPaceSec = (kmh) => {
  const safeKmh = Math.max(3.5, Math.min(25, parseFloat(kmh) || 12.6));
  return Math.round(3600 / safeKmh);
};

const kmhToPaceStr = (kmh) => secondsToPaceStr(kmhToPaceSec(kmh));

const buildDefaultRunningZonesKmh = (grpPaceStr = '04:45') => {
  const grpSec = paceStrToSeconds(grpPaceStr, 285);
  const grpKmh = paceSecToKmh(grpSec);
  return {
    Z1: Math.round(grpKmh * RUNNING_ZONES_META.Z1.ratioToGRP * 10) / 10,
    Z2: Math.round(grpKmh * RUNNING_ZONES_META.Z2.ratioToGRP * 10) / 10,
    Z3: grpKmh,
    Z4: Math.round(grpKmh * RUNNING_ZONES_META.Z4.ratioToGRP * 10) / 10,
    Z5: Math.round(grpKmh * RUNNING_ZONES_META.Z5.ratioToGRP * 10) / 10
  };
};

const getDayPrescribedZoneKey = (day) => {
  if (!day || day.category === 'REST') return 'REST';
  if (day.dayNum === 25) return 'Z1'; // Shakeout véspera Zona 1
  if (day.category === 'AEROBIC') return 'Z2';
  if (day.category === 'SPEED') {
    if (day.dayNum === 7) return 'Z5'; // 6x1000m VO2máx
    if (day.dayNum === 14) return 'Z4'; // 3x2000m Limiar
    return 'Z3'; // Dia 22 4x800m GRP
  }
  if (day.category === 'COMPROMISED') return 'Z4';
  if (day.category === 'SIMULATION' || day.category === 'RACE_DAY') return 'Z3';
  if (day.category === 'ERG_CAPACITY') return 'Z2';
  if (day.category === 'STRENGTH') return 'Z2';
  return 'Z3';
};

const getDayPlannedRunDistanceKm = (day) => {
  if (!day || day.category === 'REST') return 0;
  const distByDay = {
    1: 1.5, 2: 9.0, 3: 4.8, 4: 4.0, 5: 4.0, 6: 0,
    7: 7.5, 8: 1.5, 9: 11.0, 10: 5.0, 11: 4.5, 12: 6.0, 13: 0,
    14: 7.5, 15: 1.2, 16: 8.0, 17: 3.2, 18: 3.0, 19: 3.5, 20: 0,
    21: 1.0, 22: 4.5, 23: 2.0, 24: 0, 25: 3.0, 26: 8.0
  };
  return distByDay[day.dayNum] !== undefined ? distByDay[day.dayNum] : 4.0;
};


// ==========================================
// MOTOR ANALÍTICO DE PARETO (80/20) POR DIA DE TREINO (FEATURE 009)
// Decompõe os exercícios, blocos, 1RMs e corrida específicos de cada um dos 26 dias
// ==========================================
const getDailyWorkoutParetoCandidates = (targetDayNum, ctx = {}) => {
  const mappedTemplateDay = ((Math.max(1, parseInt(targetDayNum, 10) || 1) - 1) % 26) + 1;
  const {
    division = {
      name: 'Men Open',
      sledPushWeight: 152,
      sledPullWeight: 103,
      kettlebellWeight: 24,
      sandbagWeight: 20,
      wallBallWeight: 6,
      wallBallTarget: '3,00 m'
    },
    runningZonesKmh = { Z1: 10.1, Z2: 11.2, Z3: 12.6, Z4: 13.2, Z5: 14.1 },
    oneRMs = {
      backSquat: 130,
      frontSquat: 100,
      rdl: 140,
      trapBarDeadlift: 160,
      bulgarianSplitSquat: 60,
      barbellWalkingLunges: 70,
      gobletSquat: 40,
      dbPushPress: 24,
      bentOverRow: 80
    },
    customPcts = {},
    goalPace = '04:45',
    activeFractionation = { wallBallsSets: '25-20-15-15-15-10' },
    roxzoneTargetSec = 22,
    currentLog = {}
  } = ctx;

  const spWeight = division.sledPushWeight || 152;
  const splWeight = division.sledPullWeight || 103;
  const kbWeight = division.kettlebellWeight || 24;
  const sbWeight = division.sandbagWeight || 20;
  const wbWeight = division.wallBallWeight || 6;

  switch (mappedTemplateDay) {
    case 1: { // Força Específica & Trenós (Strength Floor)
      const bsKg = Math.round((oneRMs.backSquat || 130) * (customPcts['backSquat_d1'] || 0.775));
      const rdlKg = Math.round((oneRMs.rdl || 140) * (customPcts['rdl_d1'] || 0.725));
      return [
        { id: 'd1_sledPush', name: `Sled Push (4x 25m @ ${spWeight} kg)`, shortName: 'Sled Push 100m', fatigueScore: 165, timeLossSec: 420, actionTip: `Trenó com carga oficial (${spWeight} kg). Passos curtos e contínuos com inclinação de 45° sem pausas.` },
        { id: 'd1_squat', name: `Back/Front Squat (4x 8 reps @ ${bsKg} kg)`, shortName: `Squat (${bsKg}kg)`, fatigueScore: 155, timeLossSec: 480, actionTip: `Piso de força protetor dos quadríceps. Manter RIR 2 sem buscar a falha concêntrica.` },
        { id: 'd1_sledPull', name: `Sled Pull (4x 25m @ ${splWeight} kg)`, shortName: 'Sled Pull 100m', fatigueScore: 135, timeLossSec: 360, actionTip: `Tração com peso de ${splWeight} kg. Encaixe as escápulas e utilize a extensão do quadril ao recuar.` },
        { id: 'd1_rdl', name: `Romanian Deadlift (4x 10 reps @ ${rdlKg} kg)`, shortName: `RDL (${rdlKg}kg)`, fatigueScore: 120, timeLossSec: 380, actionTip: `Blindagem de cadeia posterior. Controle excêntrico de 3s para prevenir lesões em corrida sob fadiga.` },
        { id: 'd1_farmers', name: `Farmer's Carry (4x 100m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 400m', fatigueScore: 95, timeLossSec: 320, actionTip: `Pegada e estabilidade escapular. Passadas rápidas e cadenciadas sem oscilação lateral dos pesos.` },
        { id: 'd1_warmup', name: 'Mobilidade de Quadril/Tornozelo & Ativação', shortName: 'Mobilidade', fatigueScore: 25, timeLossSec: 600, actionTip: `Aquecimento articular dinâmico para garantir profundidade segura no agachamento.` }
      ];
    }

    case 2: { // Base Aeróbica (Zona 2) & Mobilidade
      return [
        { id: 'd2_runZ2', name: `Corrida Contínua Z2 (45 min @ ${runningZonesKmh.Z2} km/h)`, shortName: 'Corrida Z2 45m', fatigueScore: 140, timeLossSec: 2700, actionTip: `Ritmo conversacional estrito em Zona 2. Expande capilarização mitocondrial e depura lactato residual.` },
        { id: 'd2_mobility', name: 'Liberação Miofascial (Foam Rolling) & Flexores', shortName: 'Liberação/Mob', fatigueScore: 25, timeLossSec: 900, actionTip: `Liberação de fáscia e flexores de quadril para regenerar os tecidos para as transições de quinta-feira.` }
      ];
    }

    case 3: { // Compromised Running (Transições Base) - 5 Rounds
      return [
        { id: 'd3_grpRun', name: `Corrida GRP (5x 800m = 4,0 km @ ${runningZonesKmh.Z3} km/h)`, shortName: 'Corrida GRP 4km', fatigueScore: 185, timeLossSec: 1140, actionTip: `Ritmo alvo de prova (${goalPace}/km). Estabilize a passada nos primeiros 200m pós-estação.` },
        { id: 'd3_lunges', name: `Sandbag Lunges (Round 4: 40m @ ${sbWeight} kg)`, shortName: 'Lunges 40m', fatigueScore: 130, timeLossSec: 150, actionTip: `Saco alto nos trapézios, sem tocar o joelho com impacto. Não solte o saco no chão.` },
        { id: 'd3_wallBalls', name: `Wall Balls (Round 5: 30 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 30r', fatigueScore: 125, timeLossSec: 110, actionTip: `Quebre em 2 séries (18/12) com 3 respirações de pausa para não atingir a falha muscular.` },
        { id: 'd3_burpees', name: 'Burpee Broad Jumps (Round 2: 20m)', shortName: 'Burpees 20m', fatigueScore: 110, timeLossSec: 130, actionTip: `Subida em base larga para economizar flexores do quadril antes da corrida seguinte.` },
        { id: 'd3_ski', name: 'SkiErg (Round 1: 500m)', shortName: 'SkiErg 500m', fatigueScore: 85, timeLossSec: 120, actionTip: `Use o peso do tronco e grande dorsal nos primeiros 300m, poupando os braços.` },
        { id: 'd3_row', name: 'Rowing (Round 3: 500m)', shortName: 'Rowing 500m', fatigueScore: 80, timeLossSec: 115, actionTip: `Cadência econômica de 24-26 spm para regular a ventilação antes dos Lunges.` },
        { id: 'd3_warmup', name: 'Aquecimento (1,5 km Trote + Educativos)', shortName: 'Aquecimento', fatigueScore: 35, timeLossSec: 540, actionTip: `Elevação progressiva da temperatura corporal e ativação neuromuscular.` },
        { id: 'd3_rest', name: 'Recuperação Ativa (90s entre rounds)', shortName: 'Pausas 90s', fatigueScore: 20, timeLossSec: 360, actionTip: `Caminhada ativa respirando pelo diafragma para reciclagem precoce de lactato.` }
      ];
    }

    case 4: { // Limiar em Ergômetros & Wall Balls EMOM (24 min)
      return [
        { id: 'd4_wb', name: `Wall Balls EMOM (6x 15 reps = 90 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 90r', fatigueScore: 165, timeLossSec: 360, actionTip: `90 repetições acumuladas. Mantenha cadência ritmada e respire no topo de cada repetição.` },
        { id: 'd4_row', name: 'Rowing EMOM (6x 12-15 cal)', shortName: 'Row EMOM', fatigueScore: 120, timeLossSec: 360, actionTip: `Potência de pernas na puxada sem gastar braços; feche a caloria aos 45 segundos.` },
        { id: 'd4_ski', name: 'SkiErg EMOM (6x 12-15 cal)', shortName: 'Ski EMOM', fatigueScore: 115, timeLossSec: 360, actionTip: `Flexão de tronco controlada com cadência fluida para não elevar demais a FC.` },
        { id: 'd4_core', name: 'Estabilidade do Core (Plank Pull-Through + Hollow)', shortName: 'Core 3 séries', fatigueScore: 55, timeLossSec: 420, actionTip: `Antirrotação do tronco e ativação de transverso para suporte postural nas corridas.` },
        { id: 'd4_rest', name: 'Descanso Ativo no EMOM (Minuto 4 a cada round)', shortName: 'Descanso EMOM', fatigueScore: 15, timeLossSec: 360, actionTip: `Descompressão rápida e respiração nasal para baixar os batimentos.` }
      ];
    }

    case 5: { // Simulação Parcial (Half-Sim 50%)
      return [
        { id: 'd5_run', name: `Corrida Z4 (4x 1km = 4,0 km @ ${runningZonesKmh.Z4} km/h)`, shortName: 'Corrida 4km', fatigueScore: 175, timeLossSec: 1080, actionTip: `4 tiros de 1km intercalados com estações. Manter passada constante na saída do trenó.` },
        { id: 'd5_wallBalls', name: `Wall Balls (50 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 50r', fatigueScore: 135, timeLossSec: 140, actionTip: `Quebra estratégica (20-15-15) com 4 respirações de pausa com a bola na parede.` },
        { id: 'd5_lunges', name: `Sandbag Lunges (50m @ ${sbWeight} kg)`, shortName: 'Lunges 50m', fatigueScore: 130, timeLossSec: 160, actionTip: `Passadas firmes de 1m sem passos curtos de ajuste. Não deixe o saco escorregar.` },
        { id: 'd5_sledPush', name: `Sled Push (25m @ ${spWeight} kg)`, shortName: 'Sled Push 25m', fatigueScore: 125, timeLossSec: 75, actionTip: `Tração forte contínua sem parar no meio dos 25 metros.` },
        { id: 'd5_sledPull', name: `Sled Pull (25m @ ${splWeight} kg)`, shortName: 'Sled Pull 25m', fatigueScore: 105, timeLossSec: 80, actionTip: `Caminhe para trás estendendo o quadril na caixa de tração.` },
        { id: 'd5_burpees', name: 'Burpee Broad Jumps (40m)', shortName: 'Burpees 40m', fatigueScore: 100, timeLossSec: 180, actionTip: `Saltos horizontais cadenciados de 1,2 a 1,5m com respiração sincronizada.` },
        { id: 'd5_farmers', name: `Farmer's Carry (100m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 100m', fatigueScore: 80, timeLossSec: 90, actionTip: `Passo rápido sem oscilação lateral dos pesos.` },
        { id: 'd5_ski', name: 'SkiErg (500m)', shortName: 'SkiErg 500m', fatigueScore: 70, timeLossSec: 115, actionTip: `Controle de ritmo para não hiperventilar na largada.` },
        { id: 'd5_row', name: 'Rowing (500m)', shortName: 'Rowing 500m', fatigueScore: 65, timeLossSec: 110, actionTip: `Ritmo de transição antes dos Burpees.` }
      ];
    }

    case 6: case 13: case 20: { // Descanso Absoluto / Restauração do SNC
      return [
        { id: `d${targetDayNum}_cns`, name: 'Restauração Passiva do SNC & Sono Reparador (8h+)', shortName: 'Sono & SNC', fatigueScore: 140, timeLossSec: 28800, actionTip: `80% da adaptação neuromuscular e mitocondrial ocorre durante o repouso profundo.` },
        { id: `d${targetDayNum}_glycogen`, name: 'Reposição de Glicogênio Muscular & Nutrição Limpa', shortName: 'Glicogênio', fatigueScore: 110, timeLossSec: 7200, actionTip: `Manter aporte de 4-5 g/kg de carboidratos e hidratação rica em eletrólitos.` },
        { id: `d${targetDayNum}_hydration`, name: 'Hidratação Celular & Eletrólitos (3 a 4 Litros)', shortName: 'Hidratação', fatigueScore: 70, timeLossSec: 3600, actionTip: `Volemia sanguínea e depuração metabólica dos tecidos conjunturais.` }
      ];
    }

    case 7: { // Intervalos de VO2máx e Limiar (Corrida Fresca)
      return [
        { id: 'd7_vo2Run', name: `Intervalos VO2máx (6x 1.000m @ ${runningZonesKmh.Z5} km/h)`, shortName: '6x 1km VO2', fatigueScore: 190, timeLossSec: 1500, actionTip: `Tiros 5-8s/km mais velozes que o GRP com 90s de trote ativo entre repetições.` },
        { id: 'd7_warmup', name: 'Aquecimento Progressivo (2 km Z1-Z2 + Educativos)', shortName: 'Aquecimento 2km', fatigueScore: 35, timeLossSec: 720, actionTip: `Ativação progressiva da frequência cardíaca e coordenação neuromuscular.` },
        { id: 'd7_cooldown', name: 'Desaquecimento / Trote Regenerativo (1 km)', shortName: 'Trote Final 1km', fatigueScore: 20, timeLossSec: 360, actionTip: `Remoção ativa de metabólitos e desaceleração do sistema parassimpático.` }
      ];
    }

    case 8: { // Sobrecarga de Trenós (Overload) & Força Unilateral
      const spOverload = Math.round(spWeight * 1.15);
      const bssKg = Math.round((oneRMs.bulgarianSplitSquat || 60) * 0.75);
      const bwlKg = Math.round((oneRMs.barbellWalkingLunges || 70) * 0.70);
      return [
        { id: 'd8_sledOverload', name: `Sled Push Overload (5x 25m @ ${spOverload} kg - 115% RW)`, shortName: 'Sled Push +15%', fatigueScore: 175, timeLossSec: 450, actionTip: `Sobrecarga de ${spOverload} kg (+15%). Quando voltar ao peso oficial na prova, parecerá leve.` },
        { id: 'd8_splitSquat', name: `Bulgarian Split Squats (4x 8/perna @ ${bssKg} kg)`, shortName: `Split Squat (${bssKg}kg)`, fatigueScore: 145, timeLossSec: 420, actionTip: `Estabilidade unilateral de quadril e joelho para sustentar passadas potentes.` },
        { id: 'd8_sledPull', name: `Sled Pull (5x 25m @ ${splWeight} kg)`, shortName: 'Sled Pull 125m', fatigueScore: 130, timeLossSec: 380, actionTip: `Velocidade máxima de transição de corda na caixa demarcada.` },
        { id: 'd8_heavyLunges', name: `Heavy Barbell Walking Lunges (3x 16 passadas @ ${bwlKg} kg)`, shortName: 'Barbell Lunges', fatigueScore: 125, timeLossSec: 360, actionTip: `Tronco ereto e alinhamento do joelho. Carga excêntrica pesada para blindar os quadríceps.` },
        { id: 'd8_heavyFarmers', name: `Farmer's Carry Pesado (3x 100m sem pousar)`, shortName: 'Farmer Pesado', fatigueScore: 100, timeLossSec: 270, actionTip: `Sustente a pegada sem soltar os pesos no chão. Fortalece trapézios e antebraços.` }
      ];
    }

    case 9: { // Corrida Aeróbica Regenerativa (Zona 2)
      return [
        { id: 'd9_runZ2', name: `Corrida Longa Regenerativa (50 min @ ${runningZonesKmh.Z2} km/h)`, shortName: 'Corrida Z2 50m', fatigueScore: 145, timeLossSec: 3000, actionTip: `Manter cadência alta e passadas curtas para amortecer forças de frenagem.` },
        { id: 'd9_mobility', name: 'Alongamento Dinâmico Cadeia Posterior & Tornozelos', shortName: 'Alongamento Dinâmico', fatigueScore: 25, timeLossSec: 900, actionTip: `Recuperação da flexibilidade muscular antes da sessão de transições de quinta.` }
      ];
    }

    case 10: { // Compromised Running Severo (Foco Membros Inferiores) - 4 Rounds
      return [
        { id: 'd10_run', name: `Corrida GRP Sob Acidose (4x [400m + 600m] = 4,0 km @ ${runningZonesKmh.Z3} km/h)`, shortName: 'Corrida GRP 4km', fatigueScore: 180, timeLossSec: 1140, actionTip: `Recuperar a passada nos primeiros 150m após o Sandbag Lunge sem deixar o pace cair.` },
        { id: 'd10_lunges', name: `Sandbag Lunges (4x 50m = 200m @ ${sbWeight} kg)`, shortName: `Lunges 200m (${sbWeight}kg)`, fatigueScore: 160, timeLossSec: 540, actionTip: `200m totais de Lunges na sessão. Bloco de 10 passadas com 2 respirações no topo.` },
        { id: 'd10_farmers', name: `Farmer's Carry (4x 50m = 200m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 200m', fatigueScore: 110, timeLossSec: 240, actionTip: `Trave o abdômen e respire no passo. Não deixe os pesos baterem nas coxas.` },
        { id: 'd10_rest', name: 'Recuperação Ativa entre Rounds (2 min)', shortName: 'Pausas 2 min', fatigueScore: 20, timeLossSec: 480, actionTip: `Caminhada ativa respirando pelo abdômen para eliminar fosfatos e lactato.` }
      ];
    }

    case 11: { // Capacidade de Ergômetros & Eficiência em Burpees
      return [
        { id: 'd11_skiErg', name: 'SkiErg Pacing Prova (3x 1.000m @ Ritmo Alvo)', shortName: 'SkiErg 3x 1km', fatigueScore: 145, timeLossSec: 720, actionTip: `Estabilize o split de 500m logo aos 200m de trabalho. Não acelere cedo demais.` },
        { id: 'd11_rowing', name: 'Rowing Pacing Prova (3x 1.000m @ Ritmo Alvo)', shortName: 'Rowing 3x 1km', fatigueScore: 140, timeLossSec: 720, actionTip: `Cadência rigorosa de 24-26 spm focando na tração de pernas.` },
        { id: 'd11_burpees', name: 'Burpee Broad Jumps Técnica Sob Fadiga (4x 20m)', shortName: 'Burpees 80m', fatigueScore: 125, timeLossSec: 320, actionTip: `Subida em base ampla junto aos pés e salto horizontal constante.` }
      ];
    }

    case 12: { // Simulação de Pico (75% do Volume - Big Brick)
      return [
        { id: 'd12_run', name: `Corrida GRP Fracionada (6x 1km = 6,0 km @ ${runningZonesKmh.Z3} km/h)`, shortName: 'Corrida 6km', fatigueScore: 195, timeLossSec: 1710, actionTip: `Maior volume de corrida do ciclo em ritmo de prova intercalado com 6 estações.` },
        { id: 'd12_wallBalls', name: `Wall Balls Completos (100 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 100r', fatigueScore: 155, timeLossSec: 280, actionTip: `Teste oficial da quebra: ${activeFractionation.wallBallsSets}. Respeite o protocolo de pausas.` },
        { id: 'd12_lunges', name: `Sandbag Lunges Oficiais (100m @ ${sbWeight} kg)`, shortName: 'Lunges 100m', fatigueScore: 150, timeLossSec: 330, actionTip: `100m ininterruptos. Mantenha passadas regulares de 1 metro sem precipitação.` },
        { id: 'd12_sledPush', name: `Sled Push Oficial (50m @ ${spWeight} kg)`, shortName: 'Sled Push 50m', fatigueScore: 140, timeLossSec: 150, actionTip: `50m contínuos. Mantenha passadas curtas e alavanca baixa.` },
        { id: 'd12_burpees', name: 'Burpee Broad Jumps Oficiais (80m)', shortName: 'Burpees 80m', fatigueScore: 130, timeLossSec: 360, actionTip: `Ritmo diesel sustentável sem saltos exagerados que disparem a frequência cardíaca.` },
        { id: 'd12_sledPull', name: `Sled Pull Oficial (50m @ ${splWeight} kg)`, shortName: 'Sled Pull 50m', fatigueScore: 120, timeLossSec: 160, actionTip: `Extensão potente do quadril a cada recuo de pernas.` },
        { id: 'd12_skiErg', name: 'SkiErg Oficial (1.000m)', shortName: 'SkiErg 1km', fatigueScore: 85, timeLossSec: 235, actionTip: `Ritmo controlado de largada de prova sem queimar a largada.` }
      ];
    }

    case 14: { // Ritmo de Prova & Controle de Limiar
      return [
        { id: 'd14_grpRun', name: `Tiros de Pace GRP (5x 1.000m @ ${runningZonesKmh.Z4} km/h)`, shortName: '5x 1km GRP', fatigueScore: 180, timeLossSec: 1425, actionTip: `Pacing cravado no ritmo alvo de prova com 60s de trote em Roxzone simulada.` },
        { id: 'd14_warmup', name: 'Aquecimento Dinâmico (1,5 km Trote + Educativos)', shortName: 'Aquecimento', fatigueScore: 30, timeLossSec: 540, actionTip: `Ativação de tornozelos e técnica de passada circular.` },
        { id: 'd14_cooldown', name: 'Retorno à Calma Regenerativo (1 km Z1)', shortName: 'Trote Z1 1km', fatigueScore: 20, timeLossSec: 360, actionTip: `Normalização cardiopulmonar e redução de lactato pós-tiros.` }
      ];
    }

    case 15: { // Manutenção Neural de Força (Corte de Volume Excêntrico)
      const tbKg = Math.round((oneRMs.trapBarDeadlift || 160) * 0.80);
      return [
        { id: 'd15_trapBar', name: `Trap Bar Deadlift / Squat (3x 5 reps @ ${tbKg} kg - 80% 1RM)`, shortName: `Trap Bar (${tbKg}kg)`, fatigueScore: 150, timeLossSec: 360, actionTip: `Potência concêntrica máxima sem ir até a falha muscular (2,5 min de descanso).` },
        { id: 'd15_sledPushSprint', name: `Sled Push Sprint (3x 12,5m @ ${spWeight} kg)`, shortName: 'Sled Sprint 38m', fatigueScore: 120, timeLossSec: 180, actionTip: `Explosão de largada. Tiros curtos com 2 min de descanso para não gerar acidose residual.` },
        { id: 'd15_sledPullSprint', name: `Sled Pull Sprint (3x 12,5m @ ${splWeight} kg)`, shortName: 'Sled Pull Sprint', fatigueScore: 105, timeLossSec: 180, actionTip: `Tração rápida com foco na velocidade de recolhimento de corda.` }
      ];
    }

    case 16: { // Rodagem Aeróbica Curta & Mobilidade
      return [
        { id: 'd16_runZ2', name: `Rodagem Aeróbica Z2 (35 min @ ${runningZonesKmh.Z2} km/h)`, shortName: 'Corrida Z2 35m', fatigueScore: 125, timeLossSec: 2100, actionTip: `Ritmo relaxado e fluido para oxigenar os tecidos sem estresse biomecânico.` },
        { id: 'd16_mobility', name: 'Mobilidade Torácica, Extensão de Quadril & Ombros', shortName: 'Mobilidade 15m', fatigueScore: 25, timeLossSec: 900, actionTip: `Alívio articular e flexibilidade dos flexores para as transições de amanhã.` }
      ];
    }

    case 17: { // Bricks de Transição Rápida (Roxzone Mastery) - 4 Rounds
      return [
        { id: 'd17_brickRun', name: `Corrida GRP + Saídas de Estação (4x [1km + 400m] = 5,6 km)`, shortName: 'Corrida 5,6km', fatigueScore: 180, timeLossSec: 1600, actionTip: `Transição máxima de 15 segundos entre estação e corrida com trote de 400m no limiar.` },
        { id: 'd17_wb', name: `Wall Balls de Alta Precisão (Round 4: 40 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 40r', fatigueScore: 125, timeLossSec: 120, actionTip: `2 séries de 20 reps perfeitas. Saída imediata para o trote de 400m.` },
        { id: 'd17_lunges', name: `Sandbag Lunges Rápidos (Round 2: 30m @ ${sbWeight} kg)`, shortName: 'Lunges 30m', fatigueScore: 115, timeLossSec: 90, actionTip: `Passadas firmes e cadenciadas mantendo a postura vertical do tronco.` },
        { id: 'd17_burpees', name: 'Burpee Broad Jumps (Round 3: 20m)', shortName: 'Burpees 20m', fatigueScore: 95, timeLossSec: 90, actionTip: `Subida em base ampla para manter a frequência respiratória controlada.` },
        { id: 'd17_farmers', name: `Farmer's Carry (Round 1: 150m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 150m', fatigueScore: 90, timeLossSec: 120, actionTip: `Passadas rápidas sem pausas para simular o percurso completo de prova.` }
      ];
    }

    case 18: { // Polimento de Ergômetros & Cadência
      return [
        { id: 'd18_skiErg', name: 'SkiErg a Ritmo de Prova (3x 500m com 5 min Bike fácil)', shortName: 'SkiErg 1.500m', fatigueScore: 110, timeLossSec: 540, actionTip: `Pacing cravado na cadência da prova, alternando com 5 min de giro na bike.` },
        { id: 'd18_rowing', name: 'Rowing a Ritmo de Prova (3x 500m com 5 min Row fácil)', shortName: 'Rowing 1.500m', fatigueScore: 105, timeLossSec: 540, actionTip: `Foco na tração pura de pernas sem cansar os antebraços e ombros.` },
        { id: 'd18_wallBalls', name: `Wall Balls Técnicos de Ativação (3x 20 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 60r', fatigueScore: 95, timeLossSec: 180, actionTip: `Receber a bola no fundo do agachamento usando o ciclo alongamento-encurtamento.` }
      ];
    }

    case 19: { // Último Ensaio de Ritmo (35% do Volume - Sharpener)
      return [
        { id: 'd19_run', name: `Corrida a Ritmo de Prova (3x 1.000m = 3,0 km @ ${runningZonesKmh.Z3} km/h)`, shortName: 'Corrida 3km', fatigueScore: 160, timeLossSec: 855, actionTip: `3 km de ritmo exato de prova sem acelerar demais nem ultrapassar o limiar.` },
        { id: 'd19_wallBalls', name: `Wall Balls de Ensaio (40 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 40r', fatigueScore: 115, timeLossSec: 110, actionTip: `Ensaio do padrão de quebra (25-15). Terminar a sessão com ampla reserva de energia.` },
        { id: 'd19_lunges', name: `Sandbag Lunges (40m @ ${sbWeight} kg)`, shortName: 'Lunges 40m', fatigueScore: 110, timeLossSec: 120, actionTip: `Execução técnica impecável sem impacto articular nos joelhos.` },
        { id: 'd19_sledPush', name: `Sled Push Técnico (25m @ ${spWeight} kg)`, shortName: 'Sled Push 25m', fatigueScore: 95, timeLossSec: 75, actionTip: `Alavanca perfeita de tronco e passadas de pressão constante.` },
        { id: 'd19_farmers', name: `Farmer's Carry (100m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 100m', fatigueScore: 75, timeLossSec: 80, actionTip: `Passadas firmes e pegada segura para consolidar a sensação de leveza.` },
        { id: 'd19_skiRow', name: 'SkiErg (500m) & Rowing (500m) Moderados', shortName: 'Ski + Row 1km', fatigueScore: 70, timeLossSec: 240, actionTip: `Giro cardiovascular moderado para sincronização de ritmo respiratório.` }
      ];
    }

    case 21: { // Manutenção Funcional & Aeróbico Leve (Início Tapering)
      const gobKg = Math.round((oneRMs.gobletSquat || 40) * 0.70);
      return [
        { id: 'd21_runZ2', name: `Corrida Z2 Tapering (25 min @ ${runningZonesKmh.Z2} km/h)`, shortName: 'Corrida Z2 25m', fatigueScore: 110, timeLossSec: 1500, actionTip: `Corrida leve para manutenção mitocondrial com redução drástica de volume (-55%).` },
        { id: 'd21_strength', name: `Circuito Neural Leve (Goblet Squat ${gobKg}kg, Push Press, Remada 3x8)`, shortName: 'Força Leve 3x8', fatigueScore: 85, timeLossSec: 720, actionTip: `70% da carga habitual sem chegar nem perto da fadiga ou dor muscular tardia.` },
        { id: 'd21_mobility', name: 'Fluxo Articular e Mobilidade Geral (15 min)', shortName: 'Mobilidade 15m', fatigueScore: 20, timeLossSec: 900, actionTip: `Descompressão articular preparando o corpo para os últimos dias de ativação.` }
      ];
    }

    case 22: { // Rotação Suave de Máquinas & Corrida
      return [
        { id: 'd22_rotation', name: 'Rotação Contínua (2 Rounds: 5m Bike + 5m Ski + 5m Row + 5m Corrida)', shortName: 'Rotação 40 min', fatigueScore: 120, timeLossSec: 2400, actionTip: `Fluxo sanguíneo contínuo a ritmo regenerativo para nutrir tendões e ligamentos.` },
        { id: 'd22_mobility', name: 'Soltura Miofascial Suave & Respiração Guiada', shortName: 'Soltura/Resp.', fatigueScore: 20, timeLossSec: 600, actionTip: `Redução dos níveis de cortisol e ativação do sistema nervoso parassimpático.` }
      ];
    }

    case 23: { // Ativação Neuromuscular (Peak Sharpener)
      return [
        { id: 'd23_strides', name: `Tiros de Ativação GRP (4x 400m @ ${runningZonesKmh.Z3} km/h)`, shortName: '4x 400m GRP', fatigueScore: 135, timeLossSec: 480, actionTip: `Exatamente no ritmo de prova com 90s de caminhada para despertar a reatividade neural.` },
        { id: 'd23_emom', name: 'EMOM Técnico das Estações (8 min - 30s trabalho / 30s descanso)', shortName: 'EMOM 8 Estações', fatigueScore: 110, timeLossSec: 480, actionTip: `Passagem técnica pelas 8 estações (30s cada) sem fadiga ou estresse metabólico.` },
        { id: 'd23_warmup', name: 'Trote Leve de Aquecimento (10 min)', shortName: 'Aquecimento 10m', fatigueScore: 25, timeLossSec: 600, actionTip: `Preparação neuromuscular inicial sem elevação desnecessária da temperatura.` }
      ];
    }

    case 24: { // Descanso Ativo / Mobilidade Pura
      return [
        { id: 'd24_walk', name: 'Caminhada Regenerativa ao Ar Livre (25 min)', shortName: 'Caminhada 25m', fatigueScore: 50, timeLossSec: 1500, actionTip: `Ativação suave da bomba muscular da panturrilha sem gerar microlesão muscular.` },
        { id: 'd24_mobility', name: 'Mobilidade Suave de Quadril, Coluna & Tornozelos', shortName: 'Mobilidade 15m', fatigueScore: 20, timeLossSec: 900, actionTip: `Preservação da amplitude de movimento para o dia do simulado oficial.` }
      ];
    }

    case 25: { // Shakeout Run (Ativação Pré-Prova)
      return [
        { id: 'd25_shakeout', name: `Trote de Desbloqueio Z1 (15 min @ ${runningZonesKmh.Z1} km/h)`, shortName: 'Trote Z1 15m', fatigueScore: 70, timeLossSec: 900, actionTip: `Corrida regenerativa super leve para soltar as pernas e diminuir a tensão nervosa.` },
        { id: 'd25_strides', name: 'Retas Progressivas de Reatividade (3x 80m com retorno a passo)', shortName: '3x 80m Strides', fatigueScore: 55, timeLossSec: 180, actionTip: `Aceleração progressiva fluida para acordar os fusos neuromusculares sem gastar glicogênio.` },
        { id: 'd25_protocol', name: 'Protocolo de Véspera (Hidratação com Eletrólitos & Jantar de Carbos)', shortName: 'Ceia & Hidratação', fatigueScore: 30, timeLossSec: 1800, actionTip: `Saturação de água e carboidratos de fácil digestão para largar 100% abastecido.` }
      ];
    }

    case 26: // DIA DO SIMULADO OFICIAL HYROX
    default: {
      return [
        { id: 'd26_run', name: `Corrida da Prova (8x 1km = 8,0 km @ ${runningZonesKmh.Z3} km/h)`, shortName: 'Corrida 8x1km', fatigueScore: 210, timeLossSec: 2280, actionTip: `Regra de Ouro: 1º km a ${goalPace}/km (+15s mais lento anti-fade) e os 7 km seguintes no GRP.` },
        { id: 'd26_sledPush', name: `Estação 2: Sled Push Oficial (50m @ ${spWeight} kg)`, shortName: `Sled Push (${spWeight}kg)`, fatigueScore: 165, timeLossSec: 150, actionTip: `Passadas curtas em 45°. Se parar no meio, recomeçar exige o dobro de energia.` },
        { id: 'd26_wallBalls', name: `Estação 8: Wall Balls Oficiais (100 reps @ ${wbWeight} kg)`, shortName: 'Wall Balls 100r', fatigueScore: 158, timeLossSec: 270, actionTip: `Quebra obrigatória (${activeFractionation.wallBallsSets}) com 3 a 4 respirações antes de falhar.` },
        { id: 'd26_lunges', name: `Estação 7: Sandbag Lunges Oficiais (100m @ ${sbWeight} kg)`, shortName: `Lunges 100m (${sbWeight}kg)`, fatigueScore: 142, timeLossSec: 320, actionTip: `Mantenha o saco firme nos ombros. É proibido soltar o saco no chão para não ser penalizado.` },
        { id: 'd26_roxzone', name: `Roxzones Oficiais (16 passagens @ meta de ${roxzoneTargetSec}s)`, shortName: 'Roxzones 16x', fatigueScore: 125, timeLossSec: 16 * roxzoneTargetSec, actionTip: `Protocolo dos 3 Passos em todas as 16 transições para economizar até 3 a 5 minutos na prova.` },
        { id: 'd26_sledPull', name: `Estação 3: Sled Pull Oficial (50m @ ${splWeight} kg)`, shortName: `Sled Pull (${splWeight}kg)`, fatigueScore: 118, timeLossSec: 160, actionTip: `Encaixe o quadril e recue na caixa demarcada sem puxar com os braços isolados.` },
        { id: 'd26_burpees', name: 'Estação 4: Burpee Broad Jumps Oficiais (80m)', shortName: 'Burpees 80m', fatigueScore: 112, timeLossSec: 340, actionTip: `Subida com pés afastados (step-up) para não sobrecarregar os flexores do quadril.` },
        { id: 'd26_farmers', name: `Estação 6: Farmer's Carry Oficial (200m @ 2x ${kbWeight} kg)`, shortName: 'Farmer 200m', fatigueScore: 82, timeLossSec: 160, actionTip: `Passadas firmes e rápidas com escápulas travadas. Não solte os pesos.` },
        { id: 'd26_rowing', name: 'Estação 5: Rowing Oficial (1.000m)', shortName: 'Rowing 1km', fatigueScore: 56, timeLossSec: 235, actionTip: `Ritmo diesel a 24-26 spm. Use a estação para estabilizar o padrão ventilatório.` },
        { id: 'd26_skiErg', name: 'Estação 1: SkiErg Oficial (1.000m)', shortName: 'SkiErg 1km', fatigueScore: 50, timeLossSec: 235, actionTip: `Use o peso corporal e flexão do quadril. Guarde as pernas para os trenós.` }
      ];
    }
  }
};

// ==========================================
// MOTOR DE ORQUESTRAÇÃO & PERIODIZAÇÃO DINÂMICA (7 A 365 DIAS) - FEATURE 013
// ==========================================
const DEFAULT_PERIOD_CONFIG = {
  preset: 'HYROX_26D',
  startDateIso: '2026-11-10',
  endDateIso: '2026-12-05',
  totalDays: 26,
  raceTitle: 'Simulado Oficial HYROX'
};

const PERIODIZATION_PHASE_BLUEPRINTS = [
  {
    id: 1,
    key: 'BASE',
    title: 'Fase 1 (Base): Calibração de Ritmo e Fundações Aeróbicas',
    shortLabel: 'M1 • Base',
    ratio: 0.30,
    minDays: 1,
    priority: 2,
    volumeRel: 85,
    intensitySpec: 85,
    volumeFactor: 0.85,
    focus: 'Adaptação inicial às transições, base aeróbica Z2 e validação das cargas oficiais da divisão.',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 2,
    key: 'OVERLOAD',
    title: 'Fase 2 (Sobrecarga): Pico de Volume e Tolerância ao Lactato',
    shortLabel: 'M2 • Pico',
    ratio: 0.30,
    minDays: 1,
    priority: 1,
    volumeRel: 100,
    intensitySpec: 95,
    volumeFactor: 1.00,
    focus: 'Maior acúmulo de fadiga controlada, força pesada unilateral/bilateral e simulação parcial da prova.',
    color: 'from-red-600 to-rose-700'
  },
  {
    id: 3,
    key: 'SPECIFIC',
    title: 'Fase 3 (Específico): Velocidade de Transição e Pré-Polimento',
    shortLabel: 'M3 • Específico',
    ratio: 0.25,
    minDays: 1,
    priority: 3,
    volumeRel: 75,
    intensitySpec: 100,
    volumeFactor: 0.75,
    focus: 'Corte de 25% do volume excêntrico e precisão cirúrgica nas 16 passagens de Roxzone em ritmo de prova.',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 4,
    key: 'TAPERING',
    title: 'Fase 4 (Polimento / Competitivo): Tapering & Supercompensação',
    shortLabel: 'M4 • Polimento',
    ratio: 0.15,
    minDays: 2,
    priority: 4,
    volumeRel: 45,
    intensitySpec: 90,
    volumeFactor: 0.45,
    focus: 'Corte de 55% do volume mantendo estímulo neural leve para pico máximo de energia no Dia do Simulado.',
    color: 'from-emerald-500 to-teal-600'
  }
];

const PT_BR_WEEKDAYS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado'
];

const PT_BR_SHORT_MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const parseIsoDateUtc = (isoStr) => {
  if (typeof isoStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr.trim())) return null;
  const [y, m, d] = isoStr.trim().split('-').map((n) => parseInt(n, 10));
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return dt;
};

const addUtcDaysToIso = (isoStr, offsetDays) => {
  const base = parseIsoDateUtc(isoStr) || parseIsoDateUtc(DEFAULT_PERIOD_CONFIG.startDateIso);
  const dt = new Date(base.getTime() + (parseInt(offsetDays, 10) || 0) * 86400000);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatDateShortBr = (isoStr) => {
  const dt = parseIsoDateUtc(isoStr);
  if (!dt) return '--/--';
  return `${String(dt.getUTCDate()).padStart(2, '0')}/${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
};

const formatDateLabelHeaderBr = (isoStr) => {
  const dt = parseIsoDateUtc(isoStr);
  if (!dt) return '--';
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${PT_BR_SHORT_MONTHS[dt.getUTCMonth()]}`;
};

const getWeekdayBr = (isoStr) => {
  const dt = parseIsoDateUtc(isoStr);
  return dt ? PT_BR_WEEKDAYS[dt.getUTCDay()] : 'Treino';
};

const calculateInclusiveDays = (startDateIso, endDateIso) => {
  const s = parseIsoDateUtc(startDateIso);
  const e = parseIsoDateUtc(endDateIso);
  if (!s || !e) return null;
  const diffDays = Math.round((e.getTime() - s.getTime()) / 86400000) + 1;
  return diffDays;
};

const computeEndDateIso = (startDateIso, totalDays) => {
  const clamped = Math.max(7, Math.min(365, parseInt(totalDays, 10) || 26));
  return addUtcDaysToIso(startDateIso, clamped - 1);
};

const sanitizePeriodConfig = (rawCfg) => {
  const baseStart = (rawCfg && parseIsoDateUtc(rawCfg.startDateIso))
    ? rawCfg.startDateIso
    : DEFAULT_PERIOD_CONFIG.startDateIso;
  let totalDays = 26;
  if (rawCfg && rawCfg.totalDays !== undefined && Number.isFinite(Number(rawCfg.totalDays))) {
    totalDays = Math.max(7, Math.min(365, Math.round(Number(rawCfg.totalDays))));
  } else if (rawCfg && rawCfg.endDateIso) {
    const calc = calculateInclusiveDays(baseStart, rawCfg.endDateIso);
    if (calc !== null && calc >= 7 && calc <= 365) totalDays = calc;
  }
  const endDateIso = computeEndDateIso(baseStart, totalDays);
  const preset = rawCfg && rawCfg.preset === 'HYROX_26D' && totalDays === 26
    ? 'HYROX_26D'
    : (totalDays === 26 && (!rawCfg || rawCfg.preset !== 'CUSTOM') ? 'HYROX_26D' : 'CUSTOM');
  return {
    preset,
    startDateIso: baseStart,
    endDateIso,
    totalDays,
    raceTitle: String((rawCfg && rawCfg.raceTitle) || 'Simulado Oficial HYROX').slice(0, 60)
  };
};

// Algoritmo Determinístico de Alocação Proporcional (Largest Remainder Method)
// Garante soma exata = totalDays, mínimos por fase ([1,1,1,2]) e empate [6,7,7,6] para 26 dias
const allocatePhaseDaysLargestRemainder = (rawTotalDays) => {
  const totalDays = Math.max(7, Math.min(365, Math.round(Number(rawTotalDays) || 26)));
  if (totalDays === 26) {
    return [6, 7, 7, 6];
  }
  const mins = PERIODIZATION_PHASE_BLUEPRINTS.map((p) => p.minDays);
  const exacts = PERIODIZATION_PHASE_BLUEPRINTS.map((p) => p.ratio * totalDays);
  const assigned = exacts.map((val, idx) => Math.max(mins[idx], Math.floor(val)));

  let currentSum = assigned.reduce((a, b) => a + b, 0);
  while (currentSum > totalDays) {
    // Se algum mínimo elevou acima do total (protegido para total >= 7, mas defensivo)
    let bestIdx = -1;
    let bestFrac = 2;
    for (let i = 0; i < assigned.length; i++) {
      if (assigned[i] > mins[i]) {
        const diff = assigned[i] - exacts[i];
        if (diff < bestFrac) { bestFrac = diff; bestIdx = i; }
      }
    }
    if (bestIdx === -1) break;
    assigned[bestIdx] -= 1;
    currentSum -= 1;
  }

  let remainder = totalDays - currentSum;
  if (remainder > 0) {
    const rankOrder = PERIODIZATION_PHASE_BLUEPRINTS.map((bp, idx) => ({
      idx,
      frac: exacts[idx] - Math.floor(exacts[idx]),
      wasFlooredAboveExact: assigned[idx] > exacts[idx],
      priority: bp.priority
    })).sort((a, b) => {
      const effA = a.wasFlooredAboveExact ? -1 : a.frac;
      const effB = b.wasFlooredAboveExact ? -1 : b.frac;
      if (Math.abs(effB - effA) > 1e-9) return effB - effA;
      return a.priority - b.priority;
    });

    let cursor = 0;
    while (remainder > 0) {
      const targetIdx = rankOrder[cursor % rankOrder.length].idx;
      assigned[targetIdx] += 1;
      remainder -= 1;
      cursor += 1;
    }
  }
  return assigned;
};

// Re-escala métricas diárias de distância/duração quando o bloco está fora do ciclo 26D canônico
const buildDynamicDayFromTemplate = ({ dayNum, dateIso, microcycle, templateDay, phaseVolScale, isRestDay, isRaceDay, isActivationDay }) => {
  const baseTpl = templateDay || CANONICAL_WORKOUT_DAYS_26D[0];
  const dateStr = formatDateShortBr(dateIso);
  const weekdayStr = getWeekdayBr(dateIso);

  if (isRaceDay) {
    const raceTpl = CANONICAL_WORKOUT_DAYS_26D[25];
    const baseKm = getDayPlannedRunDistanceKm(raceTpl);
    return {
      ...raceTpl,
      dayNum,
      templateDayNum: 26,
      dateIso,
      date: dateStr,
      weekday: weekdayStr,
      microcycle: microcycle.id,
      plannedRunKm: baseKm,
      plannedRPE: raceTpl.loadIndex === 0 ? 0 : raceTpl.loadIndex + 9,
      plannedDurationMin: raceTpl.durationMin,
      plannedSRPE: raceTpl.loadIndex === 0 ? 0 : raceTpl.durationMin * (raceTpl.loadIndex + 9)
    };
  }

  if (isActivationDay) {
    const actTpl = CANONICAL_WORKOUT_DAYS_26D[24];
    const baseKm = getDayPlannedRunDistanceKm(actTpl);
    return {
      ...actTpl,
      dayNum,
      templateDayNum: 25,
      dateIso,
      date: dateStr,
      weekday: weekdayStr,
      microcycle: microcycle.id,
      plannedRunKm: baseKm,
      plannedRPE: actTpl.loadIndex + 9,
      plannedDurationMin: actTpl.durationMin,
      plannedSRPE: actTpl.durationMin * (actTpl.loadIndex + 9)
    };
  }

  if (isRestDay) {
    const restTpl = CANONICAL_WORKOUT_DAYS_26D[5];
    return {
      ...restTpl,
      dayNum,
      templateDayNum: 6,
      dateIso,
      date: dateStr,
      weekday: weekdayStr,
      microcycle: microcycle.id,
      plannedRunKm: 0,
      plannedRPE: 0,
      plannedDurationMin: restTpl.durationMin,
      plannedSRPE: 0
    };
  }

  // Escala suave para manter o corte de -55% no Tapering consistente entre fases
  const tplPhaseFactor = baseTpl.microcycle === 4 ? 0.50 : baseTpl.microcycle === 3 ? 0.78 : baseTpl.microcycle === 2 ? 1.0 : 0.85;
  const relScale = phaseVolScale / Math.max(0.35, tplPhaseFactor);
  const clampedScale = Math.max(0.45, Math.min(1.15, relScale));
  const durationMin = Math.max(20, Math.round((baseTpl.durationMin * clampedScale) / 5) * 5);
  const rawKm = getDayPlannedRunDistanceKm(baseTpl);
  const plannedRunKm = rawKm > 0 ? Math.round(rawKm * clampedScale * 10) / 10 : 0;
  const loadIndex = microcycle.id === 4
    ? Math.max(2, Math.min(6, Math.round(baseTpl.loadIndex * 0.65)))
    : Math.max(2, Math.min(9, baseTpl.loadIndex));
  const plannedRPE = loadIndex === 0 ? 0 : loadIndex + 9;

  return {
    ...baseTpl,
    dayNum,
    templateDayNum: baseTpl.dayNum,
    dateIso,
    date: dateStr,
    weekday: weekdayStr,
    microcycle: microcycle.id,
    loadIndex,
    durationMin,
    plannedDurationMin: durationMin,
    plannedRunKm,
    plannedRPE,
    plannedSRPE: durationMin * plannedRPE,
    volumeDesc: baseTpl.volumeDesc.includes('min')
      ? baseTpl.volumeDesc.replace(/^\d+\s*min/, `${durationMin} min`)
      : `${durationMin} min • ${baseTpl.volumeDesc}`
  };
};

// Função Pura Central: Gera fases + sessões diárias + auditoria matemática bottom-up (Delta = 0)
const generateDynamicPeriodization = (rawPeriodConfig) => {
  const config = sanitizePeriodConfig(rawPeriodConfig);
  const { preset, startDateIso, totalDays } = config;
  const isCanonical26 = totalDays === 26 && preset === 'HYROX_26D';

  const phaseDaysArr = allocatePhaseDaysLargestRemainder(totalDays);
  const poolsByMc = {
    1: CANONICAL_WORKOUT_DAYS_26D.slice(0, 5),
    2: CANONICAL_WORKOUT_DAYS_26D.slice(6, 12),
    3: CANONICAL_WORKOUT_DAYS_26D.slice(13, 19),
    4: CANONICAL_WORKOUT_DAYS_26D.slice(20, 24)
  };

  let dayCursor = 1;
  const microcycles = [];
  const workoutDays = [];

  for (let pIdx = 0; pIdx < 4; pIdx++) {
    const blueprint = PERIODIZATION_PHASE_BLUEPRINTS[pIdx];
    const dayCount = phaseDaysArr[pIdx];
    const startDay = dayCursor;
    const endDay = dayCursor + dayCount - 1;
    const phaseStartIso = addUtcDaysToIso(startDateIso, startDay - 1);
    const phaseEndIso = addUtcDaysToIso(startDateIso, endDay - 1);

    const mcMeta = isCanonical26
      ? {
          ...CANONICAL_MICROCYCLES_26D[pIdx],
          shortLabel: blueprint.shortLabel,
          startDay,
          endDay,
          dayCount,
          dates: `${formatDateShortBr(phaseStartIso)} a ${formatDateShortBr(phaseEndIso)} (${dayCount} dias)`
        }
      : {
          id: blueprint.id,
          key: blueprint.key,
          title: blueprint.title,
          shortLabel: blueprint.shortLabel,
          startDay,
          endDay,
          dayCount,
          dates: `${formatDateShortBr(phaseStartIso)} a ${formatDateShortBr(phaseEndIso)} (${dayCount} dias)`,
          volumeRel: blueprint.volumeRel,
          intensitySpec: blueprint.intensitySpec,
          focus: blueprint.focus,
          color: blueprint.color
        };

    const pool = poolsByMc[blueprint.id];
    const phaseDays = [];
    for (let offset = 0; offset < dayCount; offset++) {
      const currentDayNum = startDay + offset;
      const dateIso = addUtcDaysToIso(startDateIso, currentDayNum - 1);

      let builtDay;
      if (isCanonical26) {
        const canTpl = CANONICAL_WORKOUT_DAYS_26D[currentDayNum - 1];
        const plannedRunKm = getDayPlannedRunDistanceKm(canTpl);
        const plannedRPE = canTpl.loadIndex === 0 ? 0 : canTpl.loadIndex + 9;
        builtDay = {
          ...canTpl,
          templateDayNum: canTpl.dayNum,
          dateIso,
          date: formatDateShortBr(dateIso),
          weekday: getWeekdayBr(dateIso),
          plannedRunKm,
          plannedRPE,
          plannedDurationMin: canTpl.durationMin,
          plannedSRPE: canTpl.loadIndex === 0 ? 0 : canTpl.durationMin * plannedRPE
        };
      } else {
        const isRaceDay = pIdx === 3 && offset === dayCount - 1;
        const isActivationDay = pIdx === 3 && dayCount >= 2 && offset === dayCount - 2;
        const isTaperingPreRest = pIdx === 3 && dayCount >= 4 && offset === dayCount - 3;
        const isPeriodicRest = pIdx < 3 && (
          (dayCount >= 4 && offset === dayCount - 1) ||
          (offset > 0 && offset < dayCount - 2 && (offset + 1) % 7 === 0)
        );
        const isRestDay = isTaperingPreRest || isPeriodicRest;
        const tpl = pool[offset % pool.length];
        builtDay = buildDynamicDayFromTemplate({
          dayNum: currentDayNum,
          dateIso,
          microcycle: mcMeta,
          templateDay: tpl,
          phaseVolScale: blueprint.volumeFactor,
          isRestDay,
          isRaceDay,
          isActivationDay
        });
      }

      phaseDays.push(builtDay);
      workoutDays.push(builtDay);
    }

    // Bottom-Up strictly accumulated per phase
    const phaseDistanceKm = Math.round(phaseDays.reduce((acc, d) => acc + (d.plannedRunKm || 0), 0) * 10) / 10;
    const phaseDurationMin = phaseDays.reduce((acc, d) => acc + (d.plannedDurationMin || 0), 0);
    const phaseSRPE = phaseDays.reduce((acc, d) => acc + (d.plannedSRPE || 0), 0);
    const activeSessions = phaseDays.filter((d) => d.category !== 'REST').length;
    const restSessions = phaseDays.filter((d) => d.category === 'REST').length;

    microcycles.push({
      ...mcMeta,
      plannedDistanceKm: phaseDistanceKm,
      plannedDurationMin: phaseDurationMin,
      plannedSRPE: phaseSRPE,
      activeSessions,
      restSessions,
      avgDailySRPE: Math.round(phaseSRPE / Math.max(1, dayCount))
    });

    dayCursor += dayCount;
  }

  const audit = validatePeriodizationMath(config, microcycles, workoutDays);
  return {
    config,
    microcycles,
    workoutDays,
    audit
  };
};

// Auditoria Matemática Bottom-Up: garante Zero Divergência (Delta = 0) entre dias, fases e ciclo total
const validatePeriodizationMath = (config, microcycles, workoutDays) => {
  const daysFromPhases = microcycles.reduce((acc, m) => acc + m.dayCount, 0);
  const distFromDays = Math.round(workoutDays.reduce((acc, d) => acc + (d.plannedRunKm || 0), 0) * 10) / 10;
  const distFromPhases = Math.round(microcycles.reduce((acc, m) => acc + (m.plannedDistanceKm || 0), 0) * 10) / 10;

  const durFromDays = workoutDays.reduce((acc, d) => acc + (d.plannedDurationMin || 0), 0);
  const durFromPhases = microcycles.reduce((acc, m) => acc + (m.plannedDurationMin || 0), 0);

  const sRpeFromDays = workoutDays.reduce((acc, d) => acc + (d.plannedSRPE || 0), 0);
  const sRpeFromPhases = microcycles.reduce((acc, m) => acc + (m.plannedSRPE || 0), 0);

  const activeFromDays = workoutDays.filter((d) => d.category !== 'REST').length;
  const activeFromPhases = microcycles.reduce((acc, m) => acc + m.activeSessions, 0);
  const restFromDays = workoutDays.filter((d) => d.category === 'REST').length;
  const restFromPhases = microcycles.reduce((acc, m) => acc + m.restSessions, 0);

  const daysDelta = Math.abs(config.totalDays - daysFromPhases) + Math.abs(config.totalDays - workoutDays.length);
  const distanceDelta = Math.round(Math.abs(distFromDays - distFromPhases) * 10) / 10;
  const durationDelta = Math.abs(durFromDays - durFromPhases);
  const sRpeDelta = Math.abs(sRpeFromDays - sRpeFromPhases);
  const activeSessionsDelta = Math.abs(activeFromDays - activeFromPhases);
  const restSessionsDelta = Math.abs(restFromDays - restFromPhases);

  const overloadAvg = microcycles[1]?.avgDailySRPE || 1;
  const taperAvg = microcycles[3]?.avgDailySRPE || 0;
  const volumeDropTaperingPct = overloadAvg > 0 ? Math.round(((overloadAvg - taperAvg) / overloadAvg) * 100) : 0;

  const isValid =
    daysDelta === 0 &&
    distanceDelta <= 0.1 &&
    durationDelta === 0 &&
    sRpeDelta === 0 &&
    activeSessionsDelta === 0 &&
    restSessionsDelta === 0;

  return {
    isValid,
    totalDays: config.totalDays,
    daysDelta,
    totalDistanceKm: distFromDays,
    distanceDelta,
    totalDurationMin: durFromDays,
    durationDelta,
    totalSRPE: sRpeFromDays,
    sRpeDelta,
    activeSessions: activeFromDays,
    activeSessionsDelta,
    restSessions: restFromDays,
    restSessionsDelta,
    volumeDropTaperingPct
  };
};

if (typeof window !== 'undefined') {
  window.__HYROX_PERIODIZATION__ = {
    DEFAULT_PERIOD_CONFIG,
    calculateInclusiveDays,
    computeEndDateIso,
    allocatePhaseDaysLargestRemainder,
    generateDynamicPeriodization,
    validatePeriodizationMath
  };
}

// Motor Analítico de Cálculo de Métricas e Radar 5D para qualquer Aluno/Atleta guardado no Banco de Dados (Feature 006)
const computeRecordSummaryMetrics = (record) => {
  if (!record || typeof record !== 'object') {
    return {
      doneCount: 0,
      progressPct: 0,
      loggedLoadUnits: 0,
      confirmedDistanceKm: 0,
      avgConfirmedSpeedKmh: 12.6,
      avgConfirmedPaceStr: '04:45',
      grpSpeedKmh: 12.6,
      grpPaceStr: '04:45',
      totalRoxzoneSec: 352,
      avg1RMKg: 80,
      relativeBackSquat: 1.4,
      radar: { strength: 70, endurance: 70, mobility: 70, power: 70, speed: 70, overall: 70 }
    };
  }
  const weight = Math.max(35, Math.min(200, parseFloat(record.athleteWeight) || 75));
  const paceStr = typeof record.goalPace === 'string' && record.goalPace.includes(':') ? record.goalPace : '04:45';
  const zones = record.runningZonesKmh && typeof record.runningZonesKmh === 'object'
    ? record.runningZonesKmh
    : buildDefaultRunningZonesKmh(paceStr);
  const completed = record.completedDays && typeof record.completedDays === 'object' ? record.completedDays : {};
  const logs = record.dayLogs && typeof record.dayLogs === 'object' ? record.dayLogs : {};
  const rms = record.oneRMs && typeof record.oneRMs === 'object' ? record.oneRMs : {};
  const roxSec = Math.max(12, Math.min(60, parseInt(record.roxzoneTargetSec, 10) || 22));
  const fracKey = ['SAFE_80_20', 'BALANCED_PARETO', 'ELITE_DENSITY'].includes(record.fractionationProfile)
    ? record.fractionationProfile
    : 'BALANCED_PARETO';

  const recPeriod = generateDynamicPeriodization(record.periodConfig || DEFAULT_PERIOD_CONFIG);
  const recDays = recPeriod.workoutDays;
  const doneCount = recDays.filter((d) => Boolean(completed[d.dayNum])).length;
  const progressPct = Math.round((doneCount / Math.max(1, recDays.length)) * 100);

  let loggedLoadUnits = 0;
  let confirmedDistanceKm = 0;
  let speedSum = 0;
  let speedCount = 0;

  recDays.forEach((d) => {
    const isDone = Boolean(completed[d.dayNum]);
    const log = logs[d.dayNum] || {};
    if (isDone) {
      const rpe = log.rpe !== undefined ? Number(log.rpe) : (d.loadIndex === 0 ? 0 : d.loadIndex + 9);
      const dur = log.duration !== undefined ? Number(log.duration) : d.durationMin;
      loggedLoadUnits += Math.round(rpe * dur);
      const dist = log.distanceKm !== undefined ? Number(log.distanceKm) : getDayPlannedRunDistanceKm(d);
      confirmedDistanceKm += dist;
      const zKey = log.usedZone || getDayPrescribedZoneKey(d);
      const spd = log.usedSpeedKmh !== undefined
        ? Number(log.usedSpeedKmh)
        : (zKey !== 'REST' ? (zones[zKey] || zones.Z3 || 12.6) : 0);
      if (spd > 0 && d.category !== 'REST') {
        speedSum += spd;
        speedCount += 1;
      }
    }
  });

  const grpSpeedKmh = Number(zones.Z3) || paceSecToKmh(paceStrToSeconds(paceStr, 285));
  const avgConfirmedSpeedKmh = speedCount > 0 ? Math.round((speedSum / speedCount) * 10) / 10 : grpSpeedKmh;
  const avgConfirmedPaceStr = kmhToPaceStr(avgConfirmedSpeedKmh);

  const bs = Number(rms.backSquat) || 110;
  const dl = Number(rms.trapBarDeadlift) || 140;
  const rdl = Number(rms.rdl) || 100;
  const pp = Number(rms.dbPushPress) || 24;
  const lunge = Number(rms.barbellWalkingLunges) || 60;
  const bss = Number(rms.bulgarianSplitSquat) || 60;

  const strengthRatio = (bs / (weight * 1.65) + dl / (weight * 2.05) + rdl / (weight * 1.45)) / 3;
  const strengthScore = Math.min(100, Math.max(25, Math.round(strengthRatio * 82)));

  const grpSec = paceStrToSeconds(paceStr, 285);
  const paceScore = Math.min(100, Math.max(30, Math.round(((375 - grpSec) / (375 - 220)) * 60 + 35)));
  const z2SpeedBonus = Math.min(10, Math.max(-8, Math.round(((Number(zones.Z2) || 11.0) - 10.5) * 2.0)));
  const enduranceScore = Math.min(100, Math.max(20, Math.round(paceScore * 0.65 + (progressPct * 0.35) + z2SpeedBonus)));

  const roxScore = Math.min(100, Math.max(40, Math.round(((45 - roxSec) / (45 - 15)) * 55 + 45)));
  const unilateralRatio = ((lunge + bss) / 2) / (weight * 0.9);
  const mobilityScore = Math.min(100, Math.max(42, Math.round(roxScore * 0.55 + Math.min(100, unilateralRatio * 80) * 0.45)));

  const powerRatio = (pp * 2) / (weight * 0.72) * 0.5 + (dl / (weight * 2.0)) * 0.5;
  const fracBonus = fracKey === 'ELITE_DENSITY' ? 8 : fracKey === 'BALANCED_PARETO' ? 4 : 0;
  const powerScore = Math.min(100, Math.max(40, Math.round(powerRatio * 78 + fracBonus)));

  const z4z5Bonus = Math.min(14, Math.max(-8, Math.round((((Number(zones.Z4) || 13.3) + (Number(zones.Z5) || 14.0)) / 2 - 13.0) * 3)));
  const speedScore = Math.min(100, Math.max(40, Math.round(paceScore * 0.72 + roxScore * 0.28 + z4z5Bonus)));
  const overall = Math.round((strengthScore + enduranceScore + mobilityScore + powerScore + speedScore) / 5);

  const rmValues = Object.values(STRENGTH_EXERCISES).map((ex) => Number(rms[ex.id]) || ex.default1RM);
  const avg1RMKg = Math.round((rmValues.reduce((a, b) => a + b, 0) / rmValues.length) * 10) / 10;

  return {
    doneCount,
    totalDays: recDays.length,
    progressPct,
    loggedLoadUnits,
    confirmedDistanceKm: Math.round(confirmedDistanceKm * 10) / 10,
    avgConfirmedSpeedKmh,
    avgConfirmedPaceStr,
    grpSpeedKmh,
    grpPaceStr: paceStr,
    totalRoxzoneSec: roxSec * 16,
    avg1RMKg,
    relativeBackSquat: Math.round((bs / weight) * 100) / 100,
    radar: {
      strength: strengthScore,
      endurance: enduranceScore,
      mobility: mobilityScore,
      power: powerScore,
      speed: speedScore,
      overall
    }
  };
};

// Empacotador PDF-1.4 Nativo em Formato 9:16 (540pt x 960pt = 1080px x 1920px HD) — Zero Dependências Externas (Feature 007)
const buildPdfBlobFromJpegDataUrl = (jpegDataUrl, imgWidth = 1080, imgHeight = 1920) => {
  const base64Data = String(jpegDataUrl || '').split(',')[1] || '';
  const binaryStr = atob(base64Data);
  const imgBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    imgBytes[i] = binaryStr.charCodeAt(i);
  }

  // Dimensões exatas 9:16 em pontos tipográficos PDF (540pt x 960pt -> razão 9:16 = 0.5625)
  const pageW = 540;
  const pageH = 960;
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let byteLength = 0;

  const pushStr = (str) => {
    const arr = encoder.encode(str);
    chunks.push(arr);
    byteLength += arr.length;
  };
  const pushBytes = (arr) => {
    chunks.push(arr);
    byteLength += arr.length;
  };
  const markObj = (objNum) => {
    offsets[objNum] = byteLength;
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // Objeto 1: Catalog
  markObj(1);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Objeto 2: Pages
  markObj(2);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // Objeto 3: Page (9:16 -> 540 x 960 pt)
  markObj(3);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // Objeto 4: Image XObject (JPEG DCTDecode 1080x1920)
  markObj(4);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
  );
  pushBytes(imgBytes);
  pushStr('\nendstream\nendobj\n');

  // Objeto 5: Content Stream que desenha a imagem preenchendo 100% da página 9:16
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im1 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);
  markObj(5);
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // Tabela XREF
  const xrefOffset = byteLength;
  pushStr('xref\n0 6\n0000000000 65535 f \n');
  for (let idx = 1; idx <= 5; idx++) {
    const offStr = String(offsets[idx] || 0).padStart(10, '0');
    pushStr(`${offStr} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks, { type: 'application/pdf' });
};

// Motor Gráfico Canvas HD 9:16 (1080x1920) com Controle Estrito de Margens e Auto-Fit Tipográfico (Feature 007)
const renderWorkoutPoster9x16ToCanvas = (payload) => {
  const W = 1080;
  const H = 1920;
  const M = 44; // Margem externa lateral fixa (esquerda = 44, direita = 1036)
  const FULL_W = W - M * 2; // 992px de largura útil dos cartões
  const PAD_X = 26; // Padding interno lateral mínimo dentro de cada cartão
  const TEXT_X = M + PAD_X; // 70px
  const MAX_TEXT_W = FULL_W - PAD_X * 2; // 940px de largura máxima segura de texto

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const {
    athleteName = 'Atleta HYROX',
    athleteRole = 'Ciclo HYROX',
    divisionName = 'Men Open',
    division = DIVISIONS.MEN_OPEN,
    athleteWeight = 75,
    goalPace = '04:45',
    runningZonesKmh = {},
    workout = CANONICAL_WORKOUT_DAYS_26D[0],
    microcycle = CANONICAL_MICROCYCLES_26D[0],
    totalDays = 26,
    prescribedZoneKey = 'Z3',
    currentLog = {},
    isCompleted = false,
    paretoDirective = {},
    oneRMs = {},
    customPcts = {},
    dailyNutrition = {},
    roxzoneTargetSec = 22
  } = payload || {};

  const roundRect = (x, y, w, h, r, fill, stroke, lineW = 2) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineW;
      ctx.stroke();
    }
  };

  // Garante que uma linha única NUNCA ultrapasse maxW (reduz a fonte até minPx e, se necessário, trunca com reticências)
  const drawFittedText = (
    text,
    x,
    y,
    maxW,
    basePx = 20,
    minPx = 11,
    weight = '800',
    family = 'Inter, system-ui, sans-serif',
    align = 'left'
  ) => {
    const clean = String(text !== undefined && text !== null ? text : '').trim();
    if (!clean) return;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = align;
    let px = basePx;
    ctx.font = `${weight} ${px}px ${family}`;
    while (px > minPx && ctx.measureText(clean).width > maxW) {
      px -= 0.5;
      ctx.font = `${weight} ${px}px ${family}`;
    }
    let finalStr = clean;
    if (ctx.measureText(finalStr).width > maxW) {
      while (finalStr.length > 1 && ctx.measureText(`${finalStr}…`).width > maxW) {
        finalStr = finalStr.slice(0, -1);
      }
      finalStr = `${finalStr.trim()}…`;
    }
    ctx.fillText(finalStr, x, y);
    ctx.textAlign = prevAlign;
  };

  // Quebra texto em múltiplas linhas garantindo que nenhuma palavra ou linha ultrapasse maxWidth
  const wrapLines = (text, maxWidth, fontSpec) => {
    if (fontSpec) ctx.font = fontSpec;
    const rawLines = String(text || '').split(/\r?\n/);
    const result = [];
    rawLines.forEach((raw) => {
      const words = raw.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) return;
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = `${line} ${words[i]}`;
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          result.push(line);
          line = words[i];
        }
      }
      result.push(line);
    });
    return result;
  };

  // 1. Fundo Pro Dark Mode (Gradiente Vertical Profundo 9:16)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#020617');
  bgGrad.addColorStop(0.5, '#0f172a');
  bgGrad.addColorStop(1, '#020617');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Grelha Tática Subtil no Topo
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= W; gx += 60) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, 410);
    ctx.stroke();
  }
  for (let gy = 0; gy <= 410; gy += 60) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // Barra Superior Amarela HYROX
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, W, 14);

  // 2. Cabeçalho Institucional (Y = 34..122) — Sem colisão com o badge direito
  roundRect(M, 36, 82, 82, 20, '#facc15', null);
  ctx.fillStyle = '#020617';
  drawFittedText('HX', M + 41, 91, 72, 40, 28, '900', 'Inter, system-ui, sans-serif', 'center');

  // Título e subtítulo limitados a maxW = 540px (terminam antes de x = 684; badge direito começa em x = 706)
  ctx.fillStyle = '#ffffff';
  drawFittedText('HYROX PERIODIZAÇÃO', 142, 74, 540, 33, 22, '900');

  ctx.fillStyle = '#facc15';
  drawFittedText('FICHA OFICIAL DO TREINO DO DIA • FORMATO 9:16', 142, 105, 540, 17, 12, '800');

  // Badge de Status no Canto Direito (x = 706..1036, w = 330)
  const statusBg = isCompleted ? 'rgba(16, 185, 129, 0.2)' : 'rgba(250, 204, 21, 0.15)';
  const statusBorder = isCompleted ? '#10b981' : '#facc15';
  const statusText = isCompleted ? '✓ TREINO CONFIRMADO' : `DIA ${workout.dayNum} DE 26 • ${workout.date}`;
  roundRect(706, 42, 330, 68, 16, statusBg, statusBorder, 2);
  ctx.fillStyle = isCompleted ? '#34d399' : '#fde047';
  drawFittedText(statusText, 871, 83, 298, 19, 13, '900', 'Inter, system-ui, sans-serif', 'center');

  // 3. Cartão do Aluno / Atleta Ativo + Caixa GRP Z3 (Y = 134..256, h = 122)
  roundRect(M, 134, FULL_W, 122, 22, '#0f172a', '#1e293b', 2);

  // Coluna esquerda do cartão do aluno (x = 70..640, maxW = 568)
  ctx.fillStyle = '#94a3b8';
  drawFittedText('ALUNO / ATLETA:', TEXT_X, 168, 568, 15, 12, '700');

  ctx.fillStyle = '#ffffff';
  drawFittedText(athleteName || 'Atleta Principal', TEXT_X, 204, 568, 27, 18, '900');

  ctx.fillStyle = '#c084fc';
  drawFittedText(`${divisionName} • Peso: ${athleteWeight} kg • ${athleteRole}`, TEXT_X, 236, 568, 17, 12, '700');

  // Caixa Direita dentro do Cartão do Atleta: Pace GRP & Velocidade Z3 (x = 656..1014, w = 358, h = 92)
  const z3Speed = runningZonesKmh.Z3 || paceSecToKmh(paceStrToSeconds(goalPace, 285));
  const grpBoxX = 656;
  const grpBoxW = 358;
  const grpCenterX = grpBoxX + grpBoxW / 2;
  roundRect(grpBoxX, 149, grpBoxW, 92, 16, '#020617', 'rgba(34, 211, 238, 0.45)', 2);

  ctx.fillStyle = '#94a3b8';
  drawFittedText('RITMO ALVO GRP (ZONA 3):', grpCenterX, 178, grpBoxW - 32, 14, 11, '700', 'Inter, system-ui, sans-serif', 'center');

  ctx.fillStyle = '#22d3ee';
  drawFittedText(`${goalPace}/km • ${z3Speed} km/h`, grpCenterX, 219, grpBoxW - 32, 24, 15, '900', 'monospace', 'center');

  // 4. Banner do Dia & Sessão Principal (Y = 270..406, h = 136) — Com auto-fit para nunca sair da margem amarela
  roundRect(M, 270, FULL_W, 136, 22, '#111827', '#facc15', 2.5);

  ctx.fillStyle = '#facc15';
  const bannerTopText = `DIA ${workout.dayNum}/${totalDays} (${workout.date} • ${String(workout.weekday || '').toUpperCase()}) • ${String(microcycle.title || '').toUpperCase()}`;
  drawFittedText(bannerTopText, TEXT_X, 304, MAX_TEXT_W, 16.5, 11.5, '900');

  ctx.fillStyle = '#ffffff';
  const titleLines = wrapLines(workout.type, MAX_TEXT_W, '900 28px Inter, system-ui, sans-serif');
  if (titleLines.length === 1) {
    drawFittedText(titleLines[0], TEXT_X, 356, MAX_TEXT_W, 29, 18, '900');
    ctx.fillStyle = '#94a3b8';
    drawFittedText(microcycle.focus || '', TEXT_X, 388, MAX_TEXT_W, 14.5, 11, '600');
  } else {
    titleLines.slice(0, 2).forEach((ln, idx) => {
      drawFittedText(ln, TEXT_X, 344 + idx * 34, MAX_TEXT_W, 26, 17, '900');
    });
  }

  // 5. Quatro Pílulas de Telemetria da Sessão (Y = 420..544, h = 124) — Subtítulo em 2 linhas sem cortes nem undefined
  const zoneMeta = RUNNING_ZONES_META[prescribedZoneKey] || RUNNING_ZONES_META.Z3;
  const zoneKmh = prescribedZoneKey !== 'REST'
    ? (runningZonesKmh[prescribedZoneKey] || z3Speed)
    : (runningZonesKmh.Z1 || 10.1);
  const zonePace = kmhToPaceStr(zoneKmh);
  const usedKmh = currentLog.usedSpeedKmh || zoneKmh;
  const usedZone = currentLog.usedZone || (prescribedZoneKey === 'REST' ? 'Z1' : prescribedZoneKey);
  const zoneShortName = zoneMeta.short || zoneMeta.shortLabel || prescribedZoneKey || 'Z3';
  const plannedOrLoggedDist = currentLog.distanceKm !== undefined ? currentLog.distanceKm : getDayPlannedRunDistanceKm(workout);
  const rpeVal = currentLog.rpe || (workout.loadIndex === 0 ? 6 : workout.loadIndex + 9);
  const durVal = currentLog.duration || workout.durationMin;

  const kpiCards = [
    {
      label: 'DURAÇÃO & VOLUME',
      val: `${durVal} min`,
      sub: String(workout.volumeDesc || `${durVal} min sessão`),
      color: '#ffffff',
      border: '#334155'
    },
    {
      label: `ZONA PRESCRITA (${prescribedZoneKey})`,
      val: prescribedZoneKey === 'REST' ? 'Descanso Z1' : `${zoneKmh} km/h`,
      sub: prescribedZoneKey === 'REST' ? 'Recuperação SNC' : `Pace: ${zonePace}/km (${zoneShortName})`,
      color: '#22d3ee',
      border: 'rgba(34, 211, 238, 0.45)'
    },
    {
      label: 'VELOCIDADE REAL / DIA',
      val: `${usedKmh} km/h (${usedZone})`,
      sub: `Dist: ${plannedOrLoggedDist} km • Pace ${kmhToPaceStr(usedKmh)}/km`,
      color: '#facc15',
      border: 'rgba(250, 204, 21, 0.45)'
    },
    {
      label: 'PSE BORG & STRESS',
      val: `RPE ${rpeVal}/20`,
      sub: `Carga: ${Math.round(rpeVal * durVal)} UA (Stress ${workout.loadIndex}/10)`,
      color: '#fb7185',
      border: 'rgba(251, 113, 133, 0.45)'
    }
  ];

  const cardW = 236;
  const cardGap = 16; // 4 * 236 + 3 * 16 = 992 = FULL_W
  const kpiInnerW = cardW - 28; // 208px de largura interna segura
  kpiCards.forEach((k, idx) => {
    const cx = M + idx * (cardW + cardGap);
    roundRect(cx, 420, cardW, 124, 18, '#090d16', k.border, 2);

    ctx.fillStyle = '#94a3b8';
    drawFittedText(k.label, cx + 14, 446, kpiInnerW, 13, 10, '800');

    ctx.fillStyle = k.color;
    drawFittedText(k.val, cx + 14, 482, kpiInnerW, 23, 15, '900', 'monospace');

    ctx.fillStyle = '#cbd5e1';
    const subLines = wrapLines(k.sub, kpiInnerW, '600 13px Inter, system-ui, sans-serif');
    subLines.slice(0, 2).forEach((sLine, sIdx) => {
      drawFittedText(sLine, cx + 14, 508 + sIdx * 18, kpiInnerW, 13, 10, '600');
    });
  });

  // 6. Caixa Tática Pareto 80/20 (Y = 558..672, h = 114)
  roundRect(M, 558, FULL_W, 114, 20, '#091512', 'rgba(16, 185, 129, 0.45)', 2);
  ctx.fillStyle = '#34d399';
  drawFittedText('DIRETIVA TÁTICA PARETO 80/20 (FOCO VITAL DA SESSÃO):', TEXT_X, 586, MAX_TEXT_W, 16, 12, '900');

  ctx.fillStyle = '#e2e8f0';
  const paretoLines = wrapLines(
    paretoDirective.vital20Focus || workout.coachNote,
    MAX_TEXT_W,
    '600 16.5px Inter, system-ui, sans-serif'
  );
  paretoLines.slice(0, 3).forEach((ln, idx) => {
    drawFittedText(ln, TEXT_X, 612 + idx * 22, MAX_TEXT_W, 16.5, 12, '600');
  });

  // 7. Secção Central Auto-Adaptativa: Blocos de Treino (Y = 686..1642)
  ctx.fillStyle = '#facc15';
  drawFittedText(
    'ESTRUTURA DETALHADA DOS BLOCOS, ZONAS & CARGAS (1RM / DIVISÃO):',
    M,
    708,
    FULL_W,
    18.5,
    13,
    '900'
  );

  const blocksStartTop = 722;
  const maxBlocksBottom = 1642;
  const availBlocksH = maxBlocksBottom - blocksStartTop; // 920px disponíveis
  const blocksList = workout.blocks || [];
  const blockTextX = M + 28; // 72px
  const blockMaxTextW = FULL_W - 52; // 940px (72 + 940 = 1012 <= 1036 - 24)

  // Pré-processa as prescrições de cada bloco
  const buildBlockRenderPlan = (fontPx) => {
    const lineH = Math.round(fontPx * 1.32);
    const chipFontPx = Math.max(12, fontPx - 2);
    const chipLineH = Math.round(chipFontPx * 1.3);
    const titlePx = Math.min(20, fontPx + 2);
    const blockGap = blocksList.length >= 4 ? 10 : 12;

    const plans = blocksList.map((block) => {
      const detailLines = wrapLines(
        block.details,
        blockMaxTextW,
        `500 ${fontPx}px Inter, system-ui, sans-serif`
      );

      const rmChips = [];
      if (block.strengthPrescriptions && block.strengthPrescriptions.length > 0) {
        block.strengthPrescriptions.forEach((sp) => {
          const pctKey = `${sp.exId}_d${workout.dayNum}`;
          const pct = customPcts[pctKey] !== undefined ? customPcts[pctKey] : sp.defaultPct;
          const userRM = oneRMs[sp.exId] || 0;
          const calcKg = Math.round(userRM * pct);
          rmChips.push(`${sp.name}: ${sp.sets} @ ${Math.round(pct * 100)}% = ${calcKg}kg (1RM ${userRM}kg)`);
        });
      }
      const rmLines = rmChips.length > 0
        ? wrapLines(`⚡ CARGAS 1RM: ${rmChips.join('  |  ')}`, blockMaxTextW, `800 ${chipFontPx}px monospace`)
        : [];

      const rwChips = [];
      if (block.usesRW && block.usesRW.length > 0) {
        if (block.usesRW.includes('sledPush')) rwChips.push(`Sled Push: ${division.sledPush}kg`);
        if (block.usesRW.includes('sledPull')) rwChips.push(`Sled Pull: ${division.sledPull}kg`);
        if (block.usesRW.includes('farmersCarry')) rwChips.push(`Farmer's: 2x${division.farmersCarry}kg`);
        if (block.usesRW.includes('sandbagLunges')) rwChips.push(`Lunges: ${division.sandbagLunges}kg`);
        if (block.usesRW.includes('wallBalls')) rwChips.push(`Wall Balls: ${division.wallBallsWeight}kg (${division.wallBallsTarget})`);
      }
      const rwLines = rwChips.length > 0
        ? wrapLines(`🏋️ PESOS PROVA (${divisionName}): ${rwChips.join(' • ')}`, blockMaxTextW, `800 ${chipFontPx}px monospace`)
        : [];

      const topPad = 42;
      const bottomPad = 14;
      const chipsExtraH =
        (rmLines.length > 0 ? rmLines.length * chipLineH + 6 : 0) +
        (rwLines.length > 0 ? rwLines.length * chipLineH + 6 : 0);
      const boxH = topPad + detailLines.length * lineH + chipsExtraH + bottomPad;

      return {
        block,
        detailLines,
        rmLines,
        rwLines,
        boxH
      };
    });

    const totalH = plans.reduce((acc, p) => acc + p.boxH, 0) + Math.max(0, plans.length - 1) * blockGap;
    return { fontPx, titlePx, lineH, chipFontPx, chipLineH, blockGap, plans, totalH };
  };

  // Escolhe automaticamente o maior tamanho de fonte que caiba 100% na área vertical sem cortar nada
  const candidateSizes = [18.5, 17.5, 16.5, 15.5, 14.5, 13.5, 12.5];
  let chosenPlan = buildBlockRenderPlan(candidateSizes[candidateSizes.length - 1]);
  for (let sIdx = 0; sIdx < candidateSizes.length; sIdx++) {
    const testPlan = buildBlockRenderPlan(candidateSizes[sIdx]);
    if (testPlan.totalH <= availBlocksH) {
      chosenPlan = testPlan;
      break;
    }
  }

  let cursorY = blocksStartTop;
  chosenPlan.plans.forEach((p, bIdx) => {
    if (cursorY >= maxBlocksBottom - 40) return;
    const boxH = Math.min(p.boxH, maxBlocksBottom - cursorY);

    roundRect(M, cursorY, FULL_W, boxH, 16, '#0b1120', '#1e293b', 2);
    roundRect(M, cursorY, 10, boxH, 5, bIdx === 0 ? '#facc15' : bIdx === 1 ? '#22d3ee' : bIdx === 2 ? '#a855f7' : '#34d399', null);

    ctx.fillStyle = '#facc15';
    drawFittedText(
      `${bIdx + 1}. ${String(p.block.name || '').toUpperCase()}`,
      blockTextX,
      cursorY + 29,
      blockMaxTextW,
      chosenPlan.titlePx,
      13,
      '900'
    );

    let lineY = cursorY + 29 + chosenPlan.lineH;
    ctx.fillStyle = '#f1f5f9';
    p.detailLines.forEach((ln) => {
      if (lineY <= cursorY + boxH - 10) {
        drawFittedText(ln, blockTextX, lineY, blockMaxTextW, chosenPlan.fontPx, 11.5, '500');
        lineY += chosenPlan.lineH;
      }
    });

    if (p.rmLines.length > 0) {
      lineY += 4;
      ctx.fillStyle = '#fbbf24';
      p.rmLines.forEach((rmLn) => {
        if (lineY <= cursorY + boxH - 8) {
          drawFittedText(rmLn, blockTextX, lineY, blockMaxTextW, chosenPlan.chipFontPx, 11, '800', 'monospace');
          lineY += chosenPlan.chipLineH;
        }
      });
    }

    if (p.rwLines.length > 0) {
      lineY += 4;
      ctx.fillStyle = '#38bdf8';
      p.rwLines.forEach((rwLn) => {
        if (lineY <= cursorY + boxH - 8) {
          drawFittedText(rwLn, blockTextX, lineY, blockMaxTextW, chosenPlan.chipFontPx, 11, '800', 'monospace');
          lineY += chosenPlan.chipLineH;
        }
      });
    }

    cursorY += boxH + chosenPlan.blockGap;
  });

  // 8. Faixa de Nutrição Diária & Meta Roxzone (Y = 1656..1780, h = 124)
  roundRect(M, 1656, FULL_W, 124, 20, '#09131c', 'rgba(56, 189, 248, 0.35)', 2);
  ctx.fillStyle = '#38bdf8';
  drawFittedText(`SUPORTE NUTRICIONAL (${athleteWeight} KG) & TÁTICA ROXZONE:`, TEXT_X, 1686, MAX_TEXT_W, 16.5, 12, '900');

  ctx.fillStyle = '#f8fafc';
  drawFittedText(
    `• Carboidratos Hoje: ${dailyNutrition.carbsGrams || '375g a 525g'} (${dailyNutrition.carbsPerKg || '5-7 g/kg'})  • Proteína: ${dailyNutrition.proteinGrams || '120g a 165g'}`,
    TEXT_X,
    1718,
    MAX_TEXT_W,
    17,
    12,
    '700'
  );

  ctx.fillStyle = '#cbd5e1';
  drawFittedText(
    `• Pré-Treino: ${dailyNutrition.preWorkoutCarbs || '115g'}  |  Pós-Treino: ${dailyNutrition.postWorkoutCarbs || '75g + 30g Whey'}  |  Roxzone Alvo: ${roxzoneTargetSec}s`,
    TEXT_X,
    1750,
    MAX_TEXT_W,
    15.5,
    11.5,
    '600'
  );

  // 9. Rodapé Profissional (Y = 1794..1886, h = 92)
  roundRect(M, 1794, FULL_W, 92, 18, '#020617', '#1e293b', 1.5);
  ctx.fillStyle = '#facc15';
  drawFittedText('ARGEU RODRIGUES • PERSONAL TRAINER | CREF: 158814-G/SP', TEXT_X, 1832, 710, 18, 12, '900');

  ctx.fillStyle = '#94a3b8';
  drawFittedText('HYROX Periodização • Web & Mobile: https://hyrox-simulado-26d.web.app', TEXT_X, 1862, 710, 15, 11, '600');

  ctx.fillStyle = '#22d3ee';
  drawFittedText('FORMATO 9:16 PDF', M + FULL_W - PAD_X, 1848, 210, 17, 12, '900', 'monospace', 'right');

  return canvas;
};

function App() {
  // Estados principais com persistência segura em localStorage
  const [periodConfig, setPeriodConfig] = useState(() => {
    return sanitizePeriodConfig(safeGetJSON('hyrox_period_config_v1', DEFAULT_PERIOD_CONFIG));
  });
  const [archivedLogs, setArchivedLogs] = useState(() => safeGetJSON('hyrox_archived_logs_v1', []));
  const dynamicPeriod = useMemo(() => generateDynamicPeriodization(periodConfig), [periodConfig]);
  const activeMicrocycles = dynamicPeriod.microcycles;
  const activeWorkoutDays = dynamicPeriod.workoutDays;
  const periodAudit = dynamicPeriod.audit;
  const activeTotalDays = activeWorkoutDays.length;
  const headerDateRange = `${formatDateLabelHeaderBr(periodConfig.startDateIso)} → ${formatDateLabelHeaderBr(periodConfig.endDateIso)}`;

  useEffect(() => {
    safeSetItem('hyrox_period_config_v1', JSON.stringify(periodConfig));
  }, [periodConfig]);
  useEffect(() => {
    safeSetItem('hyrox_archived_logs_v1', JSON.stringify(archivedLogs));
  }, [archivedLogs]);

  const [selectedDayNum, setSelectedDayNum] = useState(() => {
    const saved = safeGetItem('hyrox_selected_day', null);
    const num = saved ? parseInt(saved, 10) : 1;
    return !isNaN(num) && num >= 1 && num <= 365 ? num : 1;
  });

  const [divisionKey, setDivisionKey] = useState(() => {
    const saved = safeGetItem('hyrox_division', 'MEN_OPEN');
    return DIVISIONS[saved] ? saved : 'MEN_OPEN';
  });

  const [athleteWeight, setAthleteWeight] = useState(() => {
    const saved = safeGetItem('hyrox_weight', null);
    const num = saved ? parseFloat(saved) : 75;
    return !isNaN(num) && num >= 35 && num <= 200 ? num : 75;
  });

  const [goalPace, setGoalPace] = useState(() => {
    return safeGetItem('hyrox_pace', '04:45') || '04:45';
  });

  // Matriz Editável das 5 Zonas de Corrida (Velocidade em km/h <-> Pace em min/km) sincronizada em toda a aplicação
  const [runningZonesKmh, setRunningZonesKmh] = useState(() => {
    const initialPace = safeGetItem('hyrox_pace', '04:45') || '04:45';
    const defaults = buildDefaultRunningZonesKmh(initialPace);
    const saved = safeGetJSON('hyrox_running_zones_kmh', null);
    if (saved && typeof saved === 'object') {
      return {
        Z1: Math.max(4, Math.min(25, parseFloat(saved.Z1) || defaults.Z1)),
        Z2: Math.max(4, Math.min(25, parseFloat(saved.Z2) || defaults.Z2)),
        Z3: Math.max(4, Math.min(25, parseFloat(saved.Z3) || defaults.Z3)),
        Z4: Math.max(4, Math.min(25, parseFloat(saved.Z4) || defaults.Z4)),
        Z5: Math.max(4, Math.min(25, parseFloat(saved.Z5) || defaults.Z5))
      };
    }
    return defaults;
  });

  const [completedDays, setCompletedDays] = useState(() => {
    return safeGetJSON('hyrox_completed_days', {});
  });

  const [dayLogs, setDayLogs] = useState(() => {
    return safeGetJSON('hyrox_day_logs', {});
  });

  // Escopo de Fidelidade dos 7 Gráficos: 'CONFIRMED_ONLY' (100% apenas dados salvos/confirmados) ou 'ALL_WITH_PLANNED' (Confirmados + Planejado)
  const [analyticsScope, setAnalyticsScope] = useState(() => {
    const saved = safeGetItem('hyrox_analytics_scope', 'ALL_WITH_PLANNED');
    return ['CONFIRMED_ONLY', 'ALL_WITH_PLANNED'].includes(saved) ? saved : 'ALL_WITH_PLANNED';
  });

  const [saveConfirmBanner, setSaveConfirmBanner] = useState('');

  // Estado para os 1RM de Força do Atleta
  const [oneRMs, setOneRMs] = useState(() => {
    const defaults = {};
    Object.values(STRENGTH_EXERCISES).forEach((ex) => {
      defaults[ex.id] = ex.default1RM;
    });
    const saved = safeGetJSON('hyrox_one_rms', null);
    return saved ? { ...defaults, ...saved } : defaults;
  });

  // Estado para customização das percentagens de prescrição por exercício/bloco (ex: Front Squat 70% do Back Squat)
  const [customPcts, setCustomPcts] = useState(() => {
    const defaults = {
      'backSquat_d1': 0.775,
      'frontSquat_d1': 0.70, // 70% explicitamente conforme solicitado
      'rdl_d1': 0.725,
      'bulgarianSplitSquat_d8': 0.775,
      'barbellWalkingLunges_d8': 0.725,
      'trapBarDeadlift_d15': 0.80,
      'backSquat_d15': 0.80,
      'gobletSquat_d21': 0.575,
      'dbPushPress_d21': 0.575,
      'bentOverRow_d21': 0.575
    };
    const saved = safeGetJSON('hyrox_custom_pcts', null);
    return saved ? { ...defaults, ...saved } : defaults;
  });

  // Estados do Motor Tático de Pareto 80/20 (Roxzone & Fracionamento Preventivo)
  const [roxzoneTargetSec, setRoxzoneTargetSec] = useState(() => {
    const saved = safeGetItem('hyrox_roxzone_sec', null);
    const parsed = parseInt(saved, 10);
    return !isNaN(parsed) ? Math.min(60, Math.max(12, parsed)) : 22;
  });

  const [fractionationProfile, setFractionationProfile] = useState(() => {
    const saved = safeGetItem('hyrox_fractionation_profile', 'BALANCED_PARETO');
    return ['SAFE_80_20', 'BALANCED_PARETO', 'ELITE_DENSITY'].includes(saved)
      ? saved
      : 'BALANCED_PARETO';
  });

  // Calculadora rápida de 1RM (Fórmula de Epley)
  const [calcWeight, setCalcWeight] = useState(100);
  const [calcReps, setCalcReps] = useState(5);
  const [calcTargetEx, setCalcTargetEx] = useState('backSquat');

  const [activeTab, setActiveTab] = useState('TODAY'); // TODAY, CALENDAR, STRENGTH_RM, LOAD, STRATEGY, NUTRITION, DATABASE

  // Banco de Dados de Alunos & Atletas + Histórico Comparativo Longitudinal (Feature 006)
  const [activeAthleteId, setActiveAthleteId] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const urlAth = params.get('athlete');
        if (urlAth && urlAth.trim()) {
          const cleanAth = urlAth.trim().slice(0, 80);
          safeSetItem('hyrox_active_athlete_id', cleanAth);
          return cleanAth;
        }
      }
    } catch (_e) {}
    return safeGetItem('hyrox_active_athlete_id', 'atleta-principal') || 'atleta-principal';
  });

  const [athletesDatabase, setAthletesDatabase] = useState(() => {
    const saved = safeGetJSON('hyrox_athletes_database_v1', null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    const defaultRMs = {};
    Object.values(STRENGTH_EXERCISES).forEach((ex) => {
      defaultRMs[ex.id] = ex.default1RM;
    });
    const benchRMs = {
      backSquat: 135,
      frontSquat: 105,
      trapBarDeadlift: 170,
      rdl: 125,
      bulgarianSplitSquat: 76,
      barbellWalkingLunges: 74,
      gobletSquat: 44,
      dbPushPress: 28,
      bentOverRow: 92
    };
    const nowIso = new Date().toISOString();
    return [
      {
        id: 'atleta-principal',
        name: 'Atleta Principal (Meu Perfil)',
        roleOrCategory: 'Atleta Titular • Ciclo 26 Dias',
        coachNotes: 'Perfil principal sincronizado automaticamente em tempo real.',
        recordType: 'ATHLETE',
        createdAt: nowIso,
        updatedAt: nowIso,
        divisionKey: safeGetItem('hyrox_division', 'MEN_OPEN') || 'MEN_OPEN',
        athleteWeight: parseFloat(safeGetItem('hyrox_weight', '75')) || 75,
        goalPace: safeGetItem('hyrox_pace', '04:45') || '04:45',
        runningZonesKmh: safeGetJSON('hyrox_running_zones_kmh', null) || buildDefaultRunningZonesKmh(safeGetItem('hyrox_pace', '04:45') || '04:45'),
        completedDays: safeGetJSON('hyrox_completed_days', {}),
        dayLogs: safeGetJSON('hyrox_day_logs', {}),
        oneRMs: safeGetJSON('hyrox_one_rms', null) ? { ...defaultRMs, ...safeGetJSON('hyrox_one_rms', null) } : defaultRMs,
        customPcts: safeGetJSON('hyrox_custom_pcts', {}),
        roxzoneTargetSec: parseInt(safeGetItem('hyrox_roxzone_sec', '22'), 10) || 22,
        fractionationProfile: safeGetItem('hyrox_fractionation_profile', 'BALANCED_PARETO') || 'BALANCED_PARETO'
      },
      {
        id: 'benchmark-hyrox-pro',
        name: 'Referência HYROX Sub-65m (Benchmark)',
        roleOrCategory: 'Benchmark Competitivo • Alvo Comparativo',
        coachNotes: 'Perfil de referência com zonas de corrida calibradas a 04:20/km (13.8 km/h) e força estabilizada para comparação lado a lado.',
        recordType: 'BENCHMARK',
        createdAt: nowIso,
        updatedAt: nowIso,
        divisionKey: 'MEN_OPEN',
        athleteWeight: 76,
        goalPace: '04:20',
        runningZonesKmh: buildDefaultRunningZonesKmh('04:20'),
        completedDays: { 1: true, 2: true, 3: true, 4: true, 5: true, 7: true, 8: true, 9: true },
        dayLogs: {
          1: { rpe: 7, duration: 70, usedZone: 'Z2', usedSpeedKmh: 12.1, usedPace: '04:58', distanceKm: 1.5, notes: 'Força sólida' },
          2: { rpe: 6, duration: 60, usedZone: 'Z2', usedSpeedKmh: 12.3, usedPace: '04:53', distanceKm: 9.0, notes: 'Aeróbio estável' },
          3: { rpe: 8, duration: 65, usedZone: 'Z3', usedSpeedKmh: 13.8, usedPace: '04:21', distanceKm: 4.8, notes: 'Compromised forte' },
          7: { rpe: 9, duration: 85, usedZone: 'Z3', usedSpeedKmh: 13.8, usedPace: '04:21', distanceKm: 7.5, notes: 'Simulação controlada' }
        },
        oneRMs: benchRMs,
        customPcts: {},
        roxzoneTargetSec: 18,
        fractionationProfile: 'ELITE_DENSITY'
      }
    ];
  });

  const [compareIdA, setCompareIdA] = useState('atleta-principal');
  const [compareIdB, setCompareIdB] = useState('benchmark-hyrox-pro');
  const [newAthleteName, setNewAthleteName] = useState('');
  const [newAthleteRole, setNewAthleteRole] = useState('Aluno / Atleta HYROX');
  const [newAthleteDivision, setNewAthleteDivision] = useState('MEN_OPEN');
  const [newAthleteWeight, setNewAthleteWeight] = useState(75);
  const [newAthletePace, setNewAthletePace] = useState('04:45');
  const [newAthleteStartClean, setNewAthleteStartClean] = useState(true);
  const [snapshotCustomLabel, setSnapshotCustomLabel] = useState('');
  const [dbBannerMsg, setDbBannerMsg] = useState('');
  const [adminAccessConfig, setAdminAccessConfig] = useState({
    adminEmail: AUTH_APPROVAL_DEFAULTS.adminDefaultEmail,
    adminPhoneE164: AUTH_APPROVAL_DEFAULTS.adminPhoneE164,
    enableWhatsapp: true,
    enableSms: true,
    enableEmail: true,
    requireApprovalOnSignup: false,
    defaultTrustDays: 7
  });
  const [adminAuditLogs, setAdminAuditLogs] = useState([]);
  const [adminTrustedSessions, setAdminTrustedSessions] = useState([]);
  const [adminPanelStatus, setAdminPanelStatus] = useState('IDLE'); // 'IDLE' | 'LOADING' | 'ONLINE' | 'OFFLINE_BLAZE'
  const [adminPanelMsg, setAdminPanelMsg] = useState('');

  // Estados Interativos da Suite de 7 Gráficos Analíticos & Pareto (Feature 003 - T002)
  const [evolutionMetric, setEvolutionMetric] = useState('SRPE'); // SRPE, STRENGTH_RM, PACE, SPEED_KMH
  const [compositionMode, setCompositionMode] = useState('MUSCLE_SETS'); // MUSCLE_SETS, HR_ZONES
  const [paretoMetric, setParetoMetric] = useState('FATIGUE'); // FATIGUE, TIME_LOSS
  // Feature 009: Análise de Pareto Dinâmica por Dia de Treino vs. Simulado Completo
  const [paretoScope, setParetoScope] = useState('WORKOUT_DAY'); // 'WORKOUT_DAY' | 'COMPETITION'
  const [paretoDayNum, setParetoDayNum] = useState(() => {
    const saved = safeGetItem('hyrox_selected_day', null);
    const num = saved ? parseInt(saved, 10) : 1;
    return !isNaN(num) && num >= 1 && num <= 365 ? num : 1;
  });

  // Mantém paretoDayNum sincronizado com o dia ativo do plano
  useEffect(() => {
    setParetoDayNum(selectedDayNum);
  }, [selectedDayNum]);
  const [hoveredDayNum, setHoveredDayNum] = useState(null);
  
  // Timer embutido para EMOMs / Transições + Screen Wake Lock Mobile (US2 - T009)
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const wakeLockRef = useRef(null);

  // Estados de Sincronização Orgânica Web ↔ Mobile (Firebase Firestore REST & Backup JSON - Feature 011)
  // Estado de Autenticação por E-mail (Feature 012) integrado ao Sync Orgânico Web ↔ Mobile
  const [authSession, setAuthSession] = useState(() => readStoredAuthSession());
  const [authScreenOpen, setAuthScreenOpen] = useState(() => {
    const existing = readStoredAuthSession();
    if (existing) return false;
    // Em ambiente de teste automatizado V8 sem navegador interativo, inicia no painel salvo se solicitado
    if (typeof navigator !== 'undefined' && navigator.userAgent === 'NodeMatrixVerifier' && safeGetItem('hyrox_test_auth_gate', '') !== '1') {
      return false;
    }
    return safeGetItem('hyrox_guest_mode_active', '') !== '1';
  });

  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [syncCode, setSyncCode] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const urlSync = params.get('sync');
        if (urlSync && urlSync.trim().length >= 3) {
          const clean = urlSync.trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 40);
          if (clean.length >= 3) {
            safeSetItem('hyrox_sync_code', clean);
            return clean;
          }
        }
      }
    } catch (_e) {}
    const existingAuth = readStoredAuthSession();
    if (existingAuth && existingAuth.uid) {
      return deriveSyncCodeFromAccount(existingAuth.uid, existingAuth.email);
    }
    return safeGetItem('hyrox_sync_code', 'hyrox-atleta-26d') || 'hyrox-atleta-26d';
  });
  const [firebaseProjectId, setFirebaseProjectId] = useState(() => {
    return safeGetItem('hyrox_firebase_project_id', 'hyrox-simulado-26d') || 'hyrox-simulado-26d';
  });
  const [syncStatus, setSyncStatus] = useState('LOCAL_ONLY'); // LOCAL_ONLY, SYNCING, SYNCED, ERROR
  const [syncMessage, setSyncMessage] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(() => {
    return safeGetItem('hyrox_last_synced_at', '') || '';
  });
  const fileInputRef = useRef(null);
  const cloudHydratedRef = useRef(false);
  const isApplyingRemoteRef = useRef(false);
  const isPushingRef = useRef(false);
  const initialSignatureRef = useRef(null);
  const autoPushTimerRef = useRef(null);
  const lastAppliedCloudTsRef = useRef(safeGetItem('hyrox_last_synced_at', '') || '');
  const localMutationTsRef = useRef(safeGetItem('hyrox_local_updated_at', '') || '');
  const latestBuildSnapshotRef = useRef(null);

  useEffect(() => {
    safeSetItem('hyrox_selected_day', selectedDayNum.toString());
  }, [selectedDayNum]);

  useEffect(() => {
    safeSetItem('hyrox_division', divisionKey);
  }, [divisionKey]);

  useEffect(() => {
    safeSetItem('hyrox_weight', athleteWeight.toString());
  }, [athleteWeight]);

  useEffect(() => {
    safeSetItem('hyrox_pace', goalPace);
  }, [goalPace]);

  useEffect(() => {
    safeSetItem('hyrox_running_zones_kmh', JSON.stringify(runningZonesKmh));
  }, [runningZonesKmh]);

  useEffect(() => {
    safeSetItem('hyrox_analytics_scope', analyticsScope);
  }, [analyticsScope]);

  useEffect(() => {
    safeSetItem('hyrox_completed_days', JSON.stringify(completedDays));
  }, [completedDays]);

  useEffect(() => {
    safeSetItem('hyrox_day_logs', JSON.stringify(dayLogs));
  }, [dayLogs]);

  useEffect(() => {
    safeSetItem('hyrox_one_rms', JSON.stringify(oneRMs));
  }, [oneRMs]);

  useEffect(() => {
    safeSetItem('hyrox_custom_pcts', JSON.stringify(customPcts));
  }, [customPcts]);

  useEffect(() => {
    safeSetItem('hyrox_roxzone_sec', roxzoneTargetSec.toString());
  }, [roxzoneTargetSec]);

  useEffect(() => {
    safeSetItem('hyrox_fractionation_profile', fractionationProfile);
  }, [fractionationProfile]);

  useEffect(() => {
    safeSetItem('hyrox_sync_code', syncCode);
  }, [syncCode]);

  useEffect(() => {
    safeSetItem('hyrox_firebase_project_id', firebaseProjectId);
  }, [firebaseProjectId]);

  useEffect(() => {
    safeSetItem('hyrox_active_athlete_id', activeAthleteId);
  }, [activeAthleteId]);

  // Auto-Save Contínuo: mantém o registro do aluno/atleta ativo sempre atualizado dentro do Banco de Dados
  useEffect(() => {
    setAthletesDatabase((prevDb) => {
      if (!Array.isArray(prevDb) || prevDb.length === 0) return prevDb;
      const idx = prevDb.findIndex((item) => item.id === activeAthleteId);
      const updatedFields = {
        updatedAt: new Date().toISOString(),
        divisionKey,
        athleteWeight,
        goalPace,
        runningZonesKmh,
        completedDays,
        dayLogs,
        oneRMs,
        customPcts,
        roxzoneTargetSec,
        fractionationProfile
      };
      let nextDb;
      if (idx >= 0) {
        if (prevDb[idx].recordType === 'SNAPSHOT') {
          // Protege snapshots históricos congelados contra sobrescrita acidental pelo Auto-Save
          return prevDb;
        }
        nextDb = prevDb.map((item, i) => (i === idx ? { ...item, ...updatedFields } : item));
      } else {
        nextDb = [
          {
            id: activeAthleteId || 'atleta-principal',
            name: 'Atleta Principal (Meu Perfil)',
            roleOrCategory: 'Atleta Titular • Ciclo 26 Dias',
            coachNotes: '',
            recordType: 'ATHLETE',
            createdAt: new Date().toISOString(),
            ...updatedFields
          },
          ...prevDb
        ];
      }
      safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
      return nextDb;
    });
  }, [
    activeAthleteId,
    divisionKey,
    athleteWeight,
    goalPace,
    runningZonesKmh,
    completedDays,
    dayLogs,
    oneRMs,
    customPcts,
    roxzoneTargetSec,
    fractionationProfile
  ]);

  const activeAthleteRecord = useMemo(() => {
    return athletesDatabase.find((a) => a.id === activeAthleteId) || athletesDatabase[0] || {
      id: 'atleta-principal',
      name: 'Atleta Principal',
      roleOrCategory: 'Atleta HYROX',
      coachNotes: ''
    };
  }, [athletesDatabase, activeAthleteId]);

  const handleSelectActiveAthlete = (targetId) => {
    const target = athletesDatabase.find((a) => a.id === targetId);
    if (!target) return;
    setActiveAthleteId(target.id);
    if (['WOMEN_OPEN', 'MEN_OPEN', 'WOMEN_PRO', 'MEN_PRO'].includes(target.divisionKey)) {
      setDivisionKey(target.divisionKey);
    }
    if (target.athleteWeight >= 35 && target.athleteWeight <= 200) {
      setAthleteWeight(Number(target.athleteWeight));
    }
    const safePace = typeof target.goalPace === 'string' && target.goalPace.includes(':') ? target.goalPace : '04:45';
    setGoalPace(safePace);
    setRunningZonesKmh(
      target.runningZonesKmh && typeof target.runningZonesKmh === 'object'
        ? { ...buildDefaultRunningZonesKmh(safePace), ...target.runningZonesKmh }
        : buildDefaultRunningZonesKmh(safePace)
    );
    setCompletedDays(target.completedDays && typeof target.completedDays === 'object' ? target.completedDays : {});
    setDayLogs(target.dayLogs && typeof target.dayLogs === 'object' ? target.dayLogs : {});
    if (target.oneRMs && typeof target.oneRMs === 'object') {
      const defaults = {};
      Object.values(STRENGTH_EXERCISES).forEach((ex) => { defaults[ex.id] = ex.default1RM; });
      setOneRMs({ ...defaults, ...target.oneRMs });
    }
    const defaultCustomPcts = {
      'backSquat_d1': 0.775,
      'frontSquat_d1': 0.70,
      'rdl_d1': 0.725,
      'bulgarianSplitSquat_d8': 0.775,
      'barbellWalkingLunges_d8': 0.725,
      'trapBarDeadlift_d15': 0.80,
      'backSquat_d15': 0.80,
      'gobletSquat_d21': 0.575,
      'dbPushPress_d21': 0.575,
      'bentOverRow_d21': 0.575
    };
    setCustomPcts({
      ...defaultCustomPcts,
      ...(target.customPcts && typeof target.customPcts === 'object' ? target.customPcts : {})
    });
    if (target.roxzoneTargetSec >= 12 && target.roxzoneTargetSec <= 60) {
      setRoxzoneTargetSec(Number(target.roxzoneTargetSec));
    }
    if (['SAFE_80_20', 'BALANCED_PARETO', 'ELITE_DENSITY'].includes(target.fractionationProfile)) {
      setFractionationProfile(target.fractionationProfile);
    }
    const nextCfg = sanitizePeriodConfig(target.periodConfig || DEFAULT_PERIOD_CONFIG);
    setPeriodConfig(nextCfg);
    setSelectedDayNum((prev) => Math.max(1, Math.min(nextCfg.totalDays, prev)));
    setCompareIdA(target.id);
    const selectMsg = target.recordType === 'SNAPSHOT'
      ? `Snapshot "${target.name}" aberto em modo visualização (histórico protegido contra alterações).`
      : `Perfil "${target.name}" carregado e sincronizado com dados reais em todas as abas e gráficos!`;
    setDbBannerMsg(selectMsg);
    setTimeout(() => setDbBannerMsg(''), 5500);
  };

  const handleUpdateActiveAthleteMeta = (field, value) => {
    setAthletesDatabase((prevDb) => {
      const nextDb = prevDb.map((item) =>
        item.id === activeAthleteId
          ? { ...item, [field]: value, updatedAt: new Date().toISOString() }
          : item
      );
      safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
      return nextDb;
    });
  };

  const handleCreateNewAthlete = () => {
    const cleanName = String(newAthleteName || '').trim();
    if (!cleanName) {
      setDbBannerMsg('Por favor, indique o nome do Aluno ou Atleta para registrar no Banco de Dados.');
      setTimeout(() => setDbBannerMsg(''), 4000);
      return;
    }
    const newId = `aluno-${Date.now()}`;
    const safePace = typeof newAthletePace === 'string' && /^\d{1,2}:\d{2}$/.test(newAthletePace.trim())
      ? newAthletePace.trim()
      : '04:45';
    const safeW = Math.max(35, Math.min(200, parseFloat(newAthleteWeight) || 75));
    const safeDiv = DIVISIONS[newAthleteDivision] ? newAthleteDivision : 'MEN_OPEN';
    const defaultRMs = {};
    Object.values(STRENGTH_EXERCISES).forEach((ex) => {
      defaultRMs[ex.id] = ex.default1RM;
    });
    const nowIso = new Date().toISOString();
    const newRecord = {
      id: newId,
      name: cleanName,
      roleOrCategory: String(newAthleteRole || 'Aluno / Atleta HYROX').trim(),
      coachNotes: 'Registro criado no Banco de Dados de Alunos & Atletas.',
      recordType: 'ATHLETE',
      createdAt: nowIso,
      updatedAt: nowIso,
      divisionKey: safeDiv,
      athleteWeight: safeW,
      goalPace: safePace,
      runningZonesKmh: newAthleteStartClean ? buildDefaultRunningZonesKmh(safePace) : { ...runningZonesKmh },
      completedDays: newAthleteStartClean ? {} : { ...completedDays },
      dayLogs: newAthleteStartClean ? {} : { ...dayLogs },
      oneRMs: newAthleteStartClean ? defaultRMs : { ...oneRMs },
      customPcts: { ...customPcts },
      roxzoneTargetSec: newAthleteStartClean ? 22 : roxzoneTargetSec,
      fractionationProfile: newAthleteStartClean ? 'BALANCED_PARETO' : fractionationProfile,
      periodConfig: sanitizePeriodConfig(periodConfig)
    };
    const nextDb = [newRecord, ...athletesDatabase];
    setAthletesDatabase(nextDb);
    safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
    setNewAthleteName('');
    setCompareIdB(activeAthleteId);
    setCompareIdA(newId);
    // Ativa o novo aluno imediatamente
    setActiveAthleteId(newId);
    setDivisionKey(newRecord.divisionKey);
    setAthleteWeight(newRecord.athleteWeight);
    setGoalPace(newRecord.goalPace);
    setRunningZonesKmh(newRecord.runningZonesKmh);
    setCompletedDays(newRecord.completedDays);
    setDayLogs(newRecord.dayLogs);
    setOneRMs(newRecord.oneRMs);
    setRoxzoneTargetSec(newRecord.roxzoneTargetSec);
    setFractionationProfile(newRecord.fractionationProfile);
    if (newRecord.periodConfig) setPeriodConfig(sanitizePeriodConfig(newRecord.periodConfig));
    setDbBannerMsg(`Aluno/Atleta "${cleanName}" guardado no Banco de Dados e ativado!`);
    setTimeout(() => setDbBannerMsg(''), 4500);
  };

  const handleSaveHistoricalSnapshot = () => {
    const now = new Date();
    const dateTag = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const customTag = String(snapshotCustomLabel || '').trim() || `Snapshot Dia ${selectedDayNum} (${dateTag})`;
    const snapId = `snap-${Date.now()}`;
    const snapRecord = {
      id: snapId,
      name: `${activeAthleteRecord.name} • [${customTag}]`,
      roleOrCategory: `Snapshot Histórico • ${DIVISIONS[divisionKey]?.name || divisionKey}`,
      coachNotes: `Fotografia longitudinal guardada em ${dateTag} com ${Object.values(completedDays).filter(Boolean).length}/${activeTotalDays} dias concluídos.`,
      recordType: 'SNAPSHOT',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      divisionKey,
      athleteWeight,
      goalPace,
      runningZonesKmh: { ...runningZonesKmh },
      completedDays: { ...completedDays },
      dayLogs: JSON.parse(JSON.stringify(dayLogs || {})),
      oneRMs: { ...oneRMs },
      customPcts: { ...customPcts },
      roxzoneTargetSec,
      fractionationProfile,
      periodConfig: sanitizePeriodConfig(periodConfig)
    };
    const nextDb = [snapRecord, ...athletesDatabase];
    setAthletesDatabase(nextDb);
    safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
    setSnapshotCustomLabel('');
    setCompareIdA(activeAthleteId);
    setCompareIdB(snapId);
    setDbBannerMsg(`Snapshot "${snapRecord.name}" guardado no Banco de Dados e selecionado como Perfil B na comparação!`);
    setTimeout(() => setDbBannerMsg(''), 4500);
  };

  const fetchAdminApprovalAudit = async () => {
    if (!authSession || !authSession.idToken) {
      setAdminPanelMsg('Faça login com a conta do Administrador para consultar a auditoria remota.');
      return;
    }
    setAdminPanelStatus('LOADING');
    try {
      const { ok, data } = await safeFetchApprovalApi('/api/auth-approval/admin/audit', {
        headers: { Authorization: `Bearer ${authSession.idToken}` }
      });
      if (!ok) {
        setAdminPanelStatus('OFFLINE_BLAZE');
        setAdminPanelMsg(data?.error || 'Acesso restrito ao Administrador configurado.');
        return;
      }
      if (data.config) setAdminAccessConfig((prev) => ({ ...prev, ...data.config }));
      if (Array.isArray(data.requests)) setAdminAuditLogs(data.requests);
      if (Array.isArray(data.trustedSessions)) setAdminTrustedSessions(data.trustedSessions);
      setAdminPanelStatus('ONLINE');
      setAdminPanelMsg(`Auditoria carregada: ${(data.requests || []).length} solicitação(ões) registrada(s).`);
    } catch (_e) {
      setAdminPanelStatus('OFFLINE_BLAZE');
      setAdminPanelMsg('Endpoint remoto /api/auth-approval aguardando implantação Cloud Functions (Plano Firebase Blaze). Canal WhatsApp padrão configurado: (11) 94715-2652.');
    }
  };

  const handleSaveAdminApprovalConfig = async () => {
    if (!authSession || !authSession.idToken) {
      setAdminPanelMsg('Entre com a conta do Administrador para salvar esta configuração.');
      return;
    }
    setAdminPanelStatus('LOADING');
    try {
      const { ok, data } = await safeFetchApprovalApi('/api/auth-approval/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.idToken}`
        },
        body: JSON.stringify(adminAccessConfig)
      });
      if (ok && data?.config) {
        setAdminAccessConfig((prev) => ({ ...prev, ...data.config }));
        setAdminPanelStatus('ONLINE');
        setAdminPanelMsg('Configurações de notificação (WhatsApp/SMS/E-mail) salvas com sucesso!');
      } else {
        setAdminPanelStatus('OFFLINE_BLAZE');
        setAdminPanelMsg(data?.error || 'Não foi possível salvar configuração remota.');
      }
    } catch (_e) {
      setAdminPanelStatus('OFFLINE_BLAZE');
      setAdminPanelMsg('Configuração salva localmente; implante Cloud Functions (Blaze) para envio automático no servidor.');
    }
  };

  const handleAdminDecideRequest = async (requestId, decision) => {
    if (!authSession || !authSession.idToken) return;
    try {
      const { ok, data } = await safeFetchApprovalApi('/api/auth-approval/decide', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.idToken}`
        },
        body: JSON.stringify({ requestId, decision, trustDays: adminAccessConfig.defaultTrustDays || 7 })
      });
      if (ok) {
        setAdminPanelMsg(`Solicitação ${requestId} marcada como ${decision === 'APPROVE' ? 'APROVADA' : 'NEGADA'}!`);
        fetchAdminApprovalAudit();
      } else {
        setAdminPanelMsg(data?.error || 'Erro ao processar decisão.');
      }
    } catch (_e) {
      setAdminPanelMsg('Endpoint remoto indisponível neste host.');
    }
  };

  const handleAdminRevokeTrustedSession = async (sessionId) => {
    if (!authSession || !authSession.idToken) return;
    try {
      const { ok } = await safeFetchApprovalApi('/api/auth-approval/admin/revoke-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.idToken}`
        },
        body: JSON.stringify({ sessionId })
      });
      if (ok) {
        setAdminPanelMsg('Sessão confiável revogada! O próximo login exigirá nova aprovação.');
        fetchAdminApprovalAudit();
      }
    } catch (_e) {}
  };

  const handleDeleteAthleteRecord = (targetId) => {
    if (athletesDatabase.length <= 1) {
      setDbBannerMsg('O Banco de Dados deve manter pelo menos 1 perfil ativo.');
      setTimeout(() => setDbBannerMsg(''), 3500);
      return;
    }
    const target = athletesDatabase.find((a) => a.id === targetId);
    const nextDb = athletesDatabase.filter((a) => a.id !== targetId);
    setAthletesDatabase(nextDb);
    safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
    if (targetId === activeAthleteId && nextDb[0]) {
      handleSelectActiveAthlete(nextDb[0].id);
    }
    if (targetId === compareIdA && nextDb[0]) {
      setCompareIdA(nextDb[0].id);
    }
    if (targetId === compareIdB && nextDb[0]) {
      setCompareIdB((nextDb[1] || nextDb[0]).id);
    }
    setDbBannerMsg(`Registro "${target ? target.name : targetId}" removido do Banco de Dados.`);
    setTimeout(() => setDbBannerMsg(''), 3500);
  };

  const sanitizeSyncCode = (raw) => {
    const cleaned = String(raw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 40);
    return cleaned.length >= 3 ? cleaned : 'hyrox-atleta-26d';
  };

  const normalizeAthleteKeyName = (name) => {
    return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  };

  const buildAthleteSyncSnapshot = (overrideCode, customStamp) => {
    const cleanCode = sanitizeSyncCode(overrideCode || syncCode);
    const safePace = (typeof goalPace === 'string' && goalPace.length >= 4 && goalPace.length <= 8 && goalPace.includes(':'))
      ? goalPace
      : '04:45';
    const stamp = customStamp || new Date().toISOString();
    const safeDiv = ['WOMEN_OPEN', 'MEN_OPEN', 'WOMEN_PRO', 'MEN_PRO'].includes(divisionKey) ? divisionKey : 'MEN_OPEN';
    const safeWeight = Math.min(200, Math.max(35, parseFloat(athleteWeight) || 75));
    const safeZones = runningZonesKmh || buildDefaultRunningZonesKmh(safePace);
    const safeCompleted = completedDays || {};
    const safeLogs = dayLogs || {};
    const safeRMs = oneRMs || {};
    const safePcts = customPcts || {};
    const safeRox = Math.min(60, Math.max(12, parseInt(roxzoneTargetSec, 10) || 22));
    const safeFrac = ['SAFE_80_20', 'BALANCED_PARETO', 'ELITE_DENSITY'].includes(fractionationProfile)
      ? fractionationProfile
      : 'BALANCED_PARETO';
    const currentAthId = activeAthleteId || 'atleta-principal';

    // Garante atomicidade: o registro ativo dentro de athletesDatabase reflete 100% o estado atual no momento exato do envio
    const rawDb = Array.isArray(athletesDatabase) ? athletesDatabase : [];
    const activeIdx = rawDb.findIndex((item) => item && item.id === currentAthId);
    let syncedDb = rawDb.map((item, idx) => {
      if (!item || typeof item !== 'object') return null;
      if (idx === activeIdx && item.recordType !== 'SNAPSHOT') {
        return {
          ...item,
          updatedAt: stamp,
          divisionKey: safeDiv,
          athleteWeight: safeWeight,
          goalPace: safePace,
          runningZonesKmh: safeZones,
          completedDays: safeCompleted,
          dayLogs: safeLogs,
          oneRMs: safeRMs,
          customPcts: safePcts,
          roxzoneTargetSec: safeRox,
          fractionationProfile: safeFrac,
          periodConfig: sanitizePeriodConfig(periodConfig),
          archivedLogs: Array.isArray(archivedLogs) ? archivedLogs.slice(0, 20) : []
        };
      }
      return item;
    }).filter(Boolean);

    if (activeIdx === -1) {
      syncedDb = [
        {
          id: currentAthId,
          name: 'Atleta Principal (Meu Perfil)',
          roleOrCategory: 'Atleta Titular • Ciclo 26 Dias',
          coachNotes: '',
          recordType: 'ATHLETE',
          createdAt: stamp,
          updatedAt: stamp,
          divisionKey: safeDiv,
          athleteWeight: safeWeight,
          goalPace: safePace,
          runningZonesKmh: safeZones,
          completedDays: safeCompleted,
          dayLogs: safeLogs,
          oneRMs: safeRMs,
          customPcts: safePcts,
          roxzoneTargetSec: safeRox,
          fractionationProfile: safeFrac
        },
        ...syncedDb
      ];
    }

    return {
      schemaVersion: 1,
      syncCode: cleanCode,
      updatedAt: stamp,
      selectedDayNum: Math.min(365, Math.max(1, parseInt(selectedDayNum, 10) || 1)),
      divisionKey: safeDiv,
      athleteWeight: safeWeight,
      goalPace: safePace,
      runningZonesKmh: safeZones,
      analyticsScope: ['CONFIRMED_ONLY', 'ALL_WITH_PLANNED'].includes(analyticsScope) ? analyticsScope : 'ALL_WITH_PLANNED',
      completedDays: safeCompleted,
      dayLogs: safeLogs,
      oneRMs: safeRMs,
      customPcts: safePcts,
      roxzoneTargetSec: safeRox,
      fractionationProfile: safeFrac,
      periodConfig: sanitizePeriodConfig(periodConfig),
      archivedLogs: Array.isArray(archivedLogs) ? archivedLogs.slice(0, 20) : [],
      activeAthleteId: currentAthId,
      athletesDatabase: syncedDb.slice(0, 50),
      deviceLabel: (typeof navigator !== 'undefined' && navigator.userAgent ? navigator.userAgent : 'HYROX PWA').slice(0, 75)
    };
  };

  latestBuildSnapshotRef.current = buildAthleteSyncSnapshot;

  // Mescla de forma inteligente e não-destrutiva os dados da Nuvem e do Aparelho Local (por atleta e por dia confirmado)
  const mergeCloudAndLocalSnapshots = (cloudSnap, localSnap, hadPriorCloudSync) => {
    if (!cloudSnap || Number(cloudSnap.schemaVersion) !== 1) {
      return { merged: localSnap, shouldPushMerged: true };
    }
    const cloudTs = Date.parse(cloudSnap.updatedAt || '') || 0;
    const localMutTs = Date.parse(localMutationTsRef.current || '') || 0;
    const lastSyncTs = Date.parse(lastAppliedCloudTsRef.current || '') || 0;

    const countDone = (obj) => Object.values(obj || {}).filter(Boolean).length;
    const localHasRealProgress =
      countDone(localSnap.completedDays) > 0 ||
      Object.keys(localSnap.dayLogs || {}).length > 0 ||
      (Array.isArray(localSnap.athletesDatabase) &&
        localSnap.athletesDatabase.some(
          (r) => r && r.recordType !== 'BENCHMARK' && (countDone(r.completedDays) > 0 || Object.keys(r.dayLogs || {}).length > 0 || r.id !== 'atleta-principal')
        ));

    // Caso 1: Celular/Navegador novo sem alterações locais -> adota 100% o que está salvo na nuvem!
    if (!localMutTs && !localHasRealProgress) {
      return { merged: cloudSnap, shouldPushMerged: false };
    }

    // Caso 2: Aparelho já estava sincronizado anteriormente e não sofreu edições offline desde o último sync
    if (hadPriorCloudSync && localMutTs <= lastSyncTs && cloudTs >= lastSyncTs) {
      return { merged: cloudSnap, shouldPushMerged: false };
    }

    // Caso 3: Ambos possuem dados (ex: PC já tinha treinos salvos antes do pareamento ou edições concorrentes Web + Mobile)
    const mergeTwoRecords = (primaryRec, secondaryRec, combineUnions) => {
      if (!secondaryRec) return primaryRec;
      if (!primaryRec) return secondaryRec;
      const mergedCompleted = combineUnions ? { ...(secondaryRec.completedDays || {}), ...(primaryRec.completedDays || {}) } : { ...(primaryRec.completedDays || {}) };
      if (combineUnions) {
        Object.entries(secondaryRec.completedDays || {}).forEach(([k, v]) => {
          if (v) mergedCompleted[k] = true;
        });
      }
      const mergedLogs = { ...(secondaryRec.dayLogs || {}), ...(primaryRec.dayLogs || {}) };
      Object.entries(secondaryRec.dayLogs || {}).forEach(([dayKey, secLog]) => {
        const priLog = (primaryRec.dayLogs || {})[dayKey];
        if (!priLog) {
          if (combineUnions) mergedLogs[dayKey] = secLog;
        } else {
          const priConfTs = Date.parse(priLog.confirmedAt || '') || 0;
          const secConfTs = Date.parse(secLog.confirmedAt || '') || 0;
          if (secConfTs > priConfTs) {
            mergedLogs[dayKey] = secLog;
          }
        }
      });
      return {
        ...secondaryRec,
        ...primaryRec,
        completedDays: mergedCompleted,
        dayLogs: mergedLogs,
        oneRMs: { ...(secondaryRec.oneRMs || {}), ...(primaryRec.oneRMs || {}) },
        customPcts: { ...(secondaryRec.customPcts || {}), ...(primaryRec.customPcts || {}) }
      };
    };

    const cloudWinsPrimary = cloudTs >= localMutTs;
    const primarySnap = cloudWinsPrimary ? cloudSnap : localSnap;
    const secondarySnap = cloudWinsPrimary ? localSnap : cloudSnap;
    const combineUnions = !hadPriorCloudSync || (localMutTs > lastSyncTs && cloudTs > lastSyncTs);

    const priDb = Array.isArray(primarySnap.athletesDatabase) ? primarySnap.athletesDatabase : [];
    const secDb = Array.isArray(secondarySnap.athletesDatabase) ? secondarySnap.athletesDatabase : [];
    const consumedSecIndexes = new Set();

    const mergedDb = priDb.map((pRec) => {
      if (!pRec || typeof pRec !== 'object') return null;
      let matchIdx = secDb.findIndex((sRec, idx) => !consumedSecIndexes.has(idx) && sRec && sRec.id === pRec.id);
      if (matchIdx === -1 && pRec.recordType === 'ATHLETE') {
        const pNorm = normalizeAthleteKeyName(pRec.name);
        if (pNorm) {
          matchIdx = secDb.findIndex(
            (sRec, idx) => !consumedSecIndexes.has(idx) && sRec && sRec.recordType === 'ATHLETE' && normalizeAthleteKeyName(sRec.name) === pNorm
          );
        }
      }
      if (matchIdx >= 0) {
        consumedSecIndexes.add(matchIdx);
        const sRec = secDb[matchIdx];
        const pRecTs = Date.parse(pRec.updatedAt || '') || 0;
        const sRecTs = Date.parse(sRec.updatedAt || '') || 0;
        const pDone = countDone(pRec.completedDays);
        const sDone = countDone(sRec.completedDays);
        // Se um dos lados tinha progresso real confirmado e o outro estava zerado no primeiro pareamento, prioriza quem tem progresso
        const preferSec = !hadPriorCloudSync && sDone > pDone && pDone === 0;
        const recWinner = (preferSec || sRecTs > pRecTs) ? sRec : pRec;
        const recLoser = recWinner === sRec ? pRec : sRec;
        return { ...mergeTwoRecords(recWinner, recLoser, combineUnions), id: pRec.id };
      }
      return pRec;
    }).filter(Boolean);

    if (combineUnions) {
      secDb.forEach((sRec, idx) => {
        if (!consumedSecIndexes.has(idx) && sRec && typeof sRec === 'object') {
          mergedDb.push(sRec);
        }
      });
    }

    // Escolhe o atleta ativo alvo (respeita URL ?athlete= se existir no banco mesclado)
    let targetActiveId = primarySnap.activeAthleteId || 'atleta-principal';
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const urlAth = new URLSearchParams(window.location.search).get('athlete');
        if (urlAth && mergedDb.some((r) => r.id === urlAth)) {
          targetActiveId = urlAth;
        }
      }
    } catch (_e) {}

    const activeRecInMerged = mergedDb.find((r) => r.id === targetActiveId) || mergedDb[0];
    const mergedStamp = combineUnions && localHasRealProgress && (!cloudTs || localMutTs > cloudTs)
      ? new Date().toISOString()
      : (primarySnap.updatedAt || new Date().toISOString());

    const merged = {
      ...secondarySnap,
      ...primarySnap,
      updatedAt: mergedStamp,
      activeAthleteId: activeRecInMerged ? activeRecInMerged.id : targetActiveId,
      divisionKey: (activeRecInMerged && activeRecInMerged.divisionKey) || primarySnap.divisionKey || 'MEN_OPEN',
      athleteWeight: (activeRecInMerged && activeRecInMerged.athleteWeight) || primarySnap.athleteWeight || 75,
      goalPace: (activeRecInMerged && activeRecInMerged.goalPace) || primarySnap.goalPace || '04:45',
      runningZonesKmh: (activeRecInMerged && activeRecInMerged.runningZonesKmh) || primarySnap.runningZonesKmh,
      completedDays: (activeRecInMerged && activeRecInMerged.completedDays) || primarySnap.completedDays || {},
      dayLogs: (activeRecInMerged && activeRecInMerged.dayLogs) || primarySnap.dayLogs || {},
      oneRMs: (activeRecInMerged && activeRecInMerged.oneRMs) || primarySnap.oneRMs || {},
      customPcts: (activeRecInMerged && activeRecInMerged.customPcts) || primarySnap.customPcts || {},
      roxzoneTargetSec: (activeRecInMerged && activeRecInMerged.roxzoneTargetSec) || primarySnap.roxzoneTargetSec || 22,
      fractionationProfile: (activeRecInMerged && activeRecInMerged.fractionationProfile) || primarySnap.fractionationProfile || 'BALANCED_PARETO',
      athletesDatabase: mergedDb.slice(0, 50)
    };

    const shouldPushMerged = !cloudWinsPrimary || (combineUnions && localHasRealProgress && JSON.stringify(merged.completedDays) !== JSON.stringify(cloudSnap.completedDays));
    return { merged, shouldPushMerged };
  };

  const applyAthleteSyncSnapshot = (snapshot) => {
    if (!snapshot || Number(snapshot.schemaVersion) !== 1) {
      throw new Error('Formato de snapshot inválido (schemaVersion !== 1).');
    }
    isApplyingRemoteRef.current = true;
    try {
      if (Array.isArray(snapshot.athletesDatabase) && snapshot.athletesDatabase.length > 0) {
        setAthletesDatabase(snapshot.athletesDatabase);
        safeSetItem('hyrox_athletes_database_v1', JSON.stringify(snapshot.athletesDatabase));
      }
      if (typeof snapshot.activeAthleteId === 'string' && snapshot.activeAthleteId) {
        setActiveAthleteId(snapshot.activeAthleteId);
        safeSetItem('hyrox_active_athlete_id', snapshot.activeAthleteId);
      }
      if (snapshot.periodConfig && typeof snapshot.periodConfig === 'object') {
        setPeriodConfig(sanitizePeriodConfig(snapshot.periodConfig));
      }
      if (Array.isArray(snapshot.archivedLogs)) {
        setArchivedLogs(snapshot.archivedLogs);
      }
      if (snapshot.selectedDayNum >= 1 && snapshot.selectedDayNum <= 365) {
        setSelectedDayNum(Number(snapshot.selectedDayNum));
      }
      if (['WOMEN_OPEN', 'MEN_OPEN', 'WOMEN_PRO', 'MEN_PRO'].includes(snapshot.divisionKey)) {
        setDivisionKey(snapshot.divisionKey);
      }
      if (snapshot.athleteWeight >= 35 && snapshot.athleteWeight <= 200) {
        setAthleteWeight(Number(snapshot.athleteWeight));
      }
      if (typeof snapshot.goalPace === 'string' && snapshot.goalPace.includes(':')) {
        setGoalPace(snapshot.goalPace);
      }
      if (snapshot.runningZonesKmh && typeof snapshot.runningZonesKmh === 'object') {
        const baseZones = buildDefaultRunningZonesKmh(snapshot.goalPace || '04:45');
        setRunningZonesKmh({
          Z1: Math.max(4, Math.min(25, parseFloat(snapshot.runningZonesKmh.Z1) || baseZones.Z1)),
          Z2: Math.max(4, Math.min(25, parseFloat(snapshot.runningZonesKmh.Z2) || baseZones.Z2)),
          Z3: Math.max(4, Math.min(25, parseFloat(snapshot.runningZonesKmh.Z3) || baseZones.Z3)),
          Z4: Math.max(4, Math.min(25, parseFloat(snapshot.runningZonesKmh.Z4) || baseZones.Z4)),
          Z5: Math.max(4, Math.min(25, parseFloat(snapshot.runningZonesKmh.Z5) || baseZones.Z5))
        });
      }
      if (['CONFIRMED_ONLY', 'ALL_WITH_PLANNED'].includes(snapshot.analyticsScope)) {
        setAnalyticsScope(snapshot.analyticsScope);
      }
      if (snapshot.completedDays && typeof snapshot.completedDays === 'object') {
        setCompletedDays(snapshot.completedDays);
      }
      if (snapshot.dayLogs && typeof snapshot.dayLogs === 'object') {
        setDayLogs(snapshot.dayLogs);
      }
      if (snapshot.oneRMs && typeof snapshot.oneRMs === 'object') {
        const defaultRMs = {};
        Object.values(STRENGTH_EXERCISES).forEach((ex) => { defaultRMs[ex.id] = ex.default1RM; });
        setOneRMs({ ...defaultRMs, ...snapshot.oneRMs });
      }
      if (snapshot.customPcts && typeof snapshot.customPcts === 'object') {
        const defaultCustomPcts = {
          'backSquat_d1': 0.775,
          'frontSquat_d1': 0.70,
          'rdl_d1': 0.725,
          'bulgarianSplitSquat_d8': 0.775,
          'barbellWalkingLunges_d8': 0.725,
          'trapBarDeadlift_d15': 0.80,
          'backSquat_d15': 0.80,
          'gobletSquat_d21': 0.575,
          'dbPushPress_d21': 0.575,
          'bentOverRow_d21': 0.575
        };
        setCustomPcts({ ...defaultCustomPcts, ...snapshot.customPcts });
      }
      if (snapshot.roxzoneTargetSec >= 12 && snapshot.roxzoneTargetSec <= 60) {
        setRoxzoneTargetSec(Number(snapshot.roxzoneTargetSec));
      }
      if (['SAFE_80_20', 'BALANCED_PARETO', 'ELITE_DENSITY'].includes(snapshot.fractionationProfile)) {
        setFractionationProfile(snapshot.fractionationProfile);
      }
      const stamp = snapshot.updatedAt || new Date().toISOString();
      lastAppliedCloudTsRef.current = stamp;
      setLastSyncedAt(stamp);
      safeSetItem('hyrox_last_synced_at', stamp);
    } finally {
      setTimeout(() => {
        isApplyingRemoteRef.current = false;
      }, 120);
    }
  };

  // Conversores JSON <-> Firestore REST API Value Format (com proteção contra NaN/Infinity)
  const toFirestoreValue = (val) => {
    if (val === null || val === undefined) return { nullValue: null };
    if (typeof val === 'boolean') return { booleanValue: val };
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) return { integerValue: '0' };
      return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
    }
    if (typeof val === 'string') return { stringValue: val };
    if (Array.isArray(val)) {
      return { arrayValue: { values: val.map(toFirestoreValue) } };
    }
    if (typeof val === 'object') {
      const fields = {};
      Object.entries(val).forEach(([k, v]) => {
        if (v !== undefined) {
          fields[k] = toFirestoreValue(v);
        }
      });
      return { mapValue: { fields } };
    }
    return { stringValue: String(val) };
  };

  const fromFirestoreValue = (fv) => {
    if (!fv || typeof fv !== 'object') return null;
    if ('stringValue' in fv) return fv.stringValue;
    if ('integerValue' in fv) return parseInt(fv.integerValue, 10);
    if ('doubleValue' in fv) return parseFloat(fv.doubleValue);
    if ('booleanValue' in fv) return Boolean(fv.booleanValue);
    if ('nullValue' in fv) return null;
    if ('mapValue' in fv) {
      const out = {};
      const fields = (fv.mapValue && fv.mapValue.fields) || {};
      Object.entries(fields).forEach(([k, v]) => {
        out[k] = fromFirestoreValue(v);
      });
      return out;
    }
    if ('arrayValue' in fv) {
      const vals = (fv.arrayValue && fv.arrayValue.values) || [];
      return vals.map(fromFirestoreValue);
    }
    return null;
  };

  const pushToCloudFirestore = async (opts = {}) => {
    const isSilent = Boolean(opts && opts.silent === true);
    const useKeepalive = Boolean(opts && opts.keepalive === true);
    if (typeof fetch !== 'function') return;
    const cleanCode = sanitizeSyncCode(syncCode);
    const cleanProj = String(firebaseProjectId || '').trim();
    if (!isSilent) setSyncCode(cleanCode);
    if (!cleanProj) {
      if (!isSilent) {
        setSyncStatus('ERROR');
        setSyncMessage('Indique o Firebase Project ID ou utilize a Exportação JSON direta.');
      }
      return;
    }
    isPushingRef.current = true;
    setSyncStatus('SYNCING');
    if (!isSilent) {
      setSyncMessage('A enviar perfil e progresso para o Cloud Firestore...');
      setDbBannerMsg('A enviar todo o Banco de Dados para o Cloud Firestore...');
    }
    try {
      const builder = latestBuildSnapshotRef.current || buildAthleteSyncSnapshot;
      const snapshot = (opts && opts.snapshotOverride) ? opts.snapshotOverride : builder(cleanCode);
      const firestoreDoc = toFirestoreValue(snapshot).mapValue;
      const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cleanProj)}/databases/(default)/documents/hyrox_profiles/${encodeURIComponent(cleanCode)}`;
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(firestoreDoc),
        keepalive: useKeepalive
      });
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}`;
        try {
          const errJson = await res.json();
          if (errJson?.error?.message) errDetail = `HTTP ${res.status}: ${errJson.error.message}`;
        } catch (_e) {}
        throw new Error(errDetail);
      }
      lastAppliedCloudTsRef.current = snapshot.updatedAt;
      localMutationTsRef.current = snapshot.updatedAt;
      safeSetItem('hyrox_local_updated_at', snapshot.updatedAt);
      setLastSyncedAt(snapshot.updatedAt);
      safeSetItem('hyrox_last_synced_at', snapshot.updatedAt);
      setSyncStatus('SYNCED');
      const okMsg = `Sincronizado Web & Mobile automaticamente ("${cleanCode}")!`;
      setSyncMessage(okMsg);
      if (!isSilent) {
        setDbBannerMsg(`Banco de Dados (${snapshot.athletesDatabase.length} registros) sincronizado na nuvem Firestore com o código "${cleanCode}"!`);
        setTimeout(() => setDbBannerMsg(''), 6000);
      }
    } catch (err) {
      setSyncStatus('ERROR');
      const errMsg = `Salvo localmente neste aparelho. Aguardando conexão com a nuvem (${err.message}).`;
      setSyncMessage(errMsg);
      if (!isSilent) {
        setDbBannerMsg(errMsg);
        setTimeout(() => setDbBannerMsg(''), 7000);
      }
    } finally {
      isPushingRef.current = false;
    }
  };

  const pullFromCloudFirestore = async (opts = {}) => {
    const isSilent = Boolean(opts && opts.silent === true);
    const isInitialBootstrap = Boolean(opts && opts.isInitialBootstrap === true);
    if (typeof fetch !== 'function') return;
    if (isPushingRef.current && isSilent) return;
    const cleanCode = sanitizeSyncCode(syncCode);
    const cleanProj = String(firebaseProjectId || '').trim();
    if (!isSilent) setSyncCode(cleanCode);
    if (!cleanProj) {
      cloudHydratedRef.current = true;
      if (!isSilent) {
        setSyncStatus('ERROR');
        setSyncMessage('Indique o Firebase Project ID ou importe um arquivo JSON.');
      }
      return;
    }
    if (!isSilent) {
      setSyncStatus('SYNCING');
      setSyncMessage('A carregar progresso da nuvem...');
    }
    try {
      const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cleanProj)}/databases/(default)/documents/hyrox_profiles/${encodeURIComponent(cleanCode)}`;
      const res = await fetch(endpoint, { method: 'GET', cache: 'no-store' });
      if (res.status === 404) {
        cloudHydratedRef.current = true;
        if (isInitialBootstrap) {
          // Primeiro acesso deste código na nuvem: publica automaticamente o estado local!
          await pushToCloudFirestore({ silent: true });
        } else if (!isSilent) {
          throw new Error('Código ainda não encontrado na nuvem');
        }
        return;
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const docJson = await res.json();
      const cloudSnapshot = fromFirestoreValue({ mapValue: { fields: docJson.fields || {} } });
      if (!cloudSnapshot || Number(cloudSnapshot.schemaVersion) !== 1) {
        cloudHydratedRef.current = true;
        return;
      }

      // Se estamos em polling silencioso e a nuvem tem exatamente o mesmo timestamp já aplicado (e sem edição local pendente), nada a fazer
      if (
        isSilent &&
        !isInitialBootstrap &&
        cloudSnapshot.updatedAt &&
        cloudSnapshot.updatedAt === lastAppliedCloudTsRef.current &&
        (!localMutationTsRef.current || localMutationTsRef.current <= lastAppliedCloudTsRef.current)
      ) {
        cloudHydratedRef.current = true;
        setSyncStatus('SYNCED');
        return;
      }

      const builder = latestBuildSnapshotRef.current || buildAthleteSyncSnapshot;
      const localSnapshot = builder(cleanCode, localMutationTsRef.current || cloudSnapshot.updatedAt);
      const hadPriorSync = Boolean(lastAppliedCloudTsRef.current);

      // Se o usuário clicou manualmente em "Carregar da Nuvem (Pull)", aplica direto da nuvem; caso contrário, usa mesclagem inteligente segura
      if (!isSilent && !isInitialBootstrap) {
        applyAthleteSyncSnapshot(cloudSnapshot);
        cloudHydratedRef.current = true;
        setSyncStatus('SYNCED');
        setSyncMessage(`Progresso restaurado com sucesso do código "${cleanCode}"!`);
        return;
      }

      const { merged, shouldPushMerged } = mergeCloudAndLocalSnapshots(cloudSnapshot, localSnapshot, hadPriorSync);
      applyAthleteSyncSnapshot(merged);
      cloudHydratedRef.current = true;
      setSyncStatus('SYNCED');
      setSyncMessage(`Sincronizado automaticamente Web ↔ Mobile ("${cleanCode}")!`);

      if (shouldPushMerged) {
        await pushToCloudFirestore({ silent: true, snapshotOverride: merged });
      }
    } catch (err) {
      cloudHydratedRef.current = true;
      if (!isSilent) {
        setSyncStatus('ERROR');
        setSyncMessage(`Não foi possível carregar da nuvem (${err.message}). Os seus dados locais permanecem intactos.`);
      }
    }
  };

  // Assinatura imutável apenas dos dados reais do atleta/banco (ignora updatedAt volátil para nunca gerar loop de eco)
  const organicDataSignature = useMemo(() => {
    const strippedDb = (Array.isArray(athletesDatabase) ? athletesDatabase : []).map((rec) => {
      if (!rec || typeof rec !== 'object') return null;
      const { updatedAt, ...rest } = rec;
      return rest;
    });
    return JSON.stringify({
      selectedDayNum,
      divisionKey,
      athleteWeight,
      goalPace,
      runningZonesKmh,
      analyticsScope,
      completedDays,
      dayLogs,
      oneRMs,
      customPcts,
      roxzoneTargetSec,
      fractionationProfile,
      periodConfig,
      archivedLogs,
      activeAthleteId,
      strippedDb
    });
  }, [
    selectedDayNum,
    divisionKey,
    athleteWeight,
    goalPace,
    runningZonesKmh,
    analyticsScope,
    completedDays,
    dayLogs,
    oneRMs,
    customPcts,
    roxzoneTargetSec,
    fractionationProfile,
    periodConfig,
    archivedLogs,
    activeAthleteId,
    athletesDatabase
  ]);

  // 1) Hidratação Inicial Pull-Before-Push + Listeners de Foco/Visibilidade/Reconexão + Polling Leve (18s)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return undefined;
    cloudHydratedRef.current = false;
    pullFromCloudFirestore({ silent: true, isInitialBootstrap: true });

    const handleVisibilityOrFocus = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        if (autoPushTimerRef.current) {
          clearTimeout(autoPushTimerRef.current);
          autoPushTimerRef.current = null;
          pushToCloudFirestore({ silent: true, keepalive: true });
        }
        return;
      }
      if (!autoPushTimerRef.current) {
        pullFromCloudFirestore({ silent: true });
      }
    };

    const handleOnline = () => {
      pullFromCloudFirestore({ silent: true, isInitialBootstrap: true });
    };

    const handlePageHide = () => {
      if (autoPushTimerRef.current) {
        clearTimeout(autoPushTimerRef.current);
        autoPushTimerRef.current = null;
        pushToCloudFirestore({ silent: true, keepalive: true });
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    window.addEventListener('online', handleOnline);
    window.addEventListener('pagehide', handlePageHide);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    }

    const pollInterval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (autoPushTimerRef.current || isPushingRef.current) return;
      pullFromCloudFirestore({ silent: true });
    }, 18000);

    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('pagehide', handlePageHide);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      }
      clearInterval(pollInterval);
    };
  }, [syncCode, firebaseProjectId]);

  // 2) Auto-Push Orgânico: qualquer alteração real feita pelo usuário em Web ou Mobile sobe automaticamente para a nuvem!
  useEffect(() => {
    if (initialSignatureRef.current === null) {
      initialSignatureRef.current = organicDataSignature;
      return undefined;
    }
    if (organicDataSignature === initialSignatureRef.current) {
      return undefined;
    }
    initialSignatureRef.current = organicDataSignature;

    if (isApplyingRemoteRef.current) {
      return undefined;
    }

    const nowIso = new Date().toISOString();
    localMutationTsRef.current = nowIso;
    safeSetItem('hyrox_local_updated_at', nowIso);

    if (!cloudHydratedRef.current) {
      return undefined;
    }

    if (autoPushTimerRef.current) {
      clearTimeout(autoPushTimerRef.current);
    }
    autoPushTimerRef.current = setTimeout(() => {
      autoPushTimerRef.current = null;
      pushToCloudFirestore({ silent: true });
    }, 700);

    return () => {
      if (autoPushTimerRef.current) {
        clearTimeout(autoPushTimerRef.current);
      }
    };
  }, [organicDataSignature]);

  const handleShareMobileSyncLink = async () => {
    const cleanCode = sanitizeSyncCode(syncCode);
    const baseOrigin = (typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin.startsWith('http'))
      ? window.location.origin
      : 'https://hyrox-simulado-26d.web.app';
    const directUrl = `${baseOrigin}/?sync=${encodeURIComponent(cleanCode)}&athlete=${encodeURIComponent(activeAthleteId || 'atleta-principal')}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `HYROX Periodização • ${activeAthleteRecord.name || 'Atleta'}`,
          text: `Abra sua ficha HYROX sincronizada em tempo real (Web & Celular):`,
          url: directUrl
        });
      } else if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(directUrl);
      }
      const msg = `Link direto copiado/pronto para o celular! Abra no smartphone para ver exatamente o mesmo atleta em tempo real: ${directUrl}`;
      setSyncMessage(msg);
      setDbBannerMsg(msg);
      setTimeout(() => setDbBannerMsg(''), 6500);
    } catch (_err) {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        try { await navigator.clipboard.writeText(directUrl); } catch (_e) {}
      }
      setSyncMessage(`Link direto para o celular: ${directUrl}`);
    }
  };

  const handleExportBackupJson = () => {
    const cleanCode = sanitizeSyncCode(syncCode);
    const snapshot = buildAthleteSyncSnapshot(cleanCode);
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hyrox_26d_backup_${cleanCode}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setSyncStatus('SYNCED');
    const expMsg = `Arquivo JSON (${a.download}) exportado com ${athletesDatabase.length} registros reais! Envie para o seu celular/PC e clique em Importar (.JSON).`;
    setSyncMessage(expMsg);
    setDbBannerMsg(expMsg);
    setTimeout(() => setDbBannerMsg(''), 6000);
  };

  const handleImportBackupJson = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(String(e.target.result || '{}'));
        applyAthleteSyncSnapshot(parsed);
        if (parsed.syncCode) setSyncCode(sanitizeSyncCode(parsed.syncCode));
        setSyncStatus('SYNCED');
        const impMsg = 'Backup JSON importado e sincronizado na nuvem! Todos os 1RMs, treinos e atletas foram atualizados.';
        setSyncMessage(impMsg);
        setDbBannerMsg(impMsg);
        setTimeout(() => setDbBannerMsg(''), 6000);
        setTimeout(() => pushToCloudFirestore({ silent: true, snapshotOverride: { ...parsed, syncCode: sanitizeSyncCode(parsed.syncCode || syncCode), updatedAt: new Date().toISOString() } }), 250);
      } catch (err) {
        setSyncStatus('ERROR');
        setSyncMessage(`Erro ao importar JSON: ${err.message}`);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleOneRMChange = (exId, val) => {
    setOneRMs((prev) => ({
      ...prev,
      [exId]: Math.max(0, parseFloat(val) || 0)
    }));
  };

  const handlePctChange = (key, val) => {
    const num = parseFloat(val);
    if (isNaN(num)) return;
    setCustomPcts((prev) => ({
      ...prev,
      [key]: Math.min(1.0, Math.max(0.2, num / 100))
    }));
  };

  const estimatedEpley1RM = useMemo(() => {
    const w = parseFloat(calcWeight) || 0;
    const r = parseInt(calcReps, 10) || 1;
    if (r === 1) return Math.round(w);
    return Math.round(w * (1 + r / 30));
  }, [calcWeight, calcReps]);

  useEffect(() => {
    let interval = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((s) => s + 1);
      }, 1000);
    } else if (!timerRunning && timerSeconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  // Screen Wake Lock API para impedir desligamento do tela no ginásio durante o cronómetro (US2 - T009)
  useEffect(() => {
    let isCancelled = false;
    const requestWakeLock = async () => {
      if (timerRunning && typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
        try {
          const sentinel = await navigator.wakeLock.request('screen');
          if (!isCancelled) {
            wakeLockRef.current = sentinel;
            setWakeLockActive(true);
            sentinel.addEventListener('release', () => {
              setWakeLockActive(false);
            });
          } else {
            sentinel.release().catch(() => {});
          }
        } catch (_err) {
          setWakeLockActive(false);
        }
      } else if (!timerRunning && wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
        setWakeLockActive(false);
      }
    };
    requestWakeLock();
    return () => {
      isCancelled = true;
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [timerRunning]);

  const handleApplyPeriodConfig = (nextRawCfg) => {
    const nextCfg = sanitizePeriodConfig(nextRawCfg);
    const oldTotal = activeTotalDays;
    if (nextCfg.totalDays < oldTotal) {
      const orphanedDayNums = Object.keys(completedDays || {})
        .map((k) => parseInt(k, 10))
        .filter((n) => Number.isFinite(n) && n > nextCfg.totalDays && completedDays[n]);
      const orphanedLogKeys = Object.keys(dayLogs || {})
        .map((k) => parseInt(k, 10))
        .filter((n) => Number.isFinite(n) && n > nextCfg.totalDays);

      if (orphanedDayNums.length > 0 || orphanedLogKeys.length > 0) {
        const archiveEntry = {
          id: `arch-${Date.now()}`,
          archivedAt: new Date().toISOString(),
          previousConfig: periodConfig,
          newConfig: nextCfg,
          orphanedCompletedCount: orphanedDayNums.length,
          completedDays: orphanedDayNums.reduce((acc, n) => ({ ...acc, [n]: true }), {}),
          dayLogs: orphanedLogKeys.reduce((acc, n) => ({ ...acc, [n]: dayLogs[n] }), {})
        };
        setArchivedLogs((prev) => [archiveEntry, ...(Array.isArray(prev) ? prev : [])].slice(0, 20));
        setSaveConfirmBanner(`Ciclo readequado para ${nextCfg.totalDays} dias. ${orphanedDayNums.length} treino(s) antigo(s) fora do novo intervalo foram preservados em Histórico Arquivado!`);
        setTimeout(() => setSaveConfirmBanner(''), 5500);
      }
    }
    setPeriodConfig(nextCfg);
    setAthletesDatabase((prevDb) =>
      prevDb.map((item) =>
        item && item.id === activeAthleteId && item.recordType !== 'SNAPSHOT'
          ? { ...item, periodConfig: nextCfg, updatedAt: new Date().toISOString() }
          : item
      )
    );
    if (selectedDayNum > nextCfg.totalDays) {
      setSelectedDayNum(nextCfg.totalDays);
    }
    if (paretoDayNum > nextCfg.totalDays) {
      setParetoDayNum(nextCfg.totalDays);
    }
  };

  const currentWorkout = useMemo(() => {
    return activeWorkoutDays.find((d) => d.dayNum === selectedDayNum) || activeWorkoutDays[0];
  }, [activeWorkoutDays, selectedDayNum]);

  const currentMicrocycle = useMemo(() => {
    return activeMicrocycles.find((m) => m.id === currentWorkout.microcycle) || activeMicrocycles[0];
  }, [activeMicrocycles, currentWorkout]);

  const currentDivision = DIVISIONS[divisionKey] || DIVISIONS.MEN_OPEN;

  const currentParetoDirective = useMemo(() => {
    const tplDay = currentWorkout.templateDayNum || (((currentWorkout.dayNum - 1) % 26) + 1);
    const dir = PARETO_DAY_DIRECTIVES[tplDay] || PARETO_DAY_DIRECTIVES[1];
    return {
      ...dir,
      meta: PARETO_PILLAR_META[dir.pillar] || PARETO_PILLAR_META.AEROBIC_ENGINE
    };
  }, [currentWorkout]);

  const activeFractionation = useMemo(() => {
    return FRACTIONATION_SCHEMES[fractionationProfile] || FRACTIONATION_SCHEMES.BALANCED_PARETO;
  }, [fractionationProfile]);

  // Funções auxiliares de cálculo de ritmo e formatação de tempo (declaradas antes dos useMemo)
  const formatTimer = (totalSec) => {
    const safeSec = Math.max(0, Math.round(Number(totalSec) || 0));
    const mins = Math.floor(safeSec / 60);
    const secs = safeSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'STRENGTH':
        return { label: 'Força & Trenós', bg: 'bg-amber-500/20 text-amber-400 border-amber-500/40' };
      case 'AEROBIC':
        return { label: 'Zona 2 & Mobilidade', bg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' };
      case 'COMPROMISED':
        return { label: 'Compromised Running', bg: 'bg-rose-500/20 text-rose-400 border-rose-500/40' };
      case 'ERG_CAPACITY':
        return { label: 'Ergômetros & Core', bg: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' };
      case 'SIMULATION':
        return { label: 'Simulação HYROX', bg: 'bg-purple-500/20 text-purple-400 border-purple-500/40' };
      case 'SPEED':
        return { label: 'VO2máx & Limiar', bg: 'bg-orange-500/20 text-orange-400 border-orange-500/40' };
      case 'RACE_DAY':
        return { label: 'DIA DO SIMULADO', bg: 'bg-yellow-400 text-black font-bold border-yellow-300' };
      default:
        return { label: 'Descanso Absoluto', bg: 'bg-slate-700/50 text-slate-300 border-slate-600' };
    }
  };

  const calculateAdjustedPace = (basePaceStr, deltaSeconds) => {
    const safeStr = typeof basePaceStr === 'string' && basePaceStr.includes(':') ? basePaceStr : '04:45';
    const parts = safeStr.split(':');
    const m = parseInt(parts[0], 10);
    const s = parseInt(parts[1], 10);
    const baseSec = (!isNaN(m) && !isNaN(s) && m >= 2 && m <= 15 && s >= 0 && s < 60)
      ? m * 60 + s
      : 4 * 60 + 45;
    const totalSec = Math.max(120, baseSec + deltaSeconds);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Handlers de Sincronização Bidirecional de Pace (min/km) <-> Velocidade (km/h) para Zonas Z1-Z5 e GRP
  const handleGoalPaceChange = (newPaceStr) => {
    setGoalPace(newPaceStr);
    if (typeof newPaceStr === 'string' && /^\d{1,2}:\d{2}$/.test(newPaceStr.trim())) {
      const sec = paceStrToSeconds(newPaceStr.trim(), 285);
      const kmh = paceSecToKmh(sec);
      setRunningZonesKmh((prev) => ({
        ...prev,
        Z3: kmh
      }));
    }
  };

  const handleGoalSpeedKmhChange = (newKmhVal) => {
    const kmh = Math.max(4, Math.min(25, Math.round((parseFloat(newKmhVal) || 12.6) * 10) / 10));
    const paceStr = kmhToPaceStr(kmh);
    setGoalPace(paceStr);
    setRunningZonesKmh((prev) => ({
      ...prev,
      Z3: kmh
    }));
  };

  const handleZoneSpeedChange = (zoneId, newKmhVal) => {
    const kmh = Math.max(4, Math.min(25, Math.round((parseFloat(newKmhVal) || 10.0) * 10) / 10));
    setRunningZonesKmh((prev) => ({
      ...prev,
      [zoneId]: kmh
    }));
    if (zoneId === 'Z3') {
      setGoalPace(kmhToPaceStr(kmh));
    }
  };

  const handleZonePaceChange = (zoneId, newPaceStr) => {
    if (typeof newPaceStr === 'string' && newPaceStr.includes(':')) {
      const sec = paceStrToSeconds(newPaceStr, 285);
      const kmh = paceSecToKmh(sec);
      setRunningZonesKmh((prev) => ({
        ...prev,
        [zoneId]: kmh
      }));
      if (zoneId === 'Z3') {
        setGoalPace(secondsToPaceStr(sec));
      }
    }
  };

  const recalibrateAllZonesFromGRP = () => {
    const fresh = buildDefaultRunningZonesKmh(goalPace);
    setRunningZonesKmh(fresh);
  };

  const getDefaultDayRunningLog = (day) => {
    const targetDay = day || currentWorkout;
    const prescribedZone = getDayPrescribedZoneKey(targetDay);
    const zoneKmh = prescribedZone !== 'REST'
      ? (runningZonesKmh[prescribedZone] || runningZonesKmh.Z3 || 12.6)
      : 0;
    const plannedDist = getDayPlannedRunDistanceKm(targetDay);
    return {
      rpe: targetDay.loadIndex === 0 ? 6 : targetDay.loadIndex + 9,
      duration: targetDay.durationMin,
      morningHR: '',
      usedZone: prescribedZone === 'REST' ? 'Z1' : prescribedZone,
      usedSpeedKmh: zoneKmh > 0 ? zoneKmh : (runningZonesKmh.Z1 || 10.1),
      usedPace: zoneKmh > 0 ? kmhToPaceStr(zoneKmh) : kmhToPaceStr(runningZonesKmh.Z1 || 10.1),
      distanceKm: plannedDist,
      notes: ''
    };
  };

  const toggleDayCompletion = (dayNum) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    setCompletedDays((prev) => {
      const nextCompleted = !prev[dayNum];
      if (nextCompleted) {
        setDayLogs((prevLogs) => {
          const existing = prevLogs[dayNum] || {};
          const defaults = getDefaultDayRunningLog(targetDay);
          return {
            ...prevLogs,
            [dayNum]: {
              ...defaults,
              ...existing,
              confirmedAt: new Date().toISOString()
            }
          };
        });
      }
      return {
        ...prev,
        [dayNum]: nextCompleted
      };
    });
  };

  const handleLogChange = (dayNum, field, value) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    setDayLogs((prev) => {
      const base = prev[dayNum] || getDefaultDayRunningLog(targetDay);
      return {
        ...prev,
        [dayNum]: {
          ...base,
          [field]: value
        }
      };
    });
  };

  const handleDayZoneChange = (dayNum, zoneId) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    const zoneKmh = runningZonesKmh[zoneId] || runningZonesKmh.Z3 || 12.6;
    const paceStr = kmhToPaceStr(zoneKmh);
    setDayLogs((prev) => {
      const base = prev[dayNum] || getDefaultDayRunningLog(targetDay);
      return {
        ...prev,
        [dayNum]: {
          ...base,
          usedZone: zoneId,
          usedSpeedKmh: zoneKmh,
          usedPace: paceStr
        }
      };
    });
  };

  const handleDaySpeedKmhChange = (dayNum, kmhVal) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    const numKmh = Math.max(3.5, Math.min(25, Math.round((parseFloat(kmhVal) || 10.0) * 10) / 10));
    const paceStr = kmhToPaceStr(numKmh);
    setDayLogs((prev) => {
      const base = prev[dayNum] || getDefaultDayRunningLog(targetDay);
      return {
        ...prev,
        [dayNum]: {
          ...base,
          usedSpeedKmh: numKmh,
          usedPace: paceStr
        }
      };
    });
  };

  const handleDayPaceChange = (dayNum, paceStr) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    setDayLogs((prev) => {
      const base = prev[dayNum] || getDefaultDayRunningLog(targetDay);
      const next = { ...base, usedPace: paceStr };
      if (typeof paceStr === 'string' && /^\d{1,2}:\d{2}$/.test(paceStr.trim())) {
        const sec = paceStrToSeconds(paceStr.trim(), 285);
        next.usedSpeedKmh = paceSecToKmh(sec);
      }
      return {
        ...prev,
        [dayNum]: next
      };
    });
  };

  const handleConfirmAndSaveDay = (dayNum) => {
    const targetDay = activeWorkoutDays.find((d) => d.dayNum === dayNum) || currentWorkout;
    const defaults = getDefaultDayRunningLog(targetDay);
    const stamp = new Date().toISOString();
    setDayLogs((prev) => {
      const existing = prev[dayNum] || {};
      const finalSpeed = parseFloat(existing.usedSpeedKmh) || defaults.usedSpeedKmh;
      const finalZone = existing.usedZone || defaults.usedZone;
      const finalDist = existing.distanceKm !== undefined ? parseFloat(existing.distanceKm) || 0 : defaults.distanceKm;
      return {
        ...prev,
        [dayNum]: {
          ...defaults,
          ...existing,
          rpe: existing.rpe !== undefined ? parseInt(existing.rpe, 10) : defaults.rpe,
          duration: existing.duration !== undefined ? parseInt(existing.duration, 10) : defaults.duration,
          usedZone: finalZone,
          usedSpeedKmh: finalSpeed,
          usedPace: kmhToPaceStr(finalSpeed),
          distanceKm: finalDist,
          confirmedAt: stamp
        }
      };
    });
    setCompletedDays((prev) => ({
      ...prev,
      [dayNum]: true
    }));
    setSaveConfirmBanner(`Dia ${dayNum} (${targetDay.date}) salvo, confirmado e sincronizado em todos os gráficos!`);
    setTimeout(() => {
      setSaveConfirmBanner('');
    }, 4500);
  };

  // Estatísticas globais, controle de carga (sRPE), velocidade real e Auditoria de Pareto 80/20 (US1)
  const stats = useMemo(() => {
    const totalDays = activeWorkoutDays.length;
    const doneCount = activeWorkoutDays.filter((d) => Boolean(completedDays[d.dayNum])).length;
    const progressPct = Math.round((doneCount / Math.max(1, totalDays)) * 100);

    let plannedLoadUnits = 0;
    let loggedLoadUnits = 0;
    let plannedAerobicSessions = 0;
    let plannedStrengthSessions = 0;
    let completedAerobicSessions = 0;
    let completedStrengthSessions = 0;
    let aerobicLoadUnits = 0;
    let strengthLoadUnits = 0;
    let plannedDistanceKm = 0;
    let confirmedDistanceKm = 0;
    let weightedConfirmedSpeedSum = 0;
    let confirmedSpeedSessions = 0;
    let confirmedRPESum = 0;

    activeWorkoutDays.forEach((day) => {
      const plannedRPE = day.loadIndex === 0 ? 0 : day.loadIndex + 9; // Aproximação Borg 6-20
      const pLoad = day.durationMin * plannedRPE;
      plannedLoadUnits += pLoad;
      const dayPlannedKm = getDayPlannedRunDistanceKm(day);
      plannedDistanceKm += dayPlannedKm;

      const dir = PARETO_DAY_DIRECTIVES[day.templateDayNum || (((day.dayNum - 1) % 26) + 1)];
      const isStrengthBucket = dir?.bucket8020 === 'SUPPORT_20_STRENGTH' || day.category === 'STRENGTH';
      const isAerobicBucket = dir?.bucket8020 === 'PRIMARY_80_AEROBIC' || (!isStrengthBucket && day.category !== 'REST');

      if (isAerobicBucket) plannedAerobicSessions += 1;
      if (isStrengthBucket) plannedStrengthSessions += 1;

      if (completedDays[day.dayNum]) {
        const log = dayLogs[day.dayNum];
        const actualRPE = log?.rpe !== undefined ? parseInt(log.rpe, 10) : plannedRPE;
        const actualDur = log?.duration !== undefined ? parseInt(log.duration, 10) : day.durationMin;
        const dayUA = actualRPE * actualDur;
        loggedLoadUnits += dayUA;
        confirmedRPESum += actualRPE;

        const pZone = getDayPrescribedZoneKey(day);
        const defaultZoneKmh = pZone !== 'REST' ? (runningZonesKmh[pZone] || runningZonesKmh.Z3 || 12.6) : 0;
        const actualKmh = log?.usedSpeedKmh ? parseFloat(log.usedSpeedKmh) : defaultZoneKmh;
        const actualKm = log?.distanceKm !== undefined ? parseFloat(log.distanceKm) || 0 : dayPlannedKm;
        confirmedDistanceKm += actualKm;

        if (actualKmh > 0 && day.category !== 'REST') {
          weightedConfirmedSpeedSum += actualKmh;
          confirmedSpeedSessions += 1;
        }

        if (isAerobicBucket) {
          completedAerobicSessions += 1;
          aerobicLoadUnits += dayUA;
        } else if (isStrengthBucket) {
          completedStrengthSessions += 1;
          strengthLoadUnits += dayUA;
        }
      }
    });

    const totalPlannedActive = plannedAerobicSessions + plannedStrengthSessions;
    const plannedAerobicRatioPct = totalPlannedActive > 0
      ? Math.round((plannedAerobicSessions / totalPlannedActive) * 100)
      : 82;

    const totalCompletedActive = completedAerobicSessions + completedStrengthSessions;
    const actualAerobicRatioPct = totalCompletedActive > 0
      ? Math.round((completedAerobicSessions / totalCompletedActive) * 100)
      : plannedAerobicRatioPct;

    const imbalanceWarning = doneCount >= 3 && totalCompletedActive > 0 && actualAerobicRatioPct < 65;

    const grpSpeedKmh = runningZonesKmh.Z3 || paceSecToKmh(paceStrToSeconds(goalPace, 285));
    const avgConfirmedSpeedKmh = confirmedSpeedSessions > 0
      ? Math.round((weightedConfirmedSpeedSum / confirmedSpeedSessions) * 10) / 10
      : grpSpeedKmh;
    const avgConfirmedPaceStr = kmhToPaceStr(avgConfirmedSpeedKmh);
    const avgConfirmedRPE = doneCount > 0 ? Math.round((confirmedRPESum / doneCount) * 10) / 10 : 0;

    return {
      totalDays,
      doneCount,
      progressPct,
      plannedLoadUnits,
      loggedLoadUnits,
      plannedAerobicSessions,
      plannedStrengthSessions,
      plannedAerobicRatioPct,
      completedAerobicSessions,
      completedStrengthSessions,
      actualAerobicRatioPct,
      aerobicLoadUnits,
      strengthLoadUnits,
      imbalanceWarning,
      plannedDistanceKm: Math.round(plannedDistanceKm * 10) / 10,
      confirmedDistanceKm: Math.round(confirmedDistanceKm * 10) / 10,
      grpSpeedKmh,
      avgConfirmedSpeedKmh,
      avgConfirmedPaceStr,
      avgConfirmedRPE
    };
  }, [activeWorkoutDays, completedDays, dayLogs, runningZonesKmh, goalPace]);

  // Diagnóstico do Piso de Força (Strength Floor vs. Cargas Oficiais da Divisão - US2)
  const strengthFloorDiagnostics = useMemo(() => {
    const div = currentDivision;
    const backSq = parseFloat(oneRMs.backSquat) || 0;
    const frontSq = parseFloat(oneRMs.frontSquat) || 0;
    const rdl = parseFloat(oneRMs.rdl) || 0;
    const trapBar = parseFloat(oneRMs.trapBarDeadlift) || 0;
    const splitSq = parseFloat(oneRMs.bulgarianSplitSquat) || 0;
    const walkLunge = parseFloat(oneRMs.barbellWalkingLunges) || 0;
    const goblet = parseFloat(oneRMs.gobletSquat) || 0;
    const pushPress = parseFloat(oneRMs.dbPushPress) || 0;

    const evaluateStatus = (anchorRM, protectedTarget, thresholdTarget) => {
      if (anchorRM <= 0) {
        return {
          status: 'UNCONFIGURED',
          statusLabel: '1RM Não Configurado',
          badgeClass: 'bg-slate-800 text-slate-300 border-slate-700',
          barColor: 'bg-slate-600',
          reservePct: 0
        };
      }
      const ratio = anchorRM / protectedTarget;
      const reservePct = Math.min(100, Math.round(ratio * 100));
      if (anchorRM >= protectedTarget) {
        return {
          status: 'PROTECTED',
          statusLabel: 'Piso Protegido (Domínio Metabólico)',
          badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          barColor: 'bg-emerald-400',
          reservePct
        };
      }
      if (anchorRM >= thresholdTarget) {
        return {
          status: 'THRESHOLD',
          statusLabel: 'Zona Limiar (Atenção Mecânica)',
          badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          barColor: 'bg-amber-400',
          reservePct
        };
      }
      return {
        status: 'CNS_RISK',
        statusLabel: 'Alerta SNC (Modo Sobrevivência)',
        badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        barColor: 'bg-rose-500',
        reservePct
      };
    };

    const squatAnchor = Math.max(backSq, Math.round(frontSq * 1.15));
    const pullAnchor = Math.max(trapBar, Math.round(rdl * 1.1));
    const carryTotalKg = div.farmersCarry * 2;
    const lungeAnchor = Math.max(walkLunge, Math.round(splitSq * 1.1));
    const wbAnchor = pushPress > 0 ? pushPress : Math.round(goblet * 0.6);

    const sledPushEval = evaluateStatus(squatAnchor, Math.round(div.sledPush * 0.85), Math.round(div.sledPush * 0.65));
    const sledPullEval = evaluateStatus(pullAnchor, Math.round(div.sledPull * 1.45), Math.round(div.sledPull * 1.15));
    const carryEval = evaluateStatus(pullAnchor, Math.round(carryTotalKg * 3.0), Math.round(carryTotalKg * 2.2));
    const lungeEval = evaluateStatus(lungeAnchor, Math.round(div.sandbagLunges * 3.0), Math.round(div.sandbagLunges * 2.2));
    const wbEval = evaluateStatus(wbAnchor, Math.round(div.wallBallsWeight * 3.5), Math.round(div.wallBallsWeight * 2.5));

    return [
      {
        stationId: 'sledPush',
        stationName: '2. Sled Push (50m)',
        officialLoadDesc: `${div.sledPush} kg`,
        anchorExerciseName: 'Back Squat / Front Squat Eq.',
        athleteAnchor1RM: squatAnchor,
        targetSafe1RM: Math.round(div.sledPush * 0.85),
        keyDays: 'Dias 1, 15 e 21',
        ...sledPushEval,
        recommendation: sledPushEval.status === 'PROTECTED'
          ? 'Reserva ampla: mantenha passadas curtas contínuas e descanse apenas nas viradas de 12,5m.'
          : 'Priorize o Back/Front Squat nos Dias 1 e 15 (80% 1RM) e fracione cada 12,5m em 2 impulsos curtos para não destruir as pernas.'
      },
      {
        stationId: 'sledPull',
        stationName: '3. Sled Pull (50m)',
        officialLoadDesc: `${div.sledPull} kg`,
        anchorExerciseName: 'Trap Bar Deadlift / RDL Eq.',
        athleteAnchor1RM: pullAnchor,
        targetSafe1RM: Math.round(div.sledPull * 1.45),
        keyDays: 'Dias 1 e 15',
        ...sledPullEval,
        recommendation: sledPullEval.status === 'PROTECTED'
          ? 'Cadeia posterior blindada: use inclinação de tronco e extensão de quadril na caixa sem puxar apenas de bíceps.'
          : 'Reforce o RDL (Dia 1) e Trap Bar Deadlift (Dia 15); insira micro-pausa de 3s a cada 12,5m para preservar a lombar e o grip.'
      },
      {
        stationId: 'farmersCarry',
        stationName: '6. Farmer\'s Carry (200m)',
        officialLoadDesc: `2x ${div.farmersCarry} kg (${carryTotalKg} kg total)`,
        anchorExerciseName: 'Trap Bar Deadlift (Estabilidade/Grip)',
        athleteAnchor1RM: pullAnchor,
        targetSafe1RM: Math.round(carryTotalKg * 3.0),
        keyDays: 'Dias 1, 8 e 15',
        ...carryEval,
        recommendation: carryEval.status === 'PROTECTED'
          ? 'Piso seguro para 200m unbroken com escápulas retraídas e marcha rápida.'
          : 'Planeie 1 parada cirúrgica de 5s aos 100m antes que a falha de antebraço contamine a Corrida 7.'
      },
      {
        stationId: 'sandbagLunges',
        stationName: '7. Sandbag Lunges (100m)',
        officialLoadDesc: `${div.sandbagLunges} kg`,
        anchorExerciseName: 'Walking Lunges / Split Squat',
        athleteAnchor1RM: lungeAnchor,
        targetSafe1RM: Math.round(div.sandbagLunges * 3.0),
        keyDays: 'Dia 8 (Sobrecarga Unilateral)',
        ...lungeEval,
        recommendation: lungeEval.status === 'PROTECTED'
          ? `O saco de ${div.sandbagLunges} kg representa <=33% da sua força unilateral. Mantenha blocos de 25m contínuos.`
          : 'Estação crítica! Foque no Dia 8 (Split Squat + Walking Lunge) e use pausas de 3 respirações em pé a cada 12,5m.'
      },
      {
        stationId: 'wallBalls',
        stationName: '8. Wall Balls (100 reps)',
        officialLoadDesc: `${div.wallBallsWeight} kg (Alvo ${div.wallBallsTarget})`,
        anchorExerciseName: 'Push Press (1RM por Halter)',
        athleteAnchor1RM: wbAnchor,
        targetSafe1RM: Math.round(div.wallBallsWeight * 3.5),
        keyDays: 'Dias 1, 15 e 21',
        ...wbEval,
        recommendation: wbEval.status === 'PROTECTED'
          ? 'Boa reserva de ombro/quadril: use o esquema Tático Equilibrado (25-20-15-15-15-10) com transferência elástica.'
          : 'Alto risco de falha concêntrica no fim: adote obrigatoriamente o fracionamento Conservador (20-15-15-15-15-10-10).'
      }
    ];
  }, [currentDivision, oneRMs]);

  // Simulador Cirúrgico da Roxzone (16 Transições & Protocolo dos 3 Passos - US3)
  const roxzoneSim = useMemo(() => {
    const secPerPassage = Math.min(60, Math.max(12, parseInt(roxzoneTargetSec, 10) || 22));
    const totalRoxzoneSec = secPerPassage * 16;
    const eliteBenchmarkSec = 321; // 05:21 (Top 10%)
    const slowBenchmarkSec = 685; // 11:25 (Bottom 10%)
    const savedVsSlowSec = Math.max(0, slowBenchmarkSec - totalRoxzoneSec);
    const diffVsEliteSec = totalRoxzoneSec - eliteBenchmarkSec;
    const equivalentPaceGainSecPerKm = Math.round(savedVsSlowSec / 8);

    return {
      secPerPassage,
      totalRoxzoneSec,
      eliteBenchmarkSec,
      slowBenchmarkSec,
      savedVsSlowSec,
      diffVsEliteSec,
      equivalentPaceGainSecPerKm
    };
  }, [roxzoneTargetSec]);

  // ============================================================================
  // MOTOR ANALÍTICO DOS 7 GRÁFICOS & DIAGRAMA DE PARETO 80/20 (100% SINCRONIZADO COM DADOS SALVOS & ZONAS DE CORRIDA)
  // ============================================================================
  const analyticsData = useMemo(() => {
    // 1. Parse base GRP pace in seconds & GRP speed in km/h
    const safePaceStr = typeof goalPace === 'string' && goalPace.includes(':') ? goalPace : '04:45';
    const basePaceSec = paceStrToSeconds(safePaceStr, 285);
    const grpSpeedKmh = runningZonesKmh.Z3 || paceSecToKmh(basePaceSec);

    // Fator de carga real de força (média dos 1RMs atuais face aos defaults)
    const rmRatioSum = Object.values(STRENGTH_EXERCISES).reduce((acc, ex) => {
      const cur = parseFloat(oneRMs[ex.id]) || ex.default1RM;
      return acc + cur / Math.max(1, ex.default1RM);
    }, 0);
    const strengthLoadScale = Math.max(0.65, Math.min(1.6, rmRatioSum / Object.keys(STRENGTH_EXERCISES).length));

    // 2. Séries Temporais de 26 Dias (Evolução, Velocidade km/h, Volume Acumulado, Dispersão e Prontidão/VFC)
    let cumAnterior = 0;
    let cumPosterior = 0;
    let cumUpper = 0;
    let cumCoreGrip = 0;
    let cumAerobic = 0;
    let rollingFatigue = 12; // Fadiga residual inicial

    const evolutionSeries = activeWorkoutDays.map((day) => {
      const plannedRPE = day.loadIndex === 0 ? 6 : day.loadIndex + 9;
      const plannedSRPE = day.loadIndex === 0 ? 0 : day.durationMin * plannedRPE;
      const log = dayLogs[day.dayNum];
      const isCompleted = !!completedDays[day.dayNum];
      const hasLog = !!log;
      const loggedRPE = log && log.rpe !== undefined ? parseInt(log.rpe, 10) : plannedRPE;
      const loggedDur = log && log.duration !== undefined ? parseInt(log.duration, 10) : day.durationMin;
      const actualSRPE = day.loadIndex === 0 ? 0 : loggedRPE * loggedDur;
      const confirmedSRPE = isCompleted ? actualSRPE : 0;
      const effectiveSRPE = analyticsScope === 'CONFIRMED_ONLY'
        ? confirmedSRPE
        : (isCompleted || hasLog ? actualSRPE : plannedSRPE);

      // Zona de Corrida Prescrita vs. Zona/Velocidade Real Executada pelo Atleta
      const prescribedZoneKey = getDayPrescribedZoneKey(day);
      const prescribedSpeedKmh = prescribedZoneKey === 'REST'
        ? 0
        : (runningZonesKmh[prescribedZoneKey] || grpSpeedKmh);
      const prescribedPaceSec = prescribedSpeedKmh > 0
        ? kmhToPaceSec(prescribedSpeedKmh)
        : basePaceSec + 45;

      const usedZoneKey = log && log.usedZone
        ? log.usedZone
        : (prescribedZoneKey === 'REST' ? 'Z1' : prescribedZoneKey);
      const usedSpeedKmh = day.category === 'REST' && !isCompleted
        ? 0
        : (log && log.usedSpeedKmh !== undefined && parseFloat(log.usedSpeedKmh) > 0
          ? Math.round(parseFloat(log.usedSpeedKmh) * 10) / 10
          : prescribedSpeedKmh);
      const confirmedSpeedKmh = isCompleted ? usedSpeedKmh : 0;
      const effectiveSpeedKmh = analyticsScope === 'CONFIRMED_ONLY'
        ? confirmedSpeedKmh
        : usedSpeedKmh;

      const targetPaceSec = usedSpeedKmh > 0 ? kmhToPaceSec(usedSpeedKmh) : prescribedPaceSec;
      const plannedDistKm = getDayPlannedRunDistanceKm(day);
      const actualDistKm = log && log.distanceKm !== undefined ? parseFloat(log.distanceKm) || 0 : plannedDistKm;

      // Intensidade % 1RM do dia (real dos blocos de força ou solicitação neuromuscular ajustada à velocidade real)
      let strengthIntensityPct = 0;
      const strengthPcts = [];
      day.blocks.forEach((b) => {
        if (b.strengthPrescriptions) {
          b.strengthPrescriptions.forEach((sp) => {
            const key = `${sp.exId}_d${day.dayNum}`;
            const pct = customPcts[key] !== undefined ? customPcts[key] : sp.defaultPct;
            strengthPcts.push(Math.round(pct * 100));
          });
        }
      });
      if (strengthPcts.length > 0) {
        strengthIntensityPct = Math.round(strengthPcts.reduce((a, b) => a + b, 0) / strengthPcts.length);
      } else if (day.category === 'SIMULATION' || day.category === 'RACE_DAY') {
        strengthIntensityPct = 72;
      } else if (day.category === 'COMPROMISED') {
        strengthIntensityPct = 68;
      } else if (day.category === 'ERG_CAPACITY') {
        strengthIntensityPct = 55;
      } else if (day.category === 'SPEED') {
        strengthIntensityPct = 50;
      } else if (day.category === 'AEROBIC') {
        strengthIntensityPct = 35;
      } else {
        strengthIntensityPct = 0;
      }

      // Incremento de volume por agrupamento muscular / padrão motor escalado pelos dados reais do atleta
      let addAnt = 0, addPost = 0, addUp = 0, addCore = 0, addAero = 0;
      if (day.category === 'STRENGTH') {
        addAnt = 24 * strengthLoadScale;
        addPost = 22 * strengthLoadScale;
        addUp = 10 * strengthLoadScale;
        addCore = 16 * strengthLoadScale;
        addAero = 8;
      } else if (day.category === 'SPEED') {
        addAnt = 12; addPost = 14; addUp = 4; addCore = 8; addAero = 32;
      } else if (day.category === 'AEROBIC') {
        addAnt = 8; addPost = 8; addUp = 4; addCore = 6; addAero = 35;
      } else if (day.category === 'COMPROMISED') {
        addAnt = 26 * strengthLoadScale;
        addPost = 20 * strengthLoadScale;
        addUp = 14; addCore = 18; addAero = 28;
      } else if (day.category === 'ERG_CAPACITY') {
        addAnt = 10; addPost = 16; addUp = 26; addCore = 22; addAero = 24;
      } else if (day.category === 'SIMULATION' || day.category === 'RACE_DAY') {
        addAnt = 32; addPost = 26; addUp = 24; addCore = 24; addAero = 42;
      }

      const durScale = day.durationMin > 0 ? Math.max(0.3, Math.min(1.8, loggedDur / day.durationMin)) : 1.0;
      const speedScale = prescribedSpeedKmh > 0 && usedSpeedKmh > 0
        ? Math.max(0.7, Math.min(1.4, usedSpeedKmh / prescribedSpeedKmh))
        : 1.0;
      const mcScale = day.microcycle === 2 ? 1.12 : day.microcycle === 3 ? 0.85 : day.microcycle === 4 ? 0.55 : 1.0;
      const shouldAccumulate = analyticsScope === 'CONFIRMED_ONLY' ? isCompleted : true;
      const activeFactor = shouldAccumulate ? mcScale * durScale : 0;

      cumAnterior += Math.round(addAnt * activeFactor);
      cumPosterior += Math.round(addPost * activeFactor);
      cumUpper += Math.round(addUp * activeFactor);
      cumCoreGrip += Math.round(addCore * activeFactor);
      cumAerobic += Math.round(addAero * activeFactor * speedScale);

      // Correlação Carga Externa (0..100) vs Carga Interna PSE (6..20) & Prontidão/VFC (0..100)
      const activeDurForExt = isCompleted || hasLog ? loggedDur : day.durationMin;
      const externalLoad = Math.min(100, Math.round(((activeDurForExt * day.loadIndex) / 9.0) * speedScale));
      const internalRPE = isCompleted || hasLog ? loggedRPE : plannedRPE;

      // Modelo fisiológico de Prontidão / VFC (sobe no descanso/Tapering, desce após pico de carga ou FC basal alta)
      const hrVal = log && log.morningHR ? parseFloat(log.morningHR) : NaN;
      const hrPenalty = !isNaN(hrVal) && hrVal > 58 ? Math.min(18, (hrVal - 58) * 2.2) : 0;
      const fatigueInputLoad = isCompleted || hasLog
        ? Math.min(100, Math.round((actualSRPE / 14.5) * speedScale))
        : externalLoad;
      rollingFatigue = Math.max(4, Math.min(62, rollingFatigue * 0.72 + (fatigueInputLoad * 0.36) - (day.loadIndex === 0 ? 18 : day.loadIndex <= 4 ? 8 : 0)));
      const readinessScore = Math.min(99, Math.max(38, Math.round(98 - rollingFatigue - hrPenalty)));

      const expectedRPE = day.loadIndex === 0 ? 6 : 9 + day.loadIndex;
      const zoneStatus = internalRPE >= expectedRPE + 2 || (internalRPE >= 18 && externalLoad < 65)
        ? 'OVERREACH_RISK'
        : day.loadIndex >= 8
        ? 'HIGH_LOAD'
        : 'OPTIMAL';

      return {
        dayNum: day.dayNum,
        date: day.date,
        weekday: day.weekday,
        microcycle: day.microcycle,
        category: day.category,
        loadIndex: day.loadIndex,
        durationMin: day.durationMin,
        loggedDur,
        isCompleted,
        hasLog,
        plannedSRPE,
        actualSRPE,
        confirmedSRPE,
        effectiveSRPE,
        prescribedZoneKey,
        prescribedSpeedKmh,
        prescribedPaceSec,
        usedZoneKey,
        usedSpeedKmh,
        confirmedSpeedKmh,
        effectiveSpeedKmh,
        plannedDistKm,
        actualDistKm,
        strengthIntensityPct,
        targetPaceSec,
        cumAnteriorVol: cumAnterior,
        cumPosteriorVol: cumPosterior,
        cumUpperVol: cumUpper,
        cumCoreGripVol: cumCoreGrip,
        cumAerobicVol: cumAerobic,
        cumTotalVol: cumAnterior + cumPosterior + cumUpper + cumCoreGrip + cumAerobic,
        externalLoad,
        internalRPE,
        readinessScore,
        zoneStatus
      };
    });

    // 3. Composição Semanal dos 4 Microciclos 100% Dinâmica (Calculada dos Treinos Salvos/Confirmados + Zonas Editadas)
    const microcycleLabels = {
      1: { label: 'M1 • Calibração (85%)', shortLabel: 'M1 (Sem 1)' },
      2: { label: 'M2 • Pico Carga (100%)', shortLabel: 'M2 (Sem 2)' },
      3: { label: 'M3 • Transições (75%)', shortLabel: 'M3 (Sem 3)' },
      4: { label: 'M4 • Tapering & Prova (45%)', shortLabel: 'M4 (Sem 4)' }
    };

    const microcycleComposition = [1, 2, 3, 4].map((mcId) => {
      const mcDays = evolutionSeries.filter((d) => d.microcycle === mcId);
      const muscleSets = { anterior: 0, posterior: 0, costasPull: 0, ombrosPush: 0, coreGrip: 0 };
      const hrZonesMin = { z1: 0, z2: 0, z3: 0, z4: 0, z5: 0 };
      let confirmedDaysInMc = 0;
      let totalActiveDaysInMc = 0;

      mcDays.forEach((d) => {
        if (d.category !== 'REST') totalActiveDaysInMc += 1;
        if (d.isCompleted) confirmedDaysInMc += 1;

        const includeDay = analyticsScope === 'CONFIRMED_ONLY' ? d.isCompleted : true;
        if (!includeDay || d.category === 'REST') return;

        const dur = d.isCompleted || d.hasLog ? d.loggedDur : d.durationMin;
        const durRatio = d.durationMin > 0 ? Math.max(0.35, Math.min(1.6, dur / d.durationMin)) : 1.0;
        const zKey = (d.isCompleted || d.hasLog ? d.usedZoneKey : d.prescribedZoneKey) || 'Z2';

        // Distribuição de Séries Efetivas por Grupo Muscular
        let sAnt = 0, sPost = 0, sPull = 0, sPush = 0, sCore = 0;
        if (d.category === 'STRENGTH') {
          sAnt = 9 * strengthLoadScale;
          sPost = 8 * strengthLoadScale;
          sPull = 4 * strengthLoadScale;
          sPush = 4 * strengthLoadScale;
          sCore = 6 * strengthLoadScale;
        } else if (d.category === 'COMPROMISED') {
          sAnt = 8; sPost = 6; sPull = 5; sPush = 6; sCore = 6;
        } else if (d.category === 'ERG_CAPACITY') {
          sAnt = 3; sPost = 5; sPull = 8; sPush = 5; sCore = 7;
        } else if (d.category === 'SIMULATION' || d.category === 'RACE_DAY') {
          sAnt = 8; sPost = 7; sPull = 6; sPush = 6; sCore = 6;
        } else if (d.category === 'SPEED') {
          sAnt = 3; sPost = 3; sPull = 1; sPush = 1; sCore = 2;
        } else if (d.category === 'AEROBIC') {
          sAnt = 2; sPost = 2; sPull = 1; sPush = 1; sCore = 2;
        }

        muscleSets.anterior += Math.round(sAnt * durRatio);
        muscleSets.posterior += Math.round(sPost * durRatio);
        muscleSets.costasPull += Math.round(sPull * durRatio);
        muscleSets.ombrosPush += Math.round(sPush * durRatio);
        muscleSets.coreGrip += Math.round(sCore * durRatio);

        // Distribuição de Minutos nas Zonas Z1 a Z5 (respeitando a Zona Real Usada pelo Atleta no Dia)
        const warmupCoolMin = Math.round(dur * 0.18);
        const mainMin = Math.max(0, dur - warmupCoolMin);
        hrZonesMin.z1 += Math.round(warmupCoolMin * 0.65);
        hrZonesMin.z2 += Math.round(warmupCoolMin * 0.35);

        if (zKey === 'Z1') {
          hrZonesMin.z1 += Math.round(mainMin * 0.8);
          hrZonesMin.z2 += Math.round(mainMin * 0.2);
        } else if (zKey === 'Z2') {
          hrZonesMin.z2 += Math.round(mainMin * 0.82);
          hrZonesMin.z3 += Math.round(mainMin * 0.18);
        } else if (zKey === 'Z3') {
          hrZonesMin.z2 += Math.round(mainMin * 0.20);
          hrZonesMin.z3 += Math.round(mainMin * 0.60);
          hrZonesMin.z4 += Math.round(mainMin * 0.20);
        } else if (zKey === 'Z4') {
          hrZonesMin.z2 += Math.round(mainMin * 0.15);
          hrZonesMin.z3 += Math.round(mainMin * 0.25);
          hrZonesMin.z4 += Math.round(mainMin * 0.48);
          hrZonesMin.z5 += Math.round(mainMin * 0.12);
        } else if (zKey === 'Z5') {
          hrZonesMin.z2 += Math.round(mainMin * 0.20);
          hrZonesMin.z3 += Math.round(mainMin * 0.20);
          hrZonesMin.z4 += Math.round(mainMin * 0.25);
          hrZonesMin.z5 += Math.round(mainMin * 0.35);
        }
      });

      return {
        microcycleId: mcId,
        label: microcycleLabels[mcId].label,
        shortLabel: microcycleLabels[mcId].shortLabel,
        confirmedDaysInMc,
        totalActiveDaysInMc,
        muscleSets,
        hrZonesMin
      };
    });

    // 4. Perfil Multidimensional de Radar (5 Eixos: Força, Resistência, Mobilidade, Potência, Velocidade)
    const avgStrengthReserve = Math.round(
      strengthFloorDiagnostics.reduce((acc, s) => acc + (s.reservePct || 65), 0) /
      Math.max(1, strengthFloorDiagnostics.length)
    );
    const activePaceSecForScore = stats.doneCount > 0
      ? kmhToPaceSec(stats.avgConfirmedSpeedKmh)
      : basePaceSec;
    const paceScore = Math.min(98, Math.max(45, Math.round(100 - ((activePaceSecForScore - 225) / 155) * 48)));
    const aerobicCompletionBonus = Math.min(10, stats.completedAerobicSessions);
    const enduranceScore = Math.min(98, paceScore + aerobicCompletionBonus);

    const backSq = parseFloat(oneRMs.backSquat) || 120;
    const frontSq = parseFloat(oneRMs.frontSquat) || 95;
    const fsBsRatio = backSq > 0 ? frontSq / backSq : 0.78;
    const mobilityScore = Math.min(96, Math.max(52, Math.round(62 + Math.min(0.88, fsBsRatio) * 36)));

    const trapBar = parseFloat(oneRMs.trapBarDeadlift) || 150;
    const pushPress = parseFloat(oneRMs.dbPushPress) || 22;
    const w = Math.max(45, parseFloat(athleteWeight) || 75);
    const relPowerIndex = (trapBar + backSq + pushPress * 2) / w;
    const powerScore = Math.min(98, Math.max(48, Math.round(relPowerIndex * 21)));

    const z5Bonus = Math.min(8, Math.max(-6, Math.round(((runningZonesKmh.Z5 || 13.7) - 13.5) * 2.2)));
    const roxScore = Math.min(98, Math.max(42, Math.round(100 - ((roxzoneSim.secPerPassage - 16) / 44) * 55)));
    const speedScore = Math.min(98, Math.max(45, Math.round(roxScore * 0.55 + paceScore * 0.45 + z5Bonus)));

    const radarAxes = [
      { id: 'strength', label: 'Força (1RM)', score: avgStrengthReserve, benchmark: 85 },
      { id: 'endurance', label: 'Resistência', score: enduranceScore, benchmark: 86 },
      { id: 'mobility', label: 'Mobilidade', score: mobilityScore, benchmark: 80 },
      { id: 'power', label: 'Potência', score: powerScore, benchmark: 84 },
      { id: 'speed', label: 'Velocidade', score: speedScore, benchmark: 85 }
    ];
    const sortedRadar = [...radarAxes].sort((a, b) => a.score - b.score);
    const weakestCapability = sortedRadar[0];
    const strongestCapability = sortedRadar[sortedRadar.length - 1];

    // 5. Diagrama de Pareto 80/20 para Eficiência de Exercícios (Fadiga Acumulada vs Tempo Perdido)
    const diagMap = {};
    strengthFloorDiagnostics.forEach((d) => {
      diagMap[d.stationId] = d;
    });
    const getDeficitMultiplier = (stId) => {
      const d = diagMap[stId];
      if (!d) return 1.0;
      if (d.status === 'CNS_RISK') return 1.42;
      if (d.status === 'THRESHOLD') return 1.18;
      return 0.92;
    };

    const effectiveRunPaceSec = stats.doneCount > 0 ? kmhToPaceSec(stats.avgConfirmedSpeedKmh) : basePaceSec;
    const runFadePenaltySec = Math.max(25, Math.round((effectiveRunPaceSec - 240) * 1.35 + 48));
    const roxPenaltySec = Math.max(15, (roxzoneSim.secPerPassage - 18) * 16);
    const wbPenaltyMult = fractionationProfile === 'SAFE_80_20' ? 0.88 : fractionationProfile === 'ELITE_DENSITY' ? 1.18 : 0.95;

    const rawParetoCandidates = [
      {
        id: 'running',
        name: 'Corrida (8x1km)',
        shortName: 'Corrida 8km',
        fatigueScore: Math.round(210 * (effectiveRunPaceSec > 285 ? 1.15 : 1.0)),
        timeLossSec: runFadePenaltySec,
        actionTip: `Z3 GRP: ${runningZonesKmh.Z3} km/h (${goalPace}/km) • Corrida 1 a ${calculateAdjustedPace(goalPace, 15)}/km (+15s anti-fade) e Z4 Limiar a ${runningZonesKmh.Z4} km/h.`
      },
      {
        id: 'sledPush',
        name: 'Sled Push (50m)',
        shortName: 'Sled Push',
        fatigueScore: Math.round(165 * getDeficitMultiplier('sledPush')),
        timeLossSec: Math.round(68 * getDeficitMultiplier('sledPush')),
        actionTip: `Passos curtos em inclinação de 45°; proteja o Back/Front Squat nos Dias 1 e 15 para blindar os quadríceps.`
      },
      {
        id: 'wallBalls',
        name: 'Wall Balls (100)',
        shortName: 'Wall Balls',
        fatigueScore: Math.round(158 * getDeficitMultiplier('wallBalls') * wbPenaltyMult),
        timeLossSec: Math.round(64 * getDeficitMultiplier('wallBalls') * wbPenaltyMult),
        actionTip: `Quebra preventiva obrigatória (${activeFractionation.wallBallsSets}) com pausas de 3-5 respirações antes da falha.`
      },
      {
        id: 'sandbagLunges',
        name: 'Sandbag Lunges',
        shortName: 'Lunges 100m',
        fatigueScore: Math.round(142 * getDeficitMultiplier('sandbagLunges')),
        timeLossSec: Math.round(56 * getDeficitMultiplier('sandbagLunges')),
        actionTip: `Passada à largura do quadril (evitar corda bamba) e micro-pausa em pé a cada 12,5m/25m.`
      },
      {
        id: 'roxzone',
        name: 'Roxzone (16x)',
        shortName: 'Roxzone 16x',
        fatigueScore: Math.round(65 + Math.max(0, roxzoneSim.secPerPassage - 20) * 3.2),
        timeLossSec: roxPenaltySec,
        actionTip: `Aplicar o Protocolo dos 3 Passos em todas as 16 saídas de estação (economia gratuita de ${formatTimer(roxzoneSim.savedVsSlowSec)}).`
      },
      {
        id: 'sledPull',
        name: 'Sled Pull (50m)',
        shortName: 'Sled Pull',
        fatigueScore: Math.round(118 * getDeficitMultiplier('sledPull')),
        timeLossSec: Math.round(46 * getDeficitMultiplier('sledPull')),
        actionTip: `Usar extensão de quadril e caminhar para trás na caixa de 1,8m; proibido puxar isoladamente com os bíceps.`
      },
      {
        id: 'burpees',
        name: 'Burpee Broad Jump',
        shortName: 'Burpees 80m',
        fatigueScore: 112,
        timeLossSec: 44,
        actionTip: `Usar técnica step-up (um pé de cada vez) para manter FC abaixo do limiar anaeróbio antes da Corrida 5.`
      },
      {
        id: 'farmersCarry',
        name: 'Farmer\'s Carry',
        shortName: 'Farmer 200m',
        fatigueScore: Math.round(78 * getDeficitMultiplier('farmersCarry')),
        timeLossSec: Math.round(28 * getDeficitMultiplier('farmersCarry')),
        actionTip: `Ombros para trás e passos curtos/rápidos para não fadigar o antebraço antes dos Lunges.`
      },
      {
        id: 'rowing',
        name: 'Rowing (1.000m)',
        shortName: 'Rowing 1km',
        fatigueScore: 54,
        timeLossSec: 18,
        actionTip: `Usar o Remo como estação de recuperação tática a 24-26 spm; poupar 15s aqui custa 45s na corrida seguinte.`
      },
      {
        id: 'skiErg',
        name: 'SkiErg (1.000m)',
        shortName: 'SkiErg 1km',
        fatigueScore: 48,
        timeLossSec: 15,
        actionTip: `Fletir o quadril e usar o peso do tronco no início; poupar as pernas para o Sled Push da Estação 2.`
      }
    ];

    const paretoTargetDay = activeWorkoutDays.find((d) => d.dayNum === paretoDayNum) || currentWorkout;
    const paretoIsRestDay = paretoScope === 'WORKOUT_DAY' && paretoTargetDay && paretoTargetDay.category === 'REST';
    const daySpecificCandidates = paretoScope === 'WORKOUT_DAY'
      ? getDailyWorkoutParetoCandidates(paretoTargetDay?.templateDayNum || paretoDayNum, {
          division: currentDivision,
          runningZonesKmh,
          oneRMs,
          customPcts,
          goalPace,
          activeFractionation,
          roxzoneTargetSec,
          currentLog: dayLogs[paretoDayNum] || {}
        })
      : rawParetoCandidates;

    const sortedPareto = [...daySpecificCandidates]
      .map((item) => ({
        ...item,
        value: paretoMetric === 'FATIGUE' ? item.fatigueScore : item.timeLossSec
      }))
      .sort((a, b) => b.value - a.value);

    const totalParetoValue = Math.max(1, sortedPareto.reduce((acc, it) => acc + it.value, 0));
    let runningCumPct = 0;
    const paretoItems = sortedPareto.map((item, idx) => {
      const sharePct = Math.round((item.value / totalParetoValue) * 1000) / 10;
      const prevCum = runningCumPct;
      runningCumPct = Math.min(100, Math.round((runningCumPct + sharePct) * 10) / 10);
      if (idx === sortedPareto.length - 1) runningCumPct = 100;
      // Faz parte do grupo Vital 80% se começou antes dos 80% acumulados
      const isVital80 = prevCum < 80;
      return {
        ...item,
        sharePct,
        cumulativePct: runningCumPct,
        isVital80
      };
    });

    const vital80Exercises = paretoItems.filter((i) => i.isVital80);
    const avgReadiness = Math.round(
      evolutionSeries.reduce((acc, p) => acc + p.readinessScore, 0) / evolutionSeries.length
    );
    const currentDayPoint = evolutionSeries.find((p) => p.dayNum === selectedDayNum) || evolutionSeries[0];

    return {
      basePaceSec,
      grpSpeedKmh,
      evolutionSeries,
      microcycleComposition,
      radarAxes,
      weakestCapability,
      strongestCapability,
      paretoItems,
      paretoTargetDay,
      paretoIsRestDay,
      vital80Exercises,
      totalParetoValue,
      avgReadiness,
      currentDayPoint
    };
  }, [
    activeWorkoutDays,
    currentWorkout,
    currentDivision,
    goalPace,
    runningZonesKmh,
    analyticsScope,
    dayLogs,
    completedDays,
    customPcts,
    strengthFloorDiagnostics,
    stats.completedAerobicSessions,
    stats.doneCount,
    stats.avgConfirmedSpeedKmh,
    oneRMs,
    athleteWeight,
    roxzoneTargetSec,
    roxzoneSim,
    fractionationProfile,
    activeFractionation,
    paretoMetric,
    paretoScope,
    paretoDayNum,
    selectedDayNum
  ]);

  const currentPrescribedZoneKey = getDayPrescribedZoneKey(currentWorkout);
  const currentDefaultRunningLog = getDefaultDayRunningLog(currentWorkout);
  const currentLog = {
    ...currentDefaultRunningLog,
    ...(dayLogs[currentWorkout.dayNum] || {})
  };

  // Cálculo nutricional dinâmico para o dia selecionado
  const dailyNutrition = useMemo(() => {
    const w = athleteWeight || 75;
    let carbsMin = 5, carbsMax = 7, title = 'Dia Intenso (Sobrecarga / Transições)';
    if (currentWorkout.nutritionType === 'LOW') {
      carbsMin = 4; carbsMax = 5; title = 'Dia Regenerativo (Zona 2 / Descanso)';
    } else if (currentWorkout.nutritionType === 'MODERATE') {
      carbsMin = 5; carbsMax = 6; title = 'Dia Moderado (Ergômetros / Técnica)';
    } else if (currentWorkout.nutritionType === 'CARB_LOAD') {
      carbsMin = 6; carbsMax = 8; title = 'Saturação de Glicogênio (Carb-Loading 48h)';
    } else if (currentWorkout.nutritionType === 'RACE_DAY') {
      carbsMin = 6; carbsMax = 8; title = 'Protocolo de Prova (Simulado 05/12)';
    }

    return {
      title,
      carbsGrams: `${Math.round(w * carbsMin)}g a ${Math.round(w * carbsMax)}g`,
      carbsPerKg: `${carbsMin} a ${carbsMax} g/kg`,
      proteinGrams: `${Math.round(w * 1.6)}g a ${Math.round(w * 2.2)}g`,
      preWorkoutCarbs: `${Math.round(w * 1.5)}g a ${Math.round(w * 2.0)}g (2-3h antes)`,
      postWorkoutCarbs: `${Math.round(w * 1.0)}g carboidratos + 30g Whey (<45 min)`
    };
  }, [athleteWeight, currentWorkout]);

  // Estados e Handlers do Gerador de PDF / Poster Vertical 9:16 do Treino do Dia (Feature 007)
  const [pdfPosterModalOpen, setPdfPosterModalOpen] = useState(false);
  const [pdfPosterDataUrl, setPdfPosterDataUrl] = useState('');
  const [pdfActionMessage, setPdfActionMessage] = useState('');

  const buildCurrentWorkoutPosterCanvas = () => {
    return renderWorkoutPoster9x16ToCanvas({
      athleteName: activeAthleteRecord ? activeAthleteRecord.name : 'Atleta Principal',
      athleteRole: activeAthleteRecord ? activeAthleteRecord.roleOrCategory : 'Ciclo 26 Dias',
      divisionName: currentDivision ? currentDivision.name : 'Men Open',
      division: currentDivision,
      athleteWeight,
      goalPace,
      runningZonesKmh,
      workout: currentWorkout,
      microcycle: currentMicrocycle,
      prescribedZoneKey: currentPrescribedZoneKey,
      currentLog,
      isCompleted: Boolean(completedDays[currentWorkout.dayNum]),
      paretoDirective: currentParetoDirective,
      oneRMs,
      customPcts,
      dailyNutrition,
      roxzoneTargetSec,
      totalDays: activeTotalDays
    });
  };

  const getCleanFilenameBase = () => {
    const cleanAthlete = String(activeAthleteRecord?.name || 'Atleta')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .replace(/_+/g, '_')
      .slice(0, 28);
    const dayPad = String(currentWorkout.dayNum).padStart(2, '0');
    return `HYROX_Dia_${dayPad}_${cleanAthlete}_9x16`;
  };

  const handleOpenPoster9x16Modal = () => {
    try {
      const canvas = buildCurrentWorkoutPosterCanvas();
      if (canvas && typeof canvas.toDataURL === 'function') {
        setPdfPosterDataUrl(canvas.toDataURL('image/png'));
      }
      setPdfActionMessage('');
      setPdfPosterModalOpen(true);
    } catch (err) {
      setPdfActionMessage(`Erro ao preparar pré-visualização 9:16: ${err.message}`);
      setPdfPosterModalOpen(true);
    }
  };

  const handleDownloadWorkoutPdf9x16 = () => {
    try {
      const canvas = buildCurrentWorkoutPosterCanvas();
      const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.95);
      const pdfBlob = buildPdfBlobFromJpegDataUrl(jpegDataUrl, 1080, 1920);
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      const fileName = `${getCleanFilenameBase()}.pdf`;
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setPdfPosterDataUrl(canvas.toDataURL('image/png'));
      setPdfActionMessage(`✓ PDF 9:16 (${fileName}) gerado e baixado com sucesso! Pronto para enviar.`);
    } catch (err) {
      setPdfActionMessage(`Não foi possível gerar o PDF 9:16 (${err.message}).`);
    }
  };

  const handleDownloadWorkoutPng9x16 = () => {
    try {
      const canvas = buildCurrentWorkoutPosterCanvas();
      const pngDataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      const fileName = `${getCleanFilenameBase()}.png`;
      a.href = pngDataUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setPdfPosterDataUrl(pngDataUrl);
      setPdfActionMessage(`✓ Imagem/Flyer 9:16 HD (${fileName}) baixado com sucesso!`);
    } catch (err) {
      setPdfActionMessage(`Erro ao exportar imagem 9:16 (${err.message}).`);
    }
  };

  const buildWhatsAppWorkoutSummaryText = () => {
    const zKey = currentPrescribedZoneKey === 'REST' ? 'Z1' : currentPrescribedZoneKey;
    const zSpd = runningZonesKmh[zKey] || runningZonesKmh.Z3 || 12.6;
    const zPace = kmhToPaceStr(zSpd);
    const lines = [
      `🏋️‍♂️ *HYROX PERIODIZAÇÃO • TREINO DO DIA (9:16)*`,
      `👤 *Aluno/Atleta:* ${activeAthleteRecord?.name || 'Atleta Principal'} (${currentDivision?.name} • ${athleteWeight}kg)`,
      `📅 *Dia ${currentWorkout.dayNum}/${activeTotalDays} (${currentWorkout.date} - ${currentWorkout.weekday}):* ${currentWorkout.type}`,
      `🏃 *Zona Prescrita:* ${zKey} (${zSpd} km/h • ${zPace}/km) | *GRP Z3:* ${goalPace}/km (${runningZonesKmh.Z3} km/h)`,
      `⚡ *Foco Pareto 80/20:* ${currentParetoDirective.vital20Focus}`,
      ``,
      `📋 *BLOCOS DA SESSÃO:*`
    ];
    (currentWorkout.blocks || []).forEach((b, idx) => {
      lines.push(`*${idx + 1}. ${b.name}:* ${b.details}`);
      if (b.strengthPrescriptions && b.strengthPrescriptions.length > 0) {
        const rmList = b.strengthPrescriptions.map((sp) => {
          const pctKey = `${sp.exId}_d${currentWorkout.dayNum}`;
          const pct = customPcts[pctKey] !== undefined ? customPcts[pctKey] : sp.defaultPct;
          const userRM = oneRMs[sp.exId] || 0;
          return `${sp.name} ${sp.sets} @ ${Math.round(pct * 100)}% = *${Math.round(userRM * pct)}kg*`;
        });
        lines.push(`   ↳ _Cargas 1RM:_ ${rmList.join(' | ')}`);
      }
    });
    lines.push(``);
    lines.push(`🍽️ *Nutrição (${athleteWeight}kg):* Carbo ${dailyNutrition.carbsGrams} | Proteína ${dailyNutrition.proteinGrams}`);
    lines.push(`📲 *App:* https://hyrox-simulado-26d.web.app`);
    return lines.join('\n');
  };

  const handleShareWorkoutPdf9x16 = async () => {
    try {
      const canvas = buildCurrentWorkoutPosterCanvas();
      const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.95);
      const pdfBlob = buildPdfBlobFromJpegDataUrl(jpegDataUrl, 1080, 1920);
      const fileName = `${getCleanFilenameBase()}.pdf`;
      const pdfFile = new File([pdfBlob], fileName, { type: 'application/pdf' });
      const summaryText = buildWhatsAppWorkoutSummaryText();

      if (typeof navigator !== 'undefined' && navigator.share) {
        if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
          await navigator.share({
            title: `HYROX Dia ${currentWorkout.dayNum} - ${activeAthleteRecord?.name || 'Treino do Dia'}`,
            text: summaryText,
            files: [pdfFile]
          });
          setPdfActionMessage('✓ PDF 9:16 enviado com sucesso pelo menu de compartilhamento do dispositivo!');
          return;
        }
        await navigator.share({
          title: `HYROX Dia ${currentWorkout.dayNum} - ${activeAthleteRecord?.name || 'Treino do Dia'}`,
          text: summaryText
        });
        handleDownloadWorkoutPdf9x16();
        return;
      }

      // Fallback para Desktop / Browsers sem Web Share API: baixa o PDF 9:16 e abre o WhatsApp Web com o resumo
      handleDownloadWorkoutPdf9x16();
      const waUrl = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setPdfActionMessage('✓ PDF 9:16 baixado e resumo aberto no WhatsApp para envio imediato!');
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      handleDownloadWorkoutPdf9x16();
    }
  };

  const handlePrintVector9x16 = () => {
    try {
      const canvas = buildCurrentWorkoutPosterCanvas();
      const imgUrl = canvas.toDataURL('image/png');
      const printWin = window.open('', '_blank', 'width=540,height=960');
      if (!printWin) {
        handleDownloadWorkoutPdf9x16();
        return;
      }
      printWin.document.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${getCleanFilenameBase()}</title>
  <style>
    @page { size: 108mm 192mm; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 100%; height: 100%; background: #020617; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    img { width: 100vw; height: 100vh; object-fit: contain; display: block; }
  </style>
</head>
<body>
  <img src="${imgUrl}" onload="setTimeout(function(){ window.print(); }, 250);" />
</body>
</html>`);
      printWin.document.close();
    } catch (_e) {
      handleDownloadWorkoutPdf9x16();
    }
  };

  const handleAuthenticatedSuccess = (sessionObj, meta = {}) => {
    try { safeSetItem('hyrox_guest_mode_active', '0'); } catch (_e) {}
    const accountSyncCode = deriveSyncCodeFromAccount(sessionObj.uid, sessionObj.email);
    lastAppliedCloudTsRef.current = '';
    setAuthSession(sessionObj);
    setSyncCode(accountSyncCode);
    safeSetItem('hyrox_sync_code', accountSyncCode);
    if (meta.isNewSignup && sessionObj.displayName) {
      setAthletesDatabase((prevDb) => {
        if (!Array.isArray(prevDb)) return prevDb;
        const nextDb = prevDb.map((rec) => {
          if (rec && rec.id === 'atleta-principal' && rec.name.startsWith('Atleta Principal')) {
            return { ...rec, name: sessionObj.displayName, updatedAt: new Date().toISOString() };
          }
          return rec;
        });
        safeSetItem('hyrox_athletes_database_v1', JSON.stringify(nextDb));
        return nextDb;
      });
    }
    setAuthScreenOpen(false);
  };

  const handleLogoutAccount = () => {
    clearStoredAuthSession();
    try { safeSetItem('hyrox_guest_mode_active', '0'); } catch (_e) {}
    setAuthSession(null);
    setAuthScreenOpen(true);
  };

  if (authScreenOpen) {
    return (
      <HyroxEmailAuthScreen
        initialEmail={authSession ? authSession.email : ''}
        onAuthenticated={handleAuthenticatedSuccess}
        onContinueGuest={() => {
          try { safeSetItem('hyrox_guest_mode_active', '1'); } catch (_e) {}
          setAuthScreenOpen(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24 md:pb-16">
      {/* HEADER DE COMANDO HYROX */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center text-slate-950 font-black text-xl tracking-tighter shadow-lg shadow-yellow-400/20">
                HX
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white uppercase">
                    HYROX <span className="text-yellow-400">Periodização</span>
                  </h1>
                  <span className="hidden sm:inline-block text-xs px-2 py-0.5 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                    {headerDateRange} ({activeTotalDays}d)
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Arquitetura Endurance-Led, Strength-Protected • 6x/Semana
                </p>
              </div>
            </div>

            {/* Progresso compacto mobile */}
            <div className="lg:hidden text-right">
              <span className="text-xs text-slate-400 block">Concluído</span>
              <span className="text-sm font-bold text-yellow-400">{stats.doneCount}/{stats.totalDays} dias ({stats.progressPct}%)</span>
            </div>
          </div>

          {/* SELETORES RÁPIDOS DE PERFIL, RITMO E SINCRONIZAÇÃO WEB/MOBILE */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-slate-950/70 p-2 rounded-xl border border-slate-800/80 text-xs">
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="text-slate-400 hidden sm:inline">Aluno/Atleta:</span>
              <select
                value={activeAthleteId}
                onChange={(e) => handleSelectActiveAthlete(e.target.value)}
                className="bg-slate-800 text-purple-300 font-bold rounded-lg px-2 py-1 border border-purple-500/40 focus:outline-none focus:border-purple-400 max-w-[180px] truncate"
                title="Selecionar Aluno ou Atleta guardado no Banco de Dados"
              >
                {athletesDatabase.map((rec) => (
                  <option key={rec.id} value={rec.id}>
                    {rec.name} ({rec.goalPace}/km • {rec.athleteWeight}kg)
                  </option>
                ))}
              </select>
              <button
                onClick={() => setActiveTab('DATABASE')}
                className="px-2 py-1 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 font-bold"
                title="Abrir Banco de Dados de Alunos & Comparador"
              >
                + / Comparar
              </button>
            </div>

            <div className="h-4 w-px bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-yellow-400 shrink-0" />
              <span className="text-slate-400 hidden sm:inline">Divisão:</span>
              <select
                value={divisionKey}
                onChange={(e) => setDivisionKey(e.target.value)}
                className="bg-slate-800 text-white font-semibold rounded-lg px-2 py-1 border border-slate-700 focus:outline-none focus:border-yellow-400"
              >
                {Object.values(DIVISIONS).map((div) => (
                  <option key={div.id} value={div.id}>{div.name}</option>
                ))}
              </select>
            </div>

            <div className="h-4 w-px bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-1.5">
              <Timer className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-400">Pace GRP (Z3):</span>
              <input
                type="text"
                value={goalPace}
                onChange={(e) => handleGoalPaceChange(e.target.value)}
                placeholder="04:45"
                className="w-15 bg-slate-800 text-white font-mono font-bold text-center rounded-lg px-1.5 py-1 border border-slate-700 focus:outline-none focus:border-cyan-400"
              />
              <span className="text-slate-500">/km</span>
              <span className="text-slate-600">•</span>
              <input
                type="number"
                step="0.1"
                min="4"
                max="25"
                value={runningZonesKmh.Z3}
                onChange={(e) => handleGoalSpeedKmhChange(e.target.value)}
                className="w-14 bg-slate-800 text-yellow-400 font-mono font-bold text-center rounded-lg px-1 py-1 border border-slate-700 focus:outline-none focus:border-yellow-400"
                title="Velocidade Alvo da Zona 3 (GRP) em km/h"
              />
              <span className="text-slate-500">km/h</span>
            </div>

            <div className="h-4 w-px bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-slate-400">Peso:</span>
              <input
                type="number"
                value={athleteWeight}
                onChange={(e) => setAthleteWeight(parseFloat(e.target.value) || 70)}
                className="w-14 bg-slate-800 text-white font-mono font-bold text-center rounded-lg px-1.5 py-1 border border-slate-700 focus:outline-none focus:border-emerald-400"
              />
              <span className="text-slate-500">kg</span>
            </div>

            <div className="h-4 w-px bg-slate-800 hidden sm:block" />

            <button
              onClick={() => setSyncModalOpen(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold border transition-all ${
                syncStatus === 'SYNCED'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                  : syncStatus === 'SYNCING'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-yellow-400/15 text-yellow-300 border-yellow-400/40 hover:bg-yellow-400/25'
              }`}
              title="Salvamento Automático na Nuvem Ativo (Web ↔ Mobile)"
            >
              <Cloud className={`w-3.5 h-3.5 shrink-0 ${syncStatus === 'SYNCING' ? 'animate-pulse' : ''}`} />
              <span>
                {syncStatus === 'SYNCED'
                  ? 'Salvo Web & Mobile'
                  : syncStatus === 'SYNCING'
                  ? 'Salvando Nuvem...'
                  : 'Web & Mobile Sync'}
              </span>
            </button>

            {authSession ? (
              <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-700">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-bold max-w-[120px] truncate" title={authSession.email}>
                  {authSession.displayName || authSession.email}
                </span>
                <button
                  type="button"
                  onClick={handleLogoutAccount}
                  className="ml-1 p-1 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors"
                  title="Sair da conta / Trocar usuário"
                  aria-label="Sair da conta"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthScreenOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-yellow-400/40 transition-all"
                title="Entrar ou Criar Conta por E-mail"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Entrar / Conta</span>
              </button>
            )}
          </div>
        </div>

        {/* NAVEGAÇÃO DE ABAS */}
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto no-scrollbar border-t border-slate-800/60">
          {[
            { id: 'TODAY', label: 'Treino do Dia', icon: Flame },
            { id: 'DATABASE', label: `Banco de Dados & Comparar (${athletesDatabase.length})`, icon: Database },
            { id: 'LOAD', label: 'Analytics & Gráficos (7)', icon: BarChart3 },
            { id: 'STRENGTH_RM', label: 'Meus 1RMs (Força)', icon: Dumbbell },
            { id: 'CALENDAR', label: `Calendário (${activeTotalDays}d)`, icon: Calendar },
            { id: 'STRATEGY', label: 'Cargas & Tática 05/12', icon: Compass },
            { id: 'NUTRITION', label: 'Nutrição & Hidratação', icon: Utensils }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
                  active
                    ? 'border-yellow-400 text-yellow-400 bg-yellow-400/10'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-4 pt-5 space-y-6">
        {/* FAIXA EXECUTIVA DE TELEMETRIA PRO DARK MODE (4 KPIs ALINHADOS WEB & MOBILE - US1 - T005) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          <div
            onClick={() => setActiveTab('CALENDAR')}
            className="cursor-pointer bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-yellow-400/40 rounded-2xl p-3.5 sm:p-4 shadow-lg flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Progresso do Ciclo ({activeTotalDays}d)
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-yellow-400/15 text-yellow-400 border border-yellow-400/30">
                M{currentMicrocycle.id} ({currentMicrocycle.volumeRel}%)
              </span>
            </div>
            <div className="my-1.5 flex items-baseline justify-between gap-2">
              <strong className="text-lg sm:text-2xl font-mono font-black text-white">
                {stats.doneCount}<span className="text-xs sm:text-sm text-slate-400 font-normal">/{activeTotalDays}</span>
              </strong>
              <span className="text-xs font-mono font-bold text-yellow-400">{stats.progressPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-500" style={{ width: `${Math.max(4, stats.progressPct)}%` }} />
            </div>
          </div>

          <div
            onClick={() => setActiveTab('LOAD')}
            className="cursor-pointer bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-emerald-400/40 rounded-2xl p-3.5 sm:p-4 shadow-lg flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pareto 80/20 &amp; Foco
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {analyticsData.vital80Exercises.length} Críticos
              </span>
            </div>
            <div className="my-1.5 flex items-baseline justify-between gap-2">
              <strong className="text-lg sm:text-2xl font-mono font-black text-emerald-400">
                {stats.actualAerobicRatioPct}%<span className="text-xs text-slate-400 font-normal"> / {100 - stats.actualAerobicRatioPct}%</span>
              </strong>
              <span className="text-[11px] text-cyan-400 font-semibold hidden sm:inline">Ver Pareto →</span>
            </div>
            <span className="text-[10px] text-slate-400 truncate block">
              Top #1 Custo: <strong className="text-slate-200">{analyticsData.paretoItems[0]?.shortName}</strong>
            </span>
          </div>

          <div
            onClick={() => setActiveTab('LOAD')}
            className="cursor-pointer bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-lg flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Prontidão &amp; VFC Est.
              </span>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                analyticsData.currentDayPoint.readinessScore >= 75
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              }`}>
                Dia {selectedDayNum}
              </span>
            </div>
            <div className="my-1.5 flex items-baseline justify-between gap-2">
              <strong className="text-lg sm:text-2xl font-mono font-black text-cyan-400">
                {analyticsData.currentDayPoint.readinessScore}%
              </strong>
              <span className="text-[11px] font-mono text-slate-400">
                Média: {analyticsData.avgReadiness}%
              </span>
            </div>
            <span className="text-[10px] text-slate-400 truncate block">
              Perfil Radar: <strong className="text-amber-300">Foco {analyticsData.weakestCapability.label}</strong>
            </span>
          </div>

          <div
            onClick={() => setActiveTab('STRATEGY')}
            className="cursor-pointer bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-purple-400/40 rounded-2xl p-3.5 sm:p-4 shadow-lg flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Vel. GRP &amp; Roxzone
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                {runningZonesKmh.Z3} km/h
              </span>
            </div>
            <div className="my-1.5 flex items-baseline justify-between gap-2">
              <strong className="text-lg sm:text-2xl font-mono font-black text-white">
                {goalPace}<span className="text-xs text-slate-400 font-normal">/km</span>
              </strong>
              <span className="text-xs font-mono font-bold text-purple-300">
                {stats.confirmedDistanceKm} km conf.
              </span>
            </div>
            <span className="text-[10px] text-slate-400 truncate block">
              Média Confirmada: <strong className="text-yellow-400">{stats.avgConfirmedSpeedKmh} km/h ({stats.avgConfirmedPaceStr}/km)</strong>
            </span>
          </div>
        </div>
        {/* ==========================================
            ABA 1: VISUALIZAR O TREINO DO DIA
        ========================================== */}
        {activeTab === 'TODAY' && (
          <div className="space-y-6">
            {/* SELETOR HORIZONTAL RÁPIDO DE DIAS (1 A 26) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 shadow-lg">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Linha Temporal de {activeTotalDays} Dias (Clique para navegar)
                </span>
                <span className="text-xs text-slate-400">
                  Progresso Geral: <strong className="text-yellow-400">{stats.doneCount}/{activeTotalDays} treinos</strong>
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 pt-1">
                {activeWorkoutDays.map((d) => {
                  const isSelected = d.dayNum === selectedDayNum;
                  const isDone = !!completedDays[d.dayNum];
                  const isRace = d.category === 'RACE_DAY';
                  return (
                    <button
                      key={d.dayNum}
                      onClick={() => setSelectedDayNum(d.dayNum)}
                      className={`flex flex-col items-center justify-center min-w-[54px] py-2 px-1.5 rounded-xl border text-xs transition-all shrink-0 ${
                        isSelected
                          ? 'bg-yellow-400 text-slate-950 border-yellow-300 font-black scale-105 shadow-md shadow-yellow-400/20'
                          : isDone
                          ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:bg-emerald-900/50'
                          : isRace
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-[10px] opacity-75">D{d.dayNum}</span>
                      <span className="font-bold">{d.date}</span>
                      <div className="mt-1">
                        {isDone ? (
                          <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-emerald-400'}`} />
                        ) : (
                          <span className={`block w-2 h-2 rounded-full ${
                            d.loadIndex >= 8 ? 'bg-rose-500' : d.loadIndex >= 5 ? 'bg-amber-400' : d.loadIndex > 0 ? 'bg-emerald-400' : 'bg-slate-600'
                          }`} />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BANNER DO MICROCICLO ATUAL */}
            <div className={`bg-gradient-to-r ${currentMicrocycle.color} rounded-2xl p-4 sm:p-5 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4`}>
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-black/25 w-fit px-2.5 py-1 rounded-full mb-1.5">
                  <span>{currentMicrocycle.dates}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-black">{currentMicrocycle.title}</h2>
                <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-3xl">{currentMicrocycle.focus}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0 bg-black/25 p-3 rounded-xl border border-white/15">
                <div className="text-center px-2">
                  <span className="text-[11px] uppercase block opacity-80">Volume Rel.</span>
                  <span className="text-xl font-black">{currentMicrocycle.volumeRel}%</span>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div className="text-center px-2">
                  <span className="text-[11px] uppercase block opacity-80">Intensidade</span>
                  <span className="text-xl font-black">{currentMicrocycle.intensitySpec}%</span>
                </div>
              </div>
            </div>

            {/* GRID PRINCIPAL DO TREINO DO DIA */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* COLUNA ESQUERDA (2/3): PRESCRIÇÃO COMPLETA DO TREINO */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
                  {/* Cabeçalho do Card de Treino */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                          Dia {currentWorkout.dayNum} de {activeTotalDays} • {currentWorkout.date} ({currentWorkout.weekday})
                        </span>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${getCategoryBadge(currentWorkout.category).bg}`}>
                          {getCategoryBadge(currentWorkout.category).label}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                        {currentWorkout.type}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={handleOpenPoster9x16Modal}
                        className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-black text-xs sm:text-sm transition-all shadow-md"
                        title="Gerar Poster/Flyer e PDF 9:16 do Treino do Dia para enviar ao Aluno/Atleta"
                      >
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span>PDF 9:16 • Enviar Treino</span>
                      </button>
                      <button
                        onClick={() => setSelectedDayNum((prev) => Math.max(1, prev - 1))}
                        disabled={selectedDayNum === 1}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700"
                        title="Dia Anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => toggleDayCompletion(currentWorkout.dayNum)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
                          completedDays[currentWorkout.dayNum]
                            ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                            : 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 shadow-lg shadow-yellow-400/20'
                        }`}
                      >
                        {completedDays[currentWorkout.dayNum] ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Treino Concluído</span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4" />
                            <span>Marcar Concluído</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setSelectedDayNum((prev) => Math.min(activeTotalDays, prev + 1))}
                        disabled={selectedDayNum >= activeTotalDays}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700"
                        title="Próximo Dia"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Métricas Alvo da Sessão */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
                    <div className="bg-slate-950/80 border border-slate-800/80 p-3 rounded-xl">
                      <span className="text-[11px] text-slate-400 uppercase block">Volume Total</span>
                      <span className="text-sm font-bold text-white mt-0.5 block">{currentWorkout.volumeDesc}</span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-800/80 p-3 rounded-xl">
                      <span className="text-[11px] text-slate-400 uppercase block">Zona Alvo</span>
                      <span className="text-sm font-bold text-cyan-400 mt-0.5 block">{currentWorkout.targetZone}</span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-800/80 p-3 rounded-xl">
                      <span className="text-[11px] text-slate-400 uppercase block">Percepção (RPE Borg)</span>
                      <span className="text-sm font-bold text-amber-400 mt-0.5 block">{currentWorkout.targetRPE}</span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-800/80 p-3 rounded-xl">
                      <span className="text-[11px] text-slate-400 uppercase block">Stress Fisiológico</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-black text-rose-400">{currentWorkout.loadIndex}/10</span>
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500"
                            style={{ width: `${currentWorkout.loadIndex * 10}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* MATRIZ EDITÁVEL DAS 5 ZONAS DE CORRIDA (VELOCIDADE km/h <-> PACE min/km) SINCRONIZADA */}
                  <div className="mb-5 bg-slate-950/90 border border-cyan-500/35 rounded-xl p-4 space-y-3 shadow-md">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800/90">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <span className="text-xs font-black uppercase tracking-wider text-white block">
                            Zonas de Corrida Editáveis (Velocidade km/h &amp; Pace /km)
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {currentPrescribedZoneKey !== 'REST' ? (
                              <>
                                Zona Prescrita Hoje:{' '}
                                <strong className="text-yellow-400">
                                  {RUNNING_ZONES_META[currentPrescribedZoneKey]?.name} ({runningZonesKmh[currentPrescribedZoneKey]} km/h • {kmhToPaceStr(runningZonesKmh[currentPrescribedZoneKey])}/km)
                                </strong>
                              </>
                            ) : (
                              'Dia de Descanso Absoluto (Referência Z1 Regenerativa ativa)'
                            )}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {currentPrescribedZoneKey !== 'REST' && (
                          <button
                            onClick={() => handleDayZoneChange(currentWorkout.dayNum, currentPrescribedZoneKey)}
                            className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-all"
                            title="Preencher o registro de hoje com a velocidade exata da Zona Prescrita"
                          >
                            Usar Zona Prescrita ({currentPrescribedZoneKey}: {runningZonesKmh[currentPrescribedZoneKey]} km/h)
                          </button>
                        )}
                        <button
                          onClick={recalibrateAllZonesFromGRP}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-700 hover:border-yellow-400/50 hover:text-yellow-300 transition-all"
                          title="Recalibrar automaticamente Z1 a Z5 com base no Pace GRP (Z3)"
                        >
                          Recalibrar Z1–Z5 pelo GRP
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                      {Object.values(RUNNING_ZONES_META).map((zMeta) => {
                        const zKmh = runningZonesKmh[zMeta.id] || 12.0;
                        const zPace = kmhToPaceStr(zKmh);
                        const isPrescribed = currentPrescribedZoneKey === zMeta.id;
                        const isUsedToday = currentLog.usedZone === zMeta.id;
                        return (
                          <div
                            key={zMeta.id}
                            className={`rounded-xl p-2.5 border transition-all flex flex-col justify-between gap-2 ${
                              isPrescribed
                                ? 'bg-yellow-400/10 border-yellow-400 shadow-md shadow-yellow-400/10'
                                : isUsedToday
                                ? 'bg-cyan-500/10 border-cyan-400/60'
                                : 'bg-slate-900/80 border-slate-800'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-black text-white">{zMeta.short}</span>
                              {isPrescribed && (
                                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-yellow-400 text-slate-950">
                                  Prescrita
                                </span>
                              )}
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
                                <span className="text-[10px] text-slate-400 font-bold">Vel:</span>
                                <div className="flex items-center gap-0.5">
                                  <input
                                    type="number"
                                    step="0.1"
                                    min="4"
                                    max="25"
                                    value={zKmh}
                                    onChange={(e) => handleZoneSpeedChange(zMeta.id, e.target.value)}
                                    className="w-12 bg-transparent text-yellow-400 font-mono font-black text-xs text-right focus:outline-none"
                                  />
                                  <span className="text-[10px] text-slate-400 font-mono">km/h</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between bg-slate-950/70 px-2 py-1 rounded-lg border border-slate-800/80">
                                <span className="text-[10px] text-slate-400">Pace:</span>
                                <span className="text-[11px] font-mono font-bold text-cyan-300">{zPace}/km</span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleDayZoneChange(currentWorkout.dayNum, zMeta.id)}
                              className={`w-full py-1 rounded-lg text-[10px] font-bold transition-all ${
                                isUsedToday
                                  ? 'bg-emerald-500 text-slate-950 font-black'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                              }`}
                            >
                              {isUsedToday ? `✓ Usada Hoje (${zKmh} km/h)` : `Usar ${zMeta.id} Hoje`}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card do Núcleo Vital de Pareto (Regra 80/20 da Sessão - US1) */}
                  <div className="mb-5 bg-slate-950 border border-yellow-500/30 rounded-xl p-4 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-yellow-400 text-slate-950">
                          Princípio de Pareto 80/20
                        </span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded border ${currentParetoDirective.meta.badgeClass}`}>
                          {currentParetoDirective.meta.label}
                        </span>
                      </div>
                      <button
                        onClick={() => setActiveTab('LOAD')}
                        className="text-[11px] text-slate-400 hover:text-yellow-400 underline font-semibold"
                      >
                        Auditoria 80/20 ({stats.actualAerobicRatioPct}% Aeróbico) →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-emerald-950/25 border border-emerald-800/40 rounded-lg p-3">
                        <span className="font-extrabold uppercase text-emerald-400 block mb-1">
                          ✓ O 20% Vital de Hoje (80% do Retorno):
                        </span>
                        <p className="text-slate-200 leading-relaxed">
                          {currentParetoDirective.vital20Focus}
                        </p>
                      </div>
                      <div className="bg-rose-950/25 border border-rose-800/40 rounded-lg p-3">
                        <span className="font-extrabold uppercase text-rose-400 block mb-1">
                          ✕ Armadilha de Fadiga a Evitar (Desperdício):
                        </span>
                        <p className="text-slate-200 leading-relaxed">
                          {currentParetoDirective.avoidTrap}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Blocos Detalhados de Exercícios */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-yellow-400" />
                      Estrutura Detalhada da Sessão (Séries, Repetições, Descansos e Cargas)
                    </h4>

                    {currentWorkout.blocks.map((block, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-extrabold text-yellow-400 uppercase tracking-wide">
                            {idx + 1}. {block.name}
                          </span>
                          {block.overload && block.overload > 1 && (
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                              Overload Mecânico (+10% a +15% RW)
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                          {block.details}
                        </p>

                        {/* Prescrição Calculada via 1RM e Percentagem Editável nos Blocos de Força */}
                        {block.strengthPrescriptions && block.strengthPrescriptions.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-800/80">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                              <span className="text-[11px] font-bold uppercase text-amber-400 flex items-center gap-1.5">
                                <Dumbbell className="w-3.5 h-3.5" />
                                Prescrição Dinâmica por Porcentagem de 1RM (Editável):
                              </span>
                              <button
                                onClick={() => setActiveTab('STRENGTH_RM')}
                                className="text-[11px] text-cyan-400 hover:text-cyan-300 underline font-semibold"
                              >
                                Gerir 1RMs & Diagnóstico Strength Floor →
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {block.strengthPrescriptions.map((sp, spIdx) => {
                                const pctKey = `${sp.exId}_d${currentWorkout.dayNum}`;
                                const currentPct = customPcts[pctKey] !== undefined ? customPcts[pctKey] : sp.defaultPct;
                                const userRM = oneRMs[sp.exId] || 0;
                                const calculatedKg = Math.round(userRM * currentPct);
                                const protectionInfo = STRENGTH_STATION_PROTECTION_MAP[sp.exId];

                                return (
                                  <div
                                    key={spIdx}
                                    className="bg-slate-900/90 border border-amber-500/30 rounded-xl p-3 flex flex-col justify-between gap-2.5"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div>
                                        <span className="text-xs font-extrabold text-white block">
                                          {sp.name}
                                        </span>
                                        <span className="text-[11px] text-slate-400 font-medium">
                                          {sp.sets}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-700">
                                        <span className="text-[10px] text-slate-400 uppercase font-bold">1RM:</span>
                                        <input
                                          type="number"
                                          value={userRM}
                                          onChange={(e) => handleOneRMChange(sp.exId, e.target.value)}
                                          className="w-12 bg-transparent text-amber-400 font-mono font-bold text-xs text-right focus:outline-none"
                                        />
                                        <span className="text-[10px] text-slate-500">kg</span>
                                      </div>
                                    </div>

                                    {/* Controle Editável da Porcentagem Exata */}
                                    <div className="flex items-center justify-between gap-2 bg-slate-950/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                                      <span className="text-[11px] text-slate-300 font-medium">Porcentagem Alvo:</span>
                                      <div className="flex items-center gap-1">
                                        <input
                                          type="number"
                                          step="1"
                                          min="20"
                                          max="100"
                                          value={Math.round(currentPct * 100)}
                                          onChange={(e) => handlePctChange(pctKey, e.target.value)}
                                          className="w-12 bg-slate-900 text-yellow-400 font-mono font-bold text-xs text-center rounded px-1 py-0.5 border border-slate-700 focus:outline-none focus:border-yellow-400"
                                        />
                                        <span className="text-[11px] text-yellow-400 font-bold">%</span>
                                      </div>
                                    </div>

                                    {protectionInfo && (
                                      <div className="bg-slate-950/90 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[10px]">
                                        <span className="text-amber-300 font-bold block">
                                          Protege: {protectionInfo.stations}
                                        </span>
                                        <span className="text-slate-400 block mt-0.5">
                                          {protectionInfo.tip}
                                        </span>
                                      </div>
                                    )}

                                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                                      <span className="text-[10px] text-slate-400">{sp.targetRIR}</span>
                                      <span className="text-sm font-mono font-black text-emerald-400 bg-emerald-950/50 px-2.5 py-0.5 rounded border border-emerald-500/30">
                                        Carga: {calculatedKg} kg
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Mostrador Automático de Cargas Oficiais da Divisão Selecionada */}
                        {block.usesRW && block.usesRW.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2.5">
                            <div className="flex flex-wrap gap-2">
                              {block.usesRW.includes('sledPush') && (
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-300 border border-yellow-500/30">
                                  Sled Push: {currentDivision.sledPush} kg (100% RW)
                                </span>
                              )}
                              {block.usesRW.includes('sledPull') && (
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30">
                                  Sled Pull: {currentDivision.sledPull} kg (100% RW)
                                </span>
                              )}
                              {block.usesRW.includes('farmersCarry') && (
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                                  Farmer's Carry: 2x {currentDivision.farmersCarry} kg
                                </span>
                              )}
                              {block.usesRW.includes('sandbagLunges') && (
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/30">
                                  Sandbag Lunges: {currentDivision.sandbagLunges} kg
                                </span>
                              )}
                              {block.usesRW.includes('wallBalls') && (
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/30">
                                  Wall Balls: {currentDivision.wallBallsWeight} kg (Alvo {currentDivision.wallBallsTarget})
                                </span>
                              )}
                            </div>

                            {/* Plano de Fracionamento Preventivo Sincronizado (US4) */}
                            {(block.usesRW.includes('sandbagLunges') || block.usesRW.includes('wallBalls')) && (
                              <div className="bg-purple-950/25 border border-purple-500/30 rounded-xl p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="space-y-1">
                                  <span className="text-[11px] font-black uppercase text-purple-300 block">
                                    Pareto Anti-Falha • Plano Ativo: {activeFractionation.name}
                                  </span>
                                  {block.usesRW.includes('wallBalls') && (
                                    <p className="text-slate-200 font-mono text-[11px]">
                                      <strong>Wall Balls (100 reps):</strong> [{activeFractionation.wallBallsSets}] • Pausa: {activeFractionation.wallBallsRestBreaths}
                                    </p>
                                  )}
                                  {block.usesRW.includes('sandbagLunges') && (
                                    <p className="text-slate-200 font-mono text-[11px]">
                                      <strong>Sandbag Lunges (100m):</strong> {activeFractionation.lungesStrategy} ({activeFractionation.lungesRestBreaths})
                                    </p>
                                  )}
                                </div>
                                <button
                                  onClick={() => setActiveTab('STRATEGY')}
                                  className="text-[11px] font-bold text-purple-300 hover:text-purple-200 underline shrink-0 self-start sm:self-center"
                                >
                                  Alterar Fracionamento →
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Diretriz Fisiológica & Biomecânica do Dia */}
                  <div className="mt-5 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
                    <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
                        Foco Tático & Fisiológico da Sessão
                      </span>
                      <p className="text-xs sm:text-sm text-amber-100/90 mt-1 leading-relaxed">
                        {currentWorkout.coachTip}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* COLUNA DIREITA (1/3): DIÁRIO DE CARGA (sRPE), TIMER E NUTRIÇÃO DO DIA */}
              <div className="space-y-6">
                {/* REGISTO DE CONTROLE DE CARGA & VELOCIDADE REAL DA CORRIDA DO DIA */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
                      <HeartPulse className="w-4 h-4 text-rose-400" />
                      Carga &amp; Velocidade Real
                    </h4>
                    <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded text-yellow-400 font-bold">
                      sRPE: {(currentLog.rpe || 0) * (currentLog.duration || 0)} UA
                    </span>
                  </div>

                  {saveConfirmBanner && (
                    <div className="mb-3 p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>{saveConfirmBanner}</span>
                    </div>
                  )}

                  <div className="space-y-3.5 text-xs">
                    {/* Seletor de Zona Executada & Velocidade Usada na Corrida */}
                    <div className="bg-slate-950/90 border border-cyan-500/30 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase text-cyan-300">
                          Zona de Corrida Executada Hoje:
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Prescrita: <strong className="text-yellow-400">{currentPrescribedZoneKey}</strong>
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-1">
                        {Object.values(RUNNING_ZONES_META).map((z) => {
                          const activeZone = currentLog.usedZone === z.id;
                          return (
                            <button
                              key={z.id}
                              type="button"
                              onClick={() => handleDayZoneChange(currentWorkout.dayNum, z.id)}
                              className={`py-1.5 rounded-lg font-mono font-bold text-[11px] border transition-all ${
                                activeZone
                                  ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow'
                                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              {z.id}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div>
                          <label className="text-[10px] text-slate-400 block mb-1">Vel. Usada (km/h):</label>
                          <input
                            type="number"
                            step="0.1"
                            min="3.5"
                            max="25"
                            value={currentLog.usedSpeedKmh}
                            onChange={(e) => handleDaySpeedKmhChange(currentWorkout.dayNum, e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-yellow-400 font-mono font-black text-center focus:outline-none focus:border-yellow-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block mb-1">Pace Real (/km):</label>
                          <input
                            type="text"
                            value={currentLog.usedPace || kmhToPaceStr(currentLog.usedSpeedKmh)}
                            onChange={(e) => handleDayPaceChange(currentWorkout.dayNum, e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-cyan-300 font-mono font-bold text-center focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block mb-1">Distância (km):</label>
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            max="30"
                            value={currentLog.distanceKm}
                            onChange={(e) => handleLogChange(currentWorkout.dayNum, 'distanceKm', parseFloat(e.target.value) || 0)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-emerald-300 font-mono font-bold text-center focus:outline-none focus:border-emerald-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <label className="text-slate-300 font-semibold">
                          RPE Real Sentido (Escala de Borg 6 a 20):
                        </label>
                        <span className="font-mono font-bold text-yellow-400">{currentLog.rpe} / 20</span>
                      </div>
                      <input
                        type="range"
                        min="6"
                        max="20"
                        value={currentLog.rpe}
                        onChange={(e) => handleLogChange(currentWorkout.dayNum, 'rpe', parseInt(e.target.value, 10))}
                        className="w-full accent-yellow-400 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
                        <span>6 (Repouso)</span>
                        <span>12 (Zona 2)</span>
                        <span>16 (Limiar)</span>
                        <span>20 (Exaustão)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 block mb-1">Duração Real (min):</label>
                        <input
                          type="number"
                          value={currentLog.duration}
                          onChange={(e) => handleLogChange(currentWorkout.dayNum, 'duration', parseInt(e.target.value, 10) || 0)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-yellow-400"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">FC Basal Matinal (bpm):</label>
                        <input
                          type="number"
                          placeholder="Ex: 52"
                          value={currentLog.morningHR}
                          onChange={(e) => handleLogChange(currentWorkout.dayNum, 'morningHR', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-rose-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Parciais / Notas de Transição e Fadiga:</label>
                      <textarea
                        rows="2"
                        placeholder="Registe parciais de 1km, velocidade nos intervalos, tempo nos trenós..."
                        value={currentLog.notes}
                        onChange={(e) => handleLogChange(currentWorkout.dayNum, 'notes', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-yellow-400"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleConfirmAndSaveDay(currentWorkout.dayNum)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black uppercase tracking-wide text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>✓ Salvar &amp; Confirmar Dados do Dia {currentWorkout.dayNum}</span>
                    </button>
                  </div>
                </div>

                {/* CRONÓMETRO TÁTICO DE ROXZONE / EMOM (Integrado com Protocolo 3 Passos - US3 & Wake Lock - US2) */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
                      <Timer className="w-4 h-4 text-cyan-400" />
                      Cronómetro EMOM &amp; Roxzone
                    </h4>
                    <div className="flex items-center gap-1.5">
                      {timerRunning && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${
                          wakeLockActive
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}>
                          <Smartphone className="w-3 h-3" />
                          {wakeLockActive ? 'Tela Ativo (Wake Lock)' : 'Timer Ativo'}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-800/50">
                        Meta Roxzone: {roxzoneSim.secPerPassage}s
                      </span>
                    </div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <span className={`text-3xl font-mono font-black tracking-wider ${
                        timerRunning && timerSeconds <= roxzoneSim.secPerPassage
                          ? 'text-emerald-400'
                          : timerRunning
                          ? 'text-amber-400'
                          : 'text-white'
                      }`}>
                        {formatTimer(timerSeconds)}
                      </span>
                      {timerRunning && (
                        <span className="block text-[10px] font-mono text-slate-400 mt-0.5">
                          {timerSeconds <= roxzoneSim.secPerPassage
                            ? `Janela 3 Passos Ativa (${roxzoneSim.secPerPassage - timerSeconds}s restantes)`
                            : 'Acima da meta de transição Roxzone'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setTimerRunning(!timerRunning)}
                        className={`p-2.5 rounded-xl font-bold ${
                          timerRunning ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
                        }`}
                        title={timerRunning ? 'Pausar' : 'Iniciar'}
                      >
                        {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => { setTimerSeconds(0); setTimerRunning(true); }}
                        className="px-2.5 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-[11px] font-bold"
                        title="Reiniciar e Testar Transição de 3 Passos"
                      >
                        3 Passos
                      </button>
                      <button
                        onClick={() => { setTimerRunning(false); setTimerSeconds(0); }}
                        className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
                        title="Zerar"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Protocolo: 3 passos + 1 ciclo nasal/bucal → trote</span>
                    <button
                      onClick={() => setActiveTab('STRATEGY')}
                      className="text-cyan-400 hover:underline font-semibold"
                    >
                      Simular 16x →
                    </button>
                  </div>
                </div>

                {/* RESUMO NUTRICIONAL DO DIA */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2 mb-3">
                    <Utensils className="w-4 h-4 text-emerald-400" />
                    Meta Nutricional Hoje ({athleteWeight} kg)
                  </h4>
                  <div className="text-xs space-y-2.5">
                    <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-emerald-200 font-semibold">
                      {dailyNutrition.title}
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-800">
                      <span className="text-slate-400">Carboidratos ({dailyNutrition.carbsPerKg}):</span>
                      <span className="font-mono font-bold text-white">{dailyNutrition.carbsGrams}/dia</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-800">
                      <span className="text-slate-400">Proteína (1,6 a 2,2 g/kg):</span>
                      <span className="font-mono font-bold text-white">{dailyNutrition.proteinGrams}/dia</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-800">
                      <span className="text-slate-400">Pré-Treino (2-3h antes):</span>
                      <span className="font-mono text-slate-200">{dailyNutrition.preWorkoutCarbs}</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-slate-400">Hidratação + Creatina:</span>
                      <span className="font-mono text-cyan-300">3-4L Água + 5g Creatina</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA NOVA: CONFIGURAÇÃO E CALCULADORA DE 1RM (FORÇA)
        ========================================== */}
        {activeTab === 'STRENGTH_RM' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Tabela de Inputs de 1RM dos Exercícios do Ciclo */}
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-lg font-black text-white uppercase flex items-center gap-2">
                      <Dumbbell className="w-5 h-5 text-yellow-400" />
                      Perfil de Força Máxima (1RM) para Prescrição Automática
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Insira o seu 1RM (1 Repetição Máxima) em cada exercício. Os treinos de força dos 4 microciclos atualizarão os pesos automaticamente.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  {Object.values(STRENGTH_EXERCISES).map((ex) => {
                    const rm = oneRMs[ex.id] || 0;
                    return (
                      <div
                        key={ex.id}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-slate-700 transition-all"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="text-sm font-bold text-white">{ex.name}</h4>
                            <span className="text-[11px] text-slate-400">{ex.note}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1.5 rounded-xl border border-slate-700 focus-within:border-yellow-400">
                            <input
                              type="number"
                              value={rm}
                              onChange={(e) => handleOneRMChange(ex.id, e.target.value)}
                              className="w-16 bg-transparent text-yellow-400 font-mono font-black text-base text-right focus:outline-none"
                            />
                            <span className="text-xs text-slate-400 font-mono">{ex.unit}</span>
                          </div>
                        </div>

                        {/* Zonas Rápidas de Percentagem do Exercício */}
                        <div className="grid grid-cols-4 gap-1.5 pt-2.5 border-t border-slate-800/80 text-center font-mono text-[11px]">
                          <div className="bg-slate-900/90 py-1 px-1 rounded border border-slate-800">
                            <span className="block text-[9px] text-slate-500">60% (Tapering)</span>
                            <strong className="text-emerald-400">{Math.round(rm * 0.6)}kg</strong>
                          </div>
                          <div className="bg-slate-900/90 py-1 px-1 rounded border border-slate-800">
                            <span className="block text-[9px] text-slate-500">70% (10 reps)</span>
                            <strong className="text-cyan-400">{Math.round(rm * 0.7)}kg</strong>
                          </div>
                          <div className="bg-slate-900/90 py-1 px-1 rounded border border-slate-800">
                            <span className="block text-[9px] text-slate-500">75% (8 reps)</span>
                            <strong className="text-amber-400">{Math.round(rm * 0.75)}kg</strong>
                          </div>
                          <div className="bg-slate-900/90 py-1 px-1 rounded border border-slate-800">
                            <span className="block text-[9px] text-slate-500">80% (5 reps)</span>
                            <strong className="text-rose-400">{Math.round(rm * 0.8)}kg</strong>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Coluna Direita: Calculadora de Estimativa de 1RM (Fórmula de Epley) */}
              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <h4 className="text-sm font-black uppercase tracking-wider text-yellow-400 mb-1 flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    Não sabe o seu 1RM exato?
                  </h4>
                  <p className="text-xs text-slate-400 mb-4">
                    Estime o seu 1RM a partir de uma série submáxima (Fórmula Científica de Epley) e aplique ao exercício desejado.
                  </p>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-300 font-semibold block mb-1">Escolha o Exercício:</label>
                      <select
                        value={calcTargetEx}
                        onChange={(e) => setCalcTargetEx(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:border-yellow-400"
                      >
                        {Object.values(STRENGTH_EXERCISES).map((ex) => (
                          <option key={ex.id} value={ex.id}>{ex.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 block mb-1">Peso Levantado (kg):</label>
                        <input
                          type="number"
                          value={calcWeight}
                          onChange={(e) => setCalcWeight(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-yellow-400"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Repetições Feitas:</label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={calcReps}
                          onChange={(e) => setCalcReps(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-yellow-400"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center my-3">
                      <span className="text-[11px] uppercase text-slate-400 block">1RM Estimado (Epley)</span>
                      <span className="text-3xl font-mono font-black text-emerald-400 block mt-0.5">
                        {estimatedEpley1RM} kg
                      </span>
                    </div>

                    <button
                      onClick={() => handleOneRMChange(calcTargetEx, estimatedEpley1RM)}
                      className="w-full py-2.5 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-yellow-400/20"
                    >
                      Salvar {estimatedEpley1RM} kg em {STRENGTH_EXERCISES[calcTargetEx].name}
                    </button>
                  </div>
                </div>

                {/* Resumo da Progressão de Força nos 26 Dias */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-cyan-400">
                    Como a Periodização Usa o seu 1RM:
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                    <li>
                      • <strong className="text-white">Dia 1 (10/11 - Base):</strong> 75-80% 1RM no Back Squat (4x8) e 70-75% no RDL (4x10) para proteger o seu <em>Strength Floor</em>.
                    </li>
                    <li>
                      • <strong className="text-white">Dia 8 (17/11 - Sobrecarga Unilateral):</strong> 75-80% no Bulgarian Split Squat e 70-75% no Walking Lunge.
                    </li>
                    <li>
                      • <strong className="text-white">Dia 15 (24/11 - Força Neural):</strong> Cravado em <strong>80% 1RM</strong> (3x5 reps) com velocidade concêntrica máxima e corte de dano excêntrico.
                    </li>
                    <li>
                      • <strong className="text-white">Dia 21 (30/11 - Tapering):</strong> ~55-60% 1RM (70% da carga habitual de 8 reps) para ativação neural sem induzir dor muscular tardia (DOMS) na semana da prova.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* MATRIZ DE DIAGNÓSTICO DO PISO DE FORÇA (PARETO 20% STRENGTH FLOOR - US2) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                      Pareto Frente 2 (20% Força)
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase">
                      Diagnóstico do Piso de Força (Strength Floor) vs. Divisão {currentDivision.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Se a sua força relativa for baixa, a estação deixa de ser um esforço metabólico controlado e torna-se um evento de sobrevivência que destrói o SNC.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono shrink-0">
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Protegido
                  </span>
                  <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Limiar
                  </span>
                  <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    Alerta SNC
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
                {strengthFloorDiagnostics.map((diag) => (
                  <div
                    key={diag.stationId}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="text-sm font-black text-white">{diag.stationName}</h4>
                          <span className="text-xs font-mono text-yellow-400 font-bold">
                            Carga Oficial: {diag.officialLoadDesc}
                          </span>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border text-right ${diag.badgeClass}`}>
                          {diag.statusLabel}
                        </span>
                      </div>

                      <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 text-xs space-y-1.5 my-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Âncora ({diag.anchorExerciseName}):</span>
                          <strong className="font-mono text-white">{diag.athleteAnchor1RM} kg</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Alvo Piso Protegido:</span>
                          <strong className="font-mono text-emerald-400">&ge; {diag.targetSafe1RM} kg</strong>
                        </div>
                        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full transition-all ${diag.barColor}`}
                            style={{ width: `${diag.reservePct}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mt-2">
                        {diag.recommendation}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Sessões Chave (20%):</span>
                      <span className="font-mono font-bold text-amber-300">{diag.keyDays}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 2: CALENDÁRIO COMPLETO DOS 4 MICROCICLOS
        ========================================== */}
        {activeTab === 'CALENDAR' && (
          <div className="space-y-8">
            {/* PAINEL DE ORQUESTRAÇÃO & PERIODIZAÇÃO DINÂMICA + AUDITORIA MATEMÁTICA (FEATURE 013) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-yellow-400 text-slate-950">
                      Orquestrador de Periodização Dinâmica
                    </span>
                    <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                      periodAudit.isValid
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    }`}>
                      {periodAudit.isValid
                        ? `✓ Auditoria Matemática Exata (Δ Dias: ${periodAudit.daysDelta} • Δ sRPE: ${periodAudit.sRpeDelta})`
                        : '⚠ Rebalanceamento Necessário'}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-white uppercase">
                    Planejamento Bidirecional (7 a 365 Dias) • Divisão Proporcional em 4 Fases
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Defina a janela por <strong>Datas</strong> ou por <strong>Semanas/Dias</strong>. O motor redistribui Base (30%), Sobrecarga (30%), Específico (25%) e Polimento/Tapering (15%) com soma matemática 100% fechada.
                  </p>
                </div>

                {/* Presets Rápidos */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { label: 'Canônico 26d', days: 26, preset: 'HYROX_26D', start: '2026-11-10' },
                    { label: '2 Sem (14d)', days: 14, preset: 'CUSTOM' },
                    { label: '4 Sem (28d)', days: 28, preset: 'CUSTOM' },
                    { label: '8 Sem (56d)', days: 56, preset: 'CUSTOM' },
                    { label: '12 Sem (84d)', days: 84, preset: 'CUSTOM' },
                    { label: '24 Sem (168d)', days: 168, preset: 'CUSTOM' }
                  ].map((p) => {
                    const isActive = periodConfig.totalDays === p.days && (!p.preset || periodConfig.preset === p.preset);
                    return (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => handleApplyPeriodConfig({
                          ...periodConfig,
                          startDateIso: p.start || periodConfig.startDateIso,
                          totalDays: p.days,
                          preset: p.preset,
                          endDateIso: computeEndDateIso(p.start || periodConfig.startDateIso, p.days)
                        })}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          isActive
                            ? 'bg-yellow-400 text-slate-950 border-yellow-300 shadow'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-yellow-400/50'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Entradas Bidirecionais: Início + Fim <-> Duração em Dias / Semanas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">Data de Início</label>
                  <input
                    type="date"
                    value={periodConfig.startDateIso}
                    onChange={(e) => {
                      const nextStart = e.target.value;
                      if (!parseIsoDateUtc(nextStart)) return;
                      handleApplyPeriodConfig({
                        ...periodConfig,
                        preset: 'CUSTOM',
                        startDateIso: nextStart,
                        endDateIso: computeEndDateIso(nextStart, periodConfig.totalDays)
                      });
                    }}
                    className="w-full bg-slate-900 text-white font-mono font-bold rounded-lg px-3 py-2 border border-slate-700 focus:border-yellow-400 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">Data Final (Prova / Alvo)</label>
                  <input
                    type="date"
                    value={periodConfig.endDateIso}
                    onChange={(e) => {
                      const nextEnd = e.target.value;
                      const calcDays = calculateInclusiveDays(periodConfig.startDateIso, nextEnd);
                      if (calcDays === null || calcDays < 7 || calcDays > 365) {
                        setSaveConfirmBanner('A janela entre Início e Data Final deve ficar entre 7 e 365 dias.');
                        setTimeout(() => setSaveConfirmBanner(''), 4000);
                        return;
                      }
                      handleApplyPeriodConfig({
                        ...periodConfig,
                        preset: calcDays === 26 && periodConfig.startDateIso === '2026-11-10' ? 'HYROX_26D' : 'CUSTOM',
                        endDateIso: nextEnd,
                        totalDays: calcDays
                      });
                    }}
                    className="w-full bg-slate-900 text-cyan-300 font-mono font-bold rounded-lg px-3 py-2 border border-slate-700 focus:border-cyan-400 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">Duração Total (7–365 dias)</label>
                  <input
                    type="number"
                    min="7"
                    max="365"
                    value={periodConfig.totalDays}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isFinite(val)) return;
                      const clamped = Math.max(7, Math.min(365, val));
                      handleApplyPeriodConfig({
                        ...periodConfig,
                        preset: clamped === 26 && periodConfig.startDateIso === '2026-11-10' ? 'HYROX_26D' : 'CUSTOM',
                        totalDays: clamped,
                        endDateIso: computeEndDateIso(periodConfig.startDateIso, clamped)
                      });
                    }}
                    className="w-full bg-slate-900 text-yellow-400 font-mono font-black rounded-lg px-3 py-2 border border-slate-700 focus:border-yellow-400 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">Semanas Equivalentes</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      max="52"
                      value={Math.max(1, Math.round(periodConfig.totalDays / 7))}
                      onChange={(e) => {
                        const wks = Math.max(1, Math.min(52, parseInt(e.target.value, 10) || 1));
                        const nextDays = Math.max(7, Math.min(365, wks * 7));
                        handleApplyPeriodConfig({
                          ...periodConfig,
                          preset: 'CUSTOM',
                          totalDays: nextDays,
                          endDateIso: computeEndDateIso(periodConfig.startDateIso, nextDays)
                        });
                      }}
                      className="w-20 bg-slate-900 text-emerald-400 font-mono font-black rounded-lg px-3 py-2 border border-slate-700 focus:border-emerald-400 outline-none"
                    />
                    <span className="text-slate-400 font-mono text-[11px]">
                      ({(periodConfig.totalDays / 7).toFixed(1)} sem)
                    </span>
                  </div>
                </div>
              </div>

              {/* Barra Visual Proporcional + Card de Auditoria Matemática Bottom-Up */}
              <div className="space-y-3">
                <div className="flex h-4 w-full rounded-full overflow-hidden border border-slate-700 bg-slate-950">
                  {activeMicrocycles.map((mc) => {
                    const widthPct = (mc.dayCount / Math.max(1, activeTotalDays)) * 100;
                    return (
                      <div
                        key={mc.id}
                        style={{ width: `${widthPct}%` }}
                        className={`bg-gradient-to-r ${mc.color} h-full flex items-center justify-center text-[10px] font-black text-white px-1 truncate`}
                        title={`${mc.shortLabel}: ${mc.dayCount} dias (${Math.round(widthPct)}%)`}
                      >
                        {widthPct >= 14 ? `${mc.dayCount}d` : ''}
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
                  {activeMicrocycles.map((mc) => (
                    <div key={mc.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                      <span className="text-[11px] font-black uppercase text-yellow-400 block">{mc.shortLabel}</span>
                      <strong className="text-white font-mono text-sm block mt-0.5">{mc.dayCount} dias ({mc.dates.split('(')[0].trim()})</strong>
                      <span className="text-[11px] text-slate-400 font-mono block mt-1">
                        {mc.plannedDistanceKm} km • {mc.plannedSRPE} UA • {mc.activeSessions}T/{mc.restSessions}D
                      </span>
                    </div>
                  ))}
                  <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3 col-span-2 lg:col-span-1">
                    <span className="text-[11px] font-black uppercase text-emerald-400 block">Consistência Total</span>
                    <strong className="text-white font-mono text-sm block mt-0.5">
                      {periodAudit.totalDays}d • {periodAudit.totalDistanceKm} km
                    </strong>
                    <span className="text-[11px] text-emerald-300 font-mono block mt-1">
                      {periodAudit.totalSRPE} UA • Taper -{periodAudit.volumeDropTaperingPct}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {activeMicrocycles.map((mc) => {
              const mcDays = activeWorkoutDays.filter((d) => d.microcycle === mc.id);
              return (
                <div key={mc.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                  <div className={`bg-gradient-to-r ${mc.color} p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider bg-black/25 px-2.5 py-0.5 rounded-full">
                        {mc.dates}
                      </span>
                      <h3 className="text-lg font-black mt-1">{mc.title}</h3>
                      <p className="text-xs text-white/90">{mc.focus}</p>
                    </div>
                    <div className="flex gap-4 text-xs font-mono bg-black/25 px-3.5 py-2 rounded-xl shrink-0">
                      <div>
                        <span className="block opacity-75">VOLUME</span>
                        <strong className="text-base">{mc.volumeRel}%</strong>
                      </div>
                      <div>
                        <span className="block opacity-75">INTENSIDADE</span>
                        <strong className="text-base">{mc.intensitySpec}%</strong>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {mcDays.map((day) => {
                      const isDone = !!completedDays[day.dayNum];
                      const badge = getCategoryBadge(day.category);
                      return (
                        <div
                          key={day.dayNum}
                          onClick={() => {
                            setSelectedDayNum(day.dayNum);
                            setActiveTab('TODAY');
                          }}
                          className={`cursor-pointer rounded-xl p-4 border transition-all flex flex-col justify-between ${
                            isDone
                              ? 'bg-emerald-950/20 border-emerald-700/50 hover:border-emerald-500'
                              : day.category === 'RACE_DAY'
                              ? 'bg-yellow-500/10 border-yellow-500/60 hover:border-yellow-400'
                              : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-xs font-mono font-bold text-slate-400">
                                Dia {day.dayNum} • {day.date} ({day.weekday.split('-')[0]})
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleDayCompletion(day.dayNum);
                                }}
                                className="text-slate-400 hover:text-emerald-400"
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                ) : (
                                  <Circle className="w-5 h-5" />
                                )}
                              </button>
                            </div>
                            <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border mb-2 ${badge.bg}`}>
                              {badge.label}
                            </span>
                            <h4 className="text-sm font-bold text-white leading-snug mb-1.5">
                              {day.type}
                            </h4>
                            <p className="text-xs text-slate-400 line-clamp-2">
                              {day.volumeDesc}
                            </p>
                          </div>

                          <div className="mt-4 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                            <span className="text-slate-400">{day.targetRPE.split('|')[0]}</span>
                            <span className="font-mono font-bold text-yellow-400">
                              Carga {day.loadIndex}/10
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ==========================================
            ABA 3: CONTROLE DE CARGA, ONDULAÇÃO E PRONTIDÃO
        ========================================== */}
        {activeTab === 'LOAD' && (
          <div className="space-y-6">
            {/* BARRA EXECUTIVA DE FIDELIDADE DE DADOS SALVOS & CALIBRAÇÃO RÁPIDA DE ZONAS (Z1-Z5 km/h) */}
            <div className="bg-slate-900/95 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-emerald-400 text-slate-950">
                      Motor de Dados Fidedignos &amp; Sincronizados
                    </span>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800">
                      {stats.doneCount}/{activeTotalDays} Treinos Confirmados • {stats.confirmedDistanceKm} km • Média {stats.avgConfirmedSpeedKmh} km/h
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-white uppercase">
                    Fonte dos 7 Gráficos: Sincronização Total (Treinos Salvos + Zonas Z1–Z5 + 1RMs)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Escolha se os gráficos devem exibir <strong>estritamente os treinos já salvos/confirmados</strong> ou a projeção combinada com o plano de {activeTotalDays} dias.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 shrink-0">
                  <button
                    onClick={() => setAnalyticsScope('CONFIRMED_ONLY')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      analyticsScope === 'CONFIRMED_ONLY'
                        ? 'bg-emerald-400 text-slate-950 shadow font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    ✓ Apenas Dados Salvos &amp; Confirmados (Fidedigno)
                  </button>
                  <button
                    onClick={() => setAnalyticsScope('ALL_WITH_PLANNED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      analyticsScope === 'ALL_WITH_PLANNED'
                        ? 'bg-yellow-400 text-slate-950 shadow font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Confirmados + Planejado ({activeTotalDays}d)
                  </button>
                </div>
              </div>

              {/* Calibração Rápida de Velocidade (km/h) das 5 Zonas de Corrida diretamente nos Gráficos */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {Object.values(RUNNING_ZONES_META).map((z) => {
                  const zKmh = runningZonesKmh[z.id] || 12.0;
                  return (
                    <div key={z.id} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-black text-white block">{z.short}</span>
                        <span className="text-[10px] font-mono text-cyan-300">{kmhToPaceStr(zKmh)}/km</span>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-700">
                        <input
                          type="number"
                          step="0.1"
                          min="4"
                          max="25"
                          value={zKmh}
                          onChange={(e) => handleZoneSpeedChange(z.id, e.target.value)}
                          className="w-11 bg-transparent text-yellow-400 font-mono font-black text-xs text-right focus:outline-none"
                        />
                        <span className="text-[10px] text-slate-400 font-mono">km/h</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cards Superiores de Carga */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <span className="text-xs text-slate-400 uppercase font-bold">Aderência &amp; Distância Confirmada</span>
                <div className="text-3xl font-black text-yellow-400 mt-1">
                  {stats.doneCount} / {stats.totalDays} <span className="text-base font-normal text-slate-400">dias ({stats.progressPct}%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-2.5">
                  <div className="h-full bg-yellow-400" style={{ width: `${stats.progressPct}%` }} />
                </div>
                <p className="text-xs text-slate-400 mt-2 font-mono">
                  Corrida Confirmada: <strong className="text-emerald-400">{stats.confirmedDistanceKm} km</strong> / {stats.plannedDistanceKm} km
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <span className="text-xs text-slate-400 uppercase font-bold">Carga Interna Confirmada (sRPE)</span>
                <div className="text-3xl font-black text-cyan-400 mt-1">
                  {stats.loggedLoadUnits.toLocaleString()} <span className="text-sm font-normal text-slate-400">/ {stats.plannedLoadUnits.toLocaleString()} UA</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Calculado pelos treinos salvos/confirmados (RPE Real × Duração Real).
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <span className="text-xs text-slate-400 uppercase font-bold">Velocidade Média Confirmada vs. GRP</span>
                <div className="text-2xl font-black text-emerald-400 mt-1 font-mono">
                  {stats.avgConfirmedSpeedKmh} km/h <span className="text-sm font-normal text-slate-400">({stats.avgConfirmedPaceStr}/km)</span>
                </div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Alvo GRP (Z3): <strong className="text-white">{runningZonesKmh.Z3} km/h ({goalPace}/km)</strong> • Z4 Limiar: <strong className="text-amber-300">{runningZonesKmh.Z4} km/h</strong>
                </p>
              </div>
            </div>

            {/* =====================================================================
                GRÁFICO 7: ANÁLISE DE PARETO DINÂMICO (80/20) POR DIA DE TREINO (FEATURE 009)
            ===================================================================== */}
            <div className="bg-slate-900/95 border border-yellow-500/40 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-yellow-400 text-slate-950">
                      Diagrama de Pareto 80/20 • Eficiência da Sessão
                    </span>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                      {analyticsData.vital80Exercises.length} de {analyticsData.paretoItems.length} itens = 80% do desgaste
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      {paretoScope === 'WORKOUT_DAY' ? `Dia ${paretoDayNum} de ${activeTotalDays}` : 'Simulado Completo'}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-xl font-black text-white uppercase tracking-tight">
                    Gráfico de Pareto para Eficiência de Exercícios por Treino
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {paretoScope === 'WORKOUT_DAY' ? (
                      <>
                        Decomposição específica dos blocos, corrida e sobrecargas do <strong>Dia {paretoDayNum} ({analyticsData.paretoTargetDay?.type})</strong>. O Eixo X ordena os exercícios do dia pelo maior impacto; a Linha Ciano isola os <strong>20% vitais que acumulam 80% do estresse</strong>.
                      </>
                    ) : (
                      <>
                        Visão macro das 8 estações oficiais + Corrida 8x1km + 16 Roxzones da prova competitiva.
                      </>
                    )}
                  </p>
                </div>

                {/* Controles do Gráfico: Escopo (Dia vs Prova), Seletor Rápido de Dia e Métrica */}
                <div className="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0">
                  {/* Seletor de Escopo: Treino do Dia vs. Prova Completa */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
                    <button
                      onClick={() => setParetoScope('WORKOUT_DAY')}
                      className={`px-3 py-1.5 rounded-lg transition-all ${
                        paretoScope === 'WORKOUT_DAY'
                          ? 'bg-yellow-400 text-slate-950 shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Treino do Dia
                    </button>
                    <button
                      onClick={() => setParetoScope('COMPETITION')}
                      className={`px-3 py-1.5 rounded-lg transition-all ${
                        paretoScope === 'COMPETITION'
                          ? 'bg-yellow-400 text-slate-950 shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Simulado Completo
                    </button>
                  </div>

                  {/* Seletor Rápido de Dia (ativo em modo WORKOUT_DAY) */}
                  {paretoScope === 'WORKOUT_DAY' && (
                    <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-yellow-400 font-bold shrink-0">Dia:</span>
                      <select
                        value={paretoDayNum}
                        onChange={(e) => setParetoDayNum(Number(e.target.value))}
                        className="bg-slate-900 text-white font-bold text-xs rounded-lg px-2 py-1 border border-slate-700 focus:outline-none focus:border-yellow-400 max-w-[200px] sm:max-w-[240px]"
                      >
                        {activeWorkoutDays.map((d) => (
                          <option key={d.dayNum} value={d.dayNum}>
                            Dia {d.dayNum} ({d.date}) - {d.type.slice(0, 22)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Alternância de Métrica: Fadiga vs. Tempo */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
                    <button
                      onClick={() => setParetoMetric('FATIGUE')}
                      className={`px-2.5 py-1.5 rounded-lg transition-all ${
                        paretoMetric === 'FATIGUE'
                          ? 'bg-cyan-400 text-slate-950 shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Pondera a intensidade metabólica, carga absoluta e desgaste neuromuscular"
                    >
                      Fadiga / Carga
                    </button>
                    <button
                      onClick={() => setParetoMetric('TIME_LOSS')}
                      className={`px-2.5 py-1.5 rounded-lg transition-all ${
                        paretoMetric === 'TIME_LOSS'
                          ? 'bg-cyan-400 text-slate-950 shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Tempo real ou planejado em segundos despendido no exercício"
                    >
                      Tempo Gasto (s)
                    </button>
                  </div>
                </div>
              </div>

              {/* Corpo do Gráfico: Tratamento Especial para Dias de Descanso vs. Gráfico SVG */}
              {analyticsData.paretoIsRestDay && paretoScope === 'WORKOUT_DAY' ? (
                <div className="bg-slate-950/90 border border-emerald-500/40 rounded-xl p-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mb-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300 border border-emerald-400/40">
                      Dia {paretoDayNum} • Descanso Absoluto &amp; Supercompensação
                    </span>
                    <h4 className="text-lg font-black text-white mt-2">
                      Foco Vital 80%: Regeneração do Sistema Nervoso Central
                    </h4>
                    <p className="text-xs text-slate-300 max-w-xl mx-auto mt-1 leading-relaxed">
                      Nesta sessão de descanso programado, 80% do resultado do atleta vem da <strong>recuperação passiva profunda (8h+ sono)</strong>, <strong>reposição de glicogênio muscular (4-5g carbos/kg)</strong> e <strong>hidratação celular com eletrólitos (3-4L)</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2 text-left">
                    {analyticsData.paretoItems.map((it) => (
                      <div key={it.id} className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-3">
                        <span className="text-xs font-black text-emerald-400 block mb-1">
                          {it.shortName}
                        </span>
                        <p className="text-[11px] text-slate-300 leading-relaxed">
                          {it.actionTip}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => setParetoScope('COMPETITION')}
                      className="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs transition-all shadow"
                    >
                      Ver Pareto do Simulado Oficial Completo →
                    </button>
                    {paretoDayNum < activeTotalDays && (
                      <button
                        onClick={() => setParetoDayNum((prev) => Math.min(activeTotalDays, prev + 1))}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all"
                      >
                        Analisar Próximo Treino Ativo (Dia {paretoDayNum + 1}) →
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* SVG do Gráfico de Pareto (Barras Decrescentes + Curva Acumulada 0-100% + Corte 80%) */
                <div className="bg-slate-950/90 border border-slate-800/90 rounded-xl p-3 sm:p-4">
                  {(() => {
                    const items = analyticsData.paretoItems;
                    const maxVal = Math.max(1, items[0]?.value || 100);
                    const chartW = 760;
                    const chartH = 270;
                    const padL = 46;
                    const padR = 48;
                    const padT = 24;
                    const padB = 54;
                    const plotW = chartW - padL - padR;
                    const plotH = chartH - padT - padB;
                    const slotW = plotW / Math.max(1, items.length);
                    const barW = Math.min(52, Math.max(16, slotW * 0.62));
                    const y80 = padT + plotH * (1 - 0.8);

                    const linePoints = items
                      .map((it, idx) => {
                        const cx = padL + idx * slotW + slotW / 2;
                        const cy = padT + plotH * (1 - it.cumulativePct / 100);
                        return `${cx},${cy}`;
                      })
                      .join(' ');

                    return (
                      <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto overflow-visible">
                        <defs>
                          <linearGradient id="paretoVitalGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#facc15" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.85" />
                          </linearGradient>
                          <linearGradient id="paretoTrivialGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="#1e293b" stopOpacity="0.75" />
                          </linearGradient>
                        </defs>

                        {/* Linhas de Grelha Horizontais (0%, 25%, 50%, 75%, 100%) */}
                        {[0, 25, 50, 75, 100].map((pct) => {
                          const y = padT + plotH * (1 - pct / 100);
                          const leftVal = Math.round((maxVal * pct) / 100);
                          return (
                            <g key={pct}>
                              <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                              <text x={padL - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="monospace">
                                {paretoMetric === 'TIME_LOSS' ? `${leftVal}s` : leftVal}
                              </text>
                              <text x={chartW - padR + 6} y={y + 3} textAnchor="start" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                                {pct}%
                              </text>
                            </g>
                          );
                        })}

                        {/* Linha Tracejada de Corte de Pareto 80% */}
                        <line
                          x1={padL}
                          y1={y80}
                          x2={chartW - padR}
                          y2={y80}
                          stroke="#22d3ee"
                          strokeWidth="1.5"
                          strokeDasharray="6 4"
                        />
                        <rect x={chartW - padR - 118} y={y80 - 16} width="114" height="14" rx="4" fill="#083344" stroke="#22d3ee" strokeWidth="0.8" />
                        <text x={chartW - padR - 61} y={y80 - 6} textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="bold" fontFamily="monospace">
                          LIMIAR PARETO 80%
                        </text>

                        {/* Barras Ordenadas Decrescentemente (Eixo X) */}
                        {items.map((it, idx) => {
                          const bh = Math.max(6, (it.value / maxVal) * plotH);
                          const bx = padL + idx * slotW + (slotW - barW) / 2;
                          const by = padT + plotH - bh;
                          const cx = padL + idx * slotW + slotW / 2;
                          return (
                            <g key={it.id}>
                              <rect
                                x={bx}
                                y={by}
                                width={barW}
                                height={bh}
                                rx="5"
                                fill={it.isVital80 ? 'url(#paretoVitalGrad)' : 'url(#paretoTrivialGrad)'}
                                stroke={it.isVital80 ? '#fde047' : '#334155'}
                                strokeWidth="1"
                              />
                              <text
                                x={cx}
                                y={by - 5}
                                textAnchor="middle"
                                fill={it.isVital80 ? '#fde047' : '#94a3b8'}
                                fontSize="9.5"
                                fontWeight="bold"
                                fontFamily="monospace"
                              >
                                {paretoMetric === 'TIME_LOSS' ? `${it.value}s` : `${it.sharePct}%`}
                              </text>
                              <text
                                x={cx}
                                y={padT + plotH + 16}
                                textAnchor="middle"
                                fill={it.isVital80 ? '#f8fafc' : '#94a3b8'}
                                fontSize={items.length > 7 ? '8.5' : '9.5'}
                                fontWeight={it.isVital80 ? 'bold' : 'normal'}
                              >
                                {it.shortName}
                              </text>
                              <text
                                x={cx}
                                y={padT + plotH + 29}
                                textAnchor="middle"
                                fill={it.isVital80 ? '#facc15' : '#64748b'}
                                fontSize="8.5"
                                fontFamily="monospace"
                              >
                                {it.isVital80 ? '★ VITAL 80%' : '20% Rest.'}
                              </text>
                            </g>
                          );
                        })}

                        {/* Curva Acumulada (Eixo Y Direito: 0% a 100%) */}
                        <polyline
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="2.8"
                          points={linePoints}
                        />
                        {items.map((it, idx) => {
                          const cx = padL + idx * slotW + slotW / 2;
                          const cy = padT + plotH * (1 - it.cumulativePct / 100);
                          return (
                            <g key={`pt-${it.id}`}>
                              <circle
                                cx={cx}
                                cy={cy}
                                r="4.5"
                                fill={it.isVital80 ? '#22d3ee' : '#0f172a'}
                                stroke="#22d3ee"
                                strokeWidth="2"
                              />
                              <text
                                x={cx}
                                y={cy - 8}
                                textAnchor="middle"
                                fill="#67e8f9"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="monospace"
                              >
                                {Math.round(it.cumulativePct)}%
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    );
                  })()}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-gradient-to-b from-yellow-400 to-rose-500 inline-block" />
                        <strong className="text-slate-200">Barras Douradas/Rosa:</strong> Concentram 80% do desgaste/tempo da sessão (Foco Prioritário)
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
                        <strong className="text-cyan-300">Linha Ciano:</strong> Percentual Acumulado (0% → 100%)
                      </span>
                    </div>
                    <span className="font-mono text-slate-400">
                      {paretoScope === 'WORKOUT_DAY'
                        ? `Treino Dia ${paretoDayNum}/${activeTotalDays} • ${analyticsData.paretoTargetDay?.type || ''}`
                        : `Perfil: ${currentDivision.name} • GRP ${goalPace}/km • Roxzone ${roxzoneSim.secPerPassage}s`}
                    </span>
                  </div>
                </div>
              )}

              {/* Diagnóstico Tático Automático dos Exercícios Vital 80% do Dia */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {analyticsData.vital80Exercises.slice(0, 3).map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="bg-slate-950/90 border border-yellow-500/30 rounded-xl p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase text-yellow-400">
                        #{idx + 1} Prioridade • {ex.name}
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {ex.sharePct}% (Acum: {Math.round(ex.cumulativePct)}%)
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {ex.actionTip}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* =====================================================================
                SECÇÃO 1: EVOLUÇÃO DE DESEMPENHO E CARGA (GRÁFICO DE LINHA + GRÁFICO DE ÁREA - US2 - T008/T009)
            ===================================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* GRÁFICO 1: GRÁFICO DE LINHA (LINE CHART) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        1A • Gráfico de Linha (Line Chart)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Evolução de Carga, Velocidade (km/h), Força &amp; Pace
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-bold self-start">
                      {[
                        { id: 'SRPE', label: 'Carga (sRPE)' },
                        { id: 'SPEED_KMH', label: 'Vel. (km/h)' },
                        { id: 'STRENGTH_RM', label: 'Força (%1RM)' },
                        { id: 'PACE', label: 'Pace (/km)' }
                      ].map((m) => (
                        <button
                          key={m.id}
                          onClick={() => setEvolutionMetric(m.id)}
                          className={`px-2 py-1 rounded-lg transition-all ${
                            evolutionMetric === m.id
                              ? 'bg-cyan-400 text-slate-950 font-black'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    {evolutionMetric === 'SRPE' && 'Acompanhe a sobrecarga progressiva (M1 → M2) e o Tapering (M4) comparando a Carga Confirmada/Realizada vs. Planejada (linha tracejada).'}
                    {evolutionMetric === 'SPEED_KMH' && 'Velocidade real usada na corrida (km/h) em cada dia salvo/confirmado comparada à velocidade da Zona Prescrita (Z1–Z5).'}
                    {evolutionMetric === 'STRENGTH_RM' && 'Tendência da intensidade relativa (% de 1RM e solicitação neuromuscular) ao longo das 4 semanas.'}
                    {evolutionMetric === 'PACE' && 'Evolução do ritmo específico de corrida (min/km) por sessão face ao seu Goal Race Pace (GRP).'}
                  </p>

                  {/* SVG Line Chart */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3">
                    {(() => {
                      const pts = analyticsData.evolutionSeries;
                      const chartW = 540;
                      const chartH = 210;
                      const padL = 44;
                      const padR = 18;
                      const padT = 18;
                      const padB = 34;
                      const plotW = chartW - padL - padR;
                      const plotH = chartH - padT - padB;

                      const getVal = (p) => {
                        if (evolutionMetric === 'SRPE') return p.effectiveSRPE;
                        if (evolutionMetric === 'SPEED_KMH') return p.effectiveSpeedKmh;
                        if (evolutionMetric === 'STRENGTH_RM') return analyticsScope === 'CONFIRMED_ONLY' && !p.isCompleted ? 0 : p.strengthIntensityPct;
                        return p.targetPaceSec;
                      };
                      const getPlanVal = (p) => {
                        if (evolutionMetric === 'SPEED_KMH') return p.prescribedSpeedKmh;
                        if (evolutionMetric === 'PACE') return p.prescribedPaceSec;
                        return p.plannedSRPE;
                      };

                      const maxVal = evolutionMetric === 'SRPE'
                        ? Math.max(1500, ...pts.map((p) => Math.max(p.plannedSRPE, p.effectiveSRPE)))
                        : evolutionMetric === 'SPEED_KMH'
                        ? Math.max(18, ...pts.map((p) => Math.max(p.prescribedSpeedKmh, p.usedSpeedKmh)) + 1.5)
                        : evolutionMetric === 'STRENGTH_RM'
                        ? 100
                        : Math.max(360, ...pts.map((p) => Math.max(p.targetPaceSec, p.prescribedPaceSec)));
                      const minVal = evolutionMetric === 'PACE'
                        ? Math.min(200, ...pts.map((p) => Math.min(p.targetPaceSec, p.prescribedPaceSec))) - 10
                        : 0;

                      const toX = (idx) => padL + (idx / (pts.length - 1)) * plotW;
                      const toY = (v) => padT + plotH * (1 - (v - minVal) / Math.max(1, maxVal - minVal));

                      const primaryPoly = pts.map((p, i) => `${toX(i)},${toY(getVal(p))}`).join(' ');
                      const plannedPoly = pts.map((p, i) => `${toX(i)},${toY(getPlanVal(p))}`).join(' ');

                      return (
                        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto">
                          {/* Grelha horizontal */}
                          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                            const y = padT + plotH * (1 - t);
                            const rawVal = minVal + t * (maxVal - minVal);
                            const label = evolutionMetric === 'PACE'
                              ? formatTimer(Math.round(rawVal))
                              : evolutionMetric === 'SPEED_KMH'
                              ? `${rawVal.toFixed(1)}`
                              : evolutionMetric === 'STRENGTH_RM'
                              ? `${Math.round(rawVal)}%`
                              : Math.round(rawVal);
                            return (
                              <g key={i}>
                                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                                  {label}
                                </text>
                              </g>
                            );
                          })}

                          {/* Divisórias verticais dos 4 Microciclos */}
                          {[5, 12, 19].map((dayIdx, idx) => {
                            const x = toX(dayIdx) + plotW / 52;
                            return (
                              <line key={idx} x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="#334155" strokeDasharray="4 4" />
                            );
                          })}

                          {/* Linha Planejada / Prescrita de referência */}
                          {(evolutionMetric === 'SRPE' || evolutionMetric === 'SPEED_KMH' || evolutionMetric === 'PACE') && (
                            <polyline
                              fill="none"
                              stroke="#64748b"
                              strokeWidth="1.5"
                              strokeDasharray="4 3"
                              points={plannedPoly}
                            />
                          )}

                          {/* Linha Principal de Evolução */}
                          <polyline
                            fill="none"
                            stroke={
                              evolutionMetric === 'SRPE'
                                ? '#22d3ee'
                                : evolutionMetric === 'SPEED_KMH'
                                ? '#38bdf8'
                                : evolutionMetric === 'STRENGTH_RM'
                                ? '#facc15'
                                : '#34d399'
                            }
                            strokeWidth="2.5"
                            points={primaryPoly}
                          />

                          {/* Pontos interativos para cada um dos 26 dias */}
                          {pts.map((p, i) => {
                            const cx = toX(i);
                            const cy = toY(getVal(p));
                            const isSel = p.dayNum === selectedDayNum;
                            return (
                              <g
                                key={p.dayNum}
                                className="cursor-pointer"
                                onClick={() => setSelectedDayNum(p.dayNum)}
                              >
                                <circle
                                  cx={cx}
                                  cy={cy}
                                  r={isSel ? 5.5 : p.isCompleted ? 4 : 2.5}
                                  fill={isSel ? '#facc15' : p.isCompleted ? '#34d399' : '#0f172a'}
                                  stroke={
                                    evolutionMetric === 'SRPE'
                                      ? '#22d3ee'
                                      : evolutionMetric === 'SPEED_KMH'
                                      ? '#38bdf8'
                                      : evolutionMetric === 'STRENGTH_RM'
                                      ? '#facc15'
                                      : '#34d399'
                                  }
                                  strokeWidth="1.8"
                                />
                                {(i % Math.max(1, Math.ceil(pts.length / 8)) === 0 || i === pts.length - 1) && (
                                  <text x={cx} y={padT + plotH + 16} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                                    D{p.dayNum}
                                  </text>
                                )}
                              </g>
                            );
                          })}
                        </svg>
                      );
                    })()}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                  <span>
                    D{selectedDayNum} ({analyticsData.currentDayPoint.date}):{' '}
                    <strong className="text-yellow-400">
                      Zona {analyticsData.currentDayPoint.usedZoneKey} • {analyticsData.currentDayPoint.usedSpeedKmh} km/h
                    </strong>
                  </span>
                  <span className="font-mono text-emerald-400">
                    ● Verde = Dia Confirmado | Tracejado = Prescrito
                  </span>
                </div>
              </div>

              {/* GRÁFICO 2: GRÁFICO DE ÁREA (AREA CHART) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        1B • Gráfico de Área (Area Chart)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Volume Total Acumulado por Agrupamento Muscular
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 self-start">
                      Total 26d: {analyticsData.evolutionSeries[25]?.cumTotalVol} un.
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Progressão cumulativa de trabalho por sistema biomecânico, garantindo predominância do motor aeróbico sem negligenciar a cadeia anterior e posterior.
                  </p>

                  {/* SVG Stacked Area Chart */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3">
                    {(() => {
                      const pts = analyticsData.evolutionSeries;
                      const chartW = 540;
                      const chartH = 210;
                      const padL = 42;
                      const padR = 16;
                      const padT = 16;
                      const padB = 34;
                      const plotW = chartW - padL - padR;
                      const plotH = chartH - padT - padB;
                      const maxTotal = Math.max(100, pts[pts.length - 1]?.cumTotalVol || 1000);

                      const toX = (idx) => padL + (idx / (pts.length - 1)) * plotW;
                      const toY = (v) => padT + plotH * (1 - v / maxTotal);

                      const buildAreaPath = (upperFn, lowerFn) => {
                        const topPts = pts.map((p, i) => `${toX(i)},${toY(upperFn(p))}`).join(' L ');
                        const botPts = [...pts].reverse().map((p, revI) => {
                          const i = pts.length - 1 - revI;
                          return `${toX(i)},${toY(lowerFn(p))}`;
                        }).join(' L ');
                        return `M ${topPts} L ${botPts} Z`;
                      };

                      const l1 = (p) => p.cumCoreGripVol;
                      const l2 = (p) => l1(p) + p.cumUpperVol;
                      const l3 = (p) => l2(p) + p.cumPosteriorVol;
                      const l4 = (p) => l3(p) + p.cumAnteriorVol;
                      const l5 = (p) => l4(p) + p.cumAerobicVol;

                      return (
                        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto">
                          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                            const y = padT + plotH * (1 - t);
                            return (
                              <g key={i}>
                                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                                  {Math.round(maxTotal * t)}
                                </text>
                              </g>
                            );
                          })}

                          {/* 5 Camadas Acumuladas */}
                          <path d={buildAreaPath(l5, l4)} fill="rgba(34, 211, 238, 0.45)" stroke="#22d3ee" strokeWidth="1.5" />
                          <path d={buildAreaPath(l4, l3)} fill="rgba(250, 204, 21, 0.45)" stroke="#facc15" strokeWidth="1.5" />
                          <path d={buildAreaPath(l3, l2)} fill="rgba(244, 63, 94, 0.42)" stroke="#fb7185" strokeWidth="1.5" />
                          <path d={buildAreaPath(l2, l1)} fill="rgba(168, 85, 247, 0.42)" stroke="#c084fc" strokeWidth="1.5" />
                          <path d={buildAreaPath(l1, () => 0)} fill="rgba(52, 211, 153, 0.45)" stroke="#34d399" strokeWidth="1.5" />

                          {pts.map((p, i) => (
                            (i % 4 === 0 || i === 25) && (
                              <text key={p.dayNum} x={toX(i)} y={padT + plotH + 16} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                                D{p.dayNum}
                              </text>
                            )
                          ))}
                        </svg>
                      );
                    })()}
                  </div>
                </div>

                {/* Legenda dos 5 Sistemas Musculares */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-2 border-t border-slate-800/80 text-[10px]">
                  <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 inline-block shrink-0" />
                    Corrida / Aeróbico
                  </span>
                  <span className="flex items-center gap-1.5 text-yellow-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-yellow-400 inline-block shrink-0" />
                    Anterior (Quad)
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-400 inline-block shrink-0" />
                    Posterior / Quadril
                  </span>
                  <span className="flex items-center gap-1.5 text-purple-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-purple-400 inline-block shrink-0" />
                    Sup. Push/Pull
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block shrink-0" />
                    Core &amp; Grip
                  </span>
                </div>
              </div>
            </div>

            {/* =====================================================================
                SECÇÃO 2: DISTRIBUIÇÃO E COMPOSIÇÃO DO TREINO (BARRAS EMPILHADAS + RADAR - US3 - T010/T011)
            ===================================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* GRÁFICO 3: BARRAS AGRUPADAS / EMPILHADAS (STACKED BAR CHART) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        2A • Barras Empilhadas (Stacked Bar Chart)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Distribuição Semanal (Grupos Musculares &amp; Zonas Z1-Z5)
                      </h3>
                    </div>
                    <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-bold self-start">
                      <button
                        onClick={() => setCompositionMode('MUSCLE_SETS')}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          compositionMode === 'MUSCLE_SETS'
                            ? 'bg-amber-400 text-slate-950'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Séries Musculares
                      </button>
                      <button
                        onClick={() => setCompositionMode('HR_ZONES')}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          compositionMode === 'HR_ZONES'
                            ? 'bg-rose-400 text-slate-950'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Zonas FC (Z1-Z5)
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    {compositionMode === 'MUSCLE_SETS'
                      ? 'Compare o volume semanal de séries efetivas por grupo muscular nos 4 Microciclos (pico no M2 e corte de 55% no M4).'
                      : 'Distribuição do tempo semanal (minutos) nas Zonas Cardíacas Z1 a Z5, validando a base aeróbica polarizada.'}
                  </p>

                  {/* SVG Stacked Bar Chart */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3">
                    {(() => {
                      const buckets = analyticsData.microcycleComposition;
                      const chartW = 540;
                      const chartH = 215;
                      const padL = 44;
                      const padR = 20;
                      const padT = 22;
                      const padB = 36;
                      const plotW = chartW - padL - padR;
                      const plotH = chartH - padT - padB;

                      const keys = compositionMode === 'MUSCLE_SETS'
                        ? [
                            { k: 'anterior', label: 'Pernas Anterior', color: '#facc15' },
                            { k: 'posterior', label: 'Cadeia Posterior', color: '#fb7185' },
                            { k: 'costasPull', label: 'Costas / Puxada', color: '#22d3ee' },
                            { k: 'ombrosPush', label: 'Ombros / Push', color: '#c084fc' },
                            { k: 'coreGrip', label: 'Core & Grip', color: '#34d399' }
                          ]
                        : [
                            { k: 'z1', label: 'Z1 Regen.', color: '#38bdf8' },
                            { k: 'z2', label: 'Z2 Base Aeróbica', color: '#34d399' },
                            { k: 'z3', label: 'Z3 Tempo/GRP', color: '#facc15' },
                            { k: 'z4', label: 'Z4 Limiar Lactato', color: '#fb923c' },
                            { k: 'z5', label: 'Z5 VO2máx', color: '#f43f5e' }
                          ];

                      const totals = buckets.map((b) => {
                        const src = compositionMode === 'MUSCLE_SETS' ? b.muscleSets : b.hrZonesMin;
                        return keys.reduce((acc, item) => acc + (src[item.k] || 0), 0);
                      });
                      const maxTotal = Math.max(100, ...totals);
                      const slotW = plotW / buckets.length;
                      const barW = 58;

                      return (
                        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto">
                          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                            const y = padT + plotH * (1 - t);
                            return (
                              <g key={i}>
                                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                                  {Math.round(maxTotal * t)}{compositionMode === 'HR_ZONES' ? 'm' : ''}
                                </text>
                              </g>
                            );
                          })}

                          {buckets.map((b, bIdx) => {
                            const src = compositionMode === 'MUSCLE_SETS' ? b.muscleSets : b.hrZonesMin;
                            const bx = padL + bIdx * slotW + (slotW - barW) / 2;
                            const cx = padL + bIdx * slotW + slotW / 2;
                            let cumH = 0;

                            return (
                              <g key={b.microcycleId}>
                                {keys.map((item) => {
                                  const val = src[item.k] || 0;
                                  const h = (val / maxTotal) * plotH;
                                  const y = padT + plotH - cumH - h;
                                  cumH += h;
                                  return (
                                    <rect
                                      key={item.k}
                                      x={bx}
                                      y={y}
                                      width={barW}
                                      height={Math.max(1, h)}
                                      fill={item.color}
                                      stroke="#020617"
                                      strokeWidth="1"
                                      rx="2"
                                    />
                                  );
                                })}
                                <text
                                  x={cx}
                                  y={padT + plotH - cumH - 6}
                                  textAnchor="middle"
                                  fill="#f8fafc"
                                  fontSize="10"
                                  fontWeight="bold"
                                  fontFamily="monospace"
                                >
                                  {totals[bIdx]}{compositionMode === 'HR_ZONES' ? ' min' : ' sér.'}
                                </text>
                                <text
                                  x={cx}
                                  y={padT + plotH + 16}
                                  textAnchor="middle"
                                  fill="#cbd5e1"
                                  fontSize="9.5"
                                  fontWeight="bold"
                                >
                                  {b.shortLabel}
                                </text>
                                <text
                                  x={cx}
                                  y={padT + plotH + 28}
                                  textAnchor="middle"
                                  fill="#34d399"
                                  fontSize="8.5"
                                  fontFamily="monospace"
                                >
                                  {b.confirmedDaysInMc}/{b.totalActiveDaysInMc} conf.
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      );
                    })()}
                  </div>
                </div>

                {/* Legenda Compacta */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-2 border-t border-slate-800/80 text-[10px]">
                  {(compositionMode === 'MUSCLE_SETS'
                    ? [
                        { label: 'Pernas Ant.', color: 'bg-yellow-400' },
                        { label: 'Posterior', color: 'bg-rose-400' },
                        { label: 'Costas/Pull', color: 'bg-cyan-400' },
                        { label: 'Ombros/Push', color: 'bg-purple-400' },
                        { label: 'Core & Grip', color: 'bg-emerald-400' }
                      ]
                    : [
                        { label: 'Z1 Regen.', color: 'bg-sky-400' },
                        { label: 'Z2 Aeróbica', color: 'bg-emerald-400' },
                        { label: 'Z3 Ritmo GRP', color: 'bg-yellow-400' },
                        { label: 'Z4 Limiar', color: 'bg-orange-400' },
                        { label: 'Z5 VO2máx', color: 'bg-rose-500' }
                      ]
                  ).map((lg, idx) => (
                    <span key={idx} className="flex items-center gap-1.5 text-slate-300 font-semibold">
                      <span className={`w-2.5 h-2.5 rounded-sm ${lg.color} inline-block shrink-0`} />
                      {lg.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* GRÁFICO 4: GRÁFICO DE RADAR / TEIA (RADAR CHART) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        2B • Gráfico de Radar / Teia (Radar Chart)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Perfil Multidimensional do Atleta (5 Capacidades)
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-purple-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 self-start">
                      Ref: {currentDivision.name}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Avaliação instantânea de <strong>Força, Resistência, Mobilidade, Potência e Velocidade</strong> face ao polígono de referência da sua divisão competitiva.
                  </p>

                  {/* SVG Radar Chart */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {(() => {
                      const axes = analyticsData.radarAxes;
                      const size = 230;
                      const cx = size / 2;
                      const cy = size / 2 + 4;
                      const maxR = 78;

                      const getCoord = (idx, valPct) => {
                        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / axes.length;
                        const r = (valPct / 100) * maxR;
                        return {
                          x: cx + r * Math.cos(angle),
                          y: cy + r * Math.sin(angle)
                        };
                      };

                      const athletePoly = axes
                        .map((ax, i) => {
                          const pt = getCoord(i, ax.score);
                          return `${pt.x},${pt.y}`;
                        })
                        .join(' ');

                      const benchPoly = axes
                        .map((ax, i) => {
                          const pt = getCoord(i, ax.benchmark);
                          return `${pt.x},${pt.y}`;
                        })
                        .join(' ');

                      return (
                        <>
                          <svg viewBox={`0 0 ${size} ${size}`} className="w-52 h-52 shrink-0 mx-auto">
                            {/* Anéis concêntricos (25%, 50%, 75%, 100%) */}
                            {[25, 50, 75, 100].map((lvl) => {
                              const ringPts = axes
                                .map((_, i) => {
                                  const pt = getCoord(i, lvl);
                                  return `${pt.x},${pt.y}`;
                                })
                                .join(' ');
                              return (
                                <polygon
                                  key={lvl}
                                  points={ringPts}
                                  fill="none"
                                  stroke="#1e293b"
                                  strokeWidth="1"
                                />
                              );
                            })}

                            {/* Eixos radiais */}
                            {axes.map((ax, i) => {
                              const end = getCoord(i, 100);
                              const lbl = getCoord(i, 122);
                              return (
                                <g key={ax.id}>
                                  <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="#334155" strokeWidth="1" />
                                  <text
                                    x={lbl.x}
                                    y={lbl.y + 3}
                                    textAnchor="middle"
                                    fill="#e2e8f0"
                                    fontSize="9.5"
                                    fontWeight="bold"
                                  >
                                    {ax.label}
                                  </text>
                                </g>
                              );
                            })}

                            {/* Polígono Benchmark da Divisão */}
                            <polygon
                              points={benchPoly}
                              fill="rgba(148, 163, 184, 0.12)"
                              stroke="#94a3b8"
                              strokeWidth="1.5"
                              strokeDasharray="4 3"
                            />

                            {/* Polígono do Atleta */}
                            <polygon
                              points={athletePoly}
                              fill="rgba(250, 204, 21, 0.28)"
                              stroke="#facc15"
                              strokeWidth="2.4"
                            />

                            {axes.map((ax, i) => {
                              const pt = getCoord(i, ax.score);
                              return (
                                <circle
                                  key={ax.id}
                                  cx={pt.x}
                                  cy={pt.y}
                                  r="3.8"
                                  fill="#facc15"
                                  stroke="#020617"
                                  strokeWidth="1.5"
                                />
                              );
                            })}
                          </svg>

                          {/* Tabela lateral dos 5 eixos */}
                          <div className="flex-1 w-full space-y-2 text-xs">
                            {axes.map((ax) => (
                              <div key={ax.id} className="bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-1.5">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="font-bold text-slate-200">{ax.label}</span>
                                  <span className="font-mono font-bold text-yellow-400">
                                    {ax.score}/100 <span className="text-[10px] text-slate-500">(Meta {ax.benchmark})</span>
                                  </span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full ${ax.score >= ax.benchmark ? 'bg-emerald-400' : 'bg-yellow-400'}`}
                                    style={{ width: `${ax.score}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                  <span className="text-emerald-400 font-semibold">
                    ★ Ponto Forte: <strong>{analyticsData.strongestCapability.label} ({analyticsData.strongestCapability.score}%)</strong>
                  </span>
                  <span className="text-amber-300 font-semibold">
                    ⚡ Prioridade de Evolução: <strong>{analyticsData.weakestCapability.label} ({analyticsData.weakestCapability.score}%)</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* =====================================================================
                SECÇÃO 3: CORRELAÇÃO E MÉTRICAS DE RECUPERAÇÃO (DISPERSÃO + COMBINADO BARRA/LINHA - US4 - T012/T013)
            ===================================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* GRÁFICO 5: GRÁFICO DE DISPERSÃO (SCATTER PLOT) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        3A • Gráfico de Dispersão (Scatter Plot)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Correlação Carga Externa (Volume) vs. Carga Interna (PSE)
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-rose-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 self-start">
                      Prevenção Overtraining
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Cruza a Carga Externa (Eixo X) com a Percepção Subjetiva de Esforço Borg 6-20 (Eixo Y). Pontos na zona superior esquerda indicam fadiga desproporcional ao estímulo.
                  </p>

                  {/* SVG Scatter Plot */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3">
                    {(() => {
                      const pts = analyticsData.evolutionSeries.filter((p) =>
                        analyticsScope === 'CONFIRMED_ONLY' ? p.isCompleted && p.loadIndex > 0 : p.loadIndex > 0
                      );
                      const chartW = 540;
                      const chartH = 215;
                      const padL = 42;
                      const padR = 20;
                      const padT = 18;
                      const padB = 34;
                      const plotW = chartW - padL - padR;
                      const plotH = chartH - padT - padB;

                      const toX = (ext) => padL + (Math.min(100, Math.max(0, ext)) / 100) * plotW;
                      const toY = (rpe) => padT + plotH * (1 - (Math.min(20, Math.max(6, rpe)) - 6) / 14);

                      return (
                        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto">
                          {/* Zona Superior de Alerta de Fadiga Desproporcional */}
                          <polygon
                            points={`${padL},${padT} ${padL + plotW * 0.65},${padT} ${padL},${padT + plotH * 0.45}`}
                            fill="rgba(244, 63, 94, 0.12)"
                          />
                          <text x={padL + 8} y={padT + 14} fill="#fda4af" fontSize="9" fontWeight="bold">
                            ▲ ZONA ALERTA: FADIGA EXCEDENTE (PSE &gt; ESPERADO)
                          </text>

                          {/* Grelha Eixo Y (RPE Borg 6 a 20) */}
                          {[6, 10, 14, 17, 20].map((rpe) => {
                            const y = toY(rpe);
                            return (
                              <g key={rpe}>
                                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                                  RPE {rpe}
                                </text>
                              </g>
                            );
                          })}

                          {/* Grelha Eixo X (Carga Externa 0 a 100%) */}
                          {[0, 25, 50, 75, 100].map((ext) => {
                            const x = toX(ext);
                            return (
                              <text key={ext} x={x} y={padT + plotH + 18} textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                                {ext}% Vol
                              </text>
                            );
                          })}

                          {/* Diagonal de Acoplamento Fisiológico Ideal */}
                          <line
                            x1={toX(10)}
                            y1={toY(10)}
                            x2={toX(95)}
                            y2={toY(19)}
                            stroke="#34d399"
                            strokeWidth="1.5"
                            strokeDasharray="5 4"
                          />

                          {/* Pontos de Sessão */}
                          {pts.map((p) => {
                            const cx = toX(p.externalLoad);
                            const cy = toY(p.internalRPE);
                            const isSel = p.dayNum === selectedDayNum;
                            const fill = p.zoneStatus === 'OVERREACH_RISK'
                              ? '#f43f5e'
                              : p.zoneStatus === 'HIGH_LOAD'
                              ? '#facc15'
                              : '#34d399';
                            return (
                              <g
                                key={p.dayNum}
                                className="cursor-pointer"
                                onClick={() => setSelectedDayNum(p.dayNum)}
                              >
                                <circle
                                  cx={cx}
                                  cy={cy}
                                  r={isSel ? 6.5 : p.isCompleted ? 5 : 4}
                                  fill={fill}
                                  fillOpacity={p.isCompleted ? '0.95' : '0.65'}
                                  stroke={isSel ? '#ffffff' : p.isCompleted ? '#10b981' : '#020617'}
                                  strokeWidth={isSel ? 2 : 1.2}
                                />
                                <text x={cx} y={cy - 7} textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                                  D{p.dayNum}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      );
                    })()}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Acoplamento Ideal</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" /> Sobrecarga Alvo</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Alerta Fadiga</span>
                  </div>
                  <span className="font-mono text-slate-400">Registe o seu RPE na aba Treino</span>
                </div>
              </div>

              {/* GRÁFICO 6: GRÁFICO COMBINADO (BARRA VERTICAL + LINHA DE PRONTIDÃO/VFC) */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        3B • Gráfico Combinado (Barra + Linha)
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Volume de Treino (Barras) vs. Prontidão &amp; VFC Estimada (Linha)
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 self-start">
                      Prontidão D{selectedDayNum}: {analyticsData.currentDayPoint.readinessScore}%
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Cruza o volume diário (Barras Verticais) com a curva de recuperação autonómica / VFC estimada (Linha). Observe a supercompensação no Microciclo 4 até 05/12.
                  </p>

                  {/* SVG Combined Bar + Line Chart */}
                  <div className="mt-4 bg-slate-950/90 border border-slate-800/80 rounded-xl p-3">
                    {(() => {
                      const pts = analyticsData.evolutionSeries;
                      const chartW = 540;
                      const chartH = 215;
                      const padL = 38;
                      const padR = 38;
                      const padT = 18;
                      const padB = 34;
                      const plotW = chartW - padL - padR;
                      const plotH = chartH - padT - padB;
                      const slotW = plotW / pts.length;
                      const barW = Math.max(8, slotW * 0.62);

                      const readinessPoly = pts
                        .map((p, idx) => {
                          const cx = padL + idx * slotW + slotW / 2;
                          const cy = padT + plotH * (1 - p.readinessScore / 100);
                          return `${cx},${cy}`;
                        })
                        .join(' ');

                      return (
                        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto">
                          {[0, 25, 50, 75, 100].map((pct) => {
                            const y = padT + plotH * (1 - pct / 100);
                            return (
                              <g key={pct}>
                                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                                <text x={padL - 5} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">
                                  {Math.round(pct * 1.1)}m
                                </text>
                                <text x={chartW - padR + 5} y={y + 3} textAnchor="start" fill="#34d399" fontSize="9" fontFamily="monospace">
                                  {pct}%
                                </text>
                              </g>
                            );
                          })}

                          {/* Barras Verticais de Volume / Stress */}
                          {pts.map((p, idx) => {
                            const bh = Math.max(4, (p.externalLoad / 100) * plotH);
                            const bx = padL + idx * slotW + (slotW - barW) / 2;
                            const by = padT + plotH - bh;
                            const isSel = p.dayNum === selectedDayNum;
                            const barFill = p.category === 'RACE_DAY'
                              ? '#facc15'
                              : p.loadIndex >= 8
                              ? 'rgba(244, 63, 94, 0.65)'
                              : p.loadIndex >= 5
                              ? 'rgba(251, 191, 36, 0.55)'
                              : 'rgba(56, 189, 248, 0.45)';
                            return (
                              <g
                                key={p.dayNum}
                                className="cursor-pointer"
                                onClick={() => setSelectedDayNum(p.dayNum)}
                              >
                                <rect
                                  x={bx}
                                  y={by}
                                  width={barW}
                                  height={bh}
                                  rx="2"
                                  fill={barFill}
                                  stroke={isSel ? '#ffffff' : 'none'}
                                  strokeWidth="1.2"
                                />
                                {(idx % 4 === 0 || idx === 25) && (
                                  <text
                                    x={padL + idx * slotW + slotW / 2}
                                    y={padT + plotH + 16}
                                    textAnchor="middle"
                                    fill="#94a3b8"
                                    fontSize="9"
                                    fontFamily="monospace"
                                  >
                                    D{p.dayNum}
                                  </text>
                                )}
                              </g>
                            );
                          })}

                          {/* Linha Sobreposta de Prontidão / VFC (0% a 100%) */}
                          <polyline
                            fill="none"
                            stroke="#34d399"
                            strokeWidth="2.5"
                            points={readinessPoly}
                          />
                          {pts.map((p, idx) => {
                            const cx = padL + idx * slotW + slotW / 2;
                            const cy = padT + plotH * (1 - p.readinessScore / 100);
                            return (
                              <circle
                                key={`rd-${p.dayNum}`}
                                cx={cx}
                                cy={cy}
                                r={p.dayNum === selectedDayNum ? 4.5 : 2.5}
                                fill={p.readinessScore >= 80 ? '#34d399' : '#facc15'}
                                stroke="#020617"
                                strokeWidth="1"
                              />
                            );
                          })}
                        </svg>
                      );
                    })()}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-sm bg-rose-500/70 inline-block" />
                      Barras: Volume/Carga Externa Diária
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                      <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
                      Linha Verde: Prontidão &amp; VFC (Supercompensação D26: {analyticsData.evolutionSeries[25]?.readinessScore}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* AUDITORIA DE PARETO 80/20: MOTOR AERÓBICO vs. PISO DE FORÇA (US1) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-emerald-400 text-slate-950">
                      Pareto Frente 1 (Regra 80/20)
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase">
                      Auditoria do Motor Aeróbico (80%) vs. Piso de Força (20%)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    A corrida representa 50-60% do tempo total de prova e apresenta o menor desvio padrão na classificação final. Proteja os 80% de volume aeróbico/híbrido.
                  </p>
                </div>
                <div className="text-right font-mono text-xs bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 shrink-0">
                  <span className="text-slate-400 block text-[10px]">PROPORÇÃO REAL CONCLUÍDA</span>
                  <strong className="text-emerald-400 text-sm">{stats.actualAerobicRatioPct}% Aeróbico</strong>
                  <span className="text-slate-500"> / </span>
                  <strong className="text-amber-400 text-sm">{100 - stats.actualAerobicRatioPct}% Força</strong>
                </div>
              </div>

              {stats.imbalanceWarning && (
                <div className="bg-rose-950/30 border border-rose-500/60 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <strong className="text-rose-300 uppercase block font-black">
                      Alerta de Desequilíbrio de Pareto: Negligência do Motor Aeróbico Detetada!
                    </strong>
                    <p className="text-slate-200 leading-relaxed">
                      Apenas <strong>{stats.actualAerobicRatioPct}%</strong> das suas sessões ativas concluídas foram direcionadas ao motor aeróbico/corrida comprometida (meta: ~80%). Não sacrifique as rodagens de Zona 2 ou os intervalos de limiar em prol de treinar apenas força ou estações isoladas!
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-300 uppercase">Arquitetura Planejada (22 Sessões Ativas)</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {stats.plannedAerobicRatioPct}% / {100 - stats.plannedAerobicRatioPct}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${stats.plannedAerobicRatioPct}%` }}
                      title="Motor Aeróbico, Limiar, Ergômetros e Compromised Running (18 sessões)"
                    />
                    <div
                      className="h-full bg-amber-500"
                      style={{ width: `${100 - stats.plannedAerobicRatioPct}%` }}
                      title="Piso de Força Composta e Trenós (4 sessões: Dias 1, 8, 15, 21)"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>• Motor Aeróbico/Híbrido: {stats.plannedAerobicSessions} sessões</span>
                    <span>• Strength Floor: {stats.plannedStrengthSessions} sessões</span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-300 uppercase">Aderência Real do Atleta (Sessões &amp; sRPE)</span>
                    <span className="font-mono font-bold text-cyan-400">
                      {stats.completedAerobicSessions} Aeróbicas vs. {stats.completedStrengthSessions} Força
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                    <div
                      className="h-full bg-cyan-400 transition-all"
                      style={{ width: `${stats.actualAerobicRatioPct}%` }}
                    />
                    <div
                      className="h-full bg-amber-400 transition-all"
                      style={{ width: `${100 - stats.actualAerobicRatioPct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>• Carga Aeróbica: {stats.aerobicLoadUnits.toLocaleString()} UA</span>
                    <span>• Carga Força: {stats.strengthLoadUnits.toLocaleString()} UA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gráfico de Ondulação de Carga dos 26 Dias */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white uppercase">
                    Curva de Stress Fisiológico Diário ({headerDateRange})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Visualize a sobrecarga progressiva nos Microciclos 1-2 e o Tapering científico (-55% volume) até ao Simulado.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block"/> Alta Carga (8-10)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block"/> Moderada (5-7)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"/> Regenerativo (1-4)</span>
                </div>
              </div>

              <div className="h-52 flex items-end gap-1.5 sm:gap-2 pt-6 pb-2 px-1 overflow-x-auto border-b border-slate-800">
                {activeWorkoutDays.map((d) => {
                  const heightPct = d.loadIndex === 0 ? 6 : d.loadIndex * 10;
                  const barColor =
                    d.category === 'RACE_DAY'
                      ? 'bg-yellow-400'
                      : d.loadIndex >= 8
                      ? 'bg-rose-500'
                      : d.loadIndex >= 5
                      ? 'bg-amber-400'
                      : d.loadIndex > 0
                      ? 'bg-emerald-400'
                      : 'bg-slate-700';

                  return (
                    <div
                      key={d.dayNum}
                      onClick={() => { setSelectedDayNum(d.dayNum); setActiveTab('TODAY'); }}
                      className="flex-1 min-w-[26px] flex flex-col items-center group cursor-pointer"
                    >
                      <span className="text-[10px] font-mono text-slate-400 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.loadIndex}/10
                      </span>
                      <div className="w-full h-36 flex items-end bg-slate-950/60 rounded-t-lg p-0.5">
                        <div
                          className={`w-full rounded-t transition-all ${barColor} ${
                            completedDays[d.dayNum] ? 'ring-2 ring-white/60' : 'opacity-85 group-hover:opacity-100'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 mt-1.5">{d.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Monitorização de Prontidão & Prevenção de Overtraining */}
            <div className="bg-rose-950/20 border border-rose-800/50 rounded-2xl p-5 flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h4 className="text-sm font-black uppercase text-rose-300">
                  Protocolo de Monitorização de Prontidão e Ajuste de Carga (Pág. 26)
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Ao treinar 6 vezes por semana, a linha entre a supercompensação e o sobretreino funcional é ténue. Caso identifique qualquer um dos <strong>3 indicadores fisiológicos de alerta</strong> abaixo, converta imediatamente a sessão de Sexta-feira em recuperação ativa pura:
                </p>
                <ul className="text-xs text-rose-200 space-y-1 list-disc list-inside font-medium">
                  <li>Aumento da frequência cardíaca de repouso matinal em <strong>+5 a +10 bpm</strong> acima da sua linha de base;</li>
                  <li>Perturbações persistentes no padrão de sono noturno;</li>
                  <li>Dor muscular de início tardio (DOMS) persistente por mais de <strong>72 horas</strong> após os treinos de terça ou quinta-feira.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 4: MATRIZ DE CARGAS OFICIAIS & TÁTICA 05/12
        ========================================== */}
        {activeTab === 'STRATEGY' && (
          <div className="space-y-6">
            {/* Matriz Oficial de Cargas Regulamentares */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
              <h3 className="text-lg font-black text-white uppercase mb-1 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                Matriz de Cargas Oficiais HYROX Singles (Temporada 2026/27)
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Nota técnica: A divisão Women Pro utiliza exatamente as mesmas cargas externas da divisão Men Open, diferindo apenas na altura do alvo do Wall Ball (2,70m vs 3,00m).
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[11px]">
                      <th className="py-3 px-3">Estação Oficial</th>
                      <th className="py-3 px-3">Distância / Volume</th>
                      <th className="py-3 px-3">Women Open</th>
                      <th className="py-3 px-3">Men Open / Women Pro</th>
                      <th className="py-3 px-3">Men Pro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 font-mono">
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">1. SkiErg</td>
                      <td className="py-3 px-3">1.000 m</td>
                      <td className="py-3 px-3 text-slate-300" colSpan={3}>Resistência ar (Damper livre em todas as divisões)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">2. Sled Push</td>
                      <td className="py-3 px-3">50 m (4x 12,5m)</td>
                      <td className="py-3 px-3 text-amber-300">102 kg</td>
                      <td className="py-3 px-3 text-yellow-400 font-bold">152 kg</td>
                      <td className="py-3 px-3 text-rose-400 font-bold">202 kg (+50kg)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">3. Sled Pull</td>
                      <td className="py-3 px-3">50 m (4x 12,5m)</td>
                      <td className="py-3 px-3 text-amber-300">78 kg</td>
                      <td className="py-3 px-3 text-yellow-400 font-bold">103 kg</td>
                      <td className="py-3 px-3 text-rose-400 font-bold">153 kg (+50kg)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">4. Burpee Broad Jumps</td>
                      <td className="py-3 px-3">80 m</td>
                      <td className="py-3 px-3 text-slate-300" colSpan={3}>Peso Corporal</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">5. Rowing (Remo)</td>
                      <td className="py-3 px-3">1.000 m</td>
                      <td className="py-3 px-3 text-slate-300" colSpan={3}>Resistência ar (Damper livre)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">6. Farmer's Carry</td>
                      <td className="py-3 px-3">200 m</td>
                      <td className="py-3 px-3 text-amber-300">2x 16 kg</td>
                      <td className="py-3 px-3 text-yellow-400 font-bold">2x 24 kg</td>
                      <td className="py-3 px-3 text-rose-400 font-bold">2x 32 kg</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">7. Sandbag Lunges</td>
                      <td className="py-3 px-3">100 m</td>
                      <td className="py-3 px-3 text-amber-300">10 kg</td>
                      <td className="py-3 px-3 text-yellow-400 font-bold">20 kg</td>
                      <td className="py-3 px-3 text-rose-400 font-bold">30 kg</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-sans font-bold text-white">8. Wall Balls</td>
                      <td className="py-3 px-3">100 repetições</td>
                      <td className="py-3 px-3 text-amber-300">4 kg (2,70m)</td>
                      <td className="py-3 px-3 text-yellow-400 font-bold">6 kg (2,70m F / 3,00m M)</td>
                      <td className="py-3 px-3 text-rose-400 font-bold">9 kg (3,00m)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Estratégia de Pacing e Simulador Cirúrgico da Roxzone (US3) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-yellow-400 text-slate-950 inline-block mb-2">
                    Pacing de Corrida (8 x 1.000m)
                  </span>
                  <h4 className="text-base font-black uppercase text-yellow-400 mb-2">
                    A Regra do 1.º Quilómetro (Anti-Fade)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    O atleta típico sofre uma degradação de ritmo (<em>run fade</em>) de <strong>82 segundos</strong> entre a Corrida 1 e a Corrida 8 (~30% de perda de velocidade), com ponto de colapso na 5.ª corrida. Execute a <strong>Corrida 1 de 10 a 20 segundos mais lenta</strong> que o seu ritmo médio alvo ({calculateAdjustedPace(goalPace, 15)}/km) para poupar fosfocreatina e evitar acidose precoce.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center font-mono text-xs">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">KM 1 (CONSERVADOR)</span>
                    <strong className="text-emerald-400 text-sm">{calculateAdjustedPace(goalPace, 15)}/km</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">KM 2 A 7 (META GRP)</span>
                    <strong className="text-cyan-400 text-sm">{goalPace}/km</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">KM 8 (SPRINT FINAL)</span>
                    <strong className="text-rose-400 text-sm">{calculateAdjustedPace(goalPace, -5)}/km</strong>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-cyan-400 text-slate-950 inline-block mb-1">
                      Pareto Frente 3 • Ganho Marginal Gratuito
                    </span>
                    <h4 className="text-base font-black uppercase text-cyan-400">
                      Simulador Cirúrgico da Roxzone (16 Transições)
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Economia: {formatTimer(roxzoneSim.savedVsSlowSec)} (-{roxzoneSim.equivalentPaceGainSecPerKm}s/km eq.)
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Passará 16 vezes pela Roxzone. Os 10% mais rápidos gastam <strong>05:21</strong> contra <strong>11:25</strong> dos 10% mais lentos (mais de 6 minutos conquistados sem gastar energia metabólica extra na pista!).
                </p>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-3 text-xs">
                  <div className="flex justify-between items-center">
                    <label className="text-slate-300 font-semibold">
                      Seu Tempo Médio por Passagem na Roxzone (16x):
                    </label>
                    <span className="font-mono font-black text-sm text-cyan-400">
                      {roxzoneSim.secPerPassage}s / transição (Total: {formatTimer(roxzoneSim.totalRoxzoneSec)})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="60"
                    value={roxzoneSim.secPerPassage}
                    onChange={(e) => setRoxzoneTargetSec(parseInt(e.target.value, 10) || 22)}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>20s (Elite 05:20)</span>
                    <span>25s (Competitivo 06:40)</span>
                    <span>43s (Passivo 11:28)</span>
                  </div>
                </div>

                <div className="bg-cyan-950/25 border border-cyan-800/40 rounded-xl p-3 text-xs space-y-1">
                  <strong className="text-cyan-300 uppercase block font-black">
                    Checklist do Protocolo dos 3 Passos (Saída de Estação):
                  </strong>
                  <p className="text-slate-200">
                    <strong>1.</strong> Concluir a última rep e dar apenas <strong>3 passos caminhando</strong>; <strong>2.</strong> Realizar 1 inspiração nasal profunda + expiração bucal forçada (hidratar em movimento); <strong>3.</strong> Iniciar trote contínuo imediato.
                  </p>
                </div>
              </div>
            </div>

            {/* PLANEADOR INTERATIVO DE FRACIONAMENTO PREVENTIVO (PARETO FRENTE 4 - US4) */}
            <div className="bg-slate-900 border border-purple-500/40 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-purple-400 text-slate-950">
                      Pareto Frente 4 • Anti-Falha Concêntrica
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase">
                      Planejador de Fracionamento Preventivo (Sandbag Lunges &amp; Wall Balls)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Pequenas pausas controladas de 3 a 5 respirações antes da falha custam apenas segundos, mas evitam paradas forçadas de vários minutos nos quilómetros finais.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.values(FRACTIONATION_SCHEMES).map((scheme) => {
                  const isSelected = fractionationProfile === scheme.id;
                  return (
                    <button
                      key={scheme.id}
                      onClick={() => setFractionationProfile(scheme.id)}
                      className={`text-left rounded-xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                        isSelected
                          ? 'bg-purple-950/40 border-purple-400 ring-1 ring-purple-400/50 shadow-lg'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-black uppercase text-white">
                            {scheme.name}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                          )}
                        </div>
                        <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-3">
                          {scheme.badge}
                        </span>

                        <div className="space-y-2 text-xs">
                          <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                            <span className="text-[10px] uppercase text-rose-300 font-bold block">
                              Estação 8 • Wall Balls (100 reps):
                            </span>
                            <strong className="font-mono text-sm text-white block mt-0.5">
                              {scheme.wallBallsSets}
                            </strong>
                            <span className="text-[11px] text-slate-400 block mt-0.5">
                              Pausa: {scheme.wallBallsRestBreaths}
                            </span>
                          </div>

                          <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                            <span className="text-[10px] uppercase text-amber-300 font-bold block">
                              Estação 7 • Sandbag Lunges (100m):
                            </span>
                            <strong className="text-xs text-white block mt-0.5">
                              {scheme.lungesStrategy}
                            </strong>
                            <span className="text-[11px] text-slate-400 block mt-0.5">
                              Pausa: {scheme.lungesRestBreaths}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400">
                        {scheme.estimatedTimeSaved}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guia Biomecânico Estação a Estação */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
              <h3 className="text-base sm:text-lg font-black text-white uppercase mb-4">
                Tática Biomecânica e Fracionamento Preventivo Estação a Estação
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {OFFICIAL_STATIONS_STRATEGY.map((st) => (
                  <div key={st.order} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-black text-yellow-400">
                        Estação {st.order}: {st.name} ({st.volume})
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                        {st.role}
                      </span>
                    </div>
                    <p className="text-xs text-rose-300/90 mb-2">
                      <strong>Fator Limitante & Regras:</strong> {st.limitingFactor}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong>Execução Tática:</strong> {st.tactics}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 5: PERIODIZAÇÃO NUTRICIONAL E HIDRATAÇÃO
        ========================================== */}
        {activeTab === 'NUTRITION' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-black text-white uppercase flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-emerald-400" />
                    Calculadora de Periodização Nutricional ({activeTotalDays} Dias)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Alimente-se com a precisão energética de um corredor de fundo e recupere com o aporte proteico de um atleta de força.
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400">Seu Peso Corporal:</span>
                  <input
                    type="number"
                    value={athleteWeight}
                    onChange={(e) => setAthleteWeight(parseFloat(e.target.value) || 70)}
                    className="w-16 bg-slate-800 text-white font-mono font-bold text-center rounded px-2 py-1"
                  />
                  <span className="text-xs text-slate-400">kg</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold uppercase text-amber-400 block mb-1">
                    1. Dias de Compromised Running, Intervalos e Simulação
                  </span>
                  <div className="text-2xl font-mono font-black text-white mb-2">
                    {Math.round(athleteWeight * 5)}g a {Math.round(athleteWeight * 7)}g <span className="text-xs font-sans font-normal text-slate-400">Carboidratos/dia (5-7 g/kg)</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Proteína: <strong>{Math.round(athleteWeight * 1.6)}g a {Math.round(athleteWeight * 2.2)}g/dia</strong> (fracionada em 4 refeições de 25-40g). Lipídios: 20-30% das calorias totais.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold uppercase text-emerald-400 block mb-1">
                    2. Dias de Base Aeróbica (Zona 2) e Descanso
                  </span>
                  <div className="text-2xl font-mono font-black text-white mb-2">
                    {Math.round(athleteWeight * 4)}g a {Math.round(athleteWeight * 5)}g <span className="text-xs font-sans font-normal text-slate-400">Carboidratos/dia (4-5 g/kg)</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Proibido fazer restrição calórica! As cargas do HYROX são absolutas e um défice energético degrada a força nos trenós e a imunidade.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold uppercase text-cyan-400 block mb-1">
                    3. Janela Peri-Treino (Sessões &gt; 60 minutos)
                  </span>
                  <ul className="text-xs text-slate-300 space-y-1.5 mt-2">
                    <li>• <strong>Pré-Treino (2-3h antes):</strong> {Math.round(athleteWeight * 1.5)}g a {Math.round(athleteWeight * 2)}g carbo baixo/médio IG (aveia, banana, mel).</li>
                    <li>• <strong>Intra-Treino (Sábados):</strong> 30g a 45g/hora (1 a 2 géis isotônicos + sódio/potássio).</li>
                    <li>• <strong>Pós-Treino (&lt;45 min):</strong> 30g Whey + {Math.round(athleteWeight * 1.0)}g carboidratos rápidos.</li>
                  </ul>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold uppercase text-yellow-400 block mb-1">
                    4. Últimas 48h (03/12 e 04/12) & Dia do Simulado (05/12)
                  </span>
                  <ul className="text-xs text-slate-300 space-y-1.5 mt-2">
                    <li>• <strong>Carb-Loading (03 e 04/12):</strong> {Math.round(athleteWeight * 6)}g a {Math.round(athleteWeight * 8)}g/dia (6-8 g/kg) de arroz branco, massa e fruta, cortando fibras insolúveis (brócolis, leguminosas) e gorduras.</li>
                    <li>• <strong>Refeição Pré-Prova (2,5 a 3h antes):</strong> {Math.round(athleteWeight * 1.5)}g de fácil digestão (pão branco/aveia com mel).</li>
                    <li>• <strong>Durante o Simulado:</strong> 1 gel energético aos 35-40 min (transição para o Rowing).</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 6: BANCO DE DADOS DE ALUNOS & ATLETAS + COMPARADOR LADO A LADO (FEATURE 006)
        ========================================== */}
        {activeTab === 'DATABASE' && (() => {
          const recA = athletesDatabase.find((r) => r.id === compareIdA) || athletesDatabase[0];
          const recB = athletesDatabase.find((r) => r.id === compareIdB) || athletesDatabase[1] || athletesDatabase[0];
          const metricsA = computeRecordSummaryMetrics(recA);
          const metricsB = computeRecordSummaryMetrics(recB);
          const zonesA = (recA && recA.runningZonesKmh) || buildDefaultRunningZonesKmh(recA ? recA.goalPace : '04:45');
          const zonesB = (recB && recB.runningZonesKmh) || buildDefaultRunningZonesKmh(recB ? recB.goalPace : '04:45');
          const rmsA = (recA && recA.oneRMs) || {};
          const rmsB = (recB && recB.oneRMs) || {};
          const weightA = Math.max(35, parseFloat(recA && recA.athleteWeight) || 75);
          const weightB = Math.max(35, parseFloat(recB && recB.athleteWeight) || 75);

          // Geometria do Gráfico de Radar Duplo Sobreposto (5 Capacidades)
          const rCx = 160;
          const rCy = 150;
          const rMax = 96;
          const radarAxesMeta = [
            { id: 'strength', label: 'Força (1RM)', scoreA: metricsA.radar.strength, scoreB: metricsB.radar.strength },
            { id: 'endurance', label: 'Resistência', scoreA: metricsA.radar.endurance, scoreB: metricsB.radar.endurance },
            { id: 'mobility', label: 'Mobilidade', scoreA: metricsA.radar.mobility, scoreB: metricsB.radar.mobility },
            { id: 'power', label: 'Potência', scoreA: metricsA.radar.power, scoreB: metricsB.radar.power },
            { id: 'speed', label: 'Velocidade', scoreA: metricsA.radar.speed, scoreB: metricsB.radar.speed }
          ];
          const buildPolyPoints = (key) => {
            return radarAxesMeta
              .map((ax, idx) => {
                const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                const val = Math.max(10, Math.min(100, Number(ax[key]) || 50));
                const r = (val / 100) * rMax;
                return `${(rCx + r * Math.cos(angle)).toFixed(1)},${(rCy + r * Math.sin(angle)).toFixed(1)}`;
              })
              .join(' ');
          };

          return (
            <div className="space-y-6">
              {/* BANNER DE CONFIRMAÇÃO DO BANCO DE DADOS */}
              {dbBannerMsg && (
                <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-xl p-3.5 flex items-center justify-between text-xs text-emerald-200 font-bold shadow-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{dbBannerMsg}</span>
                  </div>
                  <button
                    onClick={() => setDbBannerMsg('')}
                    className="text-emerald-300 hover:text-white px-2 py-0.5 rounded bg-emerald-950/60"
                  >
                    Fechar
                  </button>
                </div>
              )}

              {/* SECÇÃO 1: FICHA DO ALUNO/ATLETA ATIVO + GUARDAR SNAPSHOT + CADASTRAR NOVO ALUNO */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Ficha do Perfil Ativo e Snapshot */}
                <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Database className="w-5 h-5 text-purple-400" />
                        <h3 className="text-base sm:text-lg font-black text-white uppercase">
                          Aluno / Atleta Ativo (Auto-Save Ativo)
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Todas as alterações de Zonas de Corrida (km/h), 1RMs, Peso e Treinos Confirmados ficam guardadas automaticamente neste registro.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 self-start">
                      ● Guardado no Banco ({athletesDatabase.length} registros)
                    </span>
                  </div>

                  {activeAthleteRecord.recordType === 'SNAPSHOT' && (
                    <div className="bg-purple-500/15 border border-purple-500/40 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <span className="text-purple-200 font-bold">
                        Modo Visualização de Snapshot Histórico: o Auto-Save está pausado para não alterar esta fotografia.
                      </span>
                      <button
                        onClick={() => handleSelectActiveAthlete(athletesDatabase.find((a) => a.recordType !== 'SNAPSHOT')?.id || 'atleta-principal')}
                        className="px-3 py-1 rounded-lg bg-purple-500 hover:bg-purple-400 text-slate-950 font-black shrink-0"
                      >
                        Voltar ao Perfil Editável
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                        Nome do Aluno / Atleta Ativo
                      </label>
                      <input
                        type="text"
                        value={activeAthleteRecord.name || ''}
                        onChange={(e) => handleUpdateActiveAthleteMeta('name', e.target.value)}
                        className="w-full bg-slate-950 text-white font-bold text-sm rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-purple-400"
                        placeholder="Ex: João Silva - Aluno HYROX"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                        Categoria / Turma / Objetivo
                      </label>
                      <input
                        type="text"
                        value={activeAthleteRecord.roleOrCategory || ''}
                        onChange={(e) => handleUpdateActiveAthleteMeta('roleOrCategory', e.target.value)}
                        className="w-full bg-slate-950 text-slate-200 font-semibold text-sm rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-purple-400"
                        placeholder="Ex: Aluno Personal • Sub-70 min"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                      Observações Técnicas do Treinador / Histórico Clínico e Físico
                    </label>
                    <input
                      type="text"
                      value={activeAthleteRecord.coachNotes || ''}
                      onChange={(e) => handleUpdateActiveAthleteMeta('coachNotes', e.target.value)}
                      className="w-full bg-slate-950 text-slate-300 text-xs rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-purple-400"
                      placeholder="Anote pontos fortes, limitações articulares, meta de pace ou evolução..."
                    />
                  </div>

                  {/* Guardar Fotografia Temporal (Snapshot Antes vs Depois) */}
                  <div className="bg-slate-950/90 border border-purple-500/30 rounded-xl p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase text-purple-300 flex items-center gap-1.5">
                        <Copy className="w-4 h-4 text-purple-400" />
                        Guardar Fotografia Histórica (Snapshot para Comparar Antes vs. Depois)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Congele uma cópia exata do estado atual deste aluno (ex: <em>&quot;Avaliação Inicial Semana 1&quot;</em>) para comparar a evolução futura dele próprio lado a lado.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={snapshotCustomLabel}
                        onChange={(e) => setSnapshotCustomLabel(e.target.value)}
                        placeholder={`Ex: Avaliação Semana 1 - Dia ${selectedDayNum}`}
                        className="flex-1 bg-slate-900 text-white text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:border-purple-400"
                      />
                      <button
                        onClick={handleSaveHistoricalSnapshot}
                        className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-slate-950 font-black text-xs uppercase tracking-wide transition-all shrink-0 flex items-center justify-center gap-1.5 shadow-lg shadow-purple-500/20"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Guardar Snapshot Histórico
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cadastrar Novo Aluno / Atleta no Banco de Dados */}
                <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3.5">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-base sm:text-lg font-black text-white uppercase flex items-center gap-2">
                      <Plus className="w-5 h-5 text-yellow-400" />
                      Cadastrar Novo Aluno / Atleta
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Crie uma ficha individualizada para cada aluno ou colega de equipa e alterne entre eles com 1 clique.
                    </p>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div>
                      <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                        Nome Completo / Identificação *
                      </label>
                      <input
                        type="text"
                        value={newAthleteName}
                        onChange={(e) => setNewAthleteName(e.target.value)}
                        placeholder="Ex: Maria Oliveira (Women Open)"
                        className="w-full bg-slate-950 text-white font-bold rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-yellow-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                          Divisão Oficial
                        </label>
                        <select
                          value={newAthleteDivision}
                          onChange={(e) => setNewAthleteDivision(e.target.value)}
                          className="w-full bg-slate-950 text-white font-semibold rounded-xl px-2.5 py-2 border border-slate-700 focus:outline-none focus:border-yellow-400"
                        >
                          {Object.values(DIVISIONS).map((d) => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                          Categoria / Grupo
                        </label>
                        <input
                          type="text"
                          value={newAthleteRole}
                          onChange={(e) => setNewAthleteRole(e.target.value)}
                          placeholder="Aluno HYROX"
                          className="w-full bg-slate-950 text-slate-200 rounded-xl px-2.5 py-2 border border-slate-700 focus:outline-none focus:border-yellow-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                          Peso Corporal (kg)
                        </label>
                        <input
                          type="number"
                          min="35"
                          max="200"
                          value={newAthleteWeight}
                          onChange={(e) => setNewAthleteWeight(parseFloat(e.target.value) || 70)}
                          className="w-full bg-slate-950 text-emerald-400 font-mono font-bold rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] uppercase font-bold text-slate-400 block mb-1">
                          Pace GRP Z3 (min/km)
                        </label>
                        <input
                          type="text"
                          value={newAthletePace}
                          onChange={(e) => setNewAthletePace(e.target.value)}
                          placeholder="04:45"
                          className="w-full bg-slate-950 text-cyan-400 font-mono font-bold rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-slate-950 px-3 py-2 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-300">Modo de Inicialização da Planilha:</span>
                      <button
                        type="button"
                        onClick={() => setNewAthleteStartClean(!newAthleteStartClean)}
                        className={`px-2.5 py-1 rounded-lg font-bold text-[11px] border ${
                          newAthleteStartClean
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {newAthleteStartClean ? `Ficha Limpa (0/${activeTotalDays} dias)` : 'Clonar Cargas Atuais'}
                      </button>
                    </div>

                    <button
                      onClick={handleCreateNewAthlete}
                      className="w-full py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black uppercase tracking-wide text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-yellow-400/20"
                    >
                      <Plus className="w-4 h-4" />
                      Salvar Novo Aluno / Atleta no Banco de Dados
                    </button>
                  </div>
                </div>
              </div>

              {/* SECÇÃO 2: LISTA COMPLETA DE ALUNOS, ATLETAS E SNAPSHOTS GUARDADOS */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase flex items-center gap-2">
                      <Users className="w-5 h-5 text-cyan-400" />
                      Registros Guardados no Banco de Dados ({athletesDatabase.length})
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Selecione qualquer aluno/atleta para abrir a periodização dele ou defina-o como <strong>Perfil A</strong> / <strong>Perfil B</strong> para comparar lado a lado.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => pushToCloudFirestore()}
                      disabled={syncStatus === 'SYNCING'}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-60 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Cloud className="w-3.5 h-3.5" />
                      {syncStatus === 'SYNCING' ? 'Enviando...' : 'Guardar Todo o Banco na Nuvem (Firestore)'}
                    </button>
                    <button
                      type="button"
                      onClick={handleExportBackupJson}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      Exportar Banco (.JSON)
                    </button>
                    <button
                      type="button"
                      onClick={handleShareMobileSyncLink}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-all"
                      title="Gera link direto que abre exatamente este mesmo atleta e banco sincronizado no celular"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      Abrir Mesmo Atleta no Celular (Link)
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Upload className="w-3.5 h-3.5 text-yellow-400" />
                      Importar (.JSON)
                    </button>
                  </div>
                </div>

                {/* Feedback Inline Visível Diretamente na Tabela do Banco de Dados */}
                {dbBannerMsg && (
                  <div className={`rounded-xl p-3 flex items-center justify-between text-xs font-bold border ${
                    syncStatus === 'ERROR' && dbBannerMsg.includes('Falha')
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                      : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                  }`}>
                    <span>{dbBannerMsg}</span>
                    <button
                      type="button"
                      onClick={() => setDbBannerMsg('')}
                      className="text-slate-300 hover:text-white px-2 py-0.5 rounded bg-slate-950/60 ml-2 shrink-0"
                    >
                      Fechar
                    </button>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-[11px] uppercase text-slate-400 bg-slate-950/60">
                        <th className="py-2.5 px-3">Aluno / Atleta / Snapshot</th>
                        <th className="py-2.5 px-2">Divisão &amp; Peso</th>
                        <th className="py-2.5 px-2">Z3 GRP (Pace / km/h)</th>
                        <th className="py-2.5 px-2">Progresso &amp; Distância</th>
                        <th className="py-2.5 px-2">Força Média 1RM</th>
                        <th className="py-2.5 px-2">Score 5D</th>
                        <th className="py-2.5 px-3 text-right">Ações &amp; Comparação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {athletesDatabase.map((rec) => {
                        const m = computeRecordSummaryMetrics(rec);
                        const isCurrent = rec.id === activeAthleteId;
                        const isCompA = rec.id === compareIdA;
                        const isCompB = rec.id === compareIdB;
                        return (
                          <tr
                            key={rec.id}
                            className={`transition-colors ${
                              isCurrent ? 'bg-purple-500/10' : 'hover:bg-slate-800/40'
                            }`}
                          >
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2">
                                <span className="font-black text-white text-sm">{rec.name}</span>
                                {isCurrent && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                                    ATIVO
                                  </span>
                                )}
                                {rec.recordType === 'SNAPSHOT' && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold">
                                    SNAPSHOT
                                  </span>
                                )}
                                {rec.recordType === 'BENCHMARK' && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                                    REFERÊNCIA
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-400 block">{rec.roleOrCategory || 'Atleta HYROX'}</span>
                            </td>
                            <td className="py-3 px-2 font-mono">
                              <span className="text-slate-200 font-bold block">{DIVISIONS[rec.divisionKey]?.name || rec.divisionKey}</span>
                              <span className="text-emerald-400 text-[11px]">{rec.athleteWeight} kg</span>
                            </td>
                            <td className="py-3 px-2 font-mono">
                              <span className="text-cyan-400 font-bold">{rec.goalPace}/km</span>
                              <span className="text-yellow-400 block text-[11px]">{m.grpSpeedKmh} km/h</span>
                            </td>
                            <td className="py-3 px-2 font-mono">
                              <span className="text-white font-bold">{m.doneCount}/{m.totalDays || activeTotalDays} dias ({m.progressPct}%)</span>
                              <span className="text-slate-400 block text-[11px]">{m.confirmedDistanceKm} km • {m.loggedLoadUnits} UA</span>
                            </td>
                            <td className="py-3 px-2 font-mono">
                              <span className="text-amber-300 font-bold">{m.avg1RMKg} kg (média)</span>
                              <span className="text-slate-400 block text-[11px]">BS: {m.relativeBackSquat}x peso</span>
                            </td>
                            <td className="py-3 px-2 font-mono">
                              <span className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-yellow-400 font-black">
                                {m.radar.overall}/100
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <div className="flex flex-wrap items-center justify-end gap-1.5">
                                {!isCurrent && (
                                  <button
                                    onClick={() => handleSelectActiveAthlete(rec.id)}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-[11px]"
                                  >
                                    Abrir Ficha
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCompareIdA(rec.id);
                                    setDbBannerMsg(`Perfil A da comparação definido para: "${rec.name}". Veja o comparador abaixo.`);
                                    setTimeout(() => setDbBannerMsg(''), 4000);
                                  }}
                                  className={`px-2 py-1 rounded-lg font-bold text-[11px] border ${
                                    isCompA
                                      ? 'bg-yellow-400 text-slate-950 border-yellow-300'
                                      : 'bg-slate-800 text-yellow-300 border-slate-700 hover:border-yellow-400/50'
                                  }`}
                                >
                                  Perfil A
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCompareIdB(rec.id);
                                    setDbBannerMsg(`Perfil B da comparação definido para: "${rec.name}". Veja o comparador abaixo.`);
                                    setTimeout(() => setDbBannerMsg(''), 4000);
                                  }}
                                  className={`px-2 py-1 rounded-lg font-bold text-[11px] border ${
                                    isCompB
                                      ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                                      : 'bg-slate-800 text-cyan-300 border-slate-700 hover:border-cyan-400/50'
                                  }`}
                                >
                                  Perfil B
                                </button>
                                {athletesDatabase.length > 1 && (
                                  <button
                                    onClick={() => handleDeleteAthleteRecord(rec.id)}
                                    className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30"
                                    title="Remover registro do Banco de Dados"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECÇÃO 3: COMPARADOR MULTIDIMENSIONAL LADO A LADO (PERFIL A vs PERFIL B) */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-yellow-400/15 text-yellow-300 border border-yellow-400/30">
                      Comparador Analítico de Performance (Aluno A vs. Aluno B / Antes vs. Depois)
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white uppercase mt-1.5">
                      Comparação Direta de Atletas, Zonas de Corrida (km/h) &amp; Força (1RM)
                    </h3>
                  </div>

                  {/* Seletores Diretos de Perfil A e Perfil B */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-yellow-400 shrink-0" />
                      <span className="text-yellow-400 font-black uppercase">Perfil A:</span>
                      <select
                        value={recA ? recA.id : ''}
                        onChange={(e) => setCompareIdA(e.target.value)}
                        className="bg-slate-900 text-white font-bold rounded-lg px-2.5 py-1.5 border border-yellow-400/40"
                      >
                        {athletesDatabase.map((r) => (
                          <option key={r.id} value={r.id}>{r.name}</option>
                        ))}
                      </select>
                    </div>

                    <span className="text-slate-500 font-black text-center">VS</span>

                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-cyan-400 shrink-0" />
                      <span className="text-cyan-400 font-black uppercase">Perfil B:</span>
                      <select
                        value={recB ? recB.id : ''}
                        onChange={(e) => setCompareIdB(e.target.value)}
                        className="bg-slate-900 text-white font-bold rounded-lg px-2.5 py-1.5 border border-cyan-400/40"
                      >
                        {athletesDatabase.map((r) => (
                          <option key={r.id} value={r.id}>{r.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* GRELHA SUPERIOR: RADAR DUPLO SOBREPOSTO + KPIS COMPARATIVOS GERAIS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Radar SVG Sobreposto (Perfil A em Amarelo vs Perfil B em Ciano) */}
                  <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col items-center">
                    <span className="text-xs font-black uppercase text-slate-300 mb-2">
                      Radar Sobreposto (5 Capacidades Físicas)
                    </span>
                    <svg viewBox="0 0 320 300" className="w-full max-w-[310px] h-auto overflow-visible">
                      {[25, 50, 75, 100].map((lvl) => {
                        const pts = [0, 1, 2, 3, 4]
                          .map((idx) => {
                            const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                            const r = (lvl / 100) * rMax;
                            return `${(rCx + r * Math.cos(angle)).toFixed(1)},${(rCy + r * Math.sin(angle)).toFixed(1)}`;
                          })
                          .join(' ');
                        return (
                          <polygon
                            key={lvl}
                            points={pts}
                            fill="none"
                            stroke="#1e293b"
                            strokeWidth="1"
                            strokeDasharray={lvl === 100 ? 'none' : '3 3'}
                          />
                        );
                      })}
                      {radarAxesMeta.map((ax, idx) => {
                        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                        const x2 = rCx + rMax * Math.cos(angle);
                        const y2 = rCy + rMax * Math.sin(angle);
                        const lx = rCx + (rMax + 26) * Math.cos(angle);
                        const ly = rCy + (rMax + 20) * Math.sin(angle);
                        return (
                          <g key={ax.id}>
                            <line x1={rCx} y1={rCy} x2={x2} y2={y2} stroke="#334155" strokeWidth="1" />
                            <text
                              x={lx}
                              y={ly}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="fill-slate-300 text-[10px] font-bold"
                            >
                              {ax.label}
                            </text>
                          </g>
                        );
                      })}
                      {/* Polígono B (Ciano) */}
                      <polygon
                        points={buildPolyPoints('scoreB')}
                        fill="rgba(34, 211, 238, 0.18)"
                        stroke="#22d3ee"
                        strokeWidth="2.5"
                      />
                      {/* Polígono A (Amarelo) */}
                      <polygon
                        points={buildPolyPoints('scoreA')}
                        fill="rgba(250, 204, 21, 0.22)"
                        stroke="#facc15"
                        strokeWidth="2.5"
                      />
                    </svg>
                    <div className="flex flex-wrap items-center justify-center gap-4 text-xs mt-2">
                      <span className="flex items-center gap-1.5 text-yellow-300 font-bold">
                        <span className="w-3 h-3 rounded-sm bg-yellow-400 inline-block" />
                        {recA ? recA.name : 'Perfil A'} ({metricsA.radar.overall} pts)
                      </span>
                      <span className="flex items-center gap-1.5 text-cyan-300 font-bold">
                        <span className="w-3 h-3 rounded-sm bg-cyan-400 inline-block" />
                        {recB ? recB.name : 'Perfil B'} ({metricsB.radar.overall} pts)
                      </span>
                    </div>
                  </div>

                  {/* Tabela dos 5 Pilares + Indicadores Globais de Volume e Ritmo */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                        <span className="text-[10px] uppercase text-slate-400 font-bold block">Velocidade GRP (Z3)</span>
                        <div className="flex items-baseline justify-between mt-1 font-mono">
                          <span className="text-sm font-black text-yellow-400">{metricsA.grpSpeedKmh} km/h ({metricsA.grpPaceStr})</span>
                          <span className="text-xs text-slate-500">vs</span>
                          <span className="text-sm font-black text-cyan-400">{metricsB.grpSpeedKmh} km/h ({metricsB.grpPaceStr})</span>
                        </div>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                        <span className="text-[10px] uppercase text-slate-400 font-bold block">Distância Real Confirmada</span>
                        <div className="flex items-baseline justify-between mt-1 font-mono">
                          <span className="text-sm font-black text-yellow-400">{metricsA.confirmedDistanceKm} km ({metricsA.doneCount}d)</span>
                          <span className="text-xs text-slate-500">vs</span>
                          <span className="text-sm font-black text-cyan-400">{metricsB.confirmedDistanceKm} km ({metricsB.doneCount}d)</span>
                        </div>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                        <span className="text-[10px] uppercase text-slate-400 font-bold block">Carga Interna Confirmada</span>
                        <div className="flex items-baseline justify-between mt-1 font-mono">
                          <span className="text-sm font-black text-yellow-400">{metricsA.loggedLoadUnits} UA</span>
                          <span className="text-xs text-slate-500">vs</span>
                          <span className="text-sm font-black text-cyan-400">{metricsB.loggedLoadUnits} UA</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                      <span className="text-xs font-black uppercase text-white block">
                        Diferencial nas 5 Capacidades Multidimensionais (Perfil A vs. Perfil B)
                      </span>
                      {radarAxesMeta.map((ax) => {
                        const diff = ax.scoreA - ax.scoreB;
                        return (
                          <div key={ax.id} className="grid grid-cols-12 items-center gap-2 text-xs">
                            <span className="col-span-4 font-bold text-slate-300">{ax.label}</span>
                            <div className="col-span-5 flex items-center gap-1.5">
                              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden flex">
                                <div className="bg-yellow-400 h-full" style={{ width: `${ax.scoreA}%` }} />
                              </div>
                              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden flex">
                                <div className="bg-cyan-400 h-full" style={{ width: `${ax.scoreB}%` }} />
                              </div>
                            </div>
                            <div className="col-span-3 text-right font-mono text-[11px]">
                              <span className="text-yellow-400 font-bold">{ax.scoreA}</span>
                              <span className="text-slate-500"> / </span>
                              <span className="text-cyan-400 font-bold">{ax.scoreB}</span>
                              <span className={`ml-1.5 font-black ${diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                                ({diff > 0 ? `+${diff}` : diff})
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* GRELHA INFERIOR: COMPARATIVO DE ZONAS DE CORRIDA (Z1-Z5) + COMPARATIVO DE FORÇA 1RM (9 EXERCÍCIOS) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Comparativo das 5 Zonas de Corrida (km/h e min/km) */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <h4 className="text-xs sm:text-sm font-black uppercase text-cyan-300 flex items-center gap-2">
                      <Timer className="w-4 h-4 text-cyan-400" />
                      Comparação das Zonas de Corrida Z1 a Z5 (km/h &amp; Pace)
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                            <th className="py-2 px-2">Zona Fisiológica</th>
                            <th className="py-2 px-2 text-yellow-400">Perfil A (km/h • /km)</th>
                            <th className="py-2 px-2 text-cyan-400">Perfil B (km/h • /km)</th>
                            <th className="py-2 px-2 text-right">Delta (Δ km/h)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-mono">
                          {Object.values(RUNNING_ZONES_META).map((z) => {
                            const spdA = Number(zonesA[z.id]) || 11.0;
                            const spdB = Number(zonesB[z.id]) || 11.0;
                            const deltaSpd = Math.round((spdA - spdB) * 10) / 10;
                            return (
                              <tr key={z.id}>
                                <td className="py-2 px-2 font-sans">
                                  <span className="font-bold text-white">{z.id}</span>
                                  <span className="text-[10px] text-slate-400 block">{z.shortLabel}</span>
                                </td>
                                <td className="py-2 px-2 text-yellow-300 font-bold">
                                  {spdA.toFixed(1)} km/h <span className="text-slate-400 font-normal">({kmhToPaceStr(spdA)})</span>
                                </td>
                                <td className="py-2 px-2 text-cyan-300 font-bold">
                                  {spdB.toFixed(1)} km/h <span className="text-slate-400 font-normal">({kmhToPaceStr(spdB)})</span>
                                </td>
                                <td className={`py-2 px-2 text-right font-black ${
                                  deltaSpd > 0 ? 'text-emerald-400' : deltaSpd < 0 ? 'text-rose-400' : 'text-slate-400'
                                }`}>
                                  {deltaSpd > 0 ? `+${deltaSpd.toFixed(1)}` : deltaSpd.toFixed(1)} km/h
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Comparativo de Força Máxima 1RM (kg absolutos e Força Relativa kg/kg) */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <h4 className="text-xs sm:text-sm font-black uppercase text-amber-300 flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-amber-400" />
                      Comparação de Força 1RM (Carga Absoluta &amp; Relativa ao Peso)
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                            <th className="py-2 px-2">Exercício Base</th>
                            <th className="py-2 px-2 text-yellow-400">Perfil A (1RM)</th>
                            <th className="py-2 px-2 text-cyan-400">Perfil B (1RM)</th>
                            <th className="py-2 px-2 text-right">Diferença (Δ kg)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-mono">
                          {Object.values(STRENGTH_EXERCISES).map((ex) => {
                            const valA = Number(rmsA[ex.id]) || ex.default1RM;
                            const valB = Number(rmsB[ex.id]) || ex.default1RM;
                            const diffKg = Math.round((valA - valB) * 10) / 10;
                            const relA = (valA / weightA).toFixed(2);
                            const relB = (valB / weightB).toFixed(2);
                            return (
                              <tr key={ex.id}>
                                <td className="py-1.5 px-2 font-sans font-semibold text-slate-200">
                                  {ex.name}
                                </td>
                                <td className="py-1.5 px-2 text-yellow-300 font-bold">
                                  {valA} kg <span className="text-[10px] text-slate-400 font-normal">({relA}x)</span>
                                </td>
                                <td className="py-1.5 px-2 text-cyan-300 font-bold">
                                  {valB} kg <span className="text-[10px] text-slate-400 font-normal">({relB}x)</span>
                                </td>
                                <td className={`py-1.5 px-2 text-right font-black ${
                                  diffKg > 0 ? 'text-emerald-400' : diffKg < 0 ? 'text-rose-400' : 'text-slate-400'
                                }`}>
                                  {diffKg > 0 ? `+${diffKg}` : diffKg} kg
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECÇÃO 4: PAINEL DE CONTROLE DE ACESSO DO ADMINISTRADOR (APROVAÇÃO DE LOGIN • WHATSAPP (11) 94715-2652 & E-MAIL) */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-emerald-400 text-slate-950">
                        Segurança &amp; Governança de Login
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800">
                        WhatsApp/SMS Alvo: (11) 94715-2652
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-white uppercase flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      Painel de Aprovação de Acesso do Administrador
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Configure o E-mail e o WhatsApp/SMS <strong>(11) 94715-2652</strong> para aprovar ou negar tentativas de entrada com 1 clique.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={fetchAdminApprovalAudit}
                      disabled={adminPanelStatus === 'LOADING'}
                      className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-bold text-xs flex items-center gap-1.5 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${adminPanelStatus === 'LOADING' ? 'animate-spin' : ''}`} />
                      Sincronizar Solicitações &amp; Auditoria
                    </button>
                  </div>
                </div>

                {adminPanelMsg && (
                  <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-3 text-xs text-cyan-200 font-semibold">
                    {adminPanelMsg}
                  </div>
                )}

                {/* Configuração de Canais de Notificação */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                  <div>
                    <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">E-mail do Administrador</label>
                    <input
                      type="email"
                      value={adminAccessConfig.adminEmail}
                      onChange={(e) => setAdminAccessConfig((p) => ({ ...p, adminEmail: e.target.value }))}
                      className="w-full bg-slate-900 text-white font-semibold rounded-lg px-3 py-2 border border-slate-700 focus:border-emerald-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">WhatsApp / SMS (E.164)</label>
                    <input
                      type="text"
                      value={adminAccessConfig.adminPhoneE164}
                      onChange={(e) => setAdminAccessConfig((p) => ({ ...p, adminPhoneE164: e.target.value }))}
                      className="w-full bg-slate-900 text-emerald-300 font-mono font-bold rounded-lg px-3 py-2 border border-slate-700 focus:border-emerald-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1">Janela Sessão Confiável (Dias)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={adminAccessConfig.defaultTrustDays}
                        onChange={(e) => setAdminAccessConfig((p) => ({ ...p, defaultTrustDays: parseInt(e.target.value, 10) || 0 }))}
                        className="w-20 bg-slate-900 text-yellow-400 font-mono font-black rounded-lg px-3 py-2 border border-slate-700 focus:border-yellow-400 outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSaveAdminApprovalConfig}
                        className="flex-1 py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all"
                      >
                        Salvar Canais
                      </button>
                    </div>
                  </div>
                </div>

                {/* Lista de Solicitações Recentes & Decisão In-App */}
                {adminAuditLogs.length > 0 ? (
                  <div className="overflow-x-auto bg-slate-950 border border-slate-800 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                          <th className="py-2.5 px-3">Código</th>
                          <th className="py-2.5 px-3">Atleta / E-mail</th>
                          <th className="py-2.5 px-3">Dispositivo &amp; Horário</th>
                          <th className="py-2.5 px-3">Estado</th>
                          <th className="py-2.5 px-3 text-right">Ações do Administrador</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {adminAuditLogs.map((reqItem) => (
                          <tr key={reqItem.requestId} className="hover:bg-slate-900/50">
                            <td className="py-2.5 px-3 font-mono font-black text-yellow-400">{reqItem.shortCode}</td>
                            <td className="py-2.5 px-3">
                              <span className="font-bold text-white block">{reqItem.displayName}</span>
                              <span className="text-[11px] text-slate-400">{reqItem.email}</span>
                            </td>
                            <td className="py-2.5 px-3 text-[11px] text-slate-300">
                              <span className="block">{reqItem.deviceSummary}</span>
                              <span className="font-mono text-slate-500">{reqItem.createdAtBr || reqItem.createdAt}</span>
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                                reqItem.status === 'APPROVED'
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : reqItem.status === 'PENDING_APPROVAL'
                                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              }`}>
                                {reqItem.status}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              {reqItem.status === 'PENDING_APPROVAL' ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleAdminDecideRequest(reqItem.requestId, 'APPROVE')}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px]"
                                  >
                                    Aprovar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleAdminDecideRequest(reqItem.requestId, 'DENY')}
                                    className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 border border-rose-500/40 font-bold text-[11px]"
                                  >
                                    Negar
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[11px] text-slate-500 font-mono">Encerrado</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                    Clique em <strong>Sincronizar Solicitações &amp; Auditoria</strong> para visualizar pedidos de login pendentes, histórico de decisões e dispositivos confiáveis ativos (<code>{adminTrustedSessions.length}</code> dispositivo(s)).
                  </p>
                )}

                {adminTrustedSessions.length > 0 && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                    <span className="text-xs font-black uppercase text-slate-300 block">Sessões Confiáveis Ativas ({adminTrustedSessions.length})</span>
                    <div className="space-y-1.5">
                      {adminTrustedSessions.map((ts) => (
                        <div key={ts.sessionId} className="flex items-center justify-between gap-2 text-xs bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                          <div>
                            <strong className="text-white">{ts.email}</strong>
                            <span className="text-slate-400 ml-2">({ts.deviceSummary})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAdminRevokeTrustedSession(ts.sessionId)}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 border border-rose-500/40 font-bold text-[11px] flex items-center gap-1"
                          >
                            <Ban className="w-3 h-3" />
                            Revogar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </main>

      {/* Input Global Oculto para Importação .JSON de Qualquer Aba */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportBackupJson}
        className="hidden"
      />

      {/* BARRA DE NAVEGAÇÃO INFERIOR FIXA PARA CELULAR (ERGONOMIA DE ACADEMIA - US2 - T010) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 shadow-2xl">
        <div className="grid grid-cols-7">
          {[
            { id: 'TODAY', label: 'Treino', icon: Flame },
            { id: 'DATABASE', label: 'Alunos/DB', icon: Database },
            { id: 'LOAD', label: 'Analytics', icon: BarChart3 },
            { id: 'STRENGTH_RM', label: '1RMs', icon: Dumbbell },
            { id: 'CALENDAR', label: `${activeTotalDays} Dias`, icon: Calendar },
            { id: 'STRATEGY', label: 'Tática', icon: Compass },
            { id: 'NUTRITION', label: 'Nutrição', icon: Utensils }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center py-2.5 px-1 min-h-[54px] text-[10px] font-bold transition-all ${
                  active
                    ? 'text-yellow-400 bg-yellow-400/10 border-t-2 border-yellow-400'
                    : 'text-slate-400 hover:text-slate-200 border-t-2 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MODAL DE SINCRONIZAÇÃO WEB <-> MOBILE & INSTALAÇÃO PWA (US3 - T013) */}
      {syncModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl space-y-5 my-8">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center text-yellow-400">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white uppercase">
                    Sincronização Web ↔ Mobile &amp; App PWA
                  </h3>
                  <p className="text-xs text-slate-400">
                    Mantenha os seus 1RMs, táticas Pareto 80/20 e diário de {activeTotalDays} dias iguais no PC e no Celular.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSyncModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Opção 1: Cloud Sync via Código de Atleta (Firebase Firestore) */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-yellow-400 flex items-center gap-1.5">
                  <Cloud className="w-4 h-4" />
                  1. Sincronização na Nuvem (Firebase Cloud Firestore)
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {lastSyncedAt ? `Último sync: ${new Date(lastSyncedAt).toLocaleTimeString()}` : 'Local-First Ativo'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">
                    Seu Código de Atleta (3-40 carateres):
                  </label>
                  <input
                    type="text"
                    value={syncCode}
                    onChange={(e) => setSyncCode(e.target.value)}
                    placeholder="ex: atleta-joao-26d"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-yellow-400"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">
                    Firebase Project ID:
                  </label>
                  <input
                    type="text"
                    value={firebaseProjectId}
                    onChange={(e) => setFirebaseProjectId(e.target.value)}
                    placeholder="hyrox-simulado-26d"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2.5 text-[11px] text-emerald-200 leading-relaxed">
                <strong>Salvamento Orgânico Automático Ativo:</strong> tudo o que você salva no PC ou no Celular sobe automaticamente para a nuvem sob o código <code>{syncCode}</code> e aparece em todos os aparelhos do mesmo atleta sem precisar clicar em nada.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => pushToCloudFirestore()}
                  disabled={syncStatus === 'SYNCING'}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-slate-950 font-black text-xs transition-all"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'SYNCING' ? 'animate-spin' : ''}`} />
                  Forçar Envio Agora (Push)
                </button>
                <button
                  type="button"
                  onClick={() => pullFromCloudFirestore()}
                  disabled={syncStatus === 'SYNCING'}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-50 text-cyan-300 border border-cyan-500/40 font-bold text-xs transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Forçar Atualização da Nuvem (Pull)
                </button>
              </div>

              <button
                type="button"
                onClick={handleShareMobileSyncLink}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs transition-all"
              >
                <Smartphone className="w-4 h-4" />
                Copiar / Enviar Link Direto p/ Abrir no Celular (Mesmo Atleta)
              </button>
            </div>

            {/* Opção 2: Backup Direto JSON (Funciona 100% Offline / WhatsApp / AirDrop) */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <span className="text-xs font-extrabold uppercase text-emerald-400 flex items-center gap-1.5">
                <Download className="w-4 h-4" />
                2. Transferência Instantânea por Arquivo JSON (Sem Conta / Offline)
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">
                Exporte todos os seus dados num arquivo leve (<code>.json</code>) e abra-o no seu celular ou computador a qualquer momento.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={handleExportBackupJson}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exportar Backup (.JSON)
                </button>
                <button
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Importar Backup (.JSON)
                </button>

              </div>
            </div>

            {syncMessage && (
              <div className={`p-3 rounded-xl border text-xs font-medium ${
                syncStatus === 'ERROR'
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              }`}>
                {syncMessage}
              </div>
            )}

            {/* Guia de Instalação no Tela Principal (PWA Mobile) */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-xs space-y-1.5">
              <span className="font-extrabold uppercase text-cyan-400 flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                Como instalar como App no Celular (Funciona Offline no Ginásio):
              </span>
              <p className="text-slate-300">
                • <strong>Android (Chrome):</strong> Toque no menu <strong>⋮</strong> e selecione <strong>&quot;Instalar aplicação&quot;</strong> ou <strong>&quot;Adicionar ao tela principal&quot;</strong>.
              </p>
              <p className="text-slate-300">
                • <strong>iPhone / iOS (Safari):</strong> Toque no botão <strong>Compartilhar (↑)</strong> na barra inferior e escolha <strong>&quot;Adicionar ao tela principal&quot;</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DO GERADOR DE PDF & POSTER VERTICAL 9:16 DO TREINO DO DIA (FEATURE 007) */}
      {pdfPosterModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl space-y-4 my-6">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white uppercase">
                    Ficha &amp; Poster 9:16 em PDF • Treino do Dia {currentWorkout.dayNum}/{activeTotalDays}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Formato vertical <strong>9:16 (1080×1920 HD / 540×960pt PDF)</strong> pronto para enviar no WhatsApp ou abrir no celular do aluno <strong>{activeAthleteRecord?.name}</strong>.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPdfPosterModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pdfActionMessage && (
              <div className="bg-emerald-500/20 border border-emerald-500/40 rounded-xl p-3 text-xs text-emerald-200 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{pdfActionMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Coluna Esquerda: Pré-Visualização Exata na Proporção 9:16 */}
              <div className="md:col-span-6 flex flex-col items-center bg-slate-950 border border-slate-800 rounded-2xl p-3">
                <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold mb-2">
                  Pré-Visualização Real 9:16 (Dia {currentWorkout.dayNum} • {currentWorkout.date})
                </span>
                <div className="w-full max-w-[290px] aspect-[9/16] rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950 flex items-center justify-center">
                  {pdfPosterDataUrl ? (
                    <img
                      src={pdfPosterDataUrl}
                      alt={`Poster 9:16 Treino do Dia ${currentWorkout.dayNum}`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">A gerar pré-visualização 9:16...</span>
                  )}
                </div>
              </div>

              {/* Coluna Direita: Botões de Download PDF 9:16, Compartilhamento WhatsApp e Troca Rápida de Dia/Aluno */}
              <div className="md:col-span-6 space-y-4">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <span className="text-xs font-black uppercase text-yellow-400 block">
                    1. Escolha o Dia ou Aluno para Gerar o PDF 9:16
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div>
                      <label className="text-[11px] text-slate-400 font-bold block mb-1">Dia do Ciclo (1 a {activeTotalDays}):</label>
                      <select
                        value={selectedDayNum}
                        onChange={(e) => {
                          const nextD = parseInt(e.target.value, 10) || 1;
                          setSelectedDayNum(nextD);
                          setTimeout(() => {
                            try {
                              const c = renderWorkoutPoster9x16ToCanvas({
                                athleteName: activeAthleteRecord?.name || 'Atleta Principal',
                                athleteRole: activeAthleteRecord?.roleOrCategory || `Ciclo ${activeTotalDays} Dias`,
                                divisionName: currentDivision?.name || 'Men Open',
                                division: currentDivision,
                                athleteWeight,
                                goalPace,
                                runningZonesKmh,
                                workout: activeWorkoutDays.find((d) => d.dayNum === nextD) || currentWorkout,
                                microcycle: activeMicrocycles.find((m) => (activeWorkoutDays.find((d) => d.dayNum === nextD) || currentWorkout).microcycle === m.id) || currentMicrocycle,
                                prescribedZoneKey: getDayPrescribedZoneKey(activeWorkoutDays.find((d) => d.dayNum === nextD) || currentWorkout),
                                totalDays: activeTotalDays,
                                currentLog: dayLogs[nextD] || {},
                                isCompleted: Boolean(completedDays[nextD]),
                                paretoDirective: {
                                  vital20Focus: (DAILY_PARETO_DIRECTIVES[nextD] || DAILY_PARETO_DIRECTIVES[1]).vital20Focus
                                },
                                oneRMs,
                                customPcts,
                                dailyNutrition,
                                roxzoneTargetSec
                              });
                              setPdfPosterDataUrl(c.toDataURL('image/png'));
                            } catch (_err) {}
                          }, 30);
                        }}
                        className="w-full bg-slate-900 text-white font-bold rounded-lg px-2.5 py-2 border border-slate-700"
                      >
                        {activeWorkoutDays.map((d) => (
                          <option key={d.dayNum} value={d.dayNum}>
                            Dia {d.dayNum} ({d.date}) - {d.type.slice(0, 28)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 font-bold block mb-1">Aluno / Atleta Ativo:</label>
                      <select
                        value={activeAthleteId}
                        onChange={(e) => {
                          handleSelectActiveAthlete(e.target.value);
                          setTimeout(() => {
                            try {
                              const targetRec = athletesDatabase.find((r) => r.id === e.target.value) || activeAthleteRecord;
                              const targetDiv = DIVISIONS[targetRec?.divisionKey] || currentDivision;
                              const c = renderWorkoutPoster9x16ToCanvas({
                                athleteName: targetRec?.name || 'Atleta Principal',
                                athleteRole: targetRec?.roleOrCategory || 'Ciclo 26 Dias',
                                divisionName: targetDiv?.name || 'Men Open',
                                division: targetDiv,
                                athleteWeight: targetRec?.athleteWeight || athleteWeight,
                                goalPace: targetRec?.goalPace || goalPace,
                                runningZonesKmh: targetRec?.runningZonesKmh || runningZonesKmh,
                                workout: currentWorkout,
                                microcycle: currentMicrocycle,
                                prescribedZoneKey: currentPrescribedZoneKey,
                                currentLog,
                                isCompleted: Boolean(completedDays[currentWorkout.dayNum]),
                                paretoDirective: currentParetoDirective,
                                oneRMs: targetRec?.oneRMs || oneRMs,
                                customPcts: targetRec?.customPcts || customPcts,
                                dailyNutrition,
                                roxzoneTargetSec: targetRec?.roxzoneTargetSec || roxzoneTargetSec,
                                totalDays: activeTotalDays
                              });
                              setPdfPosterDataUrl(c.toDataURL('image/png'));
                            } catch (_err) {}
                          }, 30);
                        }}
                        className="w-full bg-slate-900 text-purple-300 font-bold rounded-lg px-2.5 py-2 border border-purple-500/40"
                      >
                        {athletesDatabase.map((rec) => (
                          <option key={rec.id} value={rec.id}>{rec.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Botões Principais de Exportação e Envio 9:16 */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                  <span className="text-xs font-black uppercase text-cyan-400 block">
                    2. Baixar ou Enviar PDF 9:16 do Treino do Dia
                  </span>

                  <button
                    onClick={handleDownloadWorkoutPdf9x16}
                    className="w-full py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-yellow-400/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Baixar PDF 9:16 Agora (.PDF)
                  </button>

                  <button
                    onClick={handleShareWorkoutPdf9x16}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    Enviar / Compartilhar PDF 9:16 (WhatsApp / Celular)
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={handleDownloadWorkoutPng9x16}
                      className="py-2.5 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Baixar Flyer 9:16 (.PNG HD)
                    </button>
                    <button
                      onClick={handlePrintVector9x16}
                      className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5 text-yellow-400" />
                      Imprimir / Guardar 9:16
                    </button>
                  </div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-white block">✓ O que vai incluído no PDF 9:16:</span>
                  <p className="text-[11px] text-slate-400">
                    • Identificação do Aluno/Atleta ({activeAthleteRecord?.name}), Divisão ({currentDivision?.name}), Peso ({athleteWeight}kg) e Zonas de Corrida (`km/h` e `/km`);
                  </p>
                  <p className="text-[11px] text-slate-400">
                    • Todos os blocos detalhados do Dia {currentWorkout.dayNum}, Cargas de Força calculadas pelos `1RMs`, Pesos Oficiais da Divisão, Foco Pareto 80/20 e Nutrição Diária.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

class HyroxErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error && error.message ? error.message : String(error) };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-900 border border-rose-500/40 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-400 text-slate-950 font-black flex items-center justify-center text-lg">
                HX
              </div>
              <div>
                <h2 className="text-base font-black uppercase text-white">HYROX Periodização</h2>
                <p className="text-xs text-rose-400 font-semibold">Auto-Recuperação de Sessão Ativa</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Detectamos um estado local antigo no navegador ({this.state.errorMessage}). Clique abaixo para limpar o cache local e iniciar imediatamente.
            </p>
            <button
              onClick={() => {
                try { localStorage.clear(); } catch (_e) {}
                window.location.reload();
              }}
              className="w-full py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs uppercase tracking-wider"
            >
              Restaurar Padrões e Iniciar Agora
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const mountHyroxApp = () => {
  const rootElement = document.getElementById('root');
  if (!rootElement) return;
  window.__HYROX_BOOTED__ = true;
  if (typeof createRoot === 'function') {
    createRoot(rootElement).render(
      <HyroxErrorBoundary>
        <App />
      </HyroxErrorBoundary>
    );
  } else if (ReactDOM && typeof ReactDOM.render === 'function') {
    ReactDOM.render(
      <HyroxErrorBoundary>
        <App />
      </HyroxErrorBoundary>,
      rootElement
    );
  }
};

mountHyroxApp();

if (
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js?v=7').catch(() => {});
  });
}