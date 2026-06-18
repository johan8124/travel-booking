import React from "react";
import { FaMapMarkerAlt, FaCalendar, FaUsers, FaTrash, FaUser, FaEnvelope } from "react-icons/fa";

function BookingList({ bookings, onCancel }) {
  if (bookings.length === 0) {
    return <p className="empty-bookings">No bookings yet. Book a trip above!</p>;
  }

  return (
    <div className="bookings-section">
      <h2>My Bookings</h2>
      <div className="bookings-list">
        {bookings.map(booking => (
          <div key={booking._id} className="booking-card">
            <h3>{booking.destinationName}</h3>
            <p><FaUser /> {booking.name}</p>
            <p><FaEnvelope /> {booking.email}</p>
            <p><FaCalendar /> {booking.travelDate}</p>
            <p><FaUsers /> {booking.travelers} travelers</p>
            <p className="booking-total">Total: ${booking.totalPrice}</p>
            <button className="btn-delete-booking" onClick={() => onCancel(booking._id)}>
              <FaTrash /> Cancel Booking
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingList;