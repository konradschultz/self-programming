const testimonials = [
  {
    quote:
      "I'd tried everything. Journaling, therapy, vision boards. I downloaded Self Programming at 2:47 AM during one of those nights where I just couldn't stop the spiral. Something about the AI asking me why I believed what I believed — not just telling me to think positive — hit differently. By week three, I caught myself doing the thing I'd been 'getting ready' to do for two years.",
    name: 'Priya S.',
    role: 'Founder & Consultant',
  },
  {
    quote:
      "I'm a data person. I needed evidence, not affirmations. The Shift Reports showed me, objectively, that the phrase 'I can't handle this' disappeared from my session transcripts after 28 days. That's not placebo. That's wiring change.",
    name: 'Marcus T.',
    role: 'Operations Director',
  },
  {
    quote:
      "I wasn't broken. I was running on corrupted code. Fifteen minutes a day — the AI session and the 3-6-9 practice — and my invisible ceiling started developing cracks. I launched the consultancy I'd been ghost-planning for three years. The ceiling is still coming down.",
    name: 'Elena V.',
    role: 'Senior PM → Founder',
  },
];

const TestimonialsSection = () => (
  <section className="bg-base-200 py-20 px-4 sm:px-6 border-y border-base-300">
    <div className="max-w-5xl mx-auto space-y-12">

      {/* Header */}
      <div className="text-center space-y-3">
        <p className="text-accent/70 uppercase tracking-widest text-xs font-semibold">
          Real Shifts. Real People.
        </p>
        <h2
          className="text-3xl sm:text-4xl font-bold text-base-content"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          The Invisible Ceiling Can Come Down.
        </h2>
      </div>

      {/* Testimonial cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map(({ quote, name, role }) => (
          <div
            key={name}
            className="card bg-base-100 border border-base-300 flex flex-col"
          >
            <div className="card-body gap-4 flex-1">
              <div className="text-secondary text-2xl leading-none">"</div>
              <p
                className="text-base-content/80 text-base leading-relaxed flex-1 italic"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {quote}
              </p>
              <div className="pt-2 border-t border-base-300">
                <p className="text-base-content font-semibold text-sm">{name}</p>
                <p className="text-accent/60 text-xs">{role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
