import React from 'react';

const CaseStudiesSection: React.FC = () => {
  const caseStudies = [
    {
      type: "Blog",
      title: "Why Is ChatGPT So Good?",
      logos: {
        primary: "scale",
        secondary: "OpenAI"
      },
      link: "#",
      icon: "🔄" // Spiral/rotation icon
    },
    {
      type: "Dataset",
      title: "Open Dataset: Ukraine Damage Identification",
      logos: {
        primary: "scale",
        secondary: "Ukraine"
      },
      link: "https://scale.com/blog/ukraine-detection",
      icon: "🗺️" // Map icon
    },
    {
      type: "Blog",
      title: "Meet Claude: Anthropic's rival to ChatGPT",
      logos: {
        primary: "scale",
        secondary: "ANTHROPIC"
      },
      link: "#",
      icon: "🤖" // AI/robot icon
    },
    {
      type: "Blog",
      title: "How to Use GPT-4 for Your Business",
      logos: {
        primary: "scale",
        secondary: "OpenAI"
      },
      link: "#",
      icon: "💼" // Business icon
    }
  ];

  const renderLogo = (logoName: string, isSecondary: boolean = false) => {
    const baseClasses = isSecondary ? "text-xl font-bold" : "text-xl font-bold";
    
    switch (logoName) {
      case 'scale':
        return <span className={`${baseClasses} text-white`}>scale</span>;
      case 'OpenAI':
        return (
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
            <span className={`${baseClasses} text-white`}>OpenAI</span>
          </div>
        );
      case 'ANTHROPIC':
        return <span className={`${baseClasses} text-white`}>ANTHROPIC</span>;
      case 'Meta':
        return (
          <div className="flex items-center space-x-2">
            <span className="text-white text-xl">∞</span>
            <span className={`${baseClasses} text-white`}>Meta</span>
          </div>
        );
      default:
        return <span className={`${baseClasses} text-white`}>{logoName}</span>;
    }
  };

  return (
    <div className="bg-black text-white py-20 px-4 md:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="text-sm font-medium tracking-wider text-gray-400 uppercase mb-6">
            LEARN HOW WE SERVE ENTERPRISES LARGE AND SMALL
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
            Case Studies & Resources
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We've worked with the world's leading AI teams for years,
            <br />
            and delivered more high-quality data than anybody else.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <div 
              key={index}
              className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors duration-300 cursor-pointer group relative overflow-hidden"
            >
              {/* Icon/Visual */}
              <div className="flex items-center justify-center mb-8">
                <div className="w-24 h-24 bg-gray-800 rounded-lg flex items-center justify-center text-4xl">
                  {study.icon}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-3 font-medium">
                  {study.type}
                </div>
                <h3 className="text-lg font-semibold leading-tight group-hover:text-blue-400 transition-colors duration-300">
                  {study.title}
                </h3>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Security Section */}
        <div className="mt-24 text-center">
          <div className="text-sm font-medium tracking-wider text-gray-400 uppercase mb-12">
            SECURE
          </div>
          <p className="text-lg md:text-xl text-gray-300 max-w-6xl mx-auto leading-relaxed mb-16">
            OUR CLOUD PLATFORM'S INFRASTRUCTURE AND OPERATIONS ARE CERTIFIED<br />
            COMPLIANT WITH THE FOLLOWING INDUSTRY BEST PRACTICE STANDARDS AND FRAMEWORKS
          </p>
          
          {/* Security Certification Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70">
            {/* FedRAMP Logo */}
            <div className="bg-white text-black px-4 py-2 rounded font-bold text-xl">
              FR
            </div>
            
            {/* ISO Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                <div className="text-white text-xs font-bold">ISO</div>
              </div>
              <span className="text-white font-bold">ISO</span>
            </div>
            
            {/* AICPA SOC Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                <div className="text-white text-xs font-bold">AICPA</div>
              </div>
              <span className="text-white font-bold">SOC</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesSection;