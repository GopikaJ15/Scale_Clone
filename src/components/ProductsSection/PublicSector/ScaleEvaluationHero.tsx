
const ScaleEvaluationHero = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center justify-center px-6 py-16">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center justify-center mb-8">
          <div className="bg-gray-800 border border-gray-700 rounded-full px-6 py-2">
            <span className="text-gray-300 text-sm font-medium tracking-widest uppercase">
              WHY SCALE
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          Test & Evaluate AI Systems
          <br />
          with Scale Evaluation
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
          Scale Evaluation is a platform encompassing the entire
          <br />
          test & evaluation process, enabling real-time insights on
          <br />
          performance and risks to ensure AI systems are safe.
        </p>
      </div>
    </section>
  );
};

export default ScaleEvaluationHero;