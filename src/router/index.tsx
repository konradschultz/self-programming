import { createBrowserRouter } from 'react-router-dom';
import Providers from '../Providers.tsx';
import NotFoundPage from '../pages/404Page.tsx';
import SignInPage from '../pages/auth/SignInPage.tsx';
import SignUpPage from '../pages/auth/SignUpPage.tsx';
import LandingPage from '../pages/LandingPage.tsx';
import OnboardingPage from '../pages/OnboardingPage.tsx';
import DashboardPage from '../pages/DashboardPage.tsx';
import ReframingPage from '../pages/ReframingPage.tsx';
import ReframingSessionPage from '../pages/ReframingSessionPage.tsx';
import AffirmationPage from '../pages/AffirmationPage.tsx';
import SettingsPage from '../pages/SettingsPage.tsx';
import ReportsPage from '../pages/ReportsPage.tsx';
import AuthProtectedRoute from './AuthProtectedRoute.tsx';
import OnboardingProtectedRoute from './OnboardingProtectedRoute.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Providers />,
    children: [
      // Root → landing page (public)
      { index: true, element: <LandingPage /> },

      // Public auth routes
      { path: 'auth/sign-in', element: <SignInPage /> },
      { path: 'auth/sign-up', element: <SignUpPage /> },

      // Auth required
      {
        element: <AuthProtectedRoute />,
        children: [
          // Onboarding — auth required, profile not required
          { path: 'onboarding', element: <OnboardingPage /> },

          // Fully onboarded — auth + profile required
          {
            element: <OnboardingProtectedRoute />,
            children: [
              { path: 'dashboard',                element: <DashboardPage /> },
              { path: 'reframing',                element: <ReframingPage /> },
              { path: 'reframing/:sessionId',     element: <ReframingSessionPage /> },
              { path: 'affirmations',             element: <AffirmationPage /> },
              { path: 'reports',                  element: <ReportsPage /> },
              { path: 'settings',                 element: <SettingsPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);

export default router;
