import React from 'react';
import bgImage from "../assets/images/bg2.jpg";

const BookingDetails = () => {
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

  return (
    <div
      className="min-h-screen bg-cover bg-center p-8"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="text-3xl font-bold text-center text-black-700 mb-10">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="flex justify-center">
          <p className="bg-white px-6 py-4 rounded shadow text-gray-600">
            No bookings yet.
          </p>
        </div>
      ) : (
        <div className="flex justify-center">
          <div className="w-full max-w-2xl space-y-4">
            {bookings.map((b, i) => (
              <div className="flex justify-center" key={i}>
                <div className="border border-gray-300 p-5 rounded shadow bg-white w-full max-w-md">
                  <p><strong>Name:</strong> {b.name}</p>
                  <p><strong>Facility ID:</strong> {b.facilityId}</p>
                  <p><strong>Date:</strong> {b.date}</p>
                  <p><strong>Time:</strong> {b.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetails;
