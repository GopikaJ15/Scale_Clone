import FullAni from "../../assets/HomeAssests/FullAni.jpg";
const ScaleFeaturesSection = () => {
  return (
    <div className="bg-black text-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-12">
            {/* Fine-Tuning and RLHF */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Fine-Tuning and RLHF
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Adapt best-in-class foundation models to your business and your
                specific data to build sustainable, successful AI programs and
                data from your enterprise.
              </p>
            </div>

            {/* Foundation Models */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Foundation Models
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Scale partners or integrates with all of the leading AI models,
                from open-source to closed-source, including OpenAI, Google,
                Meta, Cohere, and more.
              </p>
            </div>

            {/* Enterprise Data */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Enterprise Data
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Scale's Data Engine enables you to integrate your enterprise
                data into the fold of these models, providing the base for
                long-term strategic differentiation.
              </p>
            </div>
          </div>

          {/* Right Side - Blank Space for Your Image */}
          <div className="relative h-96 md:h-[500px] lg:h-[600px] flex items-center justify-center">
            {/* 3D Image Display */}
            <img
              src={FullAni}
              alt="3D Animation"
              className="w-full h-full object-contain rounded-xl shadow-lg"
              style={{ background: "transparent" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScaleFeaturesSection;
