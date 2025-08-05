import React from "react";

const Contact = () => (
  <section className="py-10 bg-gray-100">
    <div className="max-w-2xl mx-auto text-center">
      <h3 className="text-2xl font-bold mb-4 text-blue-700">Get In Touch</h3>
      <p className="text-gray-700 mb-6">
        Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <div className="text-2xl mb-2">📧</div>
          <p className="font-bold">Email</p>
          <p className="text-gray-600">info@simpleshop.com</p>
        </div>
        <div>
          <div className="text-2xl mb-2">📞</div>
          <p className="font-bold">Phone</p>
          <p className="text-gray-600">+1 (555) 123-4567</p>
        </div>
        <div>
          <div className="text-2xl mb-2">📍</div>
          <p className="font-bold">Address</p>
          <p className="text-gray-600">123 Shop Street, City</p>
        </div>
      </div>
    </div>
  </section>
);

export default Contact; 