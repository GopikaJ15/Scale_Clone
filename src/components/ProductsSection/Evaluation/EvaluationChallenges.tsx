import React from 'react';
import { Settings, TrendingUp, Scale } from 'lucide-react';

const EvaluationChallenges: React.FC = () => {
  const challenges = [
    {
      id: 1,
      icon: <Settings className="w-6 h-6" />,
      title: "Lack of high quality, trustworthy evaluation datasets (which have not been overfit on)."
    },
    {
      id: 2,
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Lack of good product tooling for understanding and iterating on evaluation results."
    },
    {
      id: 3,
      icon: <Scale className="w-6 h-6" />,
      title: "Lack of consistency in model comparisons and reliability in reporting."
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium mb-8 tracking-wider uppercase">
            EVALUATION CHALLENGES
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-5xl mx-auto">
            The State of Evaluations Today is Limiting AI Progress
          </h2>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {challenges.map((challenge) => (
            <div key={challenge.id} className="group">
              {/* Icon Container */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-gray-700 transition-colors duration-300">
                  <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    {challenge.icon}
                  </div>
                </div>
              </div>

              {/* Challenge Description */}
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  {challenge.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvaluationChallenges;