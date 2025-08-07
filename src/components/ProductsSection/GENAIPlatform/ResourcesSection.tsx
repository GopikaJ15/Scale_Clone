import React from 'react';

interface ResourceCard {
  id: string;
  type: 'Case Study' | 'Blog' | 'Webinar';
  title: string;
  image: string;
  link: string;
}

const ResourcesSection: React.FC = () => {
  const resources: ResourceCard[] = [
    {
      id: '1',
      type: 'Case Study',
      title: 'TIME and Scale Revolutionize Media Publishing with Generative AI',
      image: '/api/placeholder/400/300',
      link: '#'
    },
    {
      id: '2',
      type: 'Blog', 
      title: 'AWS + Scale Partner to Bring Generative AI to Enterprises',
      image: '/api/placeholder/400/300',
      link: '#'
    },
    {
      id: '3',
      type: 'Blog',
      title: 'OpenAI GPT-3.5 Fine-Tuning Partnership',
      image: '/api/placeholder/400/300', 
      link: '#'
    },
    {
      id: '4',
      type: 'Webinar',
      title: 'Building Enterprise AI Applications',
      image: '/api/placeholder/400/300',
      link: '#'
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium mb-6 tracking-wider uppercase">
            TRUSTED
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Resources
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We've worked with the world's leading AI teams for years,<br />
            and delivered more high-quality data than anybody else.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.slice(0, 3).map((resource, index) => (
            <div key={resource.id} className={`group cursor-pointer ${index === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="relative overflow-hidden rounded-lg bg-gray-900 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                {/* Resource Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  {index === 0 ? (
                    // TIME Magazine mockup for the first card
                    <div className="w-full h-full bg-gradient-to-br from-red-900 to-black flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-2 p-8">
                        <div className="bg-red-600 h-32 rounded border-2 border-white flex items-center justify-center">
                          <span className="text-xs font-bold">TIME</span>
                        </div>
                        <div className="bg-gray-800 h-32 rounded border-2 border-white"></div>
                        <div className="bg-gray-800 h-32 rounded border-2 border-white"></div>
                        <div className="bg-gray-700 h-32 rounded border-2 border-white"></div>
                      </div>
                    </div>
                  ) : index === 1 ? (
                    // AWS + Scale Partnership visual
                    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-black flex items-center justify-center">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-4 mb-4">
                          <div className="text-white font-bold text-lg">scale</div>
                          <div className="text-2xl text-gray-400">|</div>
                          <div className="text-orange-400 font-bold text-lg">aws</div>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full mx-auto"></div>
                      </div>
                    </div>
                  ) : (
                    // OpenAI Partnership visual
                    <div className="w-full h-full bg-gradient-to-br from-green-900 to-black flex items-center justify-center">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-4 mb-4">
                          <div className="text-white font-bold text-lg">scale</div>
                          <div className="text-2xl text-gray-400">×</div>
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-white rounded-full mr-2"></div>
                            <div className="text-white font-bold text-lg">OpenAI</div>
                          </div>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto"></div>
                      </div>
                    </div>
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors duration-300 leading-tight">
                    {resource.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}

          {/* Fourth card (partial, as shown in the image) */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg bg-gray-900 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
              <div className="aspect-[4/3] relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-900 to-black flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">WEB</span>
                    </div>
                    <div className="text-white font-bold text-sm">WEBINAR</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <div className="p-6">
                <div className="mb-3">
                  <span className="inline-block bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase">
                    Webinar
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors duration-300 leading-tight">
                  Building Enterprise AI Applications
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Logos Section */}
        <div className="mt-20 pt-16 border-t border-gray-800">
          <div className="flex items-center justify-center space-x-16 opacity-60">
            <div className="text-2xl font-bold text-white">scale</div>
            <div className="text-3xl text-gray-600">|</div>
            <div className="text-2xl font-bold text-orange-400">aws</div>
            
            <div className="text-2xl font-bold text-white">scale</div>
            <div className="text-3xl text-gray-600">×</div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white rounded-full mr-2"></div>
              <div className="text-2xl font-bold text-white">OpenAI</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;