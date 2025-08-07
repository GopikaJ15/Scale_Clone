import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Plus, 
  ChevronRight, 
  ChevronDown,
  BarChart3,
  Scissors,
  Tag,
  Shuffle,
  Cpu,
  Briefcase,
  FileText,
  Grid3X3,
  UserPlus,
  CreditCard,
  ChevronLeft,
  MoreHorizontal,
  Settings,
  Upload,
  Send
} from 'lucide-react';

interface NavigationItem {
  icon: React.ComponentType<{ size?: number | string }>;
  label: string;
  isActive?: boolean;
  hasSubmenu?: boolean;
  isExpanded?: boolean;
}

const ScaleNucleusDashboard: React.FC = () => {
  const [selectedImages] = useState(0);
  const [modelsExpanded, setModelsExpanded] = useState(false);
  const [otherProductsExpanded, setOtherProductsExpanded] = useState(true);

  const navigationItems: NavigationItem[] = [
    { icon: BarChart3, label: 'Overview' },
    { icon: Grid3X3, label: 'Explore', isActive: true },
    { icon: BarChart3, label: 'Charts' },
    { icon: Scissors, label: 'Slices' },
    { icon: Tag, label: 'Autotags' },
    { icon: Shuffle, label: 'Smart Sample' },
  ];

  const modelItems: NavigationItem[] = [
    { icon: Briefcase, label: 'Jobs' },
  ];

  const otherItems: NavigationItem[] = [
    { icon: FileText, label: 'Docs' },
  ];

  const accountItems: NavigationItem[] = [
    { icon: UserPlus, label: 'Invite users' },
    { icon: CreditCard, label: 'Account and Billing' },
  ];

  const images = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    src: i % 5 === 2 || i % 7 === 3 ? '/api/placeholder/200/150' : null,
    hasContent: i % 5 === 2 || i % 7 === 3
  }));

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-purple-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span className="font-medium text-gray-700">scale</span>
            <span className="font-medium text-gray-900">Nucleus</span>
          </div>
          <button className="w-full bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 font-medium">
            Create Dataset
            <Plus size={16} />
          </button>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="text-sm font-medium text-gray-900 mb-1">capella-labeling</div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-2">
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="mb-1">
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    item.isActive 
                      ? 'bg-purple-50 text-purple-700' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}>
                    <Icon size={16} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                </div>
              );
            })}

            {/* Models Section */}
            <div className="mt-6">
              <div 
                className="flex items-center gap-2 px-3 py-2 cursor-pointer text-gray-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setModelsExpanded(!modelsExpanded)}
              >
                <Cpu size={16} />
                <span className="text-sm font-medium flex-1">Models</span>
                {modelsExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>
              {modelsExpanded && (
                <div className="ml-6 mt-1">
                  {modelItems.map((item, index) => {
                    return (
                      <div key={index} className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <span className="text-sm">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Other Items */}
            <div className="mt-4">
              {otherItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer mb-1">
                    <Icon size={16} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Other Products */}
            <div className="mt-6">
              <div 
                className="flex items-center gap-2 px-3 py-2 cursor-pointer text-gray-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setOtherProductsExpanded(!otherProductsExpanded)}
              >
                <Grid3X3 size={16} />
                <span className="text-sm font-medium flex-1">Other Products</span>
                {otherProductsExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>
            </div>

            {/* Account Items */}
            <div className="mt-6 border-t border-gray-200 pt-4">
              {accountItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer mb-1">
                    <Icon size={16} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900">capella-labeling</h1>
              <span className="text-sm text-gray-500">4,755 of 4,755 images</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-200">
                <Send size={16} />
                Send to Labeling
              </button>
              <button className="flex items-center gap-2 px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-200">
                <Upload size={16} />
                Upload to Dataset
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Query your images..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                <span className="text-xs text-gray-400">⌘+/</span>
                <button className="text-gray-400 hover:text-gray-600">
                  <Settings size={16} />
                </button>
                <span className="text-xs text-gray-400">Save query</span>
                <button className="text-gray-400 hover:text-gray-600">
                  <Search size={16} />
                </button>
                <span className="text-xs text-gray-400">Find Similar</span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
                <Filter size={16} />
                Filter
              </button>
              <button className="flex items-center gap-2 px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-200">
                <Eye size={16} />
                Display
              </button>
              <button className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                Charts
              </button>
              <button className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border-b-2 border-purple-500">
                Images
              </button>
              <button className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                Objects
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
                {selectedImages} Selected
                <ChevronDown size={16} />
              </button>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-gray-50 rounded">
                  <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                    <div className="bg-gray-800 rounded-sm"></div>
                    <div className="bg-gray-800 rounded-sm"></div>
                    <div className="bg-gray-800 rounded-sm"></div>
                    <div className="bg-gray-800 rounded-sm"></div>
                  </div>
                </button>
                <button className="p-2 hover:bg-gray-50 rounded">
                  <div className="w-4 h-4 flex gap-0.5">
                    <div className="flex-1 bg-gray-400 rounded-sm"></div>
                    <div className="w-1 bg-gray-800 rounded-sm"></div>
                    <div className="w-1 bg-gray-800 rounded-sm"></div>
                  </div>
                </button>
                <button className="p-2 hover:bg-gray-50 rounded">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
              >
                {image.hasContent ? (
                  <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 relative">
                    <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                    <div className="absolute bottom-4 left-4 right-4 h-8 bg-gray-300 rounded opacity-60"></div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-black"></div>
                )}
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Images per page:</span>
              <select className="px-3 py-1 border border-gray-200 rounded text-sm">
                <option>100</option>
                <option>50</option>
                <option>25</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50" disabled>
                <ChevronLeft size={16} />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1">
                <button className="px-3 py-1 bg-purple-500 text-white rounded text-sm">1</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">2</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">3</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">4</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">5</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">6</button>
                <span className="px-2 text-gray-400">...</span>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">47</button>
                <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded text-sm">48</button>
              </div>

              <button className="p-2 text-gray-600 hover:text-gray-800">
                <ChevronRight size={16} />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-800">
                <ChevronRight size={16} />
              </button>

              <div className="ml-4 flex items-center gap-2">
                <span className="text-sm text-gray-600">Go to</span>
                <input
                  type="text"
                  className="w-12 px-2 py-1 border border-gray-200 rounded text-sm text-center"
                  placeholder="1"
                />
                <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-sm">
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScaleNucleusDashboard;
