
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const Booking = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({ name: '', date: '', time: '' });

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem('bookings')) || [];
    existing.push({ facilityId: id, ...formData });
    localStorage.setItem('bookings', JSON.stringify(existing));
    alert('Booking Confirmed!');
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-8 border border-gray-300 rounded-lg shadow-md bg-white">
      <h2 className="text-3xl font-bold mb-6 text-black-700">Book Facility #{id}</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input name="name" placeholder="Your Name" required className="w-full p-3 border border-gray-300 rounded" onChange={handleChange} />
        <input name="date" type="date" required className="w-full p-3 border border-gray-300 rounded" onChange={handleChange} />
        <input name="time" type="time" required className="w-full p-3 border border-gray-300 rounded" onChange={handleChange} />
        <button type="submit" className="w-full bg-green-700 hover:bg-blue-800 text-white py-3 rounded font-semibold">Confirm Booking</button>
      </form>
    </div>
  );
};

export default Booking;
