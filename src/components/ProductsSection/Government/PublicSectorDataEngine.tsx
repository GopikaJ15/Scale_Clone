import { Database, Users, Brain, Briefcase, MapPin, ArrowRight } from 'lucide-react';

const PublicSectorDataEngine = () => {
  // Removed unused selectedDataset state

  const datasets = [
    {
      id: 1,
      title: "Auxiliary Ship Class",
      author: "by Rachel Agosti",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
      category: "Naval"
    },
    {
      id: 2,
      title: "Aerial Desert Dataset",
      author: "by Savannah T. Cain",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop",
      category: "Aerial"
    },
    {
      id: 3,
      title: "Automatic Target Recognition",
      author: "by David P. Jensen",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=200&fit=crop",
      category: "Recognition"
    },
    {
      id: 4,
      title: "Carrier Dataset",
      author: "by Luis R. Chacon",
      image: "https://images.unsplash.com/photo-1544997150-6f38c0637d99?w=400&h=200&fit=crop",
      category: "Naval"
    },
    {
      id: 5,
      title: "SRR Footage",
      author: "by Peter L. Primm",
      image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=200&fit=crop",
      category: "Surveillance"
    },
    {
      id: 6,
      title: "Unmanned Aircraft Dataset",
      author: "by Patrick A. Pitts",
      image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=200&fit=crop",
      category: "Aircraft"
    }
  ];

  const sidebarItems = [
    { icon: Database, label: "Datasets", active: true },
    { icon: Brain, label: "Models" },
    { icon: Users, label: "Smart Audit" },
    { icon: Briefcase, label: "Jobs" },
    { icon: MapPin, label: "Guides" }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Section */}
        <div className="flex-1 flex items-center justify-center px-8 lg:px-16">
          <div className="max-w-xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Public Sector
              <br />
              <span className="text-white">Data Engine</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-300 mb-12 leading-relaxed">
              Powering AI for Defense,
              <br />
              Intelligence, and Civilian Agencies.
            </p>
            
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2 group">
              Book a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>

        {/* Right Section - Data Engine Interface */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-4xl">
            {/* Browser Window Frame */}
            <div className="bg-gray-800 rounded-t-2xl p-4 border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-blue-400">
                  <Database className="w-5 h-5" />
                  <span className="font-medium">Data Engine</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Your Datasets</h2>
              </div>
              
              <p className="text-gray-400 text-sm mb-6">
                Charts, Slices and Autotags will be available when a dataset is selected.
              </p>
            </div>

            {/* Main Interface */}
            <div className="bg-gray-900 rounded-b-2xl border-x border-b border-gray-700">
              <div className="flex">
                {/* Sidebar */}
                <div className="w-48 bg-gray-800 p-4 border-r border-gray-700">
                  <nav className="space-y-2">
                    {sidebarItems.map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
                          item.active 
                            ? 'bg-gray-700 text-white' 
                            : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                    ))}
                  </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6">
                  <div className="grid grid-cols-3 gap-4">
                    {datasets.map((dataset) => (
                      <div
                        key={dataset.id}
                        className="group cursor-pointer"
                        // Removed onClick handler since selectedDataset is unused
                      >
                        <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-200 hover:scale-105">
                          <div className="h-32 bg-gradient-to-br from-gray-700 to-gray-800 overflow-hidden">
                            <img
                              src={dataset.image}
                              alt={dataset.title}
                              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-white mb-1 text-sm">
                              {dataset.title}
                            </h3>
                            <p className="text-xs text-gray-400">
                              {dataset.author}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="flex items-center gap-4 text-gray-400">
          <span>Trusted by the world's most ambitious AI teams.</span>
          <button className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors duration-200 underline">
            Meet our customers
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Adobe PDF Icon (bottom right) */}
      <div className="absolute bottom-8 right-8">
        <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">PDF</span>
        </div>
      </div>
    </div>
  );
};

export default PublicSectorDataEngine;