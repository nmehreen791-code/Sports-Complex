import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-6     ">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 text-sm md:text-base">
        {/* Left - Company Info */}
        <div>
          <h4 className="font-semibold text-lg mb-2">Sports Complex</h4>
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>

        {/* Middle - Contact Info */}
        <div>
          <h4 className="font-semibold text-lg mb-2">Contact</h4>
          <p>Email: contact@sportscomplex.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Address: 123 Stadium Road, Lahore, Pakistan</p>
        </div>

        {/* Right - Useful Links */}
        <div>
          <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
          <ul>
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/facilities" className="hover:underline">Facilities</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-gray-400">
        Designed & Developed by Mehreen Noor
      </div>
    </footer>
  );
};

export default Footer;
