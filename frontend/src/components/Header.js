import React from "react";
import { FaPlane } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <FaPlane className="plane-icon" />
        <h1>Wanderlust Travels</h1>
      </div>
      <p>Book your dream vacation today</p>
    </header>
  );
}

export default Header;