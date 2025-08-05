import React from "react";

const Footer = () => (
  <footer className="bg-gray-800 text-white text-center p-4 mt-8">
    <p>&copy; {new Date().getFullYear()} Simple Shop. All rights reserved.</p>
    <p className="text-xs mt-1">Contact: info@simpleshop.com</p>
  </footer>
);

export default Footer;