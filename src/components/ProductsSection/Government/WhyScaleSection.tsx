

const WhyScaleSection = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/5 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-10"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
        {/* Why Scale Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-gray-800/50 border border-gray-700/50 backdrop-blur-sm rounded-full mb-12">
          <span className="text-gray-300 text-sm font-medium tracking-widest uppercase">
            Why Scale
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight tracking-tight">
          Model Performance is
          <br />
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Critical for National Security
          </span>
        </h1>

        {/* Description */}
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl lg:text-2xl text-gray-300 leading-relaxed font-light">
            Model precision and accuracy are achieved
            <br className="hidden md:block" />
            with high-quality data powered by advanced
            <br className="hidden md:block" />
            AI software and subject matter experts.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-8 w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-1/3 right-12 w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-16 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 right-8 w-2 h-2 bg-purple-300 rounded-full opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </div>
  );
};

export default WhyScaleSection;