import { Search, Target, Zap, Briefcase, Play, BarChart3, Users, Settings } from 'lucide-react';

const TestDiverseAITechniques = () => {
  const leftSidebarItems = [
    { icon: Search, label: 'Model Comparison', isActive: true },
    { icon: Target, label: 'Scenario Tests', isActive: false },
    { icon: Zap, label: 'Test Discovery', isActive: false },
    { icon: Briefcase, label: 'Jobs', isActive: false }
  ];

  const rightSidebarItems = [
    { icon: Play, label: 'Evaluation runs', isActive: true },
    { icon: BarChart3, label: 'Evaluation metrics', isActive: false },
    { icon: Users, label: 'Test sets', isActive: false },
    { icon: Settings, label: 'Models', isActive: false }
  ];

  // Sample data for the precision-recall curve
  const curvePoints = [
    { x: 0, y: 0.7 },
    { x: 10, y: 0.68 },
    { x: 20, y: 0.65 },
    { x: 30, y: 0.62 },
    { x: 40, y: 0.58 },
    { x: 50, y: 0.55 },
    { x: 60, y: 0.52 },
    { x: 70, y: 0.49 },
    { x: 80, y: 0.47 },
    { x: 90, y: 0.45 },
    { x: 100, y: 0.43 }
  ];

  return (
    <div className="bg-black text-white min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-gray-800 rounded-full text-sm font-medium text-gray-300 mb-6 tracking-wider">
            EVALUATE AI SYSTEMS
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Test Diverse AI Techniques
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Public Sector Test & Evaluation for Computer<br />
            Vision and Large Language Models.
          </p>
        </div>

        {/* Dual Dashboard Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Left Dashboard - Model Comparison */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700">
            {/* Browser Header */}
            <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            <div className="flex h-96">
              {/* Left Sidebar */}
              <div className="bg-gray-800 w-48 p-4 border-r border-gray-700">
                <div className="text-lg font-bold mb-6 text-white">scale</div>
                
                <nav className="space-y-2">
                  {leftSidebarItems.map((item, index) => {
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
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm text-gray-400">Reference ID : 12939123</div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">PASS RATE</div>
                    <div className="text-2xl font-bold">96%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">VERSIONS</div>
                    <div className="text-2xl font-bold">4</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">EVALUA</div>
                    <div className="text-2xl font-bold">6</div>
                  </div>
                </div>

                {/* Chart Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Precision Recall Curve: IOU = 10</div>
                    <div className="text-xs text-gray-400">ℹ️</div>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-xs text-gray-400">Model Name 1</span>
                    </div>
                    <select className="bg-gray-700 text-white text-xs px-3 py-1 rounded border border-gray-600">
                      <option>All Prediction Classes</option>
                    </select>
                  </div>

                  {/* Chart Area */}
                  <div className="bg-gray-800 rounded-lg p-4 h-32">
                    <svg width="100%" height="100%" viewBox="0 0 300 100" className="overflow-visible">
                      {/* Grid lines */}
                      {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((value, index) => (
                        <g key={index}>
                          <line
                            x1="0"
                            y1={100 - value * 100}
                            x2="300"
                            y2={100 - value * 100}
                            stroke="#374151"
                            strokeWidth="0.5"
                          />
                          <text
                            x="-10"
                            y={100 - value * 100 + 3}
                            fill="#9CA3AF"
                            fontSize="8"
                            textAnchor="end"
                          >
                            {value.toFixed(1)}
                          </text>
                        </g>
                      ))}
                      
                      {/* Curve */}
                      <path
                        d={`M ${curvePoints.map((point, index) => 
                          `${index === 0 ? 'M' : 'L'} ${point.x * 3} ${100 - point.y * 100}`
                        ).join(' ')}`}
                        fill="none"
                        stroke="#8B5CF6"
                        strokeWidth="2"
                        className="drop-shadow-lg"
                      />
                      
                      {/* Data points */}
                      {curvePoints.map((point, index) => (
                        <circle
                          key={index}
                          cx={point.x * 3}
                          cy={100 - point.y * 100}
                          r="2"
                          fill="#8B5CF6"
                        />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dashboard - Performance */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700">
            {/* Browser Header */}
            <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            <div className="flex h-96">
              {/* Left Sidebar */}
              <div className="bg-gray-800 w-48 p-4 border-r border-gray-700">
                <div className="text-lg font-bold mb-4 text-white">scale</div>
                <div className="text-sm font-medium text-gray-300 mb-6">Performance</div>
                
                <div className="mb-4">
                  <select className="bg-gray-700 text-white text-sm px-3 py-2 rounded w-full border border-gray-600">
                    <option>Evaluation</option>
                  </select>
                </div>

                <nav className="space-y-2">
                  {rightSidebarItems.map((item, index) => {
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
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                {/* Model Info */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>ModelCandidate v2.10</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Ranking win rate (average)</div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">62%</span>
                        <span className="text-xs bg-yellow-600 text-yellow-100 px-2 py-1 rounded">Winner</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Overall (average)</div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">4.09</span>
                        <span className="text-xs bg-yellow-600 text-yellow-100 px-2 py-1 rounded">Winner</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs text-gray-400">Frequency</span>
                    <span className="text-xs text-gray-400">100</span>
                  </div>
                  
                  <div className="h-16 flex items-end gap-1">
                    {[40, 60, 80, 45, 90, 70, 85].map((height, index) => (
                      <div
                        key={index}
                        className="bg-purple-500 rounded-t"
                        style={{ 
                          height: `${height}%`, 
                          width: '12%',
                          opacity: 0.8 + (index * 0.1)
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>Strongly prefers ModelCandidate v2.10</span>
                    <span>Slightly prefers ModelCandidate v2.10</span>
                    <span>Prefer</span>
                  </div>
                </div>

                {/* Slices Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Slices</h3>
                  <p className="text-sm text-gray-400 mb-4">Preference distribution by domain, worst to best</p>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400">Baseline v1.04</div>
                    <div className="flex gap-1">
                      {[30, 40, 20, 10].map((width, index) => (
                        <div
                          key={index}
                          className="bg-purple-500 h-4 rounded"
                          style={{ 
                            width: `${width}%`,
                            opacity: 0.6 + (index * 0.2)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default TestDiverseAITechniques;