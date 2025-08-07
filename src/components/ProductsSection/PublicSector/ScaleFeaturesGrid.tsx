import { Cloud, CheckCircle, BarChart3, Target, Monitor, Users, Code, Shield } from 'lucide-react';

const ScaleFeaturesGrid = () => {
  return (
    <section className="bg-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Bespoke GenAI Evaluation Sets */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="absolute top-4 left-4 flex space-x-1">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                </div>
                <div className="absolute top-8 left-4 flex space-x-1">
                  <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                </div>
                <Cloud className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Bespoke GenAI Evaluation Sets</h3>
            <p className="text-gray-400 leading-relaxed">
              Unique, high-quality evaluation sets across domains and capabilities ensure accurate model assessments without overfitting.
            </p>
          </div>

          {/* Rater Quality */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="absolute top-4 left-4 w-8 h-8 bg-gray-600 rounded-full"></div>
                <div className="absolute top-4 right-4 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-gray-400">Certified</span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-gray-400">Verified</span>
                </div>
                <Users className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Rater Quality</h3>
            <p className="text-gray-400 leading-relaxed">
              Expert human raters provide reliable evaluations, backed by transparent metrics and quality assurance mechanisms.
            </p>
          </div>

          {/* Reporting Consistency */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="absolute top-4 left-4 flex space-x-1">
                  <div className="w-12 h-6 bg-gray-600 rounded"></div>
                  <div className="w-8 h-6 bg-gray-600 rounded"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end space-x-1">
                    <div className="w-4 h-8 bg-gray-600 rounded-t"></div>
                    <div className="w-4 h-12 bg-gray-600 rounded-t"></div>
                    <div className="w-4 h-6 bg-gray-600 rounded-t"></div>
                    <div className="w-4 h-10 bg-gray-600 rounded-t"></div>
                  </div>
                </div>
                <BarChart3 className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Reporting Consistency</h3>
            <p className="text-gray-400 leading-relaxed">
              Enables standardized model evaluations for true apples-to-apples comparisons across models.
            </p>
          </div>

          {/* Targeted Evaluations */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="grid grid-cols-5 gap-2 absolute inset-4">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded ${i === 12 ? 'bg-white' : 'bg-gray-600'}`}></div>
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-gray-500 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-gray-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Targeted Evaluations</h3>
            <p className="text-gray-400 leading-relaxed">
              Custom evaluation sets focus on specific model concerns, enabling precise improvements via new training data.
            </p>
          </div>

          {/* Product Experience */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="absolute top-4 left-4 right-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-16 h-2 bg-gray-600 rounded"></div>
                    <div className="w-8 h-2 bg-gray-600 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-2 bg-gray-600 rounded"></div>
                    <div className="w-3/4 h-2 bg-gray-600 rounded"></div>
                    <div className="w-1/2 h-2 bg-gray-600 rounded"></div>
                  </div>
                </div>
                <Monitor className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Product Experience</h3>
            <p className="text-gray-400 leading-relaxed">
              User-friendly interface for analyzing and reporting on model performance across domains, capabilities, and versioning.
            </p>
          </div>

          {/* Red-teaming Platform */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="mb-6">
              <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="absolute top-4 left-4 flex space-x-2">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Code className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Target className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-12 h-12 text-blue-400" />
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Red-teaming Platform</h3>
            <p className="text-gray-400 leading-relaxed">
              <span className="text-blue-400">Prevent generative AI risk or algorithmic discrimination</span> by simulating adversarial prompts and exploits.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ScaleFeaturesGrid;