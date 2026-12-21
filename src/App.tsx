import { useEffect, useState } from 'react';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { HomePage } from './pages/HomePage';
import { InputDataPage } from './pages/InputDataPage';
import { OverviewPage } from './pages/OverviewPage';
import { MyAccountPage } from './pages/MyAccountPage';
import { ChangePasswordPage } from './pages/ChangePasswordPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { getCurrentSession, logoutUser } from './services/authService';
import {
  deleteReport,
  getAllReports,
  updateReport,
} from './services/reportService';
import type { AppRoute, AuthSessionUser, CanvasingReport } from './types/models';

const PROTECTED_ROUTES: AppRoute[] = [
  'home',
  'input-data',
  'overview',
  'my-account',
  'change-password',
  'about-us',
];

function parseHashRoute(): AppRoute | null {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const validRoutes: AppRoute[] = [
    'login',
    'signup',
    'home',
    'input-data',
    'overview',
    'my-account',
    'change-password',
    'about-us',
  ];
  return validRoutes.includes(raw as AppRoute) ? (raw as AppRoute) : null;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<AuthSessionUser | null>(() =>
    getCurrentSession()
  );
  const [route, setRoute] = useState<AppRoute>(() => {
    const session = getCurrentSession();
    const hashRoute = parseHashRoute();
    if (!session) {
      return hashRoute === 'signup' ? 'signup' : 'login';
    }
    if (hashRoute && PROTECTED_ROUTES.includes(hashRoute)) {
      return hashRoute;
    }
    return 'home';
  });
  const [reports, setReports] = useState<CanvasingReport[]>(() =>
    getAllReports()
  );
  const [authNotice, setAuthNotice] = useState<string>('');

  // Pastikan URL hash awal selalu eksplisit agar tombol Back/Forward browser bekerja akurat
  useEffect(() => {
    const expectedHash = `#/${route}`;
    if (window.location.hash !== expectedHash) {
      window.history.replaceState(null, '', expectedHash);
    }
    // Hanya dijalankan sekali saat mount awal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (!currentUser && PROTECTED_ROUTES.includes(nextRoute)) {
      setRoute('login');
      window.location.hash = '#/login';
      return;
    }
    if (currentUser && (nextRoute === 'login' || nextRoute === 'signup')) {
      setRoute('home');
      window.location.hash = '#/home';
      return;
    }
    setRoute(nextRoute);
    if (window.location.hash !== `#/${nextRoute}`) {
      window.location.hash = `#/${nextRoute}`;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const target = parseHashRoute();
      if (!target) {
        setRoute(currentUser ? 'home' : 'login');
        return;
      }
      if (!currentUser && PROTECTED_ROUTES.includes(target)) {
        setRoute('login');
        window.history.replaceState(null, '', '#/login');
        return;
      }
      if (currentUser && (target === 'login' || target === 'signup')) {
        setRoute('home');
        window.history.replaceState(null, '', '#/home');
        return;
      }
      if (target === 'signup') {
        setAuthNotice('');
      }
      setRoute(target);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentUser]);

  const handleLoginSuccess = (user: AuthSessionUser) => {
    setAuthNotice('');
    setCurrentUser(user);
    setReports(getAllReports());
    setRoute('home');
    window.location.hash = '#/home';
  };

  const handleSignUpSuccess = (message: string) => {
    setAuthNotice(message);
    setRoute('login');
    window.location.hash = '#/login';
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setAuthNotice('');
    setRoute('login');
    window.location.hash = '#/login';
  };

  const handleReportCreated = () => {
    setReports(getAllReports());
  };

  const handleUpdateReport = (
    id: number,
    payload: {
      nama: string;
      waktu: string;
      tempat: string;
      alamat: string;
      pelanggan: string;
      fileName?: string;
      imageUrl?: string;
    }
  ) => {
    const result = updateReport(id, payload);
    if (result.ok) {
      setReports(getAllReports());
    }
    return result;
  };

  const handleDeleteReport = (id: number) => {
    if (deleteReport(id)) {
      setReports(getAllReports());
    }
  };

  if (!currentUser) {
    if (route === 'signup') {
      return (
        <SignUpPage
          key="signup-page"
          onSignUpSuccess={handleSignUpSuccess}
          onGoToLogin={() => {
            setAuthNotice('');
            navigate('login');
          }}
        />
      );
    }

    return (
      <LoginPage
        key="login-page"
        notice={authNotice}
        onLoginSuccess={handleLoginSuccess}
        onGoToSignUp={() => {
          setAuthNotice('');
          navigate('signup');
        }}
      />
    );
  }

  switch (route) {
    case 'input-data':
      return (
        <InputDataPage
          onNavigate={navigate}
          onLogout={handleLogout}
          onReportCreated={handleReportCreated}
        />
      );
    case 'overview':
      return (
        <OverviewPage
          reports={reports}
          onUpdateReport={handleUpdateReport}
          onDeleteReport={handleDeleteReport}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
      );
    case 'my-account':
      return (
        <MyAccountPage
          user={currentUser}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
      );
    case 'change-password':
      return (
        <ChangePasswordPage
          user={currentUser}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
      );
    case 'about-us':
      return <AboutUsPage onNavigate={navigate} onLogout={handleLogout} />;
    case 'home':
    default:
      return (
        <HomePage
          reports={reports}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
      );
  }
}
