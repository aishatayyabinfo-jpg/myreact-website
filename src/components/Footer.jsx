import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h3>Restaurant<span>.</span></h3>
            <p>Fresh food, great taste and beautiful memories.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Opening Hours</h5>
            <p>Monday - Sunday</p>
            <p>12:00 PM - 11:00 PM</p>
            <p>info@restaurant.com</p>
          </div>
        </div>

        <hr />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} Restaurant. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;