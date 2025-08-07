import React from 'react';

const TestimonialSection: React.FC = () => {
  return (
    <div className="bg-black text-white py-20 px-8">
      <div className="max-w-7xl py-2 px-8 mx-auto bg-slate-900 rounded-lg">
        {/* Quote Section */}
        <div className="text-center mb-12">
          <blockquote className="text-lg md:text-xl lg:text-2xl font-normal leading-relaxed mb-8">
            "Nice, a serious contender to LMSYS in evaluating LLMs has entered the 
            chat: SEAL Leaderboards. LLM evals are improving, but not so long ago 
            their state was very bleak, with qualitative experience very often 
            disagreeing with quantitative rankings. Good evals are very difficult to 
            build...They have to be comprehensive, representative, of high quality, 
            and measure gradient signal, and there are a lot of details to think through 
            and get right before your qualitative and quantitative assessments line 
            up. ...Good evals are unintuitively difficult, highly work-intensive, but quite 
            important, so I'm happy to see more organizations join the effort to do 
            it well."
          </blockquote>
          
          {/* Author Info */}
          <div className="text-center">
            <div className="text-xl font-semibold mb-2">Andrej Karpathy</div>
            <div className="text-gray-400 text-lg">Founder, EurekaLabsAI</div>
          </div>
        </div>

       
        
      </div>
      
        {/* Company Logos */}
      <div className="flex justify-center mt-10 items-center space-x-16 md:space-x-20 opacity-60">
          {/* Meta Logo */}
          <div className="text-2xl md:text-3xl font-bold tracking-wider">
            <span className="text-white">∞</span>
            <span className="text-white ml-2">Meta</span>
          </div>
          
          {/* DeepMind Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <span className="text-xl font-medium">DeepMind</span>
          </div>
          
          {/* Eureka Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 border-2 border-white rounded-full flex items-center justify-center">
              <div className="text-white text-sm font-bold">E</div>
            </div>
            <span className="text-xl font-medium">EUREKA</span>
          </div>
          
          {/* OpenAI Logo */}
          <div className="text-2xl md:text-3xl font-bold">
            <span className="text-white">OpenAI</span>
          </div>
          
          {/* nfdg Logo */}
          <div className="text-2xl md:text-3xl font-bold text-gray-500">
            <span>nfdg</span>
          </div>
        </div>
    </div>
  );
};

export default TestimonialSection;