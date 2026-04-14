import { ReframingIcon, AffirmationsIcon, ReportsIcon } from '../ui/NavIcons';

const features = [
  {
    Icon: ReframingIcon,
    title: 'Identify & Dissolve the Root Belief',
    body: 'A Socratic AI guide (powered by Claude) leads you through a 5-stage dialogue to surface, challenge, and permanently reframe the core belief blocking you — not the symptom, the source.',
    badge: 'Powered by Claude AI',
    badgeClass: 'badge-primary',
  },
  {
    Icon: AffirmationsIcon,
    title: 'Imprint the New Belief Daily',
    body: "Tesla's 3-6-9 method isn't woo-woo — it's rhythm. 3 repetitions at dawn to set intent. 6 at midday to realign. 9 at night to drive the new program deep while you sleep.",
    badge: 'The Tesla Method',
    badgeClass: 'badge-secondary',
  },
  {
    Icon: ReportsIcon,
    title: 'See the Rewire Happening',
    body: 'Monthly AI-generated reports analyse your session transcripts and track shifts in language, belief patterns, and emotional tone — giving you objective evidence that you are actually changing.',
    badge: 'Evidence-Based Progress',
    badgeClass: 'badge-accent',
  },
];

const HowItWorksSection = () => (
  <section className="py-20 px-4 sm:px-6">
    <div className="max-w-5xl mx-auto space-y-12">

      {/* Header */}
      <div className="text-center space-y-3">
        <p className="text-accent/70 uppercase tracking-widest text-xs font-semibold">
          How It Works
        </p>
        <h2
          className="text-3xl sm:text-4xl font-bold text-base-content"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Three Systems. One Permanent Shift.
        </h2>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map(({ Icon, title, body, badge, badgeClass }) => (
          <div
            key={title}
            className="card bg-base-200 border border-base-300 hover:border-primary/30 transition-colors"
          >
            <div className="card-body gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Icon className="w-5 h-5" />
              </div>
              <h3
                className="font-bold text-base-content text-base leading-snug"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {title}
              </h3>
              <p className="text-accent/70 text-sm leading-relaxed flex-1">{body}</p>
              <div>
                <span className={`badge badge-sm badge-outline ${badgeClass}`}>{badge}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
