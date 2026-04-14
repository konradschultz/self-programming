import { Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';

const HeroSection = () => {
  const { session } = useSession();

  return (
    <section className="relative overflow-hidden">
      {/* Radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,122,122,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center space-y-8">
        {/* Eyebrow */}
        <p className="text-accent/80 uppercase tracking-widest text-xs font-semibold">
          For High-Achievers Who Know Better But Can't Seem To Do Better
        </p>

        {/* H1 */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-base-content leading-tight"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Are You a High-Achiever<br />
          Secretly Asking,{' '}
          <span className="text-primary">'Am I Broken?'</span>
        </h1>

        {/* Subheadline */}
        <p className="text-accent/80 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
          You've read the books. Done the journaling. Listened to all the podcasts.
          Yet the same patterns keep showing up. The problem isn't your effort —
          it's your <span className="text-base-content font-semibold">Operating System.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {session ? (
            <Link to="/dashboard" className="btn btn-secondary btn-lg">
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link to="/auth/sign-up" className="btn btn-secondary btn-lg shadow-lg shadow-secondary/20">
                Rewire Your Mind — Start Free for 7 Days →
              </Link>
              <Link to="/auth/sign-in" className="btn btn-ghost btn-sm text-base-content/50">
                Already have an account? Sign In
              </Link>
            </>
          )}
        </div>

        {/* Trust line */}
        {!session && (
          <p className="text-base-content/30 text-xs tracking-wide">
            No credit card required&nbsp;·&nbsp;Cancel anytime&nbsp;·&nbsp;$9.99/month after trial
          </p>
        )}

        {/* Hero visual — abstract neural pattern */}
        <div className="relative mx-auto mt-4 max-w-2xl">
          <div className="bg-base-200/60 border border-base-300 rounded-2xl p-8 sm:p-12 flex flex-col items-center gap-4">
            {/* Decorative orbital rings */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-3 rounded-full border border-secondary/20 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-6 rounded-full border border-accent/20 animate-[spin_10s_linear_infinite]" />
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary/60" />
              </div>
            </div>
            <p
              className="text-base-content/60 text-sm italic text-center max-w-sm"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              "Something just shifted. This felt like a system designed for my brain, not against it."
            </p>
            <p className="text-accent/50 text-xs">— Self Programming user, Day 7</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
