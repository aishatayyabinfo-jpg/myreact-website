import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    ["HOME", "/"],
    ["ABOUT", "/about"],
    ["MENU", "/menu"],
    ["GALLERY", "/gallery"],
    ["CONTACT", "/contact"]
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-nav">
      <div className="container">
        <Link to="/" className="navbar-brand logo">
          Restaurant<span>.</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <div className="navbar-nav ms-auto align-items-lg-center">
            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {name}
              </NavLink>
            ))}

            <Link to="/contact" className="btn gold-btn ms-lg-3">
              BOOK A TABLE
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;