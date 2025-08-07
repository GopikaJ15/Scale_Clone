import React from 'react';

interface ClientLogosProps {
  className?: string;
}

const ClientLogos: React.FC<ClientLogosProps> = ({ className = '' }) => {
  // Client logos data - you can replace these with actual logo images
  const clients = [
    {
      name: 'Square',
      logo: 'Square', // Replace with actual logo component or image
      className: 'text-gray-400'
    },
    {
      name: 'Nuro',
      logo: 'nuro',
      className: 'text-gray-400 font-light tracking-wider'
    },
    {
      name: 'Harvard Business School',
      logo: 'HARVARD',
      subtext: 'BUSINESS SCHOOL',
      className: 'text-gray-400'
    },
    {
      name: 'Velodyne LiDAR',
      logo: 'Velodyne',
      subtext: 'LiDAR',
      className: 'text-gray-400'
    }
  ];

  return (
    <section className={`bg-black py-16 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Optional section title */}
        <div className="text-center mb-12">
          <h2 className="text-gray-500 text-sm font-medium tracking-wide uppercase mb-8">
            Trusted by leading companies
          </h2>
        </div>
        
        {/* Logos grid */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-20">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center group transition-all duration-300 hover:scale-105"
            >
              {/* Logo container */}
              <div className="flex flex-col items-center justify-center h-16 min-w-[120px]">
                {client.name === 'Square' && (
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-400 rounded-sm group-hover:bg-gray-300 transition-colors duration-300"></div>
                    <span className="text-gray-400 text-xl font-medium group-hover:text-gray-300 transition-colors duration-300">
                      Square
                    </span>
                  </div>
                )}
                
                {client.name === 'Nuro' && (
                  <span className="text-gray-400 text-2xl font-light tracking-wider group-hover:text-gray-300 transition-colors duration-300">
                    nuro
                  </span>
                )}
                
                {client.name === 'Harvard Business School' && (
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-400 group-hover:bg-gray-300 transition-colors duration-300" 
                         style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400 text-sm font-bold tracking-wider group-hover:text-gray-300 transition-colors duration-300">
                        HARVARD
                      </div>
                      <div className="text-gray-500 text-xs tracking-wider group-hover:text-gray-400 transition-colors duration-300">
                        BUSINESS SCHOOL
                      </div>
                    </div>
                  </div>
                )}
                
                {client.name === 'Velodyne LiDAR' && (
                  <div className="text-center">
                    <div className="text-gray-400 text-lg font-medium group-hover:text-gray-300 transition-colors duration-300">
                      Velodyne
                    </div>
                    <div className="text-gray-500 text-sm tracking-wider group-hover:text-gray-400 transition-colors duration-300">
                      LiDAR
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;