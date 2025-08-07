import React from 'react';

interface ResourceCard {
  id: string;
  category: string;
  title: string;
  logoText: string;
  backgroundColor: string;
  textColor: string;
}

const ScaleResourcesSection: React.FC = () => {
  const resources: ResourceCard[] = [
    {
      id: 'cohere-case-study',
      category: 'Case Studies',
      title: 'Customer Case Study: Cohere',
      logoText: 'scale × cohere',
      backgroundColor: 'bg-gray-900',
      textColor: 'text-white'
    },
    {
      id: 'zeitgeist-report',
      category: 'Zeitgeist',
      title: 'AI Readiness Report',
      logoText: 'zeitgeist',
      backgroundColor: 'bg-gray-800',
      textColor: 'text-white'
    }
  ];

  return (
    <section className="bg-black text-white min-h-screen flex flex-col justify-center py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-16">
          {/* Resources Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm md:text-base font-medium tracking-[0.2em] uppercase">
              RESOURCES
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-white mb-8">
            Case Studies & Resources
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We've worked with the world's leading AI labs for years, and developed more high-quality data than anybody else.
          </p>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {resources.map((resource) => (
            <div 
              key={resource.id}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Card Container */}
              <div className={`
                ${resource.backgroundColor} 
                rounded-2xl p-8 h-80 flex flex-col justify-between
                hover:ring-1 hover:ring-gray-600 transition-all duration-300
              `}>
                {/* Logo/Brand Area */}
                <div className="flex-1 flex items-center justify-center">
                  <div className={`text-2xl md:text-3xl lg:text-4xl font-light ${resource.textColor}`}>
                    {resource.logoText}
                  </div>
                </div>

                {/* Content Area */}
                <div className="text-left">
                  {/* Category */}
                  <div className="mb-3">
                    <span className="text-gray-400 text-sm font-medium">
                      {resource.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-light text-white leading-tight">
                    {resource.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional: View All Resources Link */}
        <div className="mt-16">
          <button className="text-gray-400 hover:text-white transition-colors duration-300 text-lg font-medium border-b border-gray-600 hover:border-white pb-1">
            View All Resources →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScaleResourcesSection;