import { Database, Edit3, BarChart3, Star } from 'lucide-react';

const ProductOverview = () => {
  const logos = [
    {
      name: "U.S. ARMY",
      logo: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded border flex items-center justify-center">
            <Star className="w-5 h-5 text-black" />
          </div>
          <span className="text-white font-bold text-sm">U.S. ARMY</span>
        </div>
      )
    },
    {
      name: "CDAO",
      logo: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded"></div>
          </div>
          <span className="text-white font-bold text-sm">CDAO</span>
        </div>
      )
    },
    {
      name: "U.S. AIR FORCE",
      logo: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <div className="w-5 h-3 bg-black clip-path-wing"></div>
          </div>
          <span className="text-white font-bold text-sm">U.S. AIR FORCE</span>
        </div>
      )
    },
    {
      name: "DEFENSE INNOVATION UNIT",
      logo: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-black transform rotate-45"></div>
          </div>
          <span className="text-white font-bold text-xs">DEFENSE INNOVATION UNIT</span>
        </div>
      )
    },
    {
      name: "4DV ANALYTICS",
      logo: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">4D</span>
          </div>
          <span className="text-white font-bold text-sm">4DV ANALYTICS</span>
        </div>
      )
    }
  ];

  const features = [
    {
      icon: Database,
      title: "Data Annotation",
      description: "Annotate diverse data types from text, video, geospatial, image and more. Quickly turnaround high-quality data with AI-assisted annotation tools and a team of subject matter experts."
    },
    {
      icon: Edit3,
      title: "Data Curation",
      description: "Get unparalleled visibility into your data. Explore datasets through natural language search. Prioritize slices of data to annotate and address model vulnerabilities."
    },
    {
      icon: BarChart3,
      title: "Model Evaluation",
      description: "Compare model predictions to ground-truth data. Measure model performance over time. Pinpoint model weaknesses at granular object classifications."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Logos Section */}
      <div className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center items-center gap-8 lg:gap-16 flex-wrap">
            {logos.map((logo, index) => (
              <div key={index} className="opacity-70 hover:opacity-100 transition-opacity duration-300">
                {logo.logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="py-20 px-8">
        <div className="max-w-6xl mx-auto text-center">
          {/* Product Overview Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gray-800 border border-gray-700 rounded-full mb-8">
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">
              Product Overview
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Public Sector Data Engine
          </h1>

          {/* Subheading */}
          <p className="text-xl lg:text-2xl text-gray-300 mb-20 max-w-4xl mx-auto leading-relaxed">
            Enhance AI model performance and reliability
            <br />
            with industry-leading data annotations.
          </p>

          {/* Features Grid */}
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {features.map((feature, index) => (
              <div key={index} className="text-left group">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center group-hover:bg-gray-700 group-hover:border-gray-600 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 opacity-5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ProductOverview;