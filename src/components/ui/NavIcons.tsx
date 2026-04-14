interface IconProps {
  className?: string;
}

export const DashboardIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="5" cy="5" r="1.5" />
    <circle cx="15" cy="5" r="1.5" />
    <circle cx="5" cy="15" r="1.5" />
    <circle cx="15" cy="15" r="1.5" />
    <line x1="5" y1="5" x2="15" y2="5" />
    <line x1="5" y1="5" x2="5" y2="15" />
    <line x1="15" y1="5" x2="15" y2="15" />
    <line x1="5" y1="15" x2="15" y2="15" />
    <line x1="5" y1="5" x2="15" y2="15" />
  </svg>
);

export const ReframingIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 10a6 6 0 1 1 2 4.5" />
    <polyline points="4,14 4,10 8,10" />
    <line x1="10" y1="7" x2="10" y2="10" />
    <circle cx="10" cy="11.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const AffirmationsIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <circle cx="10" cy="10" r="2" />
    <line x1="10" y1="2" x2="10" y2="5" />
    <line x1="10" y1="15" x2="10" y2="18" />
    <line x1="2" y1="10" x2="5" y2="10" />
    <line x1="15" y1="10" x2="18" y2="10" />
    <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
    <line x1="13.66" y1="13.66" x2="15.78" y2="15.78" />
    <line x1="15.78" y1="4.22" x2="13.66" y2="6.34" />
    <line x1="6.34" y1="13.66" x2="4.22" y2="15.78" />
  </svg>
);

export const ReportsIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="3,15 7,10 11,12 17,5" />
    <circle cx="17" cy="5" r="1.5" fill="currentColor" stroke="none" />
    <line x1="3" y1="18" x2="17" y2="18" />
  </svg>
);

export const SettingsIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <line x1="3" y1="6" x2="17" y2="6" />
    <line x1="3" y1="10" x2="17" y2="10" />
    <line x1="3" y1="14" x2="17" y2="14" />
    <circle cx="7" cy="6" r="2" fill="var(--color-base-200, #22303A)" />
    <circle cx="13" cy="10" r="2" fill="var(--color-base-200, #22303A)" />
    <circle cx="7" cy="14" r="2" fill="var(--color-base-200, #22303A)" />
  </svg>
);
