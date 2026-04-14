import { useState, useEffect, useRef } from 'react';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useAffirmations } from '../hooks/useAffirmations';
import { useStreak } from '../hooks/useStreak';
import type { AffirmationSessionType } from '../types';

const SESSIONS: { type: AffirmationSessionType; reps: number; label: string }[] = [
  { type: 'morning',   reps: 3, label: 'Morning'   },
  { type: 'afternoon', reps: 6, label: 'Afternoon'  },
  { type: 'evening',   reps: 9, label: 'Evening'    },
];

const AffirmationPage = () => {
  const { affirmations, todayLogs, loading, logCompletion, removeAffirmation } = useAffirmations();
  const [managing, setManaging] = useState(false);
  const { streak } = useStreak();

  const [activeTab, setActiveTab] = useState<AffirmationSessionType>('morning');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [repsCompleted, setRepsCompleted] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [goldFlash, setGoldFlash] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [progressPulse, setProgressPulse] = useState(false);

  // Set default selected affirmation once loaded
  useEffect(() => {
    if (affirmations.length > 0 && !selectedId) {
      setSelectedId(affirmations[0].id);
    }
  }, [affirmations]);

  const currentSession = SESSIONS.find(s => s.type === activeTab)!;
  const selectedAffirmation = affirmations.find(a => a.id === selectedId) ?? null;

  // Completion is tracked per affirmation + session type
  const isSessionDone = (type: AffirmationSessionType, affirmationId: string) =>
    todayLogs.some(l => l.affirmation_id === affirmationId && l.session_type === type);

  const handleRep = async () => {
    const next = repsCompleted + 1;
    setRepsCompleted(next);
    // Pulse the progress ring
    setProgressPulse(true);
    setTimeout(() => setProgressPulse(false), 300);
    if (next >= currentSession.reps && selectedAffirmation) {
      // Flash affirmation text gold before celebrating
      setGoldFlash(true);
      setTimeout(async () => {
        setGoldFlash(false);
        await logCompletion(selectedAffirmation.id, activeTab);
        setCelebrating(true);
      }, 600);
    }
  };

  const handleTabChange = (type: AffirmationSessionType) => {
    setActiveTab(type);
    setRepsCompleted(0);
    setCelebrating(false);
  };

  const handleAffirmationChange = (id: string) => {
    setSelectedId(id);
    setRepsCompleted(0);
    setCelebrating(false);
  };

  const progressPercent = Math.round((repsCompleted / currentSession.reps) * 100);
  const currentIsSessionDone = selectedAffirmation
    ? isSessionDone(activeTab, selectedAffirmation.id)
    : false;

  return (
    <AppLayout title="Affirmations">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              3-6-9 Practice
            </h1>
            <p className="text-accent/70 text-sm mt-1">
              Repetition is how you install the new code.
              {streak > 0 && <span className="text-secondary ml-2">🔥 {streak} day streak</span>}
            </p>
          </div>
          {affirmations.length > 0 && (
            <button
              className="btn btn-ghost btn-sm text-base-content/40 hover:text-base-content shrink-0"
              onClick={() => setManaging(v => !v)}
            >
              {managing ? 'Done' : 'Manage'}
            </button>
          )}
        </div>

        {/* Session tabs */}
        <div className="tabs tabs-boxed bg-base-200">
          {SESSIONS.map(s => {
            const done = selectedAffirmation
              ? isSessionDone(s.type, selectedAffirmation.id)
              : false;
            return (
              <button
                key={s.type}
                className={`tab flex-1 gap-2 ${activeTab === s.type ? 'tab-active' : ''}`}
                onClick={() => handleTabChange(s.type)}
              >
                {s.label}
                {done && <span className="text-success text-xs">✓</span>}
              </button>
            );
          })}
        </div>

        {loading ? <LoadingSpinner /> : affirmations.length === 0 ? (
          <div className="text-center py-16 text-base-content/40">
            <p className="text-4xl mb-3">◉</p>
            <p className="font-semibold">No affirmations yet</p>
            <p className="text-sm mt-1">Complete a reframing session to create your first affirmation.</p>
          </div>
        ) : (
          <>
            {/* Affirmation selector — only shown when there are multiple */}
            {affirmations.length > 1 && (
              <div className="form-control gap-1">
                <label className="label py-0">
                  <span className="label-text text-xs text-base-content/50 uppercase tracking-wider">
                    Practicing affirmation
                  </span>
                </label>
                <select
                  className="select select-bordered w-full text-sm"
                  value={selectedId ?? ''}
                  onChange={e => handleAffirmationChange(e.target.value)}
                >
                  {affirmations.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.content.length > 60 ? a.content.slice(0, 60) + '…' : a.content}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!selectedAffirmation ? null : currentIsSessionDone && !celebrating ? (
              <div className="card bg-success/10 border border-success/30 text-center">
                <div className="card-body gap-3">
                  <div className="text-5xl">✦</div>
                  <h2 className="text-xl font-bold text-success" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {currentSession.label} Complete
                  </h2>
                  <p className="text-accent/70 text-sm">
                    Pattern installed. Come back for the next session.
                  </p>
                  <div className="flex justify-center gap-2 mt-2">
                    {SESSIONS.filter(s => !isSessionDone(s.type, selectedAffirmation.id)).map(s => (
                      <button
                        key={s.type}
                        className="btn btn-sm btn-outline btn-primary"
                        onClick={() => handleTabChange(s.type)}
                      >
                        {s.label} →
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : celebrating ? (
              <div className="card bg-secondary/10 border border-secondary/30 text-center">
                <div className="card-body gap-4">
                  <div className="text-5xl animate-bounce">✦</div>
                  <h2 className="text-2xl font-bold text-secondary" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {currentSession.reps} times. Done.
                  </h2>
                  <p className="text-accent/70 text-sm">
                    Your subconscious is listening. Consistency is how beliefs change.
                  </p>
                  {streak > 0 && (
                    <div className="badge badge-secondary badge-lg gap-1 mx-auto">
                      🔥 {streak} day streak
                    </div>
                  )}
                  <div className="flex justify-center gap-2 flex-wrap">
                    {SESSIONS.filter(s => s.type !== activeTab && !isSessionDone(s.type, selectedAffirmation.id)).map(s => (
                      <button key={s.type} className="btn btn-sm btn-primary" onClick={() => handleTabChange(s.type)}>
                        {s.label} →
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Affirmation display */}
                <div className="card bg-base-200 border border-base-300">
                  <div className="card-body text-center gap-3">
                    <p className="text-xs text-accent/50 uppercase tracking-widest">Your Rewire Statement</p>
                    <p
                      className={`text-xl font-normal leading-relaxed transition-colors duration-300 ${goldFlash ? 'text-secondary' : 'text-base-content'}`}
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      "{selectedAffirmation.content}"
                    </p>
                    <p className="text-xs text-accent/50">{currentSession.reps} repetitions</p>
                  </div>
                </div>

                {/* Progress ring */}
                <div className="flex flex-col items-center gap-4">
                  <div
                    ref={progressRef}
                    className={`radial-progress text-primary text-2xl font-bold transition-transform duration-300 ${progressPulse ? 'scale-110' : 'scale-100'}`}
                    style={{
                      '--value': progressPercent,
                      '--size': '8rem',
                      '--thickness': '6px',
                    } as React.CSSProperties}
                  >
                    {repsCompleted}/{currentSession.reps}
                  </div>
                  <p className="text-sm text-accent/60">
                    {currentSession.reps - repsCompleted} remaining
                  </p>
                </div>

                {/* Rep button */}
                <button
                  className="btn btn-secondary w-full h-16 text-lg font-bold"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                  onClick={handleRep}
                >
                  I Said It
                </button>
                <p className="text-center text-xs text-base-content/30">
                  Say your affirmation out loud, then tap the button.
                </p>
              </div>
            )}
          </>
        )}
        {/* Manage panel */}
        {managing && affirmations.length > 0 && (
          <div className="card bg-base-200 border border-base-300">
            <div className="card-body gap-3">
              <h3 className="font-semibold text-base-content text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Your Affirmations
              </h3>
              <ul className="space-y-2">
                {affirmations.map(a => (
                  <li key={a.id} className="flex items-start justify-between gap-3 bg-base-300/50 rounded-lg px-3 py-2">
                    <p className="text-sm text-base-content/80 leading-snug flex-1">"{a.content}"</p>
                    <button
                      className="btn btn-ghost btn-xs text-error/60 hover:text-error shrink-0 mt-0.5"
                      onClick={async () => {
                        await removeAffirmation(a.id);
                        if (selectedId === a.id) setSelectedId(null);
                      }}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-base-content/30">Removed affirmations are hidden but your practice history is preserved.</p>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AffirmationPage;
