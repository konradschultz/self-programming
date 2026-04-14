import { Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';

const FinalCTASection = () => {
  const { session } = useSession();

  return (
    <section className="relative overflow-hidden bg-base-200 border-t border-base-300 py-24 px-4 sm:px-6 text-center">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,55,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-2xl mx-auto space-y-6">
        <h2
          className="text-3xl sm:text-5xl font-bold text-base-content"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Stop Getting Ready<br />to Live.
        </h2>

        <p
          className="text-accent text-lg italic leading-relaxed"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          "The invisible ceiling hasn't shattered yet — but you can feel cracks forming."
        </p>

        <p className="text-accent/70 text-base leading-relaxed">
          You've already done the hard part: you know the problem. Now you have the tool.
          Seven days, fifteen minutes a day. That's all the rewire takes to start.
        </p>

        <div className="flex flex-col items-center gap-3 pt-2">
          {session ? (
            <Link to="/dashboard" className="btn btn-secondary btn-lg shadow-lg shadow-secondary/20">
              Go to Dashboard →
            </Link>
          ) : (
            <Link to="/auth/sign-up" className="btn btn-secondary btn-lg shadow-lg shadow-secondary/20">
              Start Your Free Trial — No Card Needed →
            </Link>
          )}
          <p className="text-accent/40 text-sm">
            Join thousands of high-achievers already rewiring.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
