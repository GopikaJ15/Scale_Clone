
import { ExternalLink, Castle, Brain } from 'lucide-react';

const FrontierAIResearch = () => {
  const researchItems = [
    {
      category: "Leaderboards",
      title: "SEAL Leaderboards: Expert-Driven Private Evaluations",
      icon: <Brain className="w-16 h-16 text-gray-400" />,
      customIcon: (
        <div className="w-16 h-16 relative">
          <svg viewBox="0 0 64 64" className="w-full h-full text-gray-400">
            <g stroke="currentColor" strokeWidth="2" fill="none">
              {/* Central node */}
              <circle cx="32" cy="32" r="6" />
              {/* Outer nodes */}
              <circle cx="32" cy="12" r="4" />
              <circle cx="52" cy="32" r="4" />
              <circle cx="32" cy="52" r="4" />
              <circle cx="12" cy="32" r="4" />
              <circle cx="46" cy="18" r="3" />
              <circle cx="46" cy="46" r="3" />
              <circle cx="18" cy="46" r="3" />
              <circle cx="18" cy="18" r="3" />
              {/* Connecting lines */}
              <line x1="32" y1="26" x2="32" y2="16" />
              <line x1="38" y1="32" x2="48" y2="32" />
              <line x1="32" y1="38" x2="32" y2="48" />
              <line x1="26" y1="32" x2="16" y2="32" />
              <line x1="37" y1="27" x2="43" y2="21" />
              <line x1="37" y1="37" x2="43" y2="43" />
              <line x1="27" y1="37" x2="21" y2="43" />
              <line x1="27" y1="27" x2="21" y2="21" />
            </g>
          </svg>
        </div>
      )
    },
    {
      category: "Research",
      title: "FORTRESS: Risk Assessment for National Security",
      icon: <Castle className="w-16 h-16 text-gray-400" />,
      customIcon: (
        <div className="w-16 h-16 relative">
          <svg viewBox="0 0 64 64" className="w-full h-full text-gray-400">
            <g stroke="currentColor" strokeWidth="2" fill="none">
              {/* Castle base */}
              <rect x="8" y="40" width="48" height="16" />
              {/* Castle towers */}
              <rect x="8" y="24" width="8" height="16" />
              <rect x="20" y="28" width="8" height="12" />
              <rect x="36" y="28" width="8" height="12" />
              <rect x="48" y="24" width="8" height="16" />
              {/* Castle crenellations */}
              <rect x="6" y="20" width="2" height="4" />
              <rect x="10" y="20" width="2" height="4" />
              <rect x="14" y="20" width="2" height="4" />
              <rect x="46" y="20" width="2" height="4" />
              <rect x="50" y="20" width="2" height="4" />
              <rect x="54" y="20" width="2" height="4" />
              {/* Gate */}
              <rect x="28" y="44" width="8" height="12" />
              <circle cx="32" cy="48" r="1" fill="currentColor" />
              {/* Shield in center */}
              <path d="M32 32 L28 28 L32 24 L36 28 Z" />
              <circle cx="32" cy="30" r="2" />
            </g>
          </svg>
        </div>
      )
    },
    {
      category: "Research",
      title: "Adaptive Guidance Reasoning Models",
      icon: <Brain className="w-16 h-16 text-gray-400" />,
      customIcon: (
        <div className="w-16 h-16 relative">
          <svg viewBox="0 0 64 64" className="w-full h-full text-gray-400">
            <g stroke="currentColor" strokeWidth="2" fill="none">
              {/* Brain outline */}
              <path d="M20 16 C16 16, 12 20, 12 24 C12 28, 10 32, 12 36 C14 40, 16 44, 20 46 C24 48, 28 48, 32 48 C36 48, 40 48, 44 46 C48 44, 50 40, 52 36 C54 32, 52 28, 52 24 C52 20, 48 16, 44 16 C40 16, 36 18, 32 18 C28 18, 24 16, 20 16 Z" />
              {/* Brain divisions */}
              <path d="M32 18 C32 22, 32 26, 32 30 C32 34, 32 38, 32 42 C32 44, 32 46, 32 48" />
              <path d="M20 28 C24 28, 28 30, 32 30" />
              <path d="M32 30 C36 30, 40 28, 44 28" />
              <path d="M24 38 C28 38, 30 40, 32 42" />
              <path d="M32 42 C34 40, 36 38, 40 38" />
              {/* Neural connections */}
              <circle cx="22" cy="24" r="1" fill="currentColor" />
              <circle cx="42" cy="24" r="1" fill="currentColor" />
              <circle cx="26" cy="34" r="1" fill="currentColor" />
              <circle cx="38" cy="34" r="1" fill="currentColor" />
              <circle cx="28" cy="42" r="1" fill="currentColor" />
              <circle cx="36" cy="42" r="1" fill="currentColor" />
            </g>
          </svg>
        </div>
      )
    }
  ];

  return (
    <div className="bg-black text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-8">Frontier AI Research</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            SEAL (Safety, Evaluations, and Alignment Lab) is our
            <br />
            research initiative to improve model capabilities through
            <br />
            challenging private evaluations and novel research.
          </p>
        </div>

        {/* Research Cards */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {researchItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <span className="text-sm text-gray-400 uppercase tracking-wider font-medium">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-gray-100 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="ml-4 flex-shrink-0">
                  {item.customIcon}
                </div>
              </div>
              
              <div className="flex justify-end">
                <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors group-hover:scale-110 transform duration-200">
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional spacing for visual balance */}
        <div className="mt-16"></div>
      </div>
    </div>
  );
};

export default FrontierAIResearch;