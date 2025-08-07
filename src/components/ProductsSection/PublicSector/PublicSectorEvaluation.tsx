import { BarChart3, Layers, Camera, Users, ArrowRight } from 'lucide-react';

const PublicSectorEvaluation = () => {
  // Sample aerial/satellite images for the computer vision interface
  const sampleImages = [
    { id: 1, type: 'aerial', description: 'Urban planning aerial view' },
    { id: 2, type: 'satellite', description: 'Infrastructure satellite imagery' },
    { id: 3, type: 'aerial', description: 'Transportation network analysis' },
    { id: 4, type: 'satellite', description: 'Agricultural land assessment' },
    { id: 5, type: 'aerial', description: 'Coastal monitoring imagery' },
    { id: 6, type: 'satellite', description: 'Urban development tracking' },
    { id: 7, type: 'aerial', description: 'Port facility evaluation' },
    { id: 8, type: 'satellite', description: 'Highway system analysis' },
    { id: 9, type: 'aerial', description: 'Industrial site assessment' }
  ];

  const sidebarItems = [
    { icon: BarChart3, label: 'Charts', isActive: false },
    { icon: Layers, label: 'Slices', isActive: false },
    { icon: Camera, label: 'Averages', isActive: false },
    { icon: Users, label: 'Smart Sample', isActive: false },
    { icon: ArrowRight, label: 'Info', isActive: true },
    { icon: Layers, label: 'Models', isActive: false }
  ];

  return (
    <div className="bg-black text-white min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Public Sector<br />
                Test & Evaluation
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Test and evaluate AI for safety, performance, and reliability.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2">
                Book a Demo
                <ArrowRight size={20} />
              </button>
              <button className="border border-gray-600 text-white px-8 py-4 rounded-full font-semibold hover:border-gray-400 hover:bg-gray-900 transition-all duration-300 flex items-center gap-2">
                Learn More
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Content - Computer Vision Interface */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
              {/* Mock Browser Header */}
              <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              <div className="flex">
                {/* Sidebar */}
                <div className="bg-gray-800 w-48 p-4 border-r border-gray-700">
                  <div className="text-lg font-bold mb-6 text-white">scale</div>
                  <div className="text-sm font-medium text-gray-300 mb-4">Computer Vision Evaluation</div>
                  
                  <nav className="space-y-2">
                    {sidebarItems.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <div
                          key={index}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
                            item.isActive
                              ? 'bg-blue-600 text-white'
                              : 'text-gray-400 hover:text-white hover:bg-gray-700'
                          }`}
                        >
                          <IconComponent size={16} />
                          <span className="text-sm">{item.label}</span>
                        </div>
                      );
                    })}
                  </nav>

                  <div className="mt-6 text-xs text-gray-500">
                    Machine Kit
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {sampleImages.map((image) => (
                      <div
                        key={image.id}
                        className="aspect-square bg-gray-700 rounded-lg overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all duration-300 cursor-pointer group"
                      >
                        {/* Simulated aerial/satellite imagery */}
                        <div className="w-full h-full relative bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                          {/* Pattern overlay to simulate aerial imagery */}
                          <div className="absolute inset-0 opacity-40">
                            <div
                              className="w-full h-full"
                              style={{
                                backgroundImage: `
                                  radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.3) 0%, transparent 50%),
                                  radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.3) 0%, transparent 50%),
                                  linear-gradient(45deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
                                  linear-gradient(-45deg, rgba(147, 51, 234, 0.1) 25%, transparent 25%)
                                `,
                                backgroundSize: '60px 60px, 80px 80px, 20px 20px, 20px 20px'
                              }}
                            />
                          </div>
                          
                          {/* Content indicator */}
                          <div className="relative z-10 text-xs text-gray-400 text-center p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {image.type === 'aerial' ? '🛩️' : '🛰️'}
                          </div>

                          {/* Simulated data points */}
                          <div className="absolute inset-0">
                            {[...Array(3)].map((_, i) => (
                              <div
                                key={i}
                                className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-60"
                                style={{
                                  left: `${20 + i * 30}%`,
                                  top: `${30 + i * 20}%`
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Section */}
        <div className="mt-24 text-center">
          <p className="text-gray-400 text-lg mb-8">
            Trusted by the world's most ambitious AI teams.{' '}
            <button className="text-white hover:text-blue-400 transition-colors duration-300 inline-flex items-center gap-2">
              Meet our customers
              <ArrowRight size={16} />
            </button>
          </p>

          {/* Customer Logos */}
          <div className="flex items-center justify-center gap-16 opacity-60">
            {/* OpenAI Logo */}
            <div className="text-2xl font-bold tracking-tight">
              OpenAI
            </div>

            {/* CDAO Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <svg width="32" height="32" viewBox="0 0 32 32" className="text-gray-400">
                  <path
                    d="M16 2 L30 10 L26 26 L6 26 L2 10 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <circle cx="16" cy="16" r="4" fill="currentColor" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-wider">CDAO</span>
            </div>

            {/* The White House Logo */}
            <div className="flex items-center gap-2">
              <div className="text-sm font-medium">
                <div className="flex flex-col items-center">
                  <div className="text-xs">🏛️</div>
                  <div className="text-xs">THE WHITE HOUSE</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default PublicSectorEvaluation;