import { Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';

const LandingNav = () => {
  const { session } = useSession();

  return (
    <nav className="sticky top-0 z-50 bg-base-100/95 backdrop-blur-sm border-b border-base-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className="text-xl font-bold text-primary leading-none"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Self<span className="text-secondary">Programming</span>
          </span>
        </Link>

        {/* Nav actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {session ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link
                to="/auth/sign-in"
                className="btn btn-ghost btn-sm hidden sm:inline-flex text-base-content/70"
              >
                Sign In
              </Link>
              <Link to="/auth/sign-up" className="btn btn-primary btn-sm">
                Try Free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default LandingNav;
