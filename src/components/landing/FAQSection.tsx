const faqs = [
  {
    q: 'Is this just another affirmation app?',
    a: "No. Most affirmation apps ask you to repeat phrases without addressing why you don't believe them. Self Programming uses AI-guided Socratic dialogue to first dissolve the root belief, then uses the 3-6-9 method to install the replacement. It's the rewrite before the affirmation.",
  },
  {
    q: "How is the AI different from Googling 'how to fix limiting beliefs'?",
    a: 'The Claude-powered guide adapts to your specific responses in real time. It asks follow-up questions based on what you say, not a generic script. No article can do that.',
  },
  {
    q: "I've tried journaling and it didn't stick. Why is this different?",
    a: 'Journaling requires discipline to do consistently without guidance. Self Programming provides the structure, the prompts, and the accountability through streaks and smart notifications — removing the friction that caused you to stop before.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Session transcripts are encrypted. All personally identifiable information is anonymized before any data is processed by the AI. You can delete your data at any time from Settings.',
  },
  {
    q: "What if I don't see results?",
    a: "Most users report a noticeable 'shift' within the first 7 days — which is why the free trial is 7 days, not 3. If you complete the trial consistently and feel no shift, cancellation is one tap. No questions, no guilt.",
  },
];

const FAQSection = () => (
  <section className="py-20 px-4 sm:px-6">
    <div className="max-w-2xl mx-auto space-y-8">

      {/* Header */}
      <div className="text-center space-y-2">
        <h2
          className="text-2xl sm:text-3xl font-bold text-base-content"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          You Have Questions. We Respect That.
        </h2>
      </div>

      {/* FAQ accordion */}
      <div className="space-y-3">
        {faqs.map(({ q, a }) => (
          <div key={q} className="collapse collapse-arrow bg-base-200 border border-base-300 rounded-xl">
            <input type="checkbox" />
            <div
              className="collapse-title font-semibold text-sm text-base-content pr-8"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {q}
            </div>
            <div className="collapse-content text-sm text-accent/80 leading-relaxed">
              <p>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
