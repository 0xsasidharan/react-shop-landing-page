import React from "react";

const About = () => (
  <section className="py-10 bg-white">
    <div className="max-w-3xl mx-auto text-center">
      <h3 className="text-2xl font-bold mb-4 text-blue-700">Why Choose Us?</h3>
      <p className="text-gray-700 mb-6">
        We are committed to providing the best shopping experience. Our team carefully selects every product, ensuring quality and value for our customers.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="text-left">
          <h4 className="font-bold mb-2">Quality Products</h4>
          <p className="text-gray-600">We only sell products that meet our high standards.</p>
        </div>
        <div className="text-left">
          <h4 className="font-bold mb-2">Customer Support</h4>
          <p className="text-gray-600">24/7 support to help you with any questions.</p>
        </div>
      </div>
    </div>
  </section>
);

export default About; 