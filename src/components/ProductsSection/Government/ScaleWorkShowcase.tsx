import React from 'react';

interface WorkShowcaseItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

const ScaleWorkShowcase: React.FC = () => {
  const workItems: WorkShowcaseItem[] = [
    {
      id: 1,
      title: "Data Exploration with Data Engine",
      description: "Data Exploration with Data Engine",
      imageUrl: "/api/placeholder/400/200",
      category: "data-engine"
    },
    {
      id: 2,
      title: "Aircraft Detection and Model Evaluation",
      description: "Aircraft Detection and Model Evaluation",
      imageUrl: "/api/placeholder/400/200",
      category: "model-evaluation"
    },
    {
      id: 3,
      title: "Accelerate Annotations with Prelabel",
      description: "Accelerate Annotations with Prelabel",
      imageUrl: "/api/placeholder/400/200",
      category: "prelabel"
    }
  ];

  return (
    <section className="bg-gray-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
            RESOURCES
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Learn More About Our Work
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              {/* Card Container */}
              <div className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300">
                {/* Image Container */}
                <div className="relative h-48 bg-gradient-to-br from-gray-700 to-gray-800 p-6 flex items-center justify-center">
                  {/* Mock Interface for Data Engine */}
                  {item.id === 1 && (
                    <div className="w-full max-w-xs bg-white rounded-lg shadow-lg overflow-hidden">
                      <div className="bg-purple-500 h-8 flex items-center px-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                          <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                          <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                        </div>
                      </div>
                      <div className="p-4 bg-white">
                        <div className="grid grid-cols-4 gap-2 mb-3">
                          {[...Array(4)].map((_, i) => (
                            <div key={i} className="aspect-square bg-gray-800 rounded"></div>
                          ))}
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                          <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mock Interface for Aircraft Detection */}
                  {item.id === 2 && (
                    <div className="w-full max-w-xs bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                      <div className="bg-gray-700 h-6 flex items-center px-3">
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-800 relative">
                        <div className="aspect-video bg-gray-900 rounded relative overflow-hidden">
                          {/* Simulated aerial view with aircraft */}
                          <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800"></div>
                          <div className="absolute top-4 left-4 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>
                          <div className="absolute top-8 right-6 w-2 h-2 bg-red-400 rounded-full border border-white"></div>
                          <div className="absolute bottom-6 left-8 w-2.5 h-2.5 bg-green-400 rounded-full border border-white"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mock Interface for Prelabel */}
                  {item.id === 3 && (
                    <div className="w-full max-w-xs bg-gray-700 rounded-lg shadow-lg overflow-hidden">
                      <div className="bg-gray-600 h-6 flex items-center px-3">
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-700">
                        <div className="aspect-video bg-gray-600 rounded relative overflow-hidden">
                          {/* Simulated image with bounding boxes */}
                          <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-700"></div>
                          {/* Bounding boxes */}
                          <div className="absolute top-3 left-3 w-8 h-6 border-2 border-blue-400 bg-blue-400 bg-opacity-20"></div>
                          <div className="absolute top-3 right-3 w-6 h-8 border-2 border-green-400 bg-green-400 bg-opacity-20"></div>
                          <div className="absolute bottom-3 left-4 w-10 h-4 border-2 border-purple-400 bg-purple-400 bg-opacity-20"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg">
            View All Resources
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScaleWorkShowcase;