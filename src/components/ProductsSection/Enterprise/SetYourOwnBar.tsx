import { Check, ChevronDown, Plus, Edit } from 'lucide-react';

const SetYourOwnBar = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Dashboard Interface */}
          <div className="relative">
            {/* Browser Window Frame */}
            <div className="bg-gray-800 rounded-t-xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="bg-gray-900 rounded-b-xl flex min-h-96">
              {/* Sidebar */}
              <div className="w-48 bg-gray-800 p-4 space-y-1">
                <div className="text-white font-semibold mb-4">scale</div>
                
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Home</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Models</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Datasets</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Deployments</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white py-1 bg-gray-700 rounded px-2 -mx-2">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span>Evaluation</span>
                  </div>
                  
                  <div className="ml-6 space-y-1 text-xs text-gray-400">
                    <div className="py-1">Runs</div>
                    <div className="py-1">Datasets</div>
                    <div className="py-1 text-white">Question</div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Playgrounds</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 py-1">
                    <div className="w-4 h-4 bg-gray-600 rounded"></div>
                    <span>Admin</span>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">New Question</h3>
                  <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-sm font-medium">
                    Save
                  </button>
                </div>

                {/* Form */}
                <div className="space-y-6">
                  {/* Question Name and Type */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Question Name</label>
                      <input 
                        type="text" 
                        value="Accuracy" 
                        className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Question Type</label>
                      <div className="relative">
                        <select className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm appearance-none">
                          <option>Single Choice</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Question Prompt */}
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Question Prompt</label>
                    <div className="bg-gray-800 border border-gray-700 rounded p-3 text-sm">
                      <p className="text-white mb-3">Was the answer factually true?</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <input type="radio" name="answer" className="text-blue-500" />
                          <span className="text-white">Yes</span>
                          <div className="flex gap-1 ml-auto">
                            <Edit className="w-4 h-4 text-gray-400" />
                            <Plus className="w-4 h-4 text-green-400" />
                            <span className="text-xs text-gray-400">Create Conditional Question</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <input type="radio" name="answer" className="text-blue-500" />
                          <span className="text-white">No</span>
                          <div className="flex gap-1 ml-auto">
                            <Edit className="w-4 h-4 text-gray-400" />
                            <Plus className="w-4 h-4 text-green-400" />
                            <span className="text-xs text-gray-400">Create Conditional Question</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <input type="radio" name="answer" className="text-blue-500" />
                          <span className="text-white">Not Applicable</span>
                          <div className="flex gap-1 ml-auto">
                            <Edit className="w-4 h-4 text-gray-400" />
                            <Plus className="w-4 h-4 text-green-400" />
                            <span className="text-xs text-gray-400">Create Conditional Question</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Questions Section */}
                  <div className="border-t border-gray-700 pt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm text-gray-400">4 Questions</span>
                      <span className="bg-gray-700 text-xs px-2 py-1 rounded">ALL</span>
                    </div>

                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <label className="block text-gray-400 mb-1">Question Name</label>
                          <input 
                            type="text" 
                            value="Key Points" 
                            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-white text-sm"
                            readOnly
                          />
                        </div>
                        <div>
                          <label className="block text-gray-400 mb-1">Question Type</label>
                          <div className="relative">
                            <select className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-white text-sm appearance-none">
                              <option>Multi-Choice</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-2 w-3 h-3 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-400 text-sm mb-1">Question Prompt</label>
                        <div className="text-sm text-white mb-1">Was the answer factually true?</div>
                        
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2 text-gray-400">
                            <input type="checkbox" />
                            <span>Correct article reference, but non-relevant source selected</span>
                            <Edit className="w-3 h-3 ml-auto" />
                          </div>
                          <div className="flex items-center gap-2 text-gray-400">
                            <input type="checkbox" />
                            <span>Answer was missing important details</span>
                            <Edit className="w-3 h-3 ml-auto" />
                          </div>
                        </div>
                      </div>

                      <button className="text-blue-400 text-sm flex items-center gap-1 hover:text-blue-300">
                        <Plus className="w-4 h-4" />
                        Add Option
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Set your own bar
            </h2>
            
            <div className="flex items-start gap-4">
              <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-lg leading-relaxed">
                Augment our industry best practice rubrics and datasets with custom metrics and datasets tailored for your domain and use case.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SetYourOwnBar;