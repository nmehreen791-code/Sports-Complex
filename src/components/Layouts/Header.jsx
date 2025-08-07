
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-green-700 text-white py-4  px-24 shadow">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🏟️ Sports Complex</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/facilities" className="hover:underline">Facilities</Link>
          <Link to="/booking-details" className="hover:underline">My Bookings</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;