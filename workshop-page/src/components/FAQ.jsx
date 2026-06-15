function FAQ() {
  const faqs = [
    {
      question: "Do students need prior coding experience?",
      answer: "No, this workshop is beginner-friendly."
    },
    {
      question: "Will recordings be provided?",
      answer: "Yes, all sessions will be recorded."
    },
    {
      question: "Will students receive a certificate?",
      answer: "Yes, certificates will be awarded after completion."
    }
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <h3 className="font-semibold text-lg mb-2">
                {faq.question}
              </h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;