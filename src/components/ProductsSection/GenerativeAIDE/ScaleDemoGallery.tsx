import React from 'react';

interface DemoCard {
  id: string;
  title: string;
  subtitle?: string;
  previewImage: string;
  isActive?: boolean;
}

const ScaleDemoGallery: React.FC = () => {
  const demos: DemoCard[] = [
    {
      id: 'assisted-instruction',
      title: 'Assisted Instruction Following',
      subtitle: 'Demo',
      previewImage: '/api/placeholder/600/400',
      isActive: true
    },
    {
      id: 'span-rlhf',
      title: 'Span RLHF',
      previewImage: '/api/placeholder/600/400',
      isActive: false
    },
    {
      id: 'human-feedback',
      title: 'Human Feedback and Preference',
      subtitle: 'Ranking',
      previewImage: '/api/placeholder/600/400',
      isActive: false
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {demos.map((demo) => (
            <div key={demo.id} className="group cursor-pointer">
              {/* Demo Preview Card */}
              <div className={`
                relative rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-[1.02]
                ${demo.isActive ? 'ring-2 ring-white' : 'hover:ring-1 hover:ring-gray-400'}
              `}>
                {/* Card Background */}
                <div className={`
                  aspect-[4/3] relative overflow-hidden
                  ${demo.isActive ? 'bg-white' : 'bg-gray-600'}
                `}>
                  {/* Demo Content Area */}
                  {demo.id === 'assisted-instruction' && (
                    <div className="p-6 bg-white text-black h-full">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4 text-xs">
                        <span className="text-gray-600">Assisted Instruction Following</span>
                        <span className="text-purple-600">Interface: Inline Mode</span>
                      </div>
                      
                      {/* Content Grid */}
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <h4 className="font-semibold mb-2">Response 1</h4>
                          <p className="text-gray-600 mb-3 text-[10px] leading-tight">
                            To sort a list in reverse order (from largest to smallest), you can use the sort() method...
                          </p>
                          
                          {/* Code blocks */}
                          <div className="space-y-2">
                            <div className="bg-gray-900 text-green-400 p-2 rounded text-[8px] font-mono">
                              <div>my_list = [5, 2, 8, 1, 7]</div>
                              <div>my_list.sort(reverse=True)</div>
                            </div>
                            <div className="bg-gray-900 text-white p-2 rounded text-[8px] font-mono">
                              [8, 7, 5, 2, 1]
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Response 2</h4>
                          <p className="text-gray-600 mb-3 text-[10px] leading-tight">
                            To sort a list in reverse order (from largest to smallest), you can use the sort() method...
                          </p>
                          
                          {/* Code blocks */}
                          <div className="space-y-2">
                            <div className="bg-gray-900 text-green-400 p-2 rounded text-[8px] font-mono">
                              <div>my_list = [5, 2, 8, 1, 7]</div>
                              <div>my_list.sort(reverse=True)</div>
                            </div>
                            <div className="bg-gray-900 text-white p-2 rounded text-[8px] font-mono">
                              [8, 7, 5, 2, 1]
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {demo.id === 'span-rlhf' && (
                    <div className="p-6 bg-gray-500 text-white h-full">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4 text-xs">
                        <span>Span RLHF</span>
                        <span className="text-blue-300">Interface</span>
                      </div>
                      
                      {/* Content sections */}
                      <div className="space-y-4">
                        <div className="bg-gray-600 p-3 rounded">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-xs font-semibold">Span highlighting tool</span>
                          </div>
                          <p className="text-xs text-gray-300">
                            Review and highlight specific text spans for quality assessment
                          </p>
                        </div>
                        
                        <div className="bg-gray-600 p-3 rounded">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                            <span className="text-xs font-semibold">Annotation interface</span>
                          </div>
                          
                          {/* Progress bar */}
                          <div className="mt-2">
                            <div className="flex justify-between text-xs text-gray-300 mb-1">
                              <span>Progress</span>
                              <span>75%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div className="bg-purple-500 h-2 rounded-full" style={{width: '75%'}}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {demo.id === 'human-feedback' && (
                    <div className="p-6 bg-gray-500 text-white h-full">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4 text-xs">
                        <span>Human Feedback and Preference Ranking</span>
                        <span className="text-blue-300">Interface</span>
                      </div>
                      
                      {/* Content */}
                      <div className="space-y-3">
                        <div className="text-xs text-gray-300">
                          <p className="mb-2">Compare responses and provide ranking feedback for model improvement.</p>
                          <p className="mb-3">Rate the quality of AI responses across multiple dimensions:</p>
                        </div>
                        
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <span className="text-gray-300">Accuracy and correctness</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <span className="text-gray-300">Helpfulness and relevance</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <span className="text-gray-300">Clarity and completeness</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Instructor Avatar - Bottom Left */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full overflow-hidden border-2 border-gray-600">
                    <img 
                      src="/api/placeholder/48/48" 
                      alt="Instructor"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Demo Title */}
              <div className="mt-6">
                <h3 className="text-2xl md:text-3xl font-light text-white">
                  {demo.title}
                </h3>
                {demo.subtitle && (
                  <p className="text-2xl md:text-3xl font-light text-white mt-1">
                    {demo.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScaleDemoGallery;