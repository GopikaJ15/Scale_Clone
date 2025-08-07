
const TestimonialSection = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-5xl mx-auto text-center">
        {/* Main Quote */}
        <blockquote className="mb-12">
          <p className="text-2xl md:text-3xl lg:text-4xl font-normal leading-relaxed text-gray-100 mb-8">
            "The work Scale is doing to evaluate the performance, reliability, and 
            safety of AI models is crucial. Government agencies and the general 
            public alike need an independent, third party like Scale to have 
            confidence that AI systems are trustworthy and to accelerate responsible 
            AI development."
          </p>
        </blockquote>

        {/* Attribution */}
        <div className="mb-16">
          <div className="text-xl md:text-2xl font-semibold text-white mb-2">
            Dr. Craig Martell
          </div>
          <div className="text-lg text-gray-400 font-medium">
            Former Chief Digital and Artificial Intelligence Officer (CDAO), U.S. Department of Defense
          </div>
        </div>

        {/* Organization Logos */}
        <div className="flex items-center justify-center gap-12">
          {/* Center for AI Safety Logo */}
          <div className="flex items-center gap-3 opacity-60 hover:opacity-80 transition-opacity duration-300">
            <div className="w-8 h-8 rounded-full border-2 border-gray-500 flex items-center justify-center">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            </div>
            <span className="text-gray-400 text-sm font-medium tracking-wide">
              CENTER FOR<br />AI SAFETY
            </span>
          </div>

          {/* CDAO Logo */}
          <div className="flex items-center gap-3 opacity-60 hover:opacity-80 transition-opacity duration-300">
            <div className="relative">
              {/* Pentagon-like shape for CDAO logo */}
              <svg width="32" height="32" viewBox="0 0 32 32" className="text-gray-500">
                <path
                  d="M16 2 L30 10 L26 26 L6 26 L2 10 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="16" cy="16" r="4" fill="currentColor" />
              </svg>
            </div>
            <span className="text-gray-400 text-lg font-bold tracking-wider">
              CDAO
            </span>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500/3 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/3 rounded-full blur-3xl"></div>
        </div>

        {/* Subtle quote marks */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-6xl text-gray-700 opacity-20 font-serif">
          "
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;