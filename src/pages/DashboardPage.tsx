import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import StatCard from '../components/ui/StatCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useProfile } from '../hooks/useProfile';
import { useBeliefs } from '../hooks/useBeliefs';
import { useAffirmations } from '../hooks/useAffirmations';
import { useStreak } from '../hooks/useStreak';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

const statusColors: Record<string, string> = {
  active: 'badge-primary',
  reframed: 'badge-success',
  archived: 'badge-ghost',
};

const DashboardPage = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const { profile } = useProfile();
  const { beliefs, loading: beliefsLoading } = useBeliefs();
  const { affirmations, todayLogs } = useAffirmations();
  const { streak } = useStreak();

  const displayName = profile?.display_name || session?.user.email?.split('@')[0] || 'there';
  const reframedCount = beliefs.filter(b => b.status === 'reframed').length;
  const activeAffirmation = affirmations[0] ?? null;

  const completedToday = (type: string) =>
    todayLogs.some(l => {
      const aff = affirmations.find(a => a.id === l.affirmation_id);
      return aff && l.session_type === type;
    });

  const startReframingSession = async (beliefId: string) => {
    const { data, error } = await supabase
      .from('reframing_sessions')
      .insert({ user_id: session!.user.id, belief_id: beliefId })
      .select()
      .single();
    if (!error && data) navigate(`/reframing/${data.id}`);
  };

  const activeBeliefs = beliefs.filter(b => b.status === 'active');
  const recentBeliefs = beliefs.slice(0, 3);

  return (
    <AppLayout title="Dashboard">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {getGreeting()}, {displayName}.
          </h1>
          <p className="text-accent/70 text-sm mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Day Streak" value={streak} icon="🔥" accent />
          <StatCard label="Beliefs Reframed" value={reframedCount} icon="✦" />
          <StatCard label="Active Beliefs" value={activeBeliefs.length} icon="◎" />
        </div>

        {/* Today's practice */}
        {activeAffirmation && (
          <div className="card bg-base-200 border border-primary/20 shadow-md">
            <div className="card-body gap-4">
              <div className="flex items-center justify-between">
                <h2 className="card-title text-base-content text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Today's Affirmation
                </h2>
                <div className="flex gap-2">
                  {['morning', 'afternoon', 'evening'].map(t => (
                    <span key={t} className={`badge badge-sm ${completedToday(t) ? 'badge-primary' : 'badge-ghost'}`}>
                      {t === 'morning' ? '3×' : t === 'afternoon' ? '6×' : '9×'}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-base-content/90 italic text-lg leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
                "{activeAffirmation.content}"
              </p>
              <div className="card-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate('/affirmations')}
                >
                  Practice Now →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className="card bg-base-200 border border-base-300 hover:border-primary/40 cursor-pointer transition-colors"
            onClick={() => navigate('/reframing')}
          >
            <div className="card-body">
              <div className="text-3xl mb-2">◎</div>
              <h3 className="font-semibold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Start Reframing Session
              </h3>
              <p className="text-sm text-accent/70">Challenge the belief that's been running your Operating System.</p>
            </div>
          </div>
          <div
            className="card bg-base-200 border border-base-300 hover:border-secondary/40 cursor-pointer transition-colors"
            onClick={() => navigate('/affirmations')}
          >
            <div className="card-body">
              <div className="text-3xl mb-2">◉</div>
              <h3 className="font-semibold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Daily Practice
              </h3>
              <p className="text-sm text-accent/70">Repeat your Rewire Statement to overwrite the old pattern.</p>
            </div>
          </div>
        </div>

        {/* Recent beliefs */}
        {!beliefsLoading && recentBeliefs.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-base-content mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Your Beliefs
            </h2>
            <div className="space-y-2">
              {recentBeliefs.map(b => (
                <div key={b.id} className="flex items-center justify-between bg-base-200 rounded-xl px-4 py-3 border border-base-300">
                  <span className="text-sm text-base-content/80 truncate max-w-xs">{b.title}</span>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <span className={`badge badge-sm ${statusColors[b.status]}`}>{b.status}</span>
                    {b.status === 'active' && (
                      <button
                        className="btn btn-xs btn-ghost text-primary"
                        onClick={() => startReframingSession(b.id)}
                      >
                        Session →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {beliefs.length > 3 && (
              <button className="btn btn-ghost btn-sm mt-2 text-primary" onClick={() => navigate('/reframing')}>
                View all {beliefs.length} beliefs →
              </button>
            )}
          </div>
        )}

        {beliefsLoading && <LoadingSpinner />}
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
