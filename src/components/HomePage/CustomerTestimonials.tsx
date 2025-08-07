
const CustomerTestimonials = () => {
  return (
    <div className="bg-black text-white py-10 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header Badge */}
        <div className="inline-block bg-purple-900/30 text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-8 uppercase tracking-wider">
          CUSTOMERS
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
          We have changed the game of AI
          <br />
          data—hear it from our customers.
        </h1>

        {/* Subheading */}
        <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
          From RLHF to data labeling to model evaluation to enterprise
          <br />
          apps, learn from experts why Scale is key to any AI strategy.
        </p>

        {/* Additional spacing for visual balance */}
        <div className="mt-16"></div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;