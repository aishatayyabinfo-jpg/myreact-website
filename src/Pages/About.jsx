import React from "react";

function About() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="Restaurant dining"
          />
        </div>

        <div className="col-md-6">
          <p className="gold-text">ABOUT OUR RESTAURANT</p>
          <h1>We Serve Delicious Food With Love</h1>
          <p>
            Our restaurant is dedicated to serving fresh,
            tasty and high-quality food. We believe every
            meal should create a beautiful memory.
          </p>
          <p>
            Our chefs prepare every dish with passion,
            care and the finest ingredients.
          </p>

          <h5>Fresh Ingredients</h5>
          <h5>Professional Chefs</h5>
          <h5>Beautiful Dining Experience</h5>
        </div>
      </div>
    </section>
  );
}

export default About;