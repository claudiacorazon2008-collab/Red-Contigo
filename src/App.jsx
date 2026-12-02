import { useCallback, useEffect, useRef, useState } from 'react';
import {
  loadAdminSession,
  loadDraftContent,
  loadInboxData,
  loadMediaMap,
  loadPublishedContent,
  publishDraftContent,
  resetContentToDefault,
  resolveMediaSrc,
  saveAdminSession,
  saveDraftContent,
  saveMediaAsset,
} from './cms/cmsStore';
import CodeModal from './components/CodeModal';
import { ConceptsSection, ProjectSection } from './components/ContentSections';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import {
  ActionGuideSection,
  AnonymousChannelSection,
  SafeSpacesTalksSection,
} from './components/InteractiveSections';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import AdminDashboard from './components/cms/AdminDashboard';

function isAdminRoute() {
  return (
    window.location.pathname.endsWith('/admin') ||
    window.location.hash === '#admin'
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState(() =>
    isAdminRoute() ? 'admin' : 'public'
  );
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [published, setPublished] = useState(() => loadPublishedContent());
  const [draft, setDraft] = useState(() => loadDraftContent());
  const [mediaMap, setMediaMap] = useState(() => loadMediaMap());
  const [inbox, setInbox] = useState(() => loadInboxData());
  const [adminSession, setAdminSession] = useState(() => loadAdminSession());

  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [activeCanalForm, setActiveCanalForm] = useState(null);
  const [registeredCode, setRegisteredCode] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef(null);

  const activeContent = isPreviewMode ? draft : published;

  useEffect(() => {
    const saved = localStorage.getItem('redcontigo_ultimo_codigo');
    if (saved) {
      setRegisteredCode(saved);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setViewMode(isAdminRoute() ? 'admin' : 'public');
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Aplicar colores, título y puntero dinámico desde el CMS
  useEffect(() => {
    const root = document.documentElement;
    const colors = activeContent.general?.colors || {};
    Object.entries(colors).forEach(([key, val]) => {
      root.style.setProperty(`--color-${key}`, val);
    });

    const applyResponsiveCursor = () => {
      const cursorConfig =
        activeContent.general?.cursorImage || 'puntero-custom.png';
      const cursorResolved = resolveMediaSrc(cursorConfig, mediaMap);
      const isDefaultCursor =
        !cursorResolved.startsWith('data:') &&
        (cursorConfig === 'puntero-custom.png' ||
          cursorConfig === '/puntero-custom.png');

      let cursorUrl = cursorResolved;
      let hotspot = '14 3';

      if (isDefaultCursor) {
        const dpr = window.devicePixelRatio || 1;
        const maxHeight = Math.floor(124 / dpr);
        if (maxHeight >= 100) {
          cursorUrl = '/puntero-custom-100.png?v=20261202';
          hotspot = '21 5';
        } else if (maxHeight >= 84) {
          cursorUrl = '/puntero-custom-84.png?v=20261202';
          hotspot = '18 4';
        } else if (maxHeight >= 76) {
          cursorUrl = '/puntero-custom-76.png?v=20261202';
          hotspot = '16 4';
        } else {
          cursorUrl = '/puntero-custom.png?v=20261202';
          hotspot = '14 3';
        }
      } else if (cursorResolved.startsWith('/')) {
        cursorUrl = `${cursorResolved}?v=20261202`;
      }

      root.style.setProperty(
        '--custom-cursor',
        `url('${cursorUrl}') ${hotspot}`
      );
    };

    applyResponsiveCursor();
    window.addEventListener('resize', applyResponsiveCursor);

    if (activeContent.general?.siteName && activeContent.general?.subtitle) {
      document.title = `${activeContent.general.siteName} | ${activeContent.general.subtitle}`;
    }

    if (window.tailwind?.config?.theme?.extend?.colors) {
      window.tailwind.config.theme.extend.colors = {
        ...window.tailwind.config.theme.extend.colors,
        ...colors,
      };
    }

    return () => {
      window.removeEventListener('resize', applyResponsiveCursor);
    };
  }, [activeContent, mediaMap]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, message });
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 4500);
  }, []);

  const navigateToAdmin = () => {
    setIsPreviewMode(false);
    setViewMode('admin');
    if (!window.location.pathname.endsWith('/admin')) {
      window.history.pushState({}, '', '/admin');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPublic = (preview = false) => {
    setIsPreviewMode(preview);
    setViewMode('public');
    if (window.location.pathname.endsWith('/admin')) {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateDraft = (nextDraft) => {
    setDraft(nextDraft);
    saveDraftContent(nextDraft);
  };

  const handlePublishDraft = () => {
    const clean = publishDraftContent(draft);
    setPublished(clean);
    setDraft(clean);
    setIsPreviewMode(false);
    showToast('Cambios publicados en vivo correctamente.');
  };

  const handleResetDefaults = () => {
    const fresh = resetContentToDefault();
    setDraft(fresh);
    setPublished(fresh);
    showToast('Contenido restablecido a los valores originales.');
  };

  const handleUploadMedia = (key, dataUrl) => {
    const nextMap = saveMediaAsset(key, dataUrl);
    setMediaMap({ ...nextMap });
    showToast(`Imagen "${key}" actualizada en el Gestor de Medios.`);
  };

  const handleRemoveMedia = (key) => {
    const nextMap = saveMediaAsset(key, null);
    setMediaMap({ ...nextMap });
    showToast(`Recurso "${key}" restaurado al original.`);
  };

  const refreshInbox = useCallback(() => {
    setInbox(loadInboxData());
  }, []);

  const handleLogin = (account) => {
    saveAdminSession(account);
    setAdminSession(account);
  };

  const handleLogout = () => {
    saveAdminSession(null);
    setAdminSession(null);
    showToast('Sesión administrativa cerrada.');
  };

  const handleOpenSupportForm = () => {
    setActiveCanalForm('apoyo');
  };

  const handleOpenWriteForm = () => {
    setActiveCanalForm('escribir');
  };

  return (
    <>
      {viewMode === 'admin' ? (
        <AdminDashboard
          adminSession={adminSession}
          onLogin={handleLogin}
          onLogout={handleLogout}
          draft={draft}
          published={published}
          updateDraft={handleUpdateDraft}
          onPublish={handlePublishDraft}
          onResetDefaults={handleResetDefaults}
          onPreviewLive={() => navigateToPublic(true)}
          onExitAdmin={() => navigateToPublic(false)}
          mediaMap={mediaMap}
          onUploadMedia={handleUploadMedia}
          onRemoveMedia={handleRemoveMedia}
          inbox={inbox}
          onUpdateInbox={setInbox}
          showToast={showToast}
        />
      ) : (
        <div className="min-h-screen flex flex-col bg-fondo-pagina text-carbon font-sans overflow-x-hidden">
          {/* Banner flotante si está en Modo Vista Previa (Borrador) */}
          {isPreviewMode && (
            <div className="bg-pizarraDark text-white px-4 py-2.5 text-xs sm:text-sm border-b border-white/15">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-terracota animate-pulse" />
                  <span>
                    Modo Vista Previa en Tiempo Real (mostrando borrador del CMS)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePublishDraft}
                    className="px-3.5 py-1.5 rounded-full bg-salvia text-white text-xs font-semibold hover:bg-salvia/90"
                  >
                    Publicar ahora
                  </button>
                  <button
                    type="button"
                    onClick={navigateToAdmin}
                    className="px-3.5 py-1.5 rounded-full bg-white text-pizarra text-xs font-semibold hover:bg-arenaDark"
                  >
                    Volver al CMS
                  </button>
                </div>
              </div>
            </div>
          )}

          <Navbar
            general={activeContent.general}
            mediaMap={mediaMap}
            onOpenCodeModal={() => setIsCodeModalOpen(true)}
            onOpenSupportForm={handleOpenSupportForm}
            onOpenAdmin={navigateToAdmin}
          />

          <main className="flex-1">
            <HeroSection
              hero={activeContent.hero}
              mediaMap={mediaMap}
              onOpenCodeModal={() => setIsCodeModalOpen(true)}
              onOpenWriteForm={handleOpenWriteForm}
            />

            <ProjectSection
              fundamentos={activeContent.fundamentos}
              mediaMap={mediaMap}
            />

            <ConceptsSection
              conceptos={activeContent.conceptos}
              mediaMap={mediaMap}
            />

            <SafeSpacesTalksSection
              charlasYCitas={activeContent.charlasYCitas}
              mediaMap={mediaMap}
              registeredCode={registeredCode}
              showToast={showToast}
              onInboxUpdated={refreshInbox}
            />

            <ActionGuideSection
              guiaAccion={activeContent.guiaAccion}
              mediaMap={mediaMap}
            />

            <AnonymousChannelSection
              activeForm={activeCanalForm}
              setActiveForm={setActiveCanalForm}
              registeredCode={registeredCode}
              showToast={showToast}
              onInboxUpdated={refreshInbox}
            />
          </main>

          <Footer
            general={activeContent.general}
            recursosYReferencias={activeContent.recursosYReferencias}
            mediaMap={mediaMap}
            onOpenWriteForm={handleOpenWriteForm}
            onOpenAdmin={navigateToAdmin}
          />

          <CodeModal
            isOpen={isCodeModalOpen}
            onClose={() => setIsCodeModalOpen(false)}
            onRegistered={(code) => {
              setRegisteredCode(code);
              refreshInbox();
            }}
            showToast={showToast}
          />
        </div>
      )}

      <Toast
        message={toast.message}
        visible={toast.visible}
        onClose={() => setToast({ visible: false, message: '' })}
      />
    </>
  );
}
