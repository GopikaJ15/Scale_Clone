

const ScaleHeroSection = () => {
  const companyLogos = [
    { name: 'Meta', logo: '∞ Meta' },
    { name: 'OpenAI', logo: 'OpenAI' },
    { name: 'Cohere', logo: '🧠 cohere' },
    { name: 'Adept', logo: 'Adept' },
    { name: 'Character.ai', logo: 'character.ai' }
  ];

  return (
    <div className="bg-black text-white flex flex-col">
      {/* Company Logos Header */}
      <div className="flex justify-center items-center py-8 px-4">
        <div className="flex items-center space-x-8 md:space-x-12 lg:space-x-16 flex-wrap justify-center">
          {companyLogos.map((company, index) => (
            <div 
              key={index} 
              className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer text-lg md:text-xl font-medium"
            >
              {company.logo}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Subtitle */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm md:text-base font-medium tracking-wider uppercase">
              AI FOR THE ENTERPRISE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight">
            <span className="block">Full-Stack AI Solutions</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Outcomes delivered with world-class data, models, agents, and deployment.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button className="bg-purple-600 hover:bg-pink-700 text-white font-semibold py-3 px-5 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Book a Demo →
            </button>
          </div>
        </div>
      </div>

      {/* Background Pattern/Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/5 to-transparent"></div>
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>
    </div>
  );
};

export default ScaleHeroSection;