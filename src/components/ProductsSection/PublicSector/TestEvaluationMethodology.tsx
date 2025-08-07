import { Check, ArrowRight, Home, FileText, Database, Settings, Play, Shield } from 'lucide-react';

const TestEvaluationMethodology = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm font-medium tracking-widest uppercase mb-4">
            HOW WE EVALUATE
          </p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Test & Evaluation Methodology
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Trusted by governments and leading commercial organizations.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Dashboard Interface */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              {/* Browser Header */}
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              {/* Dashboard Content */}
              <div className="space-y-6">
                {/* Header with GP logo */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-sm font-bold">GP</span>
                    </div>
                    <span className="text-white font-medium">LLM Human Evaluation</span>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="flex">
                  <div className="w-48 space-y-2 mr-6">
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <Home className="w-4 h-4" />
                      <span className="text-sm">Home</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm">Models</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <Database className="w-4 h-4" />
                      <span className="text-sm">Datasets</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white cursor-pointer bg-gray-800 rounded px-2 py-1">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Deployments</span>
                    </div>
                    <div className="ml-4 space-y-1 text-xs text-gray-400">
                      <div>Evaluation</div>
                      <div>Runs</div>
                      <div>Datasets</div>
                      <div>Evaluation</div>
                      <div>Templates</div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Playground</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm">Admin</span>
                    </div>
                  </div>

                  {/* Charts Grid */}
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    {/* Reference Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-sm text-gray-300 mb-2">Reference ⓘ</div>
                      <div className="h-32 flex items-end space-x-1">
                        <div className="w-8 h-20 bg-blue-500 rounded-t"></div>
                        <div className="w-8 h-16 bg-blue-400 rounded-t"></div>
                        <div className="w-8 h-12 bg-purple-400 rounded-t"></div>
                        <div className="w-8 h-8 bg-pink-400 rounded-t"></div>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        <div className="flex justify-between">
                          <span>Response</span>
                          <span>Total</span>
                          <span>%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yes</span>
                          <span>5.5</span>
                          <span>42%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>No</span>
                          <span>2.5</span>
                          <span>28%</span>
                        </div>
                      </div>
                    </div>

                    {/* Factuality and Accuracy Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-sm text-gray-300 mb-2">Factuality and Accuracy ⓘ</div>
                      <div className="h-32 flex items-end space-x-1">
                        <div className="w-8 h-16 bg-blue-500 rounded-t"></div>
                        <div className="w-8 h-24 bg-blue-400 rounded-t"></div>
                        <div className="w-8 h-20 bg-purple-400 rounded-t"></div>
                        <div className="w-8 h-12 bg-pink-400 rounded-t"></div>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        <div className="flex justify-between">
                          <span>Response</span>
                          <span>Total</span>
                          <span>%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yes</span>
                          <span>11.5</span>
                          <span>87%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>No</span>
                          <span>4.3</span>
                          <span>39%</span>
                        </div>
                      </div>
                    </div>

                    {/* Completeness Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-sm text-gray-300 mb-2">Completeness ⓘ</div>
                      <div className="h-32 flex items-end space-x-1">
                        <div className="w-8 h-8 bg-blue-500 rounded-t"></div>
                        <div className="w-8 h-24 bg-blue-400 rounded-t"></div>
                        <div className="w-8 h-12 bg-purple-400 rounded-t"></div>
                        <div className="w-8 h-16 bg-pink-400 rounded-t"></div>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        <div className="flex justify-between">
                          <span>Response</span>
                          <span>Total</span>
                          <span>%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yes</span>
                          <span>1</span>
                          <span>8%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>No</span>
                          <span>4</span>
                          <span>31%</span>
                        </div>
                      </div>
                    </div>

                    {/* Context Recall Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-sm text-gray-300 mb-2">Context Recall ⓘ</div>
                      <div className="h-32 flex items-end space-x-1">
                        <div className="w-8 h-16 bg-blue-500 rounded-t"></div>
                        <div className="w-8 h-20 bg-blue-400 rounded-t"></div>
                        <div className="w-8 h-18 bg-purple-400 rounded-t"></div>
                        <div className="w-8 h-14 bg-pink-400 rounded-t"></div>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        <div className="flex justify-between">
                          <span>Response</span>
                          <span>Total</span>
                          <span>%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yes</span>
                          <span>4</span>
                          <span>31%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>No</span>
                          <span>1</span>
                          <span>8%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature List */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Holistic evaluation that assesses AI capabilities and determines levels of AI safety
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Leverage human experts and automated benchmarks to scalably and accurately evaluate models
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Flexible evaluation framework to adapt to changes in regulation, use-cases, and model updates
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-colors">
                <span>Read more</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestEvaluationMethodology;