import { useState } from 'react';
import {
  ADMIN_ACCOUNTS,
  getAdminPassword,
  hasUnpublishedChanges,
  setAdminPassword,
} from '../../cms/cmsStore';
import SmartImage from '../SmartImage';
import {
  CharlasEditor,
  ConceptosEditor,
  FundamentosEditor,
  GeneralEditor,
  GuiaAccionEditor,
  HeroEditor,
  MediaManagerEditor,
  RecursosEditor,
} from './AdminContentEditors';
import {
  CitasInboxPanel,
  MensajesInboxPanel,
  UsuariosInboxPanel,
} from './AdminInboxPanels';

const SIDEBAR_GROUPS = [
  {
    title: 'Editor de Contenido (CMS)',
    items: [
      { id: 'general', label: 'Configuración General', icon: 'ph-gear' },
      { id: 'hero', label: 'Hero / Inicio', icon: 'ph-house' },
      { id: 'fundamentos', label: 'Fundamentos', icon: 'ph-compass-rose' },
      { id: 'conceptos', label: 'Marco Conceptual', icon: 'ph-book-open-text' },
      { id: 'charlas', label: 'Charlas y Citas', icon: 'ph-chats-circle' },
      { id: 'guia', label: 'Guía de Acción', icon: 'ph-footprints' },
      { id: 'recursos', label: 'Recursos y Referencias', icon: 'ph-scales' },
      { id: 'medios', label: 'Gestor de Medios', icon: 'ph-images' },
    ],
  },
  {
    title: 'Bandeja Operativa',
    items: [
      { id: 'usuarios', label: 'Usuarios con Código', icon: 'ph-key' },
      { id: 'citas', label: 'Citas Agendadas', icon: 'ph-calendar-check' },
      { id: 'mensajes', label: 'Relatos y Apoyo Anónimo', icon: 'ph-envelope-simple' },
    ],
  },
];

export default function AdminDashboard({
  adminSession,
  onLogin,
  onLogout,
  draft,
  published,
  updateDraft,
  onPublish,
  onResetDefaults,
  onPreviewLive,
  onExitAdmin,
  mediaMap,
  onUploadMedia,
  onRemoveMedia,
  inbox,
  onUpdateInbox,
  showToast,
}) {
  const [selectedAdminId, setSelectedAdminId] = useState(ADMIN_ACCOUNTS[0].id);
  const [passwordInput, setPasswordInput] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [newPassword, setNewPassword] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const expected = getAdminPassword(selectedAdminId);
    if (passwordInput !== expected) {
      setLoginError('Contraseña incorrecta. Verifica tus credenciales.');
      return;
    }
    const account =
      ADMIN_ACCOUNTS.find((a) => a.id === selectedAdminId) || ADMIN_ACCOUNTS[0];
    setLoginError('');
    setPasswordInput('');
    onLogin(account);
    showToast(`Bienvenida, ${account.name}. Panel CMS desbloqueado.`);
  };

  const handleExportJson = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      draft,
      published,
      mediaMap,
      inbox,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `redcontigo-cms-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Respaldo JSON del CMS descargado.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.draft) {
          updateDraft(parsed.draft);
          showToast('Borrador CMS importado desde JSON. Presiona "Publicar Cambios" cuando estés lista.');
        }
      } catch {
        showToast('El archivo JSON no tiene un formato válido.');
      }
    };
    reader.readAsText(file);
  };

  if (!adminSession) {
    return (
      <div className="min-h-screen bg-arena flex items-center justify-center p-4">
        <div className="w-full max-w-md card-editorial p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <SmartImage
                src={published.general.logoImage}
                mediaMap={mediaMap}
                alt="Logo RedContigo"
                className="w-10 h-10 object-contain"
                isLogo
              />
              <div>
                <h1 className="font-serif text-2xl font-bold text-pizarra">
                  Panel CMS RedContigo
                </h1>
                <p className="text-xs text-grisMedio">
                  Acceso privado para administradoras
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-arenaDark text-carbon hover:bg-gray-200"
            >
              Volver
            </button>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-grisMedio mb-1.5">
                Administradora
              </label>
              <select
                value={selectedAdminId}
                onChange={(e) => setSelectedAdminId(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-sm font-semibold text-pizarra focus:outline-none focus:ring-2 focus:ring-salvia"
              >
                {ADMIN_ACCOUNTS.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} ({acc.email})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-grisMedio mb-1.5">
                Contraseña del CMS
              </label>
              <div className="relative">
                <input
                  type={showLoginPass ? 'text' : 'password'}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Ingresa la contraseña de tu cuenta"
                  className="w-full pl-4 pr-11 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPass((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-grisMedio hover:text-pizarra p-1"
                  aria-label={showLoginPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <i className={`ph ${showLoginPass ? 'ph-eye-slash' : 'ph-eye'} text-lg`} />
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs font-semibold text-red-600">{loginError}</p>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-3.5 rounded-full font-semibold text-sm shadow-sm"
            >
              Iniciar Sesión en el CMS
            </button>
          </form>

          <div className="p-3.5 rounded-2xl bg-salviaLight/70 border border-salvia/25 text-xs text-pizarra">
            <span className="font-bold block mb-0.5">
              Acceso privado para Claudia Chamoli & Dafnhe Rojas
            </span>
            Selecciona tu cuenta e ingresa tu contraseña personal de administradora.
          </div>
        </div>
      </div>
    );
  }

  const dirty = hasUnpublishedChanges(draft, published);

  return (
    <div className="min-h-screen bg-arena flex flex-col">
      {/* Top Bar CMS */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E5E7EB] px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <SmartImage
              src={draft.general.logoImage}
              mediaMap={mediaMap}
              alt="Logo"
              className="w-9 h-9 object-contain"
              isLogo
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold text-pizarra">
                  CMS RedContigo
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    dirty
                      ? 'bg-terracota/15 text-terracotaDark'
                      : 'bg-salviaLight text-salvia'
                  }`}
                >
                  {dirty ? 'Borrador con cambios sin publicar' : 'Publicado al día'}
                </span>
              </div>
              <span className="text-xs text-grisMedio">
                Sesión activa: <strong>{adminSession.name}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              type="button"
              onClick={onPreviewLive}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full border border-pizarra/25 bg-white text-pizarra text-xs font-semibold hover:bg-arenaDark"
            >
              <i className="ph ph-eye" />
              Vista Previa
            </button>
            <button
              type="button"
              onClick={onPublish}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-salvia text-white text-xs font-semibold hover:bg-pizarra transition-colors shadow-sm"
            >
              <i className="ph ph-cloud-arrow-up" />
              Publicar
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-arenaDark text-carbon text-xs font-semibold hover:bg-gray-200"
            >
              <i className="ph ph-globe" />
              Sitio Público
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100"
            >
              <i className="ph ph-sign-out" />
              Salir
            </button>
          </div>
        </div>
      </header>

      {/* Layout Principal CMS */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-4 sm:space-y-5">
          {SIDEBAR_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-[#E5E7EB] rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-sm"
            >
              <h2 className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-grisMedio mb-1.5">
                {group.title}
              </h2>
              <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-1 lg:pb-0">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  const badgeCount =
                    item.id === 'usuarios'
                      ? inbox.usuarios.length
                      : item.id === 'citas'
                      ? inbox.citas.length
                      : item.id === 'mensajes'
                      ? inbox.mensajes.length
                      : null;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`shrink-0 lg:w-full flex items-center justify-between gap-2 px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-left text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap lg:whitespace-normal ${
                        isActive
                          ? 'bg-pizarra text-white'
                          : 'bg-arena/60 lg:bg-transparent text-carbon hover:bg-arenaDark'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 sm:gap-2.5">
                        <i className={`ph ${item.icon} text-base`} />
                        {item.label}
                      </span>
                      {badgeCount !== null && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            isActive
                              ? 'bg-salvia text-white'
                              : 'bg-arenaDark text-pizarra'
                          }`}
                        >
                          {badgeCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Utilidades de respaldo y contraseña */}
          <div className="bg-white border border-[#E5E7EB] rounded-3xl p-4 space-y-3 shadow-sm">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-grisMedio">
              Base de Datos JSON y Seguridad
            </h2>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="w-full px-3.5 py-2 rounded-xl bg-arenaDark text-pizarra text-xs font-semibold hover:bg-gray-200 text-left inline-flex items-center gap-2"
              >
                <i className="ph ph-download-simple" />
                Exportar JSON completo
              </button>
              <label className="w-full px-3.5 py-2 rounded-xl bg-arenaDark text-pizarra text-xs font-semibold hover:bg-gray-200 inline-flex items-center gap-2">
                <i className="ph ph-upload-simple" />
                Importar borrador JSON
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="sr-only"
                />
              </label>
              <button
                type="button"
                onClick={onResetDefaults}
                className="w-full px-3.5 py-2 rounded-xl bg-red-50 text-red-700 text-xs font-semibold hover:bg-red-100 text-left inline-flex items-center gap-2"
              >
                <i className="ph ph-arrow-counter-clockwise" />
                Restablecer textos base
              </button>
            </div>

            <div className="pt-2 border-t border-[#E5E7EB] space-y-2">
              <p className="text-[11px] font-semibold text-pizarra">
                Contraseña de {adminSession.name}
              </p>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Nueva contraseña personal"
                className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (newPassword.trim().length < 4) {
                    showToast('La contraseña debe tener al menos 4 caracteres.');
                    return;
                  }
                  setAdminPassword(newPassword.trim(), adminSession.id);
                  setNewPassword('');
                  showToast(`Contraseña de ${adminSession.name} actualizada.`);
                }}
                className="w-full px-3 py-2 rounded-xl bg-pizarra text-white text-xs font-semibold"
              >
                Actualizar mi contraseña
              </button>
            </div>
          </div>
        </aside>

        {/* Área de Edición / Gestión */}
        <section className="lg:col-span-9 bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-sm">
          {activeTab === 'general' && (
            <GeneralEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'hero' && (
            <HeroEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'fundamentos' && (
            <FundamentosEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'conceptos' && (
            <ConceptosEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'charlas' && (
            <CharlasEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'guia' && (
            <GuiaAccionEditor
              draft={draft}
              updateDraft={updateDraft}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          )}
          {activeTab === 'recursos' && (
            <RecursosEditor draft={draft} updateDraft={updateDraft} />
          )}
          {activeTab === 'medios' && (
            <MediaManagerEditor
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
              onRemoveMedia={onRemoveMedia}
            />
          )}
          {activeTab === 'usuarios' && (
            <UsuariosInboxPanel usuarios={inbox.usuarios} />
          )}
          {activeTab === 'citas' && (
            <CitasInboxPanel
              citas={inbox.citas}
              onUpdateInbox={onUpdateInbox}
              showToast={showToast}
            />
          )}
          {activeTab === 'mensajes' && (
            <MensajesInboxPanel
              mensajes={inbox.mensajes}
              adminName={adminSession.name}
              onUpdateInbox={onUpdateInbox}
              showToast={showToast}
            />
          )}
        </section>

        <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-grisMedio">
            Sesión iniciada como{' '}
            <span className="font-bold text-pizarra">{adminSession.name}</span>
          </p>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E5E7EB] bg-white text-pizarra text-xs font-semibold hover:bg-arenaDark transition-colors"
          >
            <i className="ph ph-sign-out text-base text-terracota" />
            Cerrar sesión / Cambiar a otra cuenta (Claudia o Dafnhe)
          </button>
        </div>
      </div>
    </div>
  );
}

