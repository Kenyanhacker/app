const faqs = [
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on complexity. Simple websites take 2-3 weeks, while complex applications can take 8-16 weeks. We'll provide a detailed timeline during our initial consultation.",
    },
    {
      question:
        "Do you offer ongoing support after project completion?",
      answer:
        "Yes! All our projects include support periods ranging from 30 days to 6 months depending on the package. We also offer extended maintenance contracts for ongoing support.",
    },
    {
      question: "Can you work with our existing systems?",
      answer:
        "Absolutely. We specialize in integrating with existing systems and can work with most platforms and technologies. We'll assess your current setup during the consultation.",
    },
    {
      question: "What's included in your pricing?",
      answer:
        "Our pricing includes all development work, testing, deployment, and the specified support period. We provide transparent pricing with no hidden fees.",
    },
  ];

export function FaqSection({ isVisible }) {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-6">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          id="faq"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/30 transition-all duration-300 transform hover:scale-[1.02] ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h4 className="text-xl font-bold text-white mb-3">
                {faq.question}
              </h4>
              <p className="text-gray-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
