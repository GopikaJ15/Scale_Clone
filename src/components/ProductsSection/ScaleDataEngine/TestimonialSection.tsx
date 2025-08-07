import React from 'react';

interface CompanyLogo {
  id: string;
  name: string;
  logo: React.ReactNode;
}

const TestimonialSection: React.FC = () => {
  const companyLogos: CompanyLogo[] = [
    {
      id: 'square',
      name: 'Square',
      logo: (
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-white rounded-sm"></div>
          <span className="text-white text-xl font-medium">Square</span>
        </div>
      )
    },
    {
      id: 'nuro',
      name: 'Nuro',
      logo: (
        <div className="text-gray-400 text-2xl font-light tracking-wide">
          nuro
        </div>
      )
    },
    {
      id: 'harvard',
      name: 'Harvard University',
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L3 7v10c0 5.55 3.84 9.74 9 10 5.16-.26 9-4.45 9-10V7l-9-5z"/>
            </svg>
          </div>
          <div className="text-gray-400">
            <div className="text-sm font-medium">HARVARD</div>
            <div className="text-xs">UNIVERSITY</div>
          </div>
        </div>
      )
    },
    {
      id: 'velodyne',
      name: 'Velodyne Lidar',
      logo: (
        <div className="text-gray-400">
          <div className="text-lg font-light">Velodyne</div>
          <div className="text-sm font-medium tracking-wider">LIDAR</div>
        </div>
      )
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main testimonial card */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl p-12 md:p-16 border border-gray-800 relative overflow-hidden">
          {/* Background gradient effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 via-transparent to-gray-900/20 pointer-events-none"></div>
          
          {/* Quote content */}
          <div className="relative z-10 text-center">
            {/* Opening quote mark */}
            <div className="text-6xl text-gray-600 font-serif leading-none mb-6">"</div>
            
            {/* Testimonial text */}
            <blockquote className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light mb-8 max-w-4xl mx-auto">
              Scale has made it easier for us to gather annotations at a good price point. The UI is simple to navigate, and the built in worker evaluation pipeline and batch options saves us time and helps enforce best practices so that we can get high-quality training data.
            </blockquote>
            
            {/* Closing quote mark */}
            <div className="text-6xl text-gray-600 font-serif leading-none mb-8 flex justify-center">"</div>
            
            {/* Attribution */}
            <div className="space-y-2">
              <div className="text-xl font-medium text-white">
                Cassandra Ung
              </div>
              <div className="text-gray-400 text-lg">
                Software Engineer, Square
              </div>
            </div>
          </div>
        </div>

        {/* Company logos */}
        <div className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            {companyLogos.map((company) => (
              <div
                key={company.id}
                className="flex items-center justify-center hover:opacity-100 transition-opacity duration-300 cursor-pointer"
              >
                {company.logo}
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-12 flex justify-center space-x-2 opacity-30">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-gray-600 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 300}ms` }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;