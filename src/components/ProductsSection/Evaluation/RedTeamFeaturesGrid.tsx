import { Users, Database, Shield, Calendar, Glasses } from 'lucide-react';

const RedTeamFeaturesGrid = () => {
  const features = [
    {
      icon: Users,
      title: "Red Team Staff",
      description: "1000s of red teamers trained on advanced tactics and in-house prompt engineers enable state of the art red teaming at scale."
    },
    {
      icon: Database,
      title: "Content Libraries",
      description: "Extensive libraries and taxonomies of tactics and harms ensure broad coverage of vulnerability areas."
    },
    {
      icon: Shield,
      title: "Adversarial Datasets",
      description: "Proprietary adversarial prompt sets are used to conduct systematic model vulnerability scans."
    },
    {
      icon: Calendar,
      title: "Product Experience",
      description: "Scale's red teaming product was selected by the White House to conduct public assessments of models from leading AI developers."
    },
    {
      icon: Glasses,
      title: "Model-Assisted Research",
      description: "Research conducted by Scale's Safety, Evaluations, and Analysis Lab (SEAL) will enable model-assisted approaches."
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <div 
                key={index} 
                className="group hover:transform hover:scale-105 transition-all duration-300 ease-in-out"
              >
                {/* Icon Container */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center group-hover:bg-gray-700 transition-colors duration-300">
                    <IconComponent 
                      size={28} 
                      className="text-gray-300 group-hover:text-white transition-colors duration-300" 
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                {/* Subtle bottom border on hover */}
                <div className="mt-8 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Optional decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default RedTeamFeaturesGrid;