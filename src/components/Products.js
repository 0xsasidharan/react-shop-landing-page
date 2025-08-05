import React from "react";

const products = [
  { 
    name: "Wireless Headphones", 
    description: "High quality sound, long battery life", 
    price: "$49.99",
    icon: "🎧"
  },
  { 
    name: "Smart Watch", 
    description: "Track your fitness and notifications", 
    price: "$79.99",
    icon: "⌚"
  },
  { 
    name: "Game Controller", 
    description: "Ergonomic design, wireless play", 
    price: "$39.99",
    icon: "🎮"
  },
];

const Products = () => (
  <section className="py-8 px-4">
    <h3 className="text-xl font-semibold mb-6 text-center">Featured Products</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {products.map((product, idx) => (
        <div key={idx} className="bg-white rounded shadow p-6 flex flex-col items-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full mb-4 flex items-center justify-center text-4xl">
            {product.icon}
          </div>
          <h4 className="font-bold mb-2">{product.name}</h4>
          <p className="text-gray-600 mb-2 text-center">{product.description}</p>
          <span className="text-blue-600 font-semibold mb-3">{product.price}</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Buy Now
          </button>
        </div>
      ))}
    </div>
  </section>
);

export default Products;