import React from 'react';

interface TestimonialSectionProps {
  className?: string;
}

const TestimonialSection: React.FC<TestimonialSectionProps> = ({ className = '' }) => {
  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* Quote */}
          <blockquote className="mb-12">
            <p className="text-2xl lg:text-3xl font-light leading-relaxed text-gray-100">
              "Experts are the new GPUs. The largest AI labs are spending huge amounts of money, like huge amounts of money to acquire more valuable tokens, either paying experts to generate it, working through labeling companies like Scale AI or others."
            </p>
          </blockquote>
          
          {/* Attribution */}
          <div className="space-y-2">
            <cite className="not-italic">
              <div className="text-xl lg:text-2xl font-medium text-white mb-2">
                Nat Friedman
              </div>
              <div className="text-lg text-gray-400 font-light">
                Investor, Entrepreneur, and Former CEO of GitHub
              </div>
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;