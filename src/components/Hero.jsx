import { useState } from "react";
import { motion } from "framer-motion";
import heroImage from "../assets/home.png";
import LoginModal from "./LoginModal";

function Hero() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <section
      id="hero"
      className="min-h-screen pt-28 grid md:grid-cols-[1fr_1fr] bg-gradient-to-br from-blue-50 via-white to-purple-50"
    >
      {/* LEFT SIDE TEXT */}
      <div className="flex items-center justify-center px-12">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Build Your <span className="text-blue-600">Cybersecurity</span> Career
          </h1>

          <p className="text-gray-600 text-lg mb-8 max-w-lg">
            Learn ethical hacking, penetration testing & cloud security with real-world labs.
            <li><strong>Structured paths</strong> for Red / Blue / Purple teaming</li>
            <li><strong>Hands-on demos</strong> with clear prevention tips</li>
            <li><strong>Safe environment</strong> for learning, documented guides</li>
          </p>

          <div className="flex gap-6">
            {/* ✅ Correct modal open */}
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-blue-400/40 transition"
            >
              Start Learning
            </button>

            <button className="border border-gray-300 px-8 py-3 rounded-xl hover:bg-gray-100 transition">
              View Courses
            </button>
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-center"
      >
        <img
          src={heroImage}
          alt="Cyber Security"
          className="w-[800px] h-auto object-contain transition duration-300"
        />
      </motion.div>

      {/* ✅ Login Modal */}
      <LoginModal show={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </section>
  );
}

export default Hero;