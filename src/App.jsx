
import { Routes, Route } from 'react-router-dom';
import Header from './components/Layouts/Header';
import Footer from './components/Layouts/Footer';
import Home from './Pages/Home';
import Facilities from './Pages/Facilities';
import Booking from './Pages/Booking';
import BookingDetails from './Pages/BookingDetails';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/booking-details" element={<BookingDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
