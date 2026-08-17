import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FAQ() {
  const faqs = [
    {
      question: "Do I need prior experience in cybersecurity?",
      answer:
        "No, our beginner courses start from fundamentals and gradually move to advanced concepts.",
    },
    {
      question: "Will I get a certificate after completion?",
      answer:
        "Yes, you will receive an industry-recognized certificate after successfully completing the course.",
    },
    {
      question: "Do you provide career support?",
      answer:
        "Yes, we offer resume building, mock interviews, and job assistance.",
    },
    {
      question: "Are the labs practical?",
      answer:
        "Yes, all courses include hands-on labs in real-world simulated environments.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-28 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-gray-500">
            Everything you need to know before enrolling.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 font-semibold flex justify-between items-center"
              >
                {faq.question}
                <span className="text-blue-600 text-xl">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 text-gray-600"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;