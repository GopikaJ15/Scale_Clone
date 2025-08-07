import React, { useState } from 'react';
import { ChevronDown, ChevronRight, X } from 'lucide-react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  isExpanded: boolean;
}

const AutomotiveDataEngine: React.FC = () => {
  const [features, setFeatures] = useState<FeatureItem[]>([
    {
      id: 'data-labeling',
      title: 'Data Labeling',
      description: 'Industry-leading annotation of 2D and 3D data sourced from multiple sensors. Achieve high quality data at low cost from ML-assisted labeling workflows, best in class operations, and advanced labeling interfaces.',
      isExpanded: true,
    },
    {
      id: 'data-curation',
      title: 'Data Curation',
      description: 'Explore both labeled and unlabelled data. Understand dataset distribution, curate data matching target scenarios and send data for annotation.',
      isExpanded: true,
    },
    {
      id: 'model-evaluation',
      title: 'Model Evaluation',
      description: 'Analyze the performance of your machine learning models. Explore model metrics, identify model weaknesses and evaluate your model on scenario tests.',
      isExpanded: true,
    },
  ]);

  const toggleFeature = (id: string) => {
    setFeatures(features.map(feature => 
      feature.id === id 
        ? { ...feature, isExpanded: !feature.isExpanded }
        : feature
    ));
  };

  return (
    <div className="bg-black text-white min-h-screen py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight">
            The Automotive Data Engine
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Scale's Automotive Data Engine has everything<br />
            you need to drive model improvements with data.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Feature List */}
          <div className="space-y-8">
            {features.map((feature) => (
              <div key={feature.id} className="border-b border-gray-800 pb-8">
                <button
                  onClick={() => toggleFeature(feature.id)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <h3 className="text-2xl md:text-3xl font-light group-hover:text-gray-300 transition-colors">
                    {feature.title}
                  </h3>
                  <div className="ml-4 transition-transform duration-200">
                    {feature.isExpanded ? (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                
                {feature.isExpanded && (
                  <div className="mt-4 animate-in slide-in-from-top-2 duration-200">
                    <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                      {feature.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Visual Flow */}
          <div className="relative flex justify-center items-center min-h-[600px]">
            {/* Data Labeling Card */}
            <div className="absolute top-0 right-1/4 bg-gray-900 border border-gray-700 rounded-2xl p-6 w-48 h-32 flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <h4 className="text-white text-sm font-medium mb-3">Data Labeling</h4>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-600 rounded"></div>
                <div className="w-8 h-6 bg-gray-400 rounded border-2 border-white"></div>
              </div>
            </div>

            {/* Arrow from Data Labeling to Model Evaluation */}
            <div className="absolute top-28 right-1/3 transform rotate-45">
              <ChevronRight className="w-8 h-8 text-gray-500" />
            </div>

            {/* Model Evaluation Card */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-900 border border-gray-700 rounded-2xl p-6 w-48 h-32 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
              <h4 className="text-white text-sm font-medium mb-3">Model Evaluation</h4>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-600 rounded flex items-center justify-center">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <div className="w-8 h-6 bg-gray-400 rounded"></div>
              </div>
            </div>

            {/* Arrow from Model Evaluation to Data Curation */}
            <div className="absolute left-1/4 bottom-1/3 transform rotate-90">
              <ChevronRight className="w-8 h-8 text-gray-500" />
            </div>

            {/* Data Curation Card */}
            <div className="absolute bottom-0 right-1/4 bg-gray-900 border border-gray-700 rounded-2xl p-6 w-48 h-32 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
              <h4 className="text-white text-sm font-medium mb-3">Data Curation</h4>
              <div className="flex items-center space-x-1">
                <div className="w-6 h-4 bg-gray-600 rounded"></div>
                <div className="w-6 h-4 bg-gray-500 rounded"></div>
                <div className="w-6 h-4 bg-gray-400 rounded"></div>
              </div>
            </div>

            {/* Arrow from Data Curation back to Data Labeling */}
            <div className="absolute bottom-28 right-1/2 transform -rotate-45">
              <ChevronRight className="w-8 h-8 text-gray-500" />
            </div>

            {/* Central connecting lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-px h-32 bg-gray-700"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomotiveDataEngine;