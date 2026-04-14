import { Navigate, Outlet } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const OnboardingProtectedRoute = () => {
  const { loading, isOnboarded } = useProfile();
  if (loading) return <LoadingSpinner />;
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;
  return <Outlet />;
};

export default OnboardingProtectedRoute;
