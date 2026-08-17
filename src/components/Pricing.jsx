import { motion } from "framer-motion";

function Pricing() {
  const plans = [
    {
      name: "1 Month Access",
      price: "₹99",
      duration: "per month",
      features: [
        "Full Course Access",
        "Hands-on Labs",
        "Community Support",
        "Basic Certificate"
      ]
    },
    {
      name: "1 Year Pro Access",
      price: "₹999",
      duration: "per year",
      popular: true,
      features: [
        "All Courses Included",
        "Advanced Real-world Labs",
        "1-on-1 Mentor Support",
        "Career Guidance",
        "Premium Certificate"
      ]
    }
  ];

  return (
    <section
    id="pricing"
    className="py-24 bg-gray-100">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">Choose Your Plan</h2>
        <p className="text-gray-600 mt-4">
          Flexible pricing for every cybersecurity enthusiast.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto px-6">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className={`p-10 rounded-2xl shadow-xl bg-white border transition ${
              plan.popular ? "border-blue-600 scale-105" : ""
            }`}
          >
            {plan.popular && (
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                MOST POPULAR
              </span>
            )}

            <h3 className="text-2xl font-bold mt-4 mb-2">
              {plan.name}
            </h3>

            <p className="text-4xl font-extrabold text-blue-600 mb-2">
              {plan.price}
            </p>

            <p className="text-gray-500 mb-6">{plan.duration}</p>

            <ul className="space-y-3 text-gray-600 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Get Started Today
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;