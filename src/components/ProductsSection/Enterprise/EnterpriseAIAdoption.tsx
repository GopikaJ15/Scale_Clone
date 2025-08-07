import { ThumbsDown, Users, DollarSign } from 'lucide-react';

const EnterpriseAIAdoption = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto">
        
        {/* Challenge Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Enterprise AI Adoption
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Only 10% of enterprises have Gen AI in production, and more than
            <br />
            30% of Gen AI projects are abandoned after POC. The number
            <br />
            one reason why companies stall is a lack of trust stemming from:
          </p>
        </div>

        {/* Three Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          
          {/* Poor Performance */}
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto">
              <ThumbsDown className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Poor Performance</h3>
              <p className="text-gray-300 leading-relaxed">
                Models hallucinate, exhibit unsafe behavior, or pose security risks.
              </p>
            </div>
          </div>

          {/* Unproven ROI */}
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Unproven ROI</h3>
              <p className="text-gray-300 leading-relaxed">
                Use cases are not adopted and targeted workflows remain unchanged.
              </p>
            </div>
          </div>

          {/* Escalating Costs */}
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto">
              <DollarSign className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Escalating Costs</h3>
              <p className="text-gray-300 leading-relaxed">
                Unmonitored usage leads to extensive cloud or vendor bills.
              </p>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div className="text-center">
          <p className="text-gray-500 text-sm font-medium tracking-widest uppercase mb-8">
            THE SOLUTION
          </p>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Bridge the Trust Gap
            <br />
            for Enterprise Gen AI
          </h2>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            The path to deploying with confidence in production
            <br />
            is to systematically evaluate, improve and monitor
            <br />
            GenAI systems for performance, safety, and reliability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseAIAdoption;