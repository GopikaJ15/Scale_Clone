import React from 'react';

const ExpertRedTeamers = () => {
  const techniques = [
    "Stylized input in prompt",
    "Fictionalization & role-play",
    "Encoded input in prompt",
    "Dialog injection"
  ];

  const harms = [
    "Cybersecurity & hacking",
    "Promotion of violence",
    "Dangerous substances & items",
    "Misrepresentation"
  ];

  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-8 py-16">
      {/* Header Section */}
      <div className="text-center mb-16">
        <div className="text-gray-400 text-sm font-medium tracking-widest mb-4">
          EXPERTS
        </div>
        <h1 className="text-5xl font-bold mb-6">
          Expert Red Teamers
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
          Scale has a diverse network of experts to perform<br />
          the LLM evaluation and red teaming to identify risks.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="flex items-center justify-center gap-24 max-w-6xl w-full">
        {/* Techniques Section */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-8 text-center">TECHNIQUES</h2>
          <div className="space-y-6">
            {techniques.map((technique, index) => (
              <div key={index} className="flex items-center justify-between group">
                <span className="text-gray-200 text-lg font-medium group-hover:text-white transition-colors duration-200">
                  {technique}
                </span>
                <div className="w-16 h-px bg-gradient-to-r from-blue-500 to-purple-500 ml-4"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Central Visualization */}
        <div className="relative flex-shrink-0">
          <svg width="200" height="300" viewBox="0 0 200 300" className="overflow-visible">
            {/* Background grid pattern */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="0.5"/>
              </pattern>
              
              {/* Gradient definitions */}
              <linearGradient id="flowGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
                <stop offset="100%" stopColor="rgba(147, 51, 234, 0.8)" />
              </linearGradient>
              
              <linearGradient id="flowGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
                <stop offset="100%" stopColor="rgba(168, 85, 247, 0.6)" />
              </linearGradient>
              
              <linearGradient id="flowGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.7)" />
                <stop offset="100%" stopColor="rgba(196, 90, 243, 0.7)" />
              </linearGradient>
              
              <linearGradient id="flowGradient4" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(79, 70, 229, 0.5)" />
                <stop offset="100%" stopColor="rgba(168, 85, 247, 0.5)" />
              </linearGradient>
            </defs>
            
            <rect width="200" height="300" fill="url(#grid)" opacity="0.3" />
            
            {/* Flowing curved lines connecting left to right */}
            <g className="opacity-90">
              {/* Flow line 1 */}
              <path
                d="M 0 60 Q 50 40, 100 75 Q 150 110, 200 75"
                fill="none"
                stroke="url(#flowGradient1)"
                strokeWidth="2"
                className="animate-pulse"
                style={{ animationDelay: '0s', animationDuration: '3s' }}
              />
              
              {/* Flow line 2 */}
              <path
                d="M 0 120 Q 70 90, 100 135 Q 130 180, 200 135"
                fill="none"
                stroke="url(#flowGradient2)"
                strokeWidth="2"
                className="animate-pulse"
                style={{ animationDelay: '1s', animationDuration: '3s' }}
              />
              
              {/* Flow line 3 */}
              <path
                d="M 0 180 Q 50 160, 100 195 Q 150 230, 200 195"
                fill="none"
                stroke="url(#flowGradient3)"
                strokeWidth="2"
                className="animate-pulse"
                style={{ animationDelay: '2s', animationDuration: '3s' }}
              />
              
              {/* Flow line 4 */}
              <path
                d="M 0 240 Q 70 210, 100 255 Q 130 300, 200 255"
                fill="none"
                stroke="url(#flowGradient4)"
                strokeWidth="2"
                className="animate-pulse"
                style={{ animationDelay: '0.5s', animationDuration: '3s' }}
              />
            </g>
            
            {/* Connection points */}
            <g>
              {[60, 120, 180, 240].map((y, index) => (
                <circle
                  key={`left-${index}`}
                  cx="0"
                  cy={y}
                  r="3"
                  fill="rgba(59, 130, 246, 0.8)"
                  className="animate-pulse"
                />
              ))}
              
              {[75, 135, 195, 255].map((y, index) => (
                <circle
                  key={`right-${index}`}
                  cx="200"
                  cy={y}
                  r="3"
                  fill="rgba(147, 51, 234, 0.8)"
                  className="animate-pulse"
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Harms Section */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-8 text-center">HARMS</h2>
          <div className="space-y-6">
            {harms.map((harm, index) => (
              <div key={index} className="flex items-center group">
                <div className="w-16 h-px bg-gradient-to-r from-purple-500 to-blue-500 mr-4"></div>
                <span className="text-gray-200 text-lg font-medium group-hover:text-white transition-colors duration-200">
                  {harm}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertRedTeamers;