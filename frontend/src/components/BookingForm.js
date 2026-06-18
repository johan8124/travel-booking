import React, { useState } from "react";
import { FaUser, FaEnvelope, FaCalendar, FaUsers } from "react-icons/fa";

function BookingForm({ destination, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    travelDate: "",
    travelers: 1
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      destinationId: destination.id,
      destinationName: destination.name,
      totalPrice: destination.price * form.travelers
    });
  };

  return (
    <div className="modal-overlay">
      <div className="booking-modal">
        <h2>Book {destination.name}</h2>
        <p className="price-info">${destination.price} per person</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <FaUser className="input-icon" />
            <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <FaCalendar className="input-icon" />
            <input name="travelDate" type="date" value={form.travelDate} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <FaUsers className="input-icon" />
            <input name="travelers" type="number" min="1" max="10" value={form.travelers} onChange={handleChange} required />
          </div>
          <div className="total-price">
            Total: ${destination.price * form.travelers}
          </div>
          <div className="form-buttons">
            <button type="submit" className="btn-confirm">Confirm Booking</button>
            <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;