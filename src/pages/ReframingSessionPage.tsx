import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { useAffirmations } from '../hooks/useAffirmations';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';
import type { SessionMessage } from '../types';

const STAGE_LABELS = ['Exploration', 'Examination', 'Challenge', 'Reframe', 'Integration'];

const ReframingSessionPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { session } = useSession();
  const { createAffirmation } = useAffirmations();

  const [messages, setMessages] = useState<SessionMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [beliefTitle, setBeliefTitle] = useState('');
  const [beliefId, setBeliefId] = useState('');
  const [newAffirmation, setNewAffirmation] = useState('');
  const [savingAffirmation, setSavingAffirmation] = useState(false);
  const [affirmationSaved, setAffirmationSaved] = useState(false);
  const [loadingSession, setLoadingSession] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Stage estimation: every 3 message pairs = 1 stage
  const stageIndex = Math.min(Math.floor(messages.filter(m => m.role === 'user').length / 2), 4);

  useEffect(() => {
    if (!sessionId) return;
    (async () => {
      const { data: sessionData } = await supabase
        .from('reframing_sessions')
        .select('*, beliefs(id, title)')
        .eq('id', sessionId)
        .single();

      if (sessionData) {
        const belief = sessionData.beliefs as { id: string; title: string };
        setBeliefTitle(belief.title);
        setBeliefId(belief.id);
        setIsComplete(sessionData.status === 'completed');
      }

      const { data: msgs } = await supabase
        .from('session_messages')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });

      if (msgs && msgs.length > 0) {
        setMessages(msgs);
      } else {
        // Auto-send first message to get Claude started
        sendMessage('I want to work on this belief.');
      }
      setLoadingSession(false);
    })();
  }, [sessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (text?: string) => {
    const messageText = text ?? input.trim();
    if (!messageText || isLoading || !session) return;
    if (!text) setInput('');

    const optimistic: SessionMessage = {
      id: `temp-${Date.now()}`,
      session_id: sessionId!,
      role: 'user',
      content: messageText,
      created_at: new Date().toISOString(),
    };
    if (!text) setMessages(prev => [...prev, optimistic]);
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('chat', {
        body: { session_id: sessionId, user_message: messageText },
      });

      if (error) throw error;

      const assistantMsg: SessionMessage = {
        id: `assistant-${Date.now()}`,
        session_id: sessionId!,
        role: 'assistant',
        content: data.message,
        created_at: new Date().toISOString(),
      };

      setMessages(prev => {
        const withoutTemp = prev.filter(m => !m.id.startsWith('temp-'));
        const userMsg: SessionMessage = { ...optimistic, id: `user-${Date.now()}` };
        return text ? [...withoutTemp, assistantMsg] : [...withoutTemp, userMsg, assistantMsg];
      });

      if (data.isComplete) {
        setIsComplete(true);
        setNewAffirmation(`I am fully capable and I embrace my potential.`);
      }
    } catch {
      setMessages(prev => prev.filter(m => !m.id.startsWith('temp-')));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAffirmation = async () => {
    if (!newAffirmation.trim() || !beliefId) return;
    setSavingAffirmation(true);
    await createAffirmation(beliefId, newAffirmation.trim());
    await supabase.from('beliefs').update({ status: 'reframed' }).eq('id', beliefId);
    setAffirmationSaved(true);
    setSavingAffirmation(false);
  };

  return (
    <AppLayout title="Reframing Session">
      <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
        {/* Session header */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost btn-xs text-base-content/50" onClick={() => navigate('/reframing')}>
              ← Back
            </button>
            <span className="text-xs text-base-content/40">|</span>
            <span className="text-sm text-base-content/70 truncate">"{beliefTitle}"</span>
          </div>
          {/* Stage progress */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-base-content/40">
              <span>Stage {stageIndex + 1}: {STAGE_LABELS[stageIndex]}</span>
              <span>{stageIndex + 1} / 5</span>
            </div>
            <progress
              className="progress progress-primary w-full h-1.5"
              value={stageIndex + 1}
              max={5}
            />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {loadingSession ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-md text-primary" />
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div
                  key={msg.id || i}
                  className={`chat ${msg.role === 'user' ? 'chat-end' : 'chat-start animate-[slideIn_0.2s_ease-out]'}`}
                  style={msg.role === 'assistant' ? { animationFillMode: 'both' } : undefined}
                >
                  <div className="chat-header text-xs text-base-content/40 mb-1">
                    {msg.role === 'user' ? 'You' : 'Your Guide'}
                  </div>
                  <div className={`chat-bubble text-sm leading-relaxed max-w-[85%] ${
                    msg.role === 'user'
                      ? 'chat-bubble-primary'
                      : 'bg-base-300 text-base-content'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="chat chat-start">
                  <div className="chat-header text-xs text-base-content/40 mb-1">Your Guide</div>
                  <div className="chat-bubble bg-base-300 text-base-content">
                    <span className="loading loading-dots loading-sm" />
                  </div>
                </div>
              )}

              {/* Session complete — save affirmation */}
              {isComplete && (
                <div className="card bg-primary/10 border border-primary/30 mt-4">
                  <div className="card-body gap-3">
                    <h3 className="font-semibold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      ✦ Session Complete
                    </h3>
                    <p className="text-sm text-base-content/70">
                      You've done the inner work. Save your affirmation to begin the 3-6-9 practice.
                    </p>
                    {!affirmationSaved ? (
                      <>
                        <textarea
                          className="textarea textarea-bordered w-full resize-none h-20 text-sm"
                          style={{ fontFamily: 'var(--font-display)' }}
                          value={newAffirmation}
                          onChange={e => setNewAffirmation(e.target.value)}
                          placeholder="Your Rewire Statement..."
                        />
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={handleSaveAffirmation}
                          disabled={savingAffirmation}
                        >
                          {savingAffirmation ? <span className="loading loading-spinner loading-xs" /> : 'Save Affirmation →'}
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="text-success">✓ Affirmation saved</span>
                        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/affirmations')}>
                          Practice Now →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        {!isComplete && (
          <div className="border-t border-base-300 pt-4">
            <div className="flex gap-2">
              <textarea
                className="textarea textarea-bordered flex-1 resize-none text-sm h-14"
                placeholder="Share your thoughts..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                disabled={isLoading}
              />
              <button
                className="btn btn-primary self-end"
                onClick={() => sendMessage()}
                disabled={isLoading || !input.trim()}
              >
                {isLoading ? <span className="loading loading-spinner loading-sm" /> : '→'}
              </button>
            </div>
            <p className="text-xs text-base-content/30 mt-1">Press Enter to send · Shift+Enter for new line</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ReframingSessionPage;
