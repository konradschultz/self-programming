interface Props {
  label: string;
  value: string | number;
  icon?: string;
  accent?: boolean;
}

const StatCard = ({ label, value, icon, accent }: Props) => (
  <div className={`stat bg-base-200 rounded-2xl ${accent ? 'border border-secondary/40' : ''}`}>
    {icon && <div className="stat-figure text-2xl">{icon}</div>}
    <div className="stat-title text-base-content/60 text-sm">{label}</div>
    <div className={`stat-value text-3xl ${accent ? 'text-secondary' : 'text-primary'}`}>{value}</div>
  </div>
);

export default StatCard;
