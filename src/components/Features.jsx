import { motion } from "framer-motion";
import featureImage from "../assets/features.png"; // apni image yaha daalo

function Features() {
  const features = [
    {
      title: "Hands-on Labs",
      desc: "Practice real-world attack & defense scenarios."
    },
    {
      title: "Industry Experts",
      desc: "Learn from professional security engineers."
    },
    {
      title: "Career Support",
      desc: "Resume building & interview guidance."
    }
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center px-8">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={featureImage}
            alt="Cyber Training"
            className="w-[550px] drop-shadow-2xl"
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Why Choose <span className="text-blue-600">CyberForge?</span>
          </h2>

          <p className="text-gray-500 mb-12">
            Premium learning platform designed for future security experts.
          </p>

          <div className="space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-blue-600">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Features;