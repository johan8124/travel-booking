import React, { useState } from "react";
import DestinationCard from "./DestinationCard";

function DestinationList({ destinations, onBook }) {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" 
    ? destinations 
    : destinations.filter(d => d.category === filter);

  return (
    <div className="destinations-section">
      <div className="filter-bar">
        <label>Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Destinations</option>
          <option value="Beach">Beach</option>
          <option value="Mountain">Mountain</option>
          <option value="City">City</option>
          <option value="Adventure">Adventure</option>
        </select>
      </div>
      <div className="destinations-grid">
        {filtered.map(dest => (
          <DestinationCard key={dest.id} destination={dest} onBook={onBook} />
        ))}
      </div>
    </div>
  );
}

export default DestinationList;