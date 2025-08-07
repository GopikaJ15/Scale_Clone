

const ScaleAIProvidersSection = () => {
  const providers = [
    { name: 'OpenAI', logo: 'OpenAI' },
    { name: 'Adept', logo: 'Adept' },
    { name: 'Meta', logo: '∞ Meta' },
    { name: 'Cohere', logo: '🧠 cohere' },
    { name: 'Anthropic', logo: 'ANTHROPIC' }
  ];

  return (
    <div className="bg-black text-white  px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm md:text-base font-medium tracking-wider uppercase text-gray-400 mb-12">
            GENERATIVE AI PROVIDERS WE PARTNER WITH:
          </h2>
        </div>

        {/* Provider Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
          {providers.map((provider, index) => (
            <div
              key={index}
              className="bg-transparent border border-gray-800 rounded-lg p-8 hover:border-gray-600 transition-colors duration-300 cursor-pointer group"
            >
              <div className="flex items-center justify-center h-16">
                <span className="text-white text-xl font-semibold group-hover:text-gray-300 transition-colors duration-300">
                  {provider.logo}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Apply AI Button */}
        <div className="text-center">
          <button className="bg-transparent border border-blue-500 mb-0 text-blue-400 hover:bg-blue-500 hover:text-white font-semibold py-3 px-8 rounded-lg text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105">
            APPLY AI
          </button>
        </div>

      </div>
    </div>
  );
};

export default ScaleAIProvidersSection;