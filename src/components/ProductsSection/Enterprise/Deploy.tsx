/* eslint-disable @typescript-eslint/no-explicit-any */
import { Check } from 'lucide-react';

const Deploy = () => {
  // Helper function to generate chart bars
  const generateBars = (count: number, color: string, heights: any[]) => {
    return Array.from({ length: count }, (_, i) => (
      <div
        key={i}
        className={`w-1 ${color} opacity-80`}
        style={{ height: `${heights[i] || Math.random() * 40 + 10}px` }}
      />
    ));
  };

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Deploy
            </h2>
            
            <div className="flex items-start gap-4">
              <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-lg leading-relaxed">
                Monitor production traffic to surface quality metrics, issues and alerts. Detect anomalies (e.g. prompts that are not covered by your evaluation datasets) to add them to your test suite.
              </p>
            </div>
          </div>

          {/* Right Dashboard Interface */}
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
            <div className="bg-gray-900 rounded-b-xl flex">
              {/* Sidebar */}
              <div className="w-48 bg-gray-800 p-4 space-y-1">
                <div className="text-white font-semibold mb-4">scale</div>
                
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Home</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Models</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Datasets</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white py-1 bg-gray-700 rounded px-2 -mx-2">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span>Deployments</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Evaluation</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Playground</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Admin</span>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">Deploy Metrics</h3>
                  
                  {/* Top Metrics Row */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {/* Safety Metric */}
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">Safety</span>
                        <span className="text-red-400 text-sm">↑ 20%</span>
                      </div>
                      <div className="flex items-end gap-px h-8">
                        {generateBars(15, 'bg-red-400', [8, 12, 10, 15, 18, 14, 16, 20, 18, 22, 19, 25, 23, 28, 26])}
                      </div>
                    </div>

                    {/* Helpfulness Metric */}
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">Helpfulness</span>
                        <span className="text-green-400 text-sm">↑ 71%</span>
                      </div>
                      <div className="flex items-end gap-px h-8">
                        {generateBars(15, 'bg-green-400', [10, 14, 12, 18, 20, 16, 18, 22, 20, 24, 21, 27, 25, 30, 28])}
                      </div>
                    </div>

                    {/* Groundtruth Metric */}
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">Groundtruth</span>
                        <span className="text-yellow-400 text-sm">↑ 76%</span>
                      </div>
                      <div className="flex items-end gap-px h-8">
                        {generateBars(15, 'bg-yellow-400', [9, 13, 11, 16, 19, 15, 17, 21, 19, 23, 20, 26, 24, 29, 27])}
                      </div>
                    </div>

                    {/* RL Harder Metric */}
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">RL Harder</span>
                        <span className="text-blue-400 text-sm">↑ 95%</span>
                      </div>
                      <div className="flex items-end gap-px h-8">
                        {generateBars(15, 'bg-blue-400', [11, 15, 13, 19, 21, 17, 19, 23, 21, 25, 22, 28, 26, 31, 29])}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Last Custom Metric</div>
                    </div>
                  </div>

                  <h4 className="text-lg font-medium mb-4">Model Deployment Metrics</h4>
                </div>

                {/* Bottom Charts Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Tokens Consumed Chart */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span className="text-sm font-medium">Tokens Consumed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>3.5M</span>
                        <span>35-40</span>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {generateBars(35, 'bg-orange-400', Array.from({length: 35}, (_, i) => Math.sin(i * 0.3) * 20 + 30 + Math.random() * 15))}
                    </div>
                  </div>

                  {/* API Calls Chart */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-sm font-medium">API Calls</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>+11%</span>
                        <span>6.335</span>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {generateBars(35, 'bg-purple-400', Array.from({length: 35}, (_, i) => Math.cos(i * 0.25) * 25 + 35 + Math.random() * 20))}
                    </div>
                  </div>

                  {/* API Calls (Blue) Chart */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-sm font-medium">API Calls</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>+8.4%</span>
                        <span>5.631</span>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {generateBars(35, 'bg-blue-400', Array.from({length: 35}, (_, i) => Math.sin(i * 0.2) * 18 + 25 + Math.random() * 12))}
                    </div>
                  </div>

                  {/* Tokens Consumed (Orange) Chart */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span className="text-sm font-medium">Tokens Consumed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>+8.4%</span>
                        <span>52-56</span>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {generateBars(35, 'bg-orange-400', Array.from({length: 35}, (_, i) => Math.cos(i * 0.35) * 22 + 32 + Math.random() * 18))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deploy;