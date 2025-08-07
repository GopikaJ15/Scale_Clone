import React from 'react';
import { Eye, User, TrendingUp, Truck, MessageCircle, Shield } from 'lucide-react';

interface KeyFeaturesProps {
  className?: string;
}

const KeyFeatures: React.FC<KeyFeaturesProps> = ({ className = '' }) => {
  const features = [
    {
      icon: Eye,
      title: "Ops Center for Quality Control",
      description: "Real-time visibility into data collection and curation"
    },
    {
      icon: User,
      title: "Experts, Linguists, and Coders",
      description: "Access a global network of hand-picked experts across diverse fields to build the highest quality datasets"
    },
    {
      icon: TrendingUp,
      title: "Improved Models",
      description: "Train your models with advanced datasets delivered through our purpose-built infrastructure"
    },
    {
      icon: Truck,
      title: "Increased Efficiency",
      description: "Faster, more cost-effective dataset creation"
    },
    {
      icon: MessageCircle,
      title: "Model Evaluation",
      description: "Scale proactively finds and surfaces model weaknesses, including targeted red-teaming."
    },
    {
      icon: Shield,
      title: "Responsible Development",
      description: "Upholding privacy, fairness, transparency and ethics"
    }
  ];

  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* Section Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-[0.3em] uppercase">
              Key Features
            </span>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl lg:text-6xl xl:text-7xl font-light mb-8 leading-tight max-w-4xl mx-auto">
            Enabling the Next Generation of LLMs
          </h2>
          
          {/* Description */}
          <p className="text-xl lg:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto">
            Scale has deep experience providing the<br />
            data underpinning the most advanced LLMs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="space-y-6">
                {/* Icon */}
                <div className="w-12 h-12 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-gray-300" />
                </div>
                
                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-medium leading-tight">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;