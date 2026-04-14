import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useBeliefs } from '../hooks/useBeliefs';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';

const statusColors: Record<string, string> = {
  active: 'badge-primary',
  reframed: 'badge-success',
  archived: 'badge-ghost',
};

const ReframingPage = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const { beliefs, loading, createBelief } = useBeliefs();
  const [showForm, setShowForm] = useState(false);
  const [newBelief, setNewBelief] = useState('');
  const [creating, setCreating] = useState(false);

  const handleAddBelief = async () => {
    if (!newBelief.trim()) return;
    setCreating(true);
    await createBelief(newBelief.trim());
    setNewBelief('');
    setShowForm(false);
    setCreating(false);
  };

  const startSession = async (beliefId: string) => {
    const { data, error } = await supabase
      .from('reframing_sessions')
      .insert({ user_id: session!.user.id, belief_id: beliefId })
      .select()
      .single();
    if (!error && data) navigate(`/reframing/${data.id}`);
  };

  return (
    <AppLayout title="Reframing">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Your Beliefs
            </h1>
            <p className="text-accent/70 text-sm mt-1">
              Your beliefs are the source code. Let's rewrite them.
            </p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
            {showForm ? '✕ Cancel' : '+ Name a Ceiling'}
          </button>
        </div>

        {/* Add belief form */}
        {showForm && (
          <div className="card bg-base-200 border border-primary/30">
            <div className="card-body gap-3">
              <h3 className="font-semibold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Name the belief holding you back
              </h3>
              <textarea
                className="textarea textarea-bordered w-full resize-none h-24 text-sm"
                placeholder="e.g. I'm not good enough, I don't deserve success..."
                value={newBelief}
                onChange={e => setNewBelief(e.target.value)}
              />
              <div className="flex gap-2 justify-end">
                <button className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleAddBelief}
                  disabled={creating || !newBelief.trim()}
                >
                  {creating ? <span className="loading loading-spinner loading-xs" /> : 'Add Belief'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Beliefs list */}
        {loading ? <LoadingSpinner /> : (
          <div className="space-y-3">
            {beliefs.length === 0 && (
              <div className="text-center py-16 text-base-content/40">
                <p className="text-4xl mb-3">◎</p>
                <p className="font-semibold">No beliefs yet</p>
                <p className="text-sm mt-1">Add your first limiting belief to begin your journey.</p>
              </div>
            )}
            {beliefs.map(belief => (
              <div key={belief.id} className="card bg-base-200 border border-base-300 hover:border-base-content/20 transition-colors">
                <div className="card-body py-4 px-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-base-content font-medium text-sm leading-snug">{belief.title}</p>
                      <p className="text-base-content/40 text-xs mt-1">
                        Added {new Date(belief.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`badge badge-sm ${statusColors[belief.status]}`}>{belief.status}</span>
                      {belief.status === 'active' && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => startSession(belief.id)}
                        >
                          Start Session →
                        </button>
                      )}
                      {belief.status === 'reframed' && (
                        <span className="text-success text-sm">✦ Reframed</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ReframingPage;
