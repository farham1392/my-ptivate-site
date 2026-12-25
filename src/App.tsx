import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ProjectModal } from './components/ProjectModal';
import { PublicLayout } from './components/PublicLayout';
import { DEFAULT_SITE_DATA } from './data/defaults';
import {
  checkIsAdminUser,
  fetchMessages,
  fetchSiteData,
} from './lib/dataService';
import { auth } from './lib/firebase';
import { AboutPage } from './pages/AboutPage';
import { AdminEditAboutPage } from './pages/admin/AdminEditAboutPage';
import { AdminEditContactPage } from './pages/admin/AdminEditContactPage';
import { AdminEditHomePage } from './pages/admin/AdminEditHomePage';
import { AdminEditProjectsPage } from './pages/admin/AdminEditProjectsPage';
import { AdminEditResumePage } from './pages/admin/AdminEditResumePage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminMessagesPage } from './pages/admin/AdminMessagesPage';
import { AdminReplyPage } from './pages/admin/AdminReplyPage';
import { AdminWritingsPage } from './pages/admin/AdminWritingsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import type {
  AppRoute,
  ContactMessage,
  Language,
  ProjectItem,
  PublicRoute,
  SiteData,
} from './types';

function routeFromHash(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  switch (clean) {
    case 'about':
      return 'about';
    case 'resume':
      return 'resume';
    case 'projects':
      return 'projects';
    case 'contact':
      return 'contact';
    case 'admin/login':
      return 'admin-login';
    case 'admin':
    case 'admin/writings':
      return 'admin-writings';
    case 'admin/home':
      return 'admin-edit-home';
    case 'admin/about':
      return 'admin-edit-about';
    case 'admin/resume':
      return 'admin-edit-resume';
    case 'admin/projects':
      return 'admin-edit-projects';
    case 'admin/contact':
      return 'admin-edit-contact';
    case 'admin/messages':
      return 'admin-messages';
    case 'admin/reply':
      return 'admin-reply';
    default:
      return 'home';
  }
}

function hashForRoute(route: AppRoute): string {
  switch (route) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'resume':
      return '#/resume';
    case 'projects':
      return '#/projects';
    case 'contact':
      return '#/contact';
    case 'admin-login':
      return '#/admin/login';
    case 'admin-writings':
      return '#/admin';
    case 'admin-edit-home':
      return '#/admin/home';
    case 'admin-edit-about':
      return '#/admin/about';
    case 'admin-edit-resume':
      return '#/admin/resume';
    case 'admin-edit-projects':
      return '#/admin/projects';
    case 'admin-edit-contact':
      return '#/admin/contact';
    case 'admin-messages':
      return '#/admin/messages';
    case 'admin-reply':
      return '#/admin/reply';
  }
}

function AppContent() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? routeFromHash(window.location.hash) : 'home'
  );
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('zarrin_lang');
      return saved === 'fa' ? 'fa' : 'en';
    } catch {
      return 'en';
    }
  });
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [hasPersistedContent, setHasPersistedContent] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(null);

  const isAdminRoute = route.startsWith('admin-');

  // Sync HTML lang & dir with active surface
  useEffect(() => {
    const activeLang: Language = isAdminRoute ? 'fa' : lang;
    document.documentElement.lang = activeLang;
    document.documentElement.dir = activeLang === 'fa' ? 'rtl' : 'ltr';
    const titlePrefix = isAdminRoute ? 'مدیریت — ' : '';
    const brand = activeLang === 'fa' ? siteData.home.nameFa : siteData.home.nameEn;
    document.title = `${titlePrefix}Zarrin — ${brand}`;
  }, [lang, isAdminRoute, siteData.home.nameFa, siteData.home.nameEn]);

  // Listen to hash changes
  useEffect(() => {
    const onHash = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.location.hash = hashForRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('zarrin_lang', nextLang);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Load public site content once
  const refreshSiteData = useCallback(async () => {
    try {
      const res = await fetchSiteData();
      setSiteData(res.data);
      setHasPersistedContent(res.hasPersistedContent);
    } catch {
      // keep defaults if unreachable
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setMessages([]);
        setAuthReady(true);
        return;
      }
      const allowed = await checkIsAdminUser(
        nextUser.uid,
        nextUser.email,
        nextUser.emailVerified
      );
      setIsAdmin(allowed);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Redirect signed-in admin away from login screen
  useEffect(() => {
    if (authReady && isAdmin && route === 'admin-login') {
      navigate('admin-writings');
    }
  }, [authReady, isAdmin, route, navigate]);

  const refreshMessages = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setMessagesLoading(true);
    try {
      const list = await fetchMessages();
      setMessages(list);
      setActiveMessage((prev) =>
        prev ? list.find((m) => m.id === prev.id) || prev : null
      );
    } catch {
      // keep existing messages
    } finally {
      setMessagesLoading(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void refreshMessages();
    }
  }, [authReady, isAdmin, refreshMessages]);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('home');
  };

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  // Admin routes
  if (isAdminRoute) {
    if (!authReady) {
      return (
        <div
          dir="rtl"
          lang="fa"
          className="min-h-screen bg-parchment text-ink flex items-center justify-center p-lg"
        >
          <p className="text-body-fa text-ink-soft">در حال بررسی دسترسی...</p>
        </div>
      );
    }

    if (!user || !isAdmin) {
      return (
        <AdminLoginPage
          authError={authError}
          signedInEmail={user && !isAdmin ? user.email : null}
          onClearError={() => setAuthError('')}
          onBackToSite={() => navigate('home')}
        />
      );
    }

    if (route === 'admin-edit-home') {
      return (
        <AdminEditHomePage
          initialData={siteData.home}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onSaved={refreshSiteData}
        />
      );
    }

    if (route === 'admin-edit-about') {
      return (
        <AdminEditAboutPage
          initialData={siteData.about}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onSaved={refreshSiteData}
        />
      );
    }

    if (route === 'admin-edit-resume') {
      return (
        <AdminEditResumePage
          initialData={siteData.resume}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onSaved={refreshSiteData}
        />
      );
    }

    if (route === 'admin-edit-projects') {
      return (
        <AdminEditProjectsPage
          initialMeta={siteData.projectsMeta}
          initialProjects={siteData.projects}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onSaved={refreshSiteData}
        />
      );
    }

    if (route === 'admin-edit-contact') {
      return (
        <AdminEditContactPage
          initialData={siteData.contact}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onSaved={refreshSiteData}
        />
      );
    }

    if (route === 'admin-reply' && activeMessage) {
      return (
        <AdminReplyPage
          message={activeMessage}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onMessagesChanged={refreshMessages}
          onSignOut={handleSignOut}
        />
      );
    }

    if (route === 'admin-messages' || route === 'admin-reply') {
      return (
        <AdminMessagesPage
          messages={messages}
          loading={messagesLoading}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          onOpenMessage={(msg) => {
            setActiveMessage(msg);
            navigate('admin-reply');
          }}
        />
      );
    }

    return (
      <AdminWritingsPage
        unreadCount={unreadCount}
        hasPersistedContent={hasPersistedContent}
        onNavigate={navigate}
        onSignOut={handleSignOut}
        onRefreshSiteData={refreshSiteData}
      />
    );
  }

  // Public bilingual portfolio routes
  const publicRoute = route as PublicRoute;

  return (
    <PublicLayout
      lang={lang}
      route={publicRoute}
      home={siteData.home}
      contact={siteData.contact}
      onNavigate={navigate}
      onLanguageChange={handleLanguageChange}
    >
      {publicRoute === 'home' && (
        <HomePage
          lang={lang}
          home={siteData.home}
          projects={siteData.projects}
          onNavigate={navigate}
          onSelectProject={setSelectedProject}
        />
      )}

      {publicRoute === 'about' && (
        <AboutPage
          lang={lang}
          home={siteData.home}
          about={siteData.about}
          onNavigate={navigate}
        />
      )}

      {publicRoute === 'resume' && (
        <ResumePage lang={lang} home={siteData.home} resume={siteData.resume} />
      )}

      {publicRoute === 'projects' && (
        <ProjectsPage
          lang={lang}
          meta={siteData.projectsMeta}
          projects={siteData.projects}
          onSelectProject={setSelectedProject}
        />
      )}

      {publicRoute === 'contact' && (
        <ContactPage lang={lang} contact={siteData.contact} />
      )}

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </PublicLayout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
