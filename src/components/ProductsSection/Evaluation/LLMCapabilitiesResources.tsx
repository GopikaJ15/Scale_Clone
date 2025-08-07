import { FileText } from 'lucide-react';

const LLMCapabilitiesResources = () => {
  const blogPosts = [
    {
      id: 1,
      category: "Blog",
      title: "Scale's SEAL Research Lab Launches Expert-Evaluated LLM Leaderboards",
      subtitle: "SEAL Leaderboards",
      visualType: "leaderboard",
      url: "https://scale.com/blog/test-and-evaluation-white-paper"
    },
    {
      id: 2,
      category: "Blog",
      title: "Test and Evaluation Blog",
      subtitle: "",
      visualType: "circular",
      url: "#"
    },
    {
      id: 3,
      category: "Blog",
      title: "Introducing WMDP: Measuring and Mitigating Catastrophic Risk Potential...",
      subtitle: "",
      visualType: "pyramid",
      url: "#"
    }
  ];

  const renderVisual = (type: string, index: number) => {
    switch (type) {
      case 'leaderboard':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-4xl font-bold text-gray-300 mb-2">SEAL</div>
            <div className="text-lg text-gray-400">Leaderboards</div>
            <div className="mt-4 space-y-2">
              {[1, 2, 3].map((rank) => (
                <div key={rank} className="flex items-center gap-2">
                  <div className="w-6 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                  <div className="text-xs text-gray-500">Rank {rank}</div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'circular':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="relative">
              {/* Concentric circles */}
              <div className="w-32 h-32 border-4 border-gray-600 rounded-full flex items-center justify-center">
                <div className="w-20 h-20 border-2 border-gray-500 rounded-full flex items-center justify-center">
                  <div className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </div>
              {/* Orbital rings */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                <div className="w-full h-full border border-gray-600 rounded-full opacity-30"></div>
              </div>
            </div>
          </div>
        );
      
      case 'pyramid':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="relative">
              {/* 3D Pyramid */}
              <svg width="120" height="120" viewBox="0 0 120 120" className="transform rotate-12">
                <defs>
                  <linearGradient id={`pyramidGradient${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6B7280" />
                    <stop offset="50%" stopColor="#4B5563" />
                    <stop offset="100%" stopColor="#374151" />
                  </linearGradient>
                </defs>
                {/* Front face */}
                <path
                  d="M60 20 L20 100 L60 80 Z"
                  fill={`url(#pyramidGradient${index})`}
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                {/* Right face */}
                <path
                  d="M60 20 L60 80 L100 100 Z"
                  fill="#374151"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                {/* Base */}
                <path
                  d="M20 100 L60 80 L100 100 L80 110 L40 110 Z"
                  fill="#1F2937"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <FileText size={48} className="text-gray-400" />
          </div>
        );
    }
  };

  return (
    <div className="bg-black text-white min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-gray-800 rounded-full text-sm font-medium text-gray-300 mb-6">
            RESOURCES
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Learn More About
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-300">
            Our LLM Capabilities
          </h2>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div
              key={post.id}
              className="group bg-gray-900 rounded-2xl overflow-hidden hover:bg-gray-800 transition-all duration-300 cursor-pointer hover:transform hover:scale-105"
              onClick={() => window.open(post.url, '_blank')}
            >
              {/* Visual Section */}
              <div className="h-48 bg-gray-800 border-b border-gray-700 p-6">
                {renderVisual(post.visualType, index)}
              </div>

              {/* Content Section */}
              <div className="p-6 space-y-4">
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wide">
                  {post.category}
                </div>
                
                <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                  {post.title}
                </h3>

                {post.subtitle && (
                  <p className="text-gray-400 text-sm">
                    {post.subtitle}
                  </p>
                )}

                {/* Hover indicator */}
                <div className="pt-4">
                  <div className="w-12 h-px bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom URL Reference */}
        <div className="mt-16 text-center">
          <a 
            href="https://scale.com/blog/test-and-evaluation-white-paper" 
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://scale.com/blog/test-and-evaluation-white-paper
          </a>
        </div>

        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default LLMCapabilitiesResources;