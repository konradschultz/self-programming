import { NavLink, useNavigate } from 'react-router-dom';
import supabase from '../../supabase';
import { DashboardIcon, ReframingIcon, AffirmationsIcon, ReportsIcon, SettingsIcon } from '../ui/NavIcons';

const navItems = [
  { to: '/dashboard',    label: 'Dashboard',    Icon: DashboardIcon    },
  { to: '/reframing',    label: 'Reframing',    Icon: ReframingIcon    },
  { to: '/affirmations', label: 'Affirmations', Icon: AffirmationsIcon },
  { to: '/reports',      label: 'Reports',      Icon: ReportsIcon      },
  { to: '/settings',     label: 'Settings',     Icon: SettingsIcon     },
];

interface Props {
  children: React.ReactNode;
  title?: string;
}

const AppLayout = ({ children, title }: Props) => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/auth/sign-in');
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-base-100">
      <input id="app-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col">
        {/* Mobile header */}
        <div className="navbar bg-base-200 lg:hidden sticky top-0 z-10 border-b border-base-300">
          <div className="flex-none">
            <label htmlFor="app-drawer" className="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
          </div>
          <div className="flex-1">
            <span className="text-lg font-bold text-primary px-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {title || 'Self Programming'}
            </span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-20">
        <label htmlFor="app-drawer" aria-label="close sidebar" className="drawer-overlay" />
        <aside className="flex flex-col w-64 min-h-full bg-base-200 border-r border-base-300">
          {/* Brand */}
          <div className="px-6 py-8 border-b border-base-300">
            <h1 className="text-xl font-bold text-primary leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Self<br />Programming
            </h1>
            <p className="text-xs text-accent/60 mt-1">Rewire. Reprogram. Rise.</p>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4">
            <ul className="menu menu-md gap-1 p-0">
              {navItems.map(item => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl transition-all duration-150 ${
                        isActive
                          ? 'bg-primary/15 text-primary font-semibold border-l-2 border-primary pl-3'
                          : 'text-base-content/70 hover:bg-base-300 hover:text-base-content border-l-2 border-transparent pl-3'
                      }`
                    }
                  >
                    <item.Icon className="w-5 h-5 shrink-0" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sign out */}
          <div className="px-3 py-4 border-t border-base-300">
            <button
              onClick={handleSignOut}
              className="btn btn-ghost btn-sm w-full justify-start gap-3 text-base-content/50 hover:text-error"
            >
              <span>⬡</span> Sign Out
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AppLayout;
