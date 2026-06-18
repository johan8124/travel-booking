import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import DestinationList from "./components/DestinationList";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [destinations, setDestinations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showBookings, setShowBookings] = useState(false);

  useEffect(() => {
    fetchDestinations();
    fetchBookings();
  }, []);

  const fetchDestinations = async () => {
    const res = await axios.get(`${API}/destinations`);
    setDestinations(res.data);
  };

  const fetchBookings = async () => {
    const res = await axios.get(`${API}/bookings`);
    setBookings(res.data);
  };

  const handleBook = (destination) => {
    setSelectedDestination(destination);
  };

  const handleSubmitBooking = async (bookingData) => {
    await axios.post(`${API}/bookings`, bookingData);
    setSelectedDestination(null);
    fetchBookings();
    setShowBookings(true);
  };

  const handleCancelBooking = async (id) => {
    await axios.delete(`${API}/bookings/${id}`);
    fetchBookings();
  };

  return (
    <div className="app">
      <Header />
      <div className="tabs">
        <button className={!showBookings ? "tab active" : "tab"} onClick={() => setShowBookings(false)}>
          Destinations
        </button>
        <button className={showBookings ? "tab active" : "tab"} onClick={() => setShowBookings(true)}>
          My Bookings ({bookings.length})
        </button>
      </div>

      {!showBookings ? (
        <DestinationList destinations={destinations} onBook={handleBook} />
      ) : (
        <BookingList bookings={bookings} onCancel={handleCancelBooking} />
      )}

      {selectedDestination && (
        <BookingForm
          destination={selectedDestination}
          onSubmit={handleSubmitBooking}
          onCancel={() => setSelectedDestination(null)}
        />
      )}
    </div>
  );
}

export default App;