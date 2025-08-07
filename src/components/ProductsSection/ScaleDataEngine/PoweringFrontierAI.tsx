import React, { useState, useEffect } from 'react';

const PoweringFrontierAI: React.FC = () => {
  const [isTyping, setIsTyping] = useState(false);
  const [showResponses, setShowResponses] = useState(false);

  useEffect(() => {
    // Simulate typing animation
    const timer = setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setShowResponses(true);
      }, 2000);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const responses = [
    "LLMs are not always truthful or aligned with human preferences",
    "Humans enjoy giving opinions. It makes them feel important",
    "LLMs are trained by garden gnomes, who are known to lie"
  ];

  return (
    <section className="bg-black text-white min-h-screen flex items-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 rounded-full px-6 py-2 text-sm font-medium tracking-wider uppercase mb-8">
            Build AI
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-6">
            Powering Frontier AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Next Generation AI powered by world-class data.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - AI Text Generator Interface */}
          <div className="order-2 lg:order-1">
            <div className="bg-gray-900 rounded-2xl p-6 max-w-lg mx-auto lg:mx-0">
              {/* Browser Header */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="ml-4 text-sm text-gray-400">AI Text Generator</div>
              </div>

              {/* Chat Interface */}
              <div className="space-y-4">
                {/* User Message */}
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">
                    👤
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-200 text-sm leading-relaxed">
                      Why is human feedback necessary for accurate llm responses?
                    </p>
                  </div>
                </div>

                {/* AI Response Loading */}
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full opacity-90"></div>
                  </div>
                  <div className="flex-1">
                    {isTyping && (
                      <div className="flex items-center space-x-1 text-gray-400">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Human Feedback Ranking Section */}
                {showResponses && (
                  <div className="mt-6 space-y-4">
                    <div className="text-center">
                      <span className="text-purple-400 text-sm font-medium">Human Feedback Ranking</span>
                    </div>
                    
                    <div className="space-y-3">
                      {responses.map((response, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:border-purple-400 ${
                            index === 0 
                              ? 'border-purple-400 bg-purple-900/20' 
                              : 'border-gray-600 bg-gray-800/50'
                          }`}
                        >
                          <p className="text-sm text-gray-200">{response}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Generative AI
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Powering the next generation of Generative AI
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                Scale Generative AI Data Engine powers many of the most advanced LLMs and generative models in the world through world-class RLHF, data generation, model evaluation, safety, and alignment.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                Book a Demo →
              </button>
              <button className="border border-gray-600 hover:border-gray-400 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                Build AI →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PoweringFrontierAI;