function Stats() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-500">10K+</h2>
          <p className="text-gray-400">Students</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-blue-500">50+</h2>
          <p className="text-gray-400">Courses</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-blue-500">100+</h2>
          <p className="text-gray-400">Labs</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-blue-500">24/7</h2>
          <p className="text-gray-400">Support</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;