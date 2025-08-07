import React from 'react';
import { Link } from 'react-router-dom';

import football from "../assets/images/football.jpg";
import tennis from "../assets/images/tennis-ball.jpg";
import cricket from "../assets/images/cricket.jpg";
import bgImage from "../assets/images/bbg.jpg";

const facilities = [
  {
    id: 1,
    name: 'Football Ground',
    image: football,
  },
  {
    id: 2,
    name: 'Tennis Court',
    image: tennis,
  },
  {
    id: 1,
    name: 'Cricket Ground',
    image: cricket,
  },
];



const Facilities = () => {
  return (
    <div
      className="p-8 min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="bg-white bg-opacity-90 rounded-lg p-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-black-700">Available Facilities</h2>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
          {facilities.map(facility => (
            <div
              key={facility.id}
              className="bg-white border rounded-lg shadow hover:shadow-lg overflow-hidden transition duration-300"
            >
              <img
                src={facility.image}
                alt={facility.name}
                className="w-full h-52 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{facility.name}</h3>
                <Link
                  to={`/booking/${facility.id}`}
                  className="inline-block mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Facilities;
