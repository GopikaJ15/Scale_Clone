import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  category: string;
  partnerLogo: string;
  partnerName: string;
  gradient: string;
  href: string;
}

const ScaleBlogShowcase: React.FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Scale AI chosen by the U.S. Army for Robotic Combat Vehicle Program",
      category: "Blog",
      partnerLogo: "defense-innovation",
      partnerName: "Defense Innovation Unit",
      gradient: "from-gray-800 via-gray-900 to-black",
      href: "#"
    },
    {
      id: 2,
      title: "DoD Contract Across the Joint Force",
      category: "Blog",
      partnerLogo: "cdao",
      partnerName: "CDAO",
      gradient: "from-gray-800 via-gray-900 to-black",
      href: "#"
    },
    {
      id: 3,
      title: "Autonomy Table Stakes: DoD's Data Layer",
      category: "Blog",
      partnerLogo: "dod",
      partnerName: "Department of Defense",
      gradient: "from-gray-800 via-gray-900 to-black",
      href: "#"
    },
    {
      id: 4,
      title: "White House Announces New AI Safety Institute",
      category: "Blog",
      partnerLogo: "whitehouse",
      partnerName: "White House",
      gradient: "from-gray-800 via-gray-900 to-black",
      href: "#"
    }
  ];

  const DefenseInnovationLogo = () => (
    <div className="flex items-center gap-3">
      <span className="text-white font-medium">scale</span>
      <span className="text-white text-xl">×</span>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
            <div className="text-white text-xs font-bold">D</div>
          </div>
        </div>
        <span className="text-white font-medium text-sm">DEFENSE INNOVATION UNIT</span>
      </div>
    </div>
  );

  const CDAOLogo = () => (
    <div className="flex items-center gap-3">
      <span className="text-white font-medium">scale</span>
      <span className="text-white text-xl">×</span>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-gray-800">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span className="text-white font-bold text-sm">CDAO</span>
      </div>
    </div>
  );

  const DODLogo = () => (
    <div className="flex items-center justify-center">
      <div className="w-24 h-24 relative">
        {/* Department of Defense Eagle Seal */}
        <div className="w-full h-full rounded-full border-2 border-gray-400 bg-gradient-to-br from-gray-700 to-gray-800">
          <div className="absolute inset-2 rounded-full border border-gray-500">
            {/* Eagle silhouette */}
            <div className="w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 48 48" className="w-12 h-12 fill-gray-300">
                <path d="M24 8c-2 0-4 1-6 2-1 1-2 2-2 4v2c0 1 0 2 1 3l3 3c1 1 2 1 4 1s3 0 4-1l3-3c1-1 1-2 1-3v-2c0-2-1-3-2-4-2-1-4-2-6-2z"/>
                <path d="M16 20c-2 1-3 3-3 5v8c0 2 1 4 3 5l6 3c1 0 2 0 2 0s1 0 2 0l6-3c2-1 3-3 3-5v-8c0-2-1-4-3-5l-6-2c-1 0-2 0-2 0s-1 0-2 0l-6 2z"/>
              </svg>
            </div>
            {/* Outer text ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border border-gray-500 relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 font-bold">
                  DEPARTMENT OF DEFENSE
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 font-bold">
                  UNITED STATES OF AMERICA
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const WhiteHouseLogo = () => (
    <div className="flex items-center gap-3">
      <span className="text-white font-medium">scale</span>
      <span className="text-white text-xl">×</span>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
          <div className="w-6 h-4 bg-gray-800 rounded-sm relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-white"></div>
          </div>
        </div>
        <span className="text-white font-medium text-sm">WHITE HOUSE</span>
      </div>
    </div>
  );

  const renderPartnerLogo = (post: BlogPost) => {
    switch (post.partnerLogo) {
      case 'defense-innovation':
        return <DefenseInnovationLogo />;
      case 'cdao':
        return <CDAOLogo />;
      case 'dod':
        return <DODLogo />;
      case 'whitehouse':
        return <WhiteHouseLogo />;
      default:
        return null;
    }
  };

  return (
    <section className="bg-black py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Grid of blog posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                {/* Header with partner logo */}
                <div className={`h-48 bg-gradient-to-br ${post.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
                  </div>
                  
                  {/* Partner logo */}
                  <div className="relative z-10">
                    {post.id === 3 ? (
                      <DODLogo />
                    ) : (
                      renderPartnerLogo(post)
                    )}
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-purple-400 text-sm font-medium mb-3 block">
                      {post.category}
                    </span>
                    <h3 className="text-white text-lg font-semibold leading-tight mb-4 group-hover:text-purple-300 transition-colors duration-300">
                      {post.title}
                    </h3>
                  </div>
                  
                  {/* Read more link */}
                  <div className="flex items-center text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                    <span className="text-sm font-medium mr-2">Read more</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Optional view all link */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-3 bg-transparent border border-gray-700 hover:border-purple-500 text-white font-medium rounded-lg transition-all duration-300 hover:bg-purple-900 hover:bg-opacity-20">
            View All Blog Posts
            <ExternalLink className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScaleBlogShowcase;