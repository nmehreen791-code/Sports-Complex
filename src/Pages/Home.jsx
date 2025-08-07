import React from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/images/bg.jpg'; // ✅ Correct image import

const Home = () => {
  return (
    <div
      className="min-h-[70vh] bg-cover bg-center relative flex items-center justify-center text-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      

      {/* Content above image */}
      <div className="relative z-10 px-4 mt-65 md:mt-">
  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
    Welcome to the Sports Complex
  </h2>
  <p className="mb-6 text-lg text-white">
    Book your favorite sports facilities with ease.
  </p>
  <Link
    to="/facilities"
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded text-lg font-semibold"
  >
    Explore Facilities
  </Link>
</div>

    </div>
  );
};

export default Home;
