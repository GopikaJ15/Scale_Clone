import React from 'react';

interface TestimonialData {
  quote: string;
  author: string;
  title: string;
  organization: string;
}

const ScaleTestimonialDemos: React.FC = () => {
  const testimonial: TestimonialData = {
    quote: "Scale has accelerated the improvement of our AI model's accuracy by providing a comprehensive data infrastructure component in addition to bringing cutting edge private sector technology to the DoD. Our model's accuracy have improved more in the 3 months working with Scale than in the last 15 months.",
    author: "Morgan Bishop",
    title: "Computer Scientist",
    organization: "U.S. Air Force"
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Testimonial Section */}
      <div className="px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl leading-relaxed text-gray-200 mb-12">
            <span className="text-3xl text-gray-400 leading-none">"</span>
            {testimonial.quote}
            <span className="text-3xl text-gray-400 leading-none">"</span>
          </blockquote>
          
          <div className="space-y-2">
            <div className="text-xl font-semibold text-white">
              {testimonial.author}
            </div>
            <div className="text-lg text-gray-400">
              {testimonial.title}, {testimonial.organization}
            </div>
          </div>
        </div>
      </div>

      {/* Demos Section */}
      <div className="px-8 py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
              DEMOS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Public Sector Data Engine Demos
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ScaleTestimonialDemos;