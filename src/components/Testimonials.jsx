import { motion } from "framer-motion";

function Testimonials() {
  const reviews = [
    {
      name: "Rahul Verma",
      role: "Security Analyst",
      text: "CyberForge completely transformed my cybersecurity career."
    },
    {
      name: "Ayesha Khan",
      role: "Penetration Tester",
      text: "Hands-on labs were industry-level. Highly recommended!"
    },
    {
      name: "Daniel Smith",
      role: "SOC Engineer",
      text: "The mentors and career support helped me land my dream job."
    }
  ];

  return (
    <section className="py-24 bg-white text-center">
      <h2 className="text-4xl font-bold mb-12">What Our Students Say</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-gray-50 p-8 rounded-2xl shadow-lg border"
          >
            <p className="text-gray-600 mb-6">"{review.text}"</p>
            <h4 className="font-semibold text-lg">{review.name}</h4>
            <span className="text-sm text-gray-500">{review.role}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;