import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface Phase {
  id: number;
  title: string;
  description: string;
  videoPreview: string;
  searchQuery?: string;
}

const ModelDevelopmentPhases: React.FC = () => {
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

  const phases: Phase[] = [
    {
      id: 1,
      title: "Base Phase",
      description: "Scale's Data Engine helps you collect and label a base dataset to unlock initial model performance. Our platform lets you randomly sample data or add constraints (ex. Time of day = night) matching your intended distribution.",
      videoPreview: "bg-gradient-to-br from-amber-900 to-yellow-800",
      searchQuery: "annotations.truck > 0 AND metadata.timeofday = night 2"
    },
    {
      id: 2,
      title: "Improvement Phase",
      description: "In this phase, the Data Engine ensures new datapoints continually challenge your model and maximally improve performance. To achieve this, Scale offers both automated (ML-based) and manual curation methods.",
      videoPreview: "bg-gradient-to-br from-purple-900 to-indigo-800"
    },
    {
      id: 3,
      title: "Target Phase",
      description: "Scale helps you collect and curate data targeted to specific scenarios with Natural Language Search and Autotag, we then label that data and improve your model performance on those specific scenarios. Scale helps you close the loop by evaluating your model on scenarios tests.",
      videoPreview: "bg-gradient-to-br from-green-900 to-teal-800"
    }
  ];

  const renderVideoPreview = (phase: Phase) => {
    if (phase.id === 1) {
      return (
        <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden">
          {/* Search bar at top */}
          <div className="absolute top-4 left-4 right-4 bg-gray-800 rounded px-3 py-2 text-sm text-gray-300 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {phase.searchQuery}
          </div>
          
          {/* Grid of images */}
          <div className="absolute top-16 left-4 right-4 bottom-4 grid grid-cols-3 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`${i === 1 ? 'bg-amber-700' : 'bg-gray-700'} rounded relative overflow-hidden`}>
                {i === 1 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-orange-700 opacity-80" />
                )}
                <div className="absolute bottom-1 left-1 text-xs text-white bg-black bg-opacity-50 px-1 rounded">
                  {i === 1 ? 'truck' : i === 4 ? 'truck' : 'car'}
                </div>
                {i === 1 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <Play className="w-3 h-3 text-white ml-0.5" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    } else if (phase.id === 2) {
      return (
        <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden">
          {/* Map visualization */}
          <div className="absolute inset-4 bg-gray-800 rounded overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 relative">
              {/* Map outlines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                <path d="M50 150 Q150 100 250 120 Q300 130 350 140 L350 250 Q250 240 150 220 Q100 200 50 230 Z" 
                      fill="none" stroke="rgba(75, 85, 99, 0.5)" strokeWidth="1"/>
                <path d="M80 180 Q120 160 160 170 Q200 175 240 180 L240 220 Q200 215 160 210 Q120 205 80 215 Z" 
                      fill="none" stroke="rgba(75, 85, 99, 0.5)" strokeWidth="1"/>
              </svg>
              {/* Purple dot */}
              <div className="absolute top-20 right-16 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Play className="w-6 h-6 text-white ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden">
          {/* Street scene */}
          <div className="absolute inset-4 bg-gradient-to-b from-gray-600 to-gray-800 rounded overflow-hidden">
            {/* Road */}
            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-gray-700 to-gray-600">
              {/* Yellow lines */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-400 transform -skew-y-1"></div>
            </div>
            {/* Cars */}
            {[...Array(4)].map((_, i) => (
              <div key={i} 
                   className={`absolute bottom-8 w-8 h-4 rounded ${
                     i === 0 ? 'bg-blue-600 left-4' :
                     i === 1 ? 'bg-red-600 left-16' :
                     i === 2 ? 'bg-white right-16' :
                     'bg-gray-400 right-4'
                   }`}>
              </div>
            ))}
            {/* Traffic light */}
            <div className="absolute top-2 right-4 w-2 h-6 bg-gray-800 rounded">
              <div className="w-1 h-1 bg-green-500 rounded-full mx-auto mt-4"></div>
            </div>
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6">Phases of Model Development</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Scale partners with you at every stage of developing your model within the Data Engine.
          </p>
        </div>

        {/* Phases Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {phases.map((phase) => (
            <div 
              key={phase.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredPhase(phase.id)}
              onMouseLeave={() => setHoveredPhase(null)}
            >
              {/* Video Preview */}
              <div className="relative mb-8 aspect-[4/3] bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-purple-500/20">
                {/* Scale logo */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded"></div>
                    <span className="text-sm font-medium">Scale</span>
                  </div>
                </div>

                {/* Video content */}
                {renderVideoPreview(phase)}

                {/* Hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                  hoveredPhase === phase.id ? 'opacity-100' : 'opacity-0'
                }`} />
              </div>

              {/* Phase Content */}
              <div className="space-y-4">
                {/* Phase Number and Title */}
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-sm">
                    {phase.id}
                  </div>
                  <h3 className="text-2xl font-bold">{phase.title}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModelDevelopmentPhases;