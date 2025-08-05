import React from "react";

const Hero = () => (
  <section className="flex flex-col items-center justify-center py-12 bg-gray-100">
    <h2 className="text-3xl font-bold mb-4">Welcome to Simple Shop</h2>
    <p className="mb-6 text-gray-700">Find the best products at unbeatable prices.</p>
    <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">Shop Now</button>
  </section>
);

export default Hero;