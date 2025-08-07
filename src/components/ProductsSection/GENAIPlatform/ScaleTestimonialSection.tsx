import React from 'react';

const ScaleTestimonialSection: React.FC = () => {
  return (
    <div className="bg-black text-white py-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Content Container */}
        <div className="max-w-5xl mx-auto">
          
          {/* Testimonial Card */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-gray-800/50 mb-16">
            
            {/* Quote */}
            <blockquote className="text-center">
              <p className="text-xl md:text-2xl leading-relaxed text-gray-100 mb-8 font-light">
                "We wanted to not just stand up a demo or POC, but deploy production-ready use cases and infrastructure. With Scale GenAI Platform, we were able to quickly launch our first use case: a GenAI solution that makes it easy for users across Global Atlantic to get information out of our Enterprise Data Hub. This is enabling data-driven decision making and shortening the time to insights from days or weeks down to seconds."
              </p>
            </blockquote>

            {/* Attribution */}
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-white">
                Padma Elmoaart
              </h3>
              <p className="text-gray-400">
                Chief Technology Officer, Global Atlantic Financial Group
              </p>
            </div>
          </div>

          {/* Company Logos */}
          <div className="flex items-center justify-center space-x-16">
            
            {/* TIME Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-400 tracking-wider">
                TIME
              </span>
            </div>

            {/* Global Atlantic Logo */}
            <div className="flex items-center space-x-3">
              {/* Logo Icon */}
              <div className="w-8 h-8 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-sm transform rotate-45"></div>
                <div className="absolute inset-1 bg-black rounded-sm transform rotate-45"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full"></div>
                </div>
              </div>
              
              {/* Company Text */}
              <div className="text-gray-400">
                <div className="text-lg font-semibold">Global Atlantic</div>
                <div className="text-xs tracking-wider">FINANCIAL GROUP</div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400/30 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-2 h-2 bg-purple-400/30 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-orange-400/40 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 left-20 w-1 h-1 bg-green-400/40 rounded-full animate-pulse"></div>
    </div>
  );
};

export default ScaleTestimonialSection;