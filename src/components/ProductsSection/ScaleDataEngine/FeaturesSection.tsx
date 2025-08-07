import React from "react";
import { Check } from "lucide-react";
import abstractShape from "../../../assets/ScaleDataEngine/pipeimage.webp"; // Adjust the path as necessary
const FeaturesSection: React.FC = () => {
  const features = [
    {
      title: "Quality",
      description:
        "Scale can provide the core tenet of any dataset with high-quality labels from domain experts.",
    },
    {
      title: "Cost Effective",
      description:
        "Easily find, categorize, and fix model failures with Scale's Data Engine. Then, optimize labeling spend with high-value curated data.",
    },
    {
      title: "Scalability",
      description:
        "Scale's data engine can support any ML project from lower-volume experiments to high-volume production projects. Scale up, or down, as needed.",
    },
    {
      title: "Diversity",
      description:
        "Scale delivers the greatest variety and diversity of data to help deliver the greatest value to your model performance.",
    },
  ];

  return (
    <section className="bg-black text-white min-h-screen flex items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Features */}
          <div className="space-y-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-6 group">
                {/* Check Icon */}
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center">
                    <Check
                      className="w-2 h-2 "
                      strokeWidth={2.5}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-normal text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - 3D Abstract Shape */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Your image will go here */}
              <img
                src={abstractShape}
                alt="3D Abstract Shape"
                className="w-full h-full object-contain relative z-10"
              />

              {/* Floating animation elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500/20 rounded-full blur-sm animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-purple-500/20 rounded-full blur-sm animate-pulse delay-300"></div>
              <div className="absolute top-1/2 -right-8 w-6 h-6 bg-green-500/20 rounded-full blur-sm animate-pulse delay-700"></div>
            </div>
          </div>
        </div>

        {/* Optional: Bottom section with additional content */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Trusted by leading AI companies worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
