import React from "react";
import { FaMapMarkerAlt, FaClock, FaDollarSign } from "react-icons/fa";

function DestinationCard({ destination, onBook }) {
  return (
    <div className="destination-card">
      <img src={destination.image} alt={destination.name} />
      <div className="card-body">
        <span className="category-tag">{destination.category}</span>
        <h3>{destination.name}</h3>
        <p className="location"><FaMapMarkerAlt /> {destination.location}</p>
        <p className="description">{destination.description}</p>
        <div className="card-footer">
          <span className="price"><FaDollarSign />{destination.price}</span>
          <span className="duration"><FaClock /> {destination.duration}</span>
        </div>
        <button className="book-btn" onClick={() => onBook(destination)}>
          Book Now
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;