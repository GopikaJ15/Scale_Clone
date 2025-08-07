import React from 'react';

interface ResourceCard {
  id: string;
  type: string;
  title: string;
  icon: React.ReactNode;
  url: string;
}

const DataEngineResources: React.FC = () => {
  const resources: ResourceCard[] = [
    {
      id: 'chatgpt-blog',
      type: 'Blog',
      title: 'Why Is ChatGPT So Good?',
      url: 'https://scale.com/blog/chatgpt-reinforcement-learning',
      icon: (
        <div className="w-24 h-24 flex items-center justify-center">
          {/* OpenAI-style spiral logo */}
          <div className="relative w-16 h-16">
            <div className="absolute inset-0">
              <svg className="w-full h-full text-gray-400" viewBox="0 0 100 100" fill="none">
                <path
                  d="M50 5 C 72 5, 95 28, 95 50 C 95 72, 72 95, 50 95 C 28 95, 5 72, 5 50 C 5 28, 28 5, 50 5 Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  className="opacity-30"
                />
                <path
                  d="M50 15 C 67 15, 85 33, 85 50 C 85 67, 67 85, 50 85 C 33 85, 15 67, 15 50 C 15 33, 33 15, 50 15 Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  className="opacity-50"
                />
                <path
                  d="M50 25 C 62 25, 75 38, 75 50 C 75 62, 62 75, 50 75 C 38 75, 25 62, 25 50 C 25 38, 38 25, 50 25 Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  className="opacity-70"
                />
                <circle cx="50" cy="50" r="8" fill="currentColor" className="opacity-90" />
              </svg>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'data-annotation-guide',
      type: 'Guide',
      title: 'Guide to Data Annotation',
      url: '#',
      icon: (
        <div className="w-24 h-24 flex items-center justify-center">
          {/* Database/Stack icon */}
          <div className="relative">
            <div className="w-16 h-16 flex flex-col items-center justify-center space-y-1">
              <div className="w-12 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-12 h-3 bg-gray-400 rounded-full"></div>
              <div className="w-12 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-12 h-3 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'computer-vision-guide',
      type: 'Guide',
      title: 'Guide: Computer Vision',
      url: '#',
      icon: (
        <div className="w-24 h-24 flex items-center justify-center">
          {/* Chip/Processor icon */}
          <div className="relative w-16 h-16">
            <div className="w-full h-full bg-gray-600 rounded-lg relative">
              {/* Chip base */}
              <div className="absolute inset-2 bg-gray-400 rounded-sm"></div>
              {/* Center dot */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full"></div>
              {/* Pins on sides */}
              <div className="absolute -left-1 top-2 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -left-1 top-4 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -left-1 top-6 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -left-1 top-8 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -left-1 top-10 w-2 h-1 bg-gray-500"></div>
              
              <div className="absolute -right-1 top-2 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -right-1 top-4 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -right-1 top-6 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -right-1 top-8 w-2 h-1 bg-gray-500"></div>
              <div className="absolute -right-1 top-10 w-2 h-1 bg-gray-500"></div>
              
              <div className="absolute -top-1 left-2 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -top-1 left-4 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -top-1 left-6 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -top-1 left-8 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -top-1 left-10 w-1 h-2 bg-gray-500"></div>
              
              <div className="absolute -bottom-1 left-2 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -bottom-1 left-4 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -bottom-1 left-6 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -bottom-1 left-8 w-1 h-2 bg-gray-500"></div>
              <div className="absolute -bottom-1 left-10 w-1 h-2 bg-gray-500"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'fourth-guide',
      type: 'Guide',
      title: 'Guide: Machine Learning',
      url: '#',
      icon: (
        <div className="w-24 h-24 flex items-center justify-center">
          {/* Neural network/AI icon */}
          <div className="relative w-16 h-16">
            <svg className="w-full h-full text-gray-400" viewBox="0 0 64 64" fill="none">
              {/* Network connections */}
              <g stroke="currentColor" strokeWidth="1" className="opacity-60">
                <line x1="12" y1="16" x2="32" y2="24" />
                <line x1="12" y1="32" x2="32" y2="24" />
                <line x1="12" y1="48" x2="32" y2="24" />
                <line x1="12" y1="16" x2="32" y2="40" />
                <line x1="12" y1="32" x2="32" y2="40" />
                <line x1="12" y1="48" x2="32" y2="40" />
                <line x1="32" y1="24" x2="52" y2="32" />
                <line x1="32" y1="40" x2="52" y2="32" />
              </g>
              {/* Nodes */}
              <g fill="currentColor">
                <circle cx="12" cy="16" r="3" />
                <circle cx="12" cy="32" r="3" />
                <circle cx="12" cy="48" r="3" />
                <circle cx="32" cy="24" r="3" />
                <circle cx="32" cy="40" r="3" />
                <circle cx="52" cy="32" r="3" />
              </g>
            </svg>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 rounded-full px-6 py-2 text-sm font-medium tracking-wider uppercase mb-8">
            Resources
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Learn More About The Data Engine
          </h1>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="group cursor-pointer"
            >
              <div className="bg-gray-900 rounded-2xl overflow-hidden hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-800 hover:border-gray-700">
                {/* Icon Section */}
                <div className="h-64 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 group-hover:from-gray-800 group-hover:via-gray-700 group-hover:to-gray-800 transition-all duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {resource.icon}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <div className="text-sm text-gray-400 font-medium mb-2 group-hover:text-purple-400 transition-colors duration-300">
                    {resource.type}
                  </div>
                  <h3 className="text-xl font-medium leading-tight text-white group-hover:text-purple-300 transition-colors duration-300">
                    {resource.title}
                  </h3>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Visual Element */}
        <div className="mt-16 flex justify-center">
          <div className="flex space-x-2 opacity-30">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-gray-600 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 200}ms` }}
              ></div>
            ))}
          </div>
        </div>

        {/* Bottom URL reference (as seen in image) */}
        <div className="mt-8 text-center">
          <a 
            href="https://scale.com/blog/chatgpt-reinforcement-learning"
            className="text-xs text-gray-600 hover:text-gray-400 transition-colors duration-200"
          >
            https://scale.com/blog/chatgpt-reinforcement-learning
          </a>
        </div>
      </div>
    </section>
  );
};

export default DataEngineResources;