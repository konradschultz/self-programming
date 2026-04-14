import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';
import { useBeliefs } from '../hooks/useBeliefs';
import { useAffirmations } from '../hooks/useAffirmations';

const generateAffirmation = (belief: string): string => {
  const lower = belief.toLowerCase().trim();

  // Pattern-based positive rewrites — ordered most-specific first
  const patterns: [RegExp, string][] = [
    [/not smart enough/i,       'intelligent, capable, and more than enough'],
    [/not good enough/i,        'more than good enough, exactly as I am'],
    [/not worthy/i,             'completely worthy of love, success, and happiness'],
    [/not deserving/i,          'fully deserving of everything I desire'],
    [/not enough/i,             'more than enough'],
    [/a fraud/i,                'genuine, capable, and deserving of my success'],
    [/an imposter/i,            'exactly where I belong, earning my place every day'],
    [/failure/i,                'someone who learns, grows, and keeps going'],
    [/stuck/i,                  'constantly evolving and moving forward'],
    [/not lovable/i,            'deeply lovable and worthy of connection'],
    [/unlovable/i,              'deeply lovable and worthy of connection'],
    [/broken/i,                 'whole, resilient, and capable of healing'],
    [/don.t believe in myself/i,'building unshakeable belief in myself every day'],
    [/no coming back/i,         'always capable of finding my way back'],
    [/too far gone/i,           'never too far gone — I always have the power to begin again'],
    [/not capable/i,            'capable of far more than I realise'],
    [/not confident/i,          'growing more confident and grounded every day'],
    [/not strong/i,             'stronger than I know'],
    [/weak/i,                   'resilient, strong, and capable of handling whatever comes'],
    [/always mess/i,            'learning from every experience and getting better'],
    [/never succeed/i,          'fully capable of success — it is my natural state'],
    [/don.t deserve/i,          'completely deserving of abundance and joy'],
    [/will never/i,             'capable of achieving everything I set my mind to'],
  ];

  for (const [pattern, positive] of patterns) {
    if (pattern.test(lower)) {
      return `I am ${positive}.`;
    }
  }

  // Generic fallback — extract the core subject without the negative framing
  // Strip leading "I am/feel/think/believe/will never" etc.
  const stripped = belief
    .replace(/^i('m| am| feel| think| believe| will never| can't| cannot| don't| do not)\s+/i, '')
    .replace(/^(not |never |no longer )/i, '')
    .trim();

  // If the stripped result is short and usable, build from it
  if (stripped.length > 0 && stripped.length < 60) {
    return `I am releasing the belief that holds me back, and I step fully into my power and potential.`;
  }

  return `I am releasing the belief that holds me back, and I step fully into my power and potential.`;
};

const STEPS = ['Welcome', 'Your Belief', 'Your Affirmation'];

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { updateProfile } = useProfile();
  const { createBelief } = useBeliefs();
  const { createAffirmation } = useAffirmations();

  const [step, setStep] = useState(1);
  const [beliefText, setBeliefText] = useState('');
  const [affirmation, setAffirmation] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleBeliefContinue = () => {
    if (!beliefText.trim()) return;
    setAffirmation(generateAffirmation(beliefText.trim()));
    setStep(3);
  };

  const handleStart = async () => {
    setSaving(true);
    setError('');
    try {
      const { data: belief, error: beliefErr } = await createBelief(beliefText.trim());
      if (beliefErr || !belief) throw new Error('Failed to save belief');
      const { error: affErr } = await createAffirmation(belief.id, affirmation);
      if (affErr) throw new Error('Failed to save affirmation');
      const { error: profileErr } = await updateProfile({ core_belief: beliefText.trim() });
      if (profileErr) throw new Error('Failed to update profile');
      navigate('/dashboard');
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center px-4 py-12">
      {/* Step indicator */}
      <ul className="steps steps-horizontal mb-10 w-full max-w-sm">
        {STEPS.map((label, i) => (
          <li key={label} className={`step text-xs ${step > i ? 'step-primary' : ''}`}>{label}</li>
        ))}
      </ul>

      <div className="card w-full max-w-lg bg-base-200 shadow-2xl border border-base-300">
        <div className="card-body gap-6 p-8">

          {/* Step 1 — Welcome */}
          {step === 1 && (
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl">◎</div>
              <div>
                <h1 className="text-3xl font-bold text-base-content mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Break Through Your<br />Invisible Ceiling
                </h1>
                <p className="text-accent/80 text-sm leading-relaxed max-w-sm">
                  You're here because a part of you knows you're capable of more. This app will help you identify the belief holding you back — and permanently rewire it.
                </p>
              </div>
              <div className="bg-base-300/50 rounded-xl p-4 text-sm text-base-content/70 text-left w-full">
                <p className="font-semibold text-primary mb-1">What we'll do together:</p>
                <ul className="space-y-1">
                  <li>→ Identify your core limiting belief</li>
                  <li>→ Reframe it with AI-guided dialogue</li>
                  <li>→ Imprint a new belief with the 3-6-9 method</li>
                </ul>
              </div>
              <button className="btn btn-primary w-full" onClick={() => setStep(2)}>Begin →</button>
            </div>
          )}

          {/* Step 2 — Belief input */}
          {step === 2 && (
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-2xl font-bold text-base-content mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Name the belief.
                </h2>
                <p className="text-accent/80 text-sm">
                  What belief is acting as your mental ceiling right now? Be honest — this is just between you and the app.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-base-content/40 uppercase tracking-wider">Examples</p>
                <div className="flex flex-wrap gap-2">
                  {["I'm not good enough", "I'm a fraud", "I don't deserve success", "I'm not smart enough"].map(eg => (
                    <button
                      key={eg}
                      className="badge badge-outline badge-sm cursor-pointer hover:badge-primary transition-colors"
                      onClick={() => setBeliefText(eg)}
                    >
                      {eg}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                className="textarea textarea-bordered w-full h-28 resize-none text-sm"
                placeholder="Type your limiting belief here..."
                value={beliefText}
                onChange={e => setBeliefText(e.target.value)}
              />
              <div className="flex gap-3">
                <button className="btn btn-ghost flex-1" onClick={() => setStep(1)}>← Back</button>
                <button
                  className="btn btn-primary flex-1"
                  onClick={handleBeliefContinue}
                  disabled={!beliefText.trim()}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Affirmation confirmation */}
          {step === 3 && (
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-2xl font-bold text-base-content mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Your new truth.
                </h2>
                <p className="text-accent/80 text-sm">
                  This is the Rewire Statement you'll practice daily using the 3-6-9 method. You can refine it after your first AI session.
                </p>
              </div>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-5 text-center">
                <p className="text-xs text-accent/60 uppercase tracking-wider mb-2">Your Rewire Statement</p>
                <p className="text-lg font-normal text-base-content leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
                  "{affirmation}"
                </p>
              </div>
              <textarea
                className="textarea textarea-bordered w-full h-20 resize-none text-sm"
                value={affirmation}
                onChange={e => setAffirmation(e.target.value)}
                placeholder="Edit your affirmation..."
              />
              {error && <div className="alert alert-error text-sm"><span>{error}</span></div>}
              <div className="flex gap-3">
                <button className="btn btn-ghost flex-1" onClick={() => setStep(2)}>← Back</button>
                <button
                  className="btn btn-secondary flex-1"
                  onClick={handleStart}
                  disabled={saving || !affirmation.trim()}
                >
                  {saving ? <span className="loading loading-spinner loading-sm" /> : 'Start My Journey →'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
