import { Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';

const features = [
  'Unlimited AI Reframing Sessions',
  'Daily 3-6-9 Affirmation Engine',
  'Monthly Subconscious Shift Reports',
  'Streak Tracking & Progress Dashboard',
  'Cancel Anytime',
];

const PricingSection = () => {
  const { session } = useSession();

  return (
    <section className="py-20 px-4 sm:px-6 bg-primary/5 border-y border-primary/10">
      <div className="max-w-lg mx-auto space-y-8 text-center">

        {/* Header */}
        <div className="space-y-3">
          <p className="text-accent/70 uppercase tracking-widest text-xs font-semibold">
            Simple Pricing
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-base-content"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Less Than Your Morning Coffee.<br />More Than Therapy.
          </h2>
        </div>

        {/* Pricing card */}
        <div className="card bg-base-200 border-2 border-secondary/40 shadow-xl shadow-secondary/10">
          <div className="card-body gap-5 items-center">
            {/* Price */}
            <div className="text-center">
              <div className="flex items-end justify-center gap-1">
                <span className="text-5xl font-bold text-secondary" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  $9.99
                </span>
                <span className="text-accent/60 text-base mb-1">/month</span>
              </div>
              <p className="text-accent/60 text-sm mt-1">After your 7-day free trial</p>
            </div>

            {/* Features */}
            <ul className="w-full space-y-2 text-left">
              {features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-base-content/80">
                  <span className="text-success shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            {session ? (
              <Link to="/dashboard" className="btn btn-secondary btn-lg w-full">
                Go to Dashboard →
              </Link>
            ) : (
              <Link to="/auth/sign-up" className="btn btn-secondary btn-lg w-full">
                Start Your Free 7-Day Trial →
              </Link>
            )}

            <p className="text-base-content/40 text-xs">No credit card required. Cancel anytime.</p>

            {/* Compare */}
            <p className="text-base-content/30 text-xs text-center border-t border-base-300 pt-3 w-full">
              vs. $200/hr for therapy · $2,000 masterminds · Apps that don't address the root
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
