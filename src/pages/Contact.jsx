// src/components/Contact.jsx
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import '/src/styles/main.css';

function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("🚀 Message delivered! Stay tuned for our reply.");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("❌ Failed to send message. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form ref={formRef} onSubmit={handleSubmit} className="contact-form bg-white p-8 rounded-xl shadow-lg w-full max-w-lg flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center mb-4">Contact Us</h2>

        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status && <p className="text-center mt-2 text-gray-700">{status}</p>}
      </form>
    </section>
  );
}

export default Contact;