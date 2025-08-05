import React from "react";

const Features = () => (
  <section className="py-10 bg-gray-100">
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
      <div>
        <div className="text-4xl mb-2">🚚</div>
        <h3 className="font-bold text-lg mb-1">Fast Delivery</h3>
        <p className="text-gray-600">Get your products delivered quickly and safely.</p>
      </div>
      <div>
        <div className="text-4xl mb-2">💳</div>
        <h3 className="font-bold text-lg mb-1">Secure Payment</h3>
        <p className="text-gray-600">All transactions are encrypted and secure.</p>
      </div>
      <div>
        <div className="text-4xl mb-2">🔄</div>
        <h3 className="font-bold text-lg mb-1">Easy Returns</h3>
        <p className="text-gray-600">Not satisfied? Return your product easily.</p>
      </div>
    </div>
  </section>
);

export default Features; 