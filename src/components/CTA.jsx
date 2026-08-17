function CTA() {
  return (
    <section className="py-24 bg-blue-600 text-white text-center">
      <h2 className="text-4xl font-bold mb-6">
        Ready to Start Your Cybersecurity Journey?
      </h2>

      <p className="mb-8 text-blue-100">
        Join thousands of students building their future in cyber security.
      </p>

      <button  onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              } className="bg-white text-blue-600 px-10 py-4 rounded-xl font-semibold hover:scale-105 transition">
        Get Started Today
      </button>

          
    </section>
  );
}

export default CTA;