import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Do I need prior experience?",
      answer: "No, our courses start from beginner level."
    },
    {
      question: "Are the labs practical?",
      answer: "Yes, all labs simulate real-world cybersecurity scenarios."
    },
    {
      question: "Do you provide certificates?",
      answer: "Yes, industry-recognized certificates are provided."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-4 border rounded-xl bg-white p-5 cursor-pointer"
            onClick={() =>
              setActiveIndex(activeIndex === index ? null : index)
            }
          >
            <h3 className="font-semibold">{faq.question}</h3>
            {activeIndex === index && (
              <p className="mt-3 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;