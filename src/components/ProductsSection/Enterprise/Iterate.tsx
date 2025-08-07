import { Check, ChevronDown } from 'lucide-react';

const Iterate = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Dashboard Interface */}
          <div className="relative">
            {/* Browser Window Frame */}
            <div className="bg-gray-800 rounded-t-xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="bg-gray-900 rounded-b-xl p-8 min-h-96">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-semibold">Application Name</h3>
                <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-sm font-medium">
                  Save
                </button>
              </div>

              {/* Flow Diagram */}
              <div className="relative">
                {/* Retriever Section */}
                <div className="absolute left-0 top-0">
                  <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 w-64">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-sm font-medium">Retriever</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>Strategies*</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>Chunking*</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>Top K*</span>
                      </div>
                      <div className="relative">
                        <select className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white appearance-none">
                          <option>5</option>
                        </select>
                        <ChevronDown className="absolute right-1 top-1 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Prompt Section */}
                <div className="absolute left-80 top-0">
                  <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 w-48">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-4 h-4 bg-gray-600 rounded flex items-center justify-center">✕</div>
                      <span className="text-sm font-medium">System Prompt</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <span>Query 1</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>Prompt 1</span>
                      </div>
                      <div className="text-gray-400">Persona template*</div>
                      <div className="text-gray-400">Show template ↓</div>
                    </div>
                  </div>
                </div>

                {/* Composition Section */}
                <div className="absolute right-0 top-0">
                  <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 w-56">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-4 h-4 bg-gray-600 rounded flex items-center justify-center text-xs">⚡</div>
                      <span className="text-sm font-medium">Composition</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>Examples*</span>
                      </div>
                      <div className="text-gray-400">Completion Model Deployment*</div>
                      <div className="relative">
                        <select className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white appearance-none">
                          <option>text-003-chat-generic-pro</option>
                        </select>
                        <ChevronDown className="absolute right-1 top-1 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                  {/* Line from Retriever to System Prompt */}
                  <path
                    d="M 264 50 Q 300 50 320 50"
                    stroke="#4B5563"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                  />
                  {/* Line from System Prompt to Composition */}
                    <path
                    d="M 448 50 Q 480 50 520 50"
                    stroke="#4B5563"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                  />
                  {/* Arrow marker definition */}
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 10 3.5, 0 7"
                        fill="#4B5563"
                      />
                    </marker>
                  </defs>
                </svg>

                {/* Curved line to Completion */}
                <div className="absolute right-20 top-32">
                  <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 w-48">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-sm font-medium">Completion</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="text-gray-400">Output Text*</div>
                      <div className="text-gray-400">Metadata</div>
                      <div className="space-y-1">
                        <div className="bg-gray-700 rounded px-2 py-1">Field Name*</div>
                        <div className="bg-gray-700 rounded px-2 py-1">output_text</div>
                        <div className="bg-gray-700 rounded px-2 py-1">Field Name*</div>
                        <div className="bg-gray-700 rounded px-2 py-1">metadata</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Curved connecting line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                  <path
                    d="M 600 80 Q 650 100 620 130"
                    stroke="#4B5563"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead2)"
                  />
                  <defs>
                    <marker
                      id="arrowhead2"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 10 3.5, 0 7"
                        fill="#4B5563"
                      />
                    </marker>
                  </defs>
                </svg>

                {/* Additional labels */}
                <div className="absolute left-72 top-24 text-xs text-gray-400">(Prepared)</div>
                <div className="absolute left-96 top-52 text-xs text-gray-400">Retrieved Chunks</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Iterate
            </h2>
            
            <div className="flex items-start gap-4">
              <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-lg leading-relaxed">
                Programmatically turn your evaluations into actions that improve your GenAI systems through RAG optimization and fine-tuning, then see your scores improve over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Iterate;