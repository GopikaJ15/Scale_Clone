import React from 'react';
import { Flame, Clock, Zap } from 'lucide-react';

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const TrustedAutomotiveSection: React.FC = () => {
  const benefits: Benefit[] = [
    {
      icon: <Flame className="w-6 h-6" />,
      title: "Sure-Fire Improvements",
      description: "Data is the sure-fire way to improve your models. With every larger/higher quality/more diverse dataset, Scale helps your machine learning models improve."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Maximum Performance",
      description: "All the components of the Scale Data Engine maximize the value of each annotated label to improve model performance."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Faster Development",
      description: "Scale accelerates the data engine loop - improving labeling speed, curating optimal datasets, and scaling up the workforce to drive faster development of AI applications."
    }
  ];

  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-4">
            WHY SCALE
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Trusted by Leading<br />
            Automotive Companies
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Automotive leaders work with Scale for<br />
            building autonomy for the following reasons:
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group"
            >
              {/* Icon Container */}
              <div className="mb-8">
                <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-gray-700 transition-colors duration-300">
                  <div className="text-white">
                    {benefit.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedAutomotiveSection;