const painPoints = [
  {
    label: 'The Content Loop',
    body: 'Wake up. Listen to a podcast. Feel inspired for 20 minutes. Fall back into the same anxious pattern by 10 AM. Repeat. You\'re not failing because you lack motivation — you\'re failing because motivation operates at the conscious level, and the block runs deeper.',
  },
  {
    label: 'The Invisible Ceiling',
    body: 'You know exactly what you need to do: start the business, set the boundary, ask for the raise. But there\'s a physical \'weight\' that stops you every time you get close. This isn\'t laziness. It\'s your subconscious running a protection program it installed years ago.',
  },
  {
    label: 'The Self-Sabotage Cycle',
    body: 'Three great days — meditating, focused, on fire. Then you blow it all up. Not because you\'re weak. Because your subconscious hasn\'t caught up with who you\'re trying to become. It\'s running code from a previous version of you.',
  },
];

const PainSection = () => (
  <section className="py-20 px-4 sm:px-6">
    <div className="max-w-4xl mx-auto space-y-12">

      {/* Header */}
      <div className="text-center space-y-3">
        <p className="text-accent/70 uppercase tracking-widest text-xs font-semibold">
          You're Not Alone. And You're Not Broken.
        </p>
        <h2
          className="text-3xl sm:text-4xl font-bold text-base-content"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          You've Done Everything Right.<br className="hidden sm:block" />
          So Why Are You Still Stuck?
        </h2>
        <p className="text-accent/70 text-base max-w-2xl mx-auto leading-relaxed">
          The problem isn't lack of effort. It's that the tools you've been using were designed
          for your conscious mind — but the real blocks live somewhere else entirely.
        </p>
      </div>

      {/* Pain cards */}
      <div className="space-y-4">
        {painPoints.map(point => (
          <div
            key={point.label}
            className="bg-base-200 border border-base-300 border-l-4 border-l-primary rounded-xl px-6 py-5 space-y-2"
          >
            <p className="text-primary uppercase text-xs tracking-widest font-semibold">
              {point.label}
            </p>
            <p className="text-base-content/80 text-sm leading-relaxed">
              {point.body}
            </p>
          </div>
        ))}
      </div>

      {/* Diary quote */}
      <div className="text-center space-y-2 pt-4">
        <p
          className="text-accent/80 text-lg italic leading-relaxed max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          "She knows what to do. She just can't make herself do it.
          She's starting to wonder if she's fundamentally broken."
        </p>
        <p className="text-base-content/30 text-xs">
          — From the diary of a Self Programming user, Day 0
        </p>
      </div>
    </div>
  </section>
);

export default PainSection;
