import React from 'react';

interface CaseStudyCard {
  id: number;
  type: string;
  title: string;
  logo: string;
  partnerLogo?: string;
  isPartnership?: boolean;
}

const CaseStudiesSection: React.FC = () => {
  const caseStudies: CaseStudyCard[] = [
    {
      id: 1,
      type: "Blog",
      title: "OpenAI's InstructGPT",
      logo: "/api/placeholder/120/120", // Placeholder for OpenAI spiral logo
      isPartnership: false
    },
    {
      id: 2,
      type: "Customer Case Study",
      title: "Nuro",
      logo: "/api/placeholder/100/40", // Placeholder for Scale logo
      partnerLogo: "/api/placeholder/100/40", // Placeholder for Nuro logo
      isPartnership: true
    },
    {
      id: 3,
      type: "Case Studies",
      title: "Harvard Medical School",
      logo: "/api/placeholder/100/40", // Placeholder for Scale logo
      partnerLogo: "/api/placeholder/80/80", // Placeholder for Harvard logo
      isPartnership: true
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 rounded-full px-6 py-2 text-sm font-medium tracking-wider uppercase mb-8">
            Case Studies
          </div>
          <h2 className="text-5xl md:text-6xl font-light leading-tight">
            Learn More About Our Customers
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="group cursor-pointer transition-all duration-300 hover:scale-105"
            >
              <div className="bg-gray-900 rounded-2xl p-8 h-80 flex flex-col justify-between hover:bg-gray-800 transition-colors duration-300">
                {/* Logo Section */}
                <div className="flex-1 flex items-center justify-center">
                  {!study.isPartnership ? (
                    <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
                      {/* OpenAI Spiral Logo Placeholder */}
                      <div className="w-16 h-16 border-4 border-gray-400 rounded-full border-t-white animate-spin-slow opacity-80"></div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-4">
                      <div className="text-2xl font-bold">scale</div>
                      <div className="text-2xl text-gray-400">×</div>
                      <div className="flex items-center">
                        {study.id === 2 ? (
                          <div className="text-2xl font-bold">nuro</div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-red-600 flex items-center justify-center text-white text-xs font-bold">
                              H
                            </div>
                            <span className="text-lg font-medium">HARVARD</span>
                            <span className="text-sm text-gray-400">UNIVERSITY</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="space-y-2">
                  <div className="text-sm text-gray-400 font-medium">
                    {study.type}
                  </div>
                  <h3 className="text-xl font-medium leading-tight">
                    {study.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;