import { DEFAULT_CMS_CONTENT } from './cmsDefaults';

const KEYS = {
  DRAFT: 'redcontigo_cms_draft_v1',
  PUBLISHED: 'redcontigo_cms_published_v1',
  MEDIA: 'redcontigo_cms_media_v1',
  INBOX: 'redcontigo_cms_inbox_v1',
  AUTH: 'redcontigo_cms_admin_session_v1',
  ADMIN_PASS: 'redcontigo_cms_admin_pass_v1',
  ADMIN_PASSES: 'redcontigo_cms_admin_passes_v1',
  LAST_CODE: 'redcontigo_ultimo_codigo',
  CITAS_LEGACY: 'redcontigo_citas_v1',
};

export const ADMIN_ACCOUNTS = [
  {
    id: 'claudia',
    name: 'Claudia Chamoli',
    email: 'claudia@redcontigo.org',
    role: 'Co-fundadora & Coordinadora',
  },
  {
    id: 'dafnhe',
    name: 'Dafnhe Rojas',
    email: 'dafnhe@redcontigo.org',
    role: 'Co-fundadora & Coordinadora',
  },
];

export const DEFAULT_ADMIN_PASS = 'redcontigo2026';

export const DEFAULT_ADMIN_PASSWORDS = {
  claudia: 'redcontigo2026',
  dafnhe: '1661708',
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function mergeDefaults(defaults, stored) {
  if (!stored || typeof stored !== 'object') return deepClone(defaults);
  const result = Array.isArray(defaults) ? [...defaults] : { ...defaults };
  if (Array.isArray(defaults)) {
    return Array.isArray(stored) ? stored : deepClone(defaults);
  }
  for (const key of Object.keys(defaults)) {
    if (stored[key] !== undefined) {
      if (
        typeof defaults[key] === 'object' &&
        defaults[key] !== null &&
        !Array.isArray(defaults[key])
      ) {
        result[key] = mergeDefaults(defaults[key], stored[key]);
      } else {
        result[key] = stored[key];
      }
    }
  }
  return result;
}

export function loadPublishedContent() {
  const stored = safeParse(localStorage.getItem(KEYS.PUBLISHED), null);
  return mergeDefaults(DEFAULT_CMS_CONTENT, stored);
}

export function loadDraftContent() {
  const stored = safeParse(localStorage.getItem(KEYS.DRAFT), null);
  if (stored) {
    return mergeDefaults(DEFAULT_CMS_CONTENT, stored);
  }
  return loadPublishedContent();
}

export function saveDraftContent(draft) {
  localStorage.setItem(KEYS.DRAFT, JSON.stringify(draft));
}

export function publishDraftContent(draft) {
  const clean = deepClone(draft);
  localStorage.setItem(KEYS.DRAFT, JSON.stringify(clean));
  localStorage.setItem(KEYS.PUBLISHED, JSON.stringify(clean));
  return clean;
}

export function resetContentToDefault() {
  const fresh = deepClone(DEFAULT_CMS_CONTENT);
  localStorage.setItem(KEYS.DRAFT, JSON.stringify(fresh));
  localStorage.setItem(KEYS.PUBLISHED, JSON.stringify(fresh));
  return fresh;
}

export function hasUnpublishedChanges(draft, published) {
  return JSON.stringify(draft) !== JSON.stringify(published);
}

/* Media Manager */
export function loadMediaMap() {
  return safeParse(localStorage.getItem(KEYS.MEDIA), {});
}

export function saveMediaAsset(key, dataUrl) {
  const map = loadMediaMap();
  if (dataUrl) {
    map[key] = dataUrl;
  } else {
    delete map[key];
  }
  localStorage.setItem(KEYS.MEDIA, JSON.stringify(map));
  return map;
}

export function resolveMediaSrc(src, mediaMap) {
  if (!src) return '';
  if (src.startsWith('data:') || src.startsWith('blob:') || src.startsWith('http')) {
    return src;
  }
  const cleanKey = src.replace(/^\//, '');
  if (mediaMap && mediaMap[cleanKey]) {
    return mediaMap[cleanKey];
  }
  if (mediaMap && mediaMap[src]) {
    return mediaMap[src];
  }
  return `/${cleanKey}`;
}

/* Operational Inbox (Usuarios, Citas, Relatos/Solicitudes) */
function syncLegacyStorageToInbox(inbox) {
  const result = {
    usuarios: Array.isArray(inbox.usuarios) ? [...inbox.usuarios] : [],
    citas: Array.isArray(inbox.citas) ? [...inbox.citas] : [],
    mensajes: Array.isArray(inbox.mensajes) ? [...inbox.mensajes] : [],
  };

  // Sync legacy redcontigo_registro_<codigo>
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (key && key.startsWith('redcontigo_registro_')) {
      const rec = safeParse(localStorage.getItem(key), null);
      if (rec && rec.codigo) {
        const exists = result.usuarios.some(
          (u) => u.codigo.toUpperCase() === rec.codigo.toUpperCase()
        );
        if (!exists) {
          result.usuarios.push(rec);
        }
      }
    }
  }

  // Sync legacy redcontigo_citas_v1
  const legacyCitas = safeParse(localStorage.getItem(KEYS.CITAS_LEGACY), []);
  if (Array.isArray(legacyCitas)) {
    legacyCitas.forEach((cita) => {
      if (cita && !result.citas.some((c) => c.id === cita.id)) {
        result.citas.push({
          ...cita,
          estado: cita.estado || 'Pendiente',
        });
      }
    });
  }

  return result;
}

export function loadInboxData() {
  const raw = safeParse(localStorage.getItem(KEYS.INBOX), {
    usuarios: [],
    citas: [],
    mensajes: [],
  });
  return syncLegacyStorageToInbox(raw);
}

export function saveInboxData(inbox) {
  localStorage.setItem(KEYS.INBOX, JSON.stringify(inbox));
}

export function upsertUserRegistration(record) {
  const cleanCode = record.codigo.trim().toUpperCase();
  const fullRecord = {
    ...record,
    codigo: cleanCode,
    fechaRegistro: record.fechaRegistro || new Date().toLocaleString('es-PE'),
  };

  localStorage.setItem(`redcontigo_registro_${cleanCode}`, JSON.stringify(fullRecord));
  localStorage.setItem(KEYS.LAST_CODE, cleanCode);

  const inbox = loadInboxData();
  const idx = inbox.usuarios.findIndex((u) => u.codigo.toUpperCase() === cleanCode);
  if (idx >= 0) {
    inbox.usuarios[idx] = fullRecord;
  } else {
    inbox.usuarios.unshift(fullRecord);
  }
  saveInboxData(inbox);
  return { record: fullRecord, inbox };
}

export function addAppointmentRecord(appointment) {
  const newCita = {
    id: appointment.id || Date.now(),
    categoria: appointment.categoria,
    codigo: appointment.codigo || 'SIN-CODIGO',
    solicitud: appointment.solicitud,
    fecha: appointment.fecha || new Date().toLocaleString('es-PE'),
    estado: 'Pendiente',
  };

  const legacyCitas = safeParse(localStorage.getItem(KEYS.CITAS_LEGACY), []);
  const updatedLegacy = Array.isArray(legacyCitas) ? [newCita, ...legacyCitas] : [newCita];
  localStorage.setItem(KEYS.CITAS_LEGACY, JSON.stringify(updatedLegacy));

  const inbox = loadInboxData();
  inbox.citas = [newCita, ...inbox.citas.filter((c) => c.id !== newCita.id)];
  saveInboxData(inbox);
  return { cita: newCita, inbox };
}

export function addAnonymousSubmission(submission) {
  const newMsg = {
    id: Date.now(),
    tipoFormulario: submission.tipoFormulario, // 'escribir' | 'apoyo'
    codigo: (submission.codigo || 'ANÓNIMO').trim().toUpperCase(),
    categoria: submission.categoria,
    mensaje: submission.mensaje,
    fecha: new Date().toLocaleString('es-PE'),
    estado: 'Nuevo',
    notas: [],
  };

  const inbox = loadInboxData();
  inbox.mensajes.unshift(newMsg);
  saveInboxData(inbox);
  return { message: newMsg, inbox };
}

export function updateAppointmentStatus(id, estado) {
  const inbox = loadInboxData();
  inbox.citas = inbox.citas.map((c) => (c.id === id ? { ...c, estado } : c));
  saveInboxData(inbox);
  localStorage.setItem(KEYS.CITAS_LEGACY, JSON.stringify(inbox.citas));
  return inbox;
}

export function updateSubmissionStatus(id, estado) {
  const inbox = loadInboxData();
  inbox.mensajes = inbox.mensajes.map((m) => (m.id === id ? { ...m, estado } : m));
  saveInboxData(inbox);
  return inbox;
}

export function addSubmissionNote(id, autor, texto) {
  const inbox = loadInboxData();
  const note = {
    id: Date.now(),
    autor,
    texto: texto.trim(),
    fecha: new Date().toLocaleString('es-PE'),
  };
  inbox.mensajes = inbox.mensajes.map((m) => {
    if (m.id !== id) return m;
    return {
      ...m,
      estado: m.estado === 'Nuevo' ? 'Respondido' : m.estado,
      notas: [...(m.notas || []), note],
    };
  });
  saveInboxData(inbox);
  return inbox;
}

export function getAdminPassword(adminId = 'claudia') {
  const passes = safeParse(localStorage.getItem(KEYS.ADMIN_PASSES), {});
  if (passes && passes[adminId]) {
    return passes[adminId];
  }
  if (adminId === 'claudia') {
    const legacy = localStorage.getItem(KEYS.ADMIN_PASS);
    if (legacy) return legacy;
  }
  return DEFAULT_ADMIN_PASSWORDS[adminId] || DEFAULT_ADMIN_PASS;
}

export function setAdminPassword(newPass, adminId = 'claudia') {
  const passes = safeParse(localStorage.getItem(KEYS.ADMIN_PASSES), {}) || {};
  passes[adminId] = newPass;
  localStorage.setItem(KEYS.ADMIN_PASSES, JSON.stringify(passes));
}

export function loadAdminSession() {
  return safeParse(localStorage.getItem(KEYS.AUTH), null);
}

export function saveAdminSession(admin) {
  if (admin) {
    localStorage.setItem(KEYS.AUTH, JSON.stringify(admin));
  } else {
    localStorage.removeItem(KEYS.AUTH);
  }
}

export function getSubmissionsByCode(code) {
  if (!code) return [];
  const clean = code.trim().toUpperCase();
  const inbox = loadInboxData();
  return inbox.mensajes.filter((m) => m.codigo.toUpperCase() === clean);
}

// Correo real donde llegarán los registros, citas, denuncias y mensajes de apoyo
export const NOTIFICATION_EMAIL = 'rojasdafnhe244@gmail.com';

export async function sendNotificationEmail(subject, data) {
  if (!NOTIFICATION_EMAIL || NOTIFICATION_EMAIL.includes('TU_CORREO')) {
    return false;
  }
  try {
    const iframeName = `rc_form_target_${Date.now()}`;
    const iframe = document.createElement('iframe');
    iframe.name = iframeName;
    iframe.style.display = 'none';
    document.body.appendChild(iframe);

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = `https://formsubmit.co/${encodeURIComponent(NOTIFICATION_EMAIL)}`;
    form.target = iframeName;
    form.style.display = 'none';

    const fields = {
      _subject: `[RedContigo] ${subject}`,
      _template: 'table',
      _captcha: 'false',
      ...(data || {}),
    };

    Object.entries(fields).forEach(([key, val]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = String(val ?? '');
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();

    setTimeout(() => {
      form.remove();
      iframe.remove();
    }, 8000);

    return true;
  } catch {
    return false;
  }
}


