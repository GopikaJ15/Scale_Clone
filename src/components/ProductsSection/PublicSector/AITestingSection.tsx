import { Sun, TrendingUp, Scale } from 'lucide-react';

const AITestingSection = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Grid - Computer Vision and Generative AI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Computer Vision</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Measures model performance and identify model vulnerabilities.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Generative AI</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Minimize safety risks through evaluating model skills and knowledge.
            </p>
          </div>
        </div>

        {/* Center Section */}
        <div className="text-center mb-20">
          <div className="mb-8">
            <p className="text-gray-500 text-sm font-medium tracking-widest uppercase mb-4">
              WHY TEST & EVALUATE AI
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Why Test & Evaluate AI
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Protect the rights and lives of the public. Ensure AI can be trusted for critical missions and workflows.
            </p>
          </div>
        </div>

        {/* Bottom Grid - Three Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Rollout AI with Certainty */}
          <div className="space-y-6">
            <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Rollout AI with Certainty</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Have confidence that AI is trustworthy, safe, and meets benchmarks
              </p>
            </div>
          </div>

          {/* Ongoing Evaluation */}
          <div className="space-y-6">
            <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Ongoing Evaluation</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Continuously evaluate your AI models for safe updates and perpetual use
              </p>
            </div>
          </div>

          {/* Uncover model vulnerabilities */}
          <div className="space-y-6">
            <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Uncover model vulnerabilities</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Simulate real-world context to mitigate unwanted bias, hallucinations, and exploits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITestingSection;