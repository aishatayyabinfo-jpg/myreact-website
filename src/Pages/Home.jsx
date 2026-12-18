import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container text-center">
          <p className="gold-text">WELCOME TO OUR RESTAURANT</p>
          <h1>Delicious Food <br /> Beautiful Moments</h1>
          <p>Experience the taste of fresh and delicious food.</p>
          <Link to="/menu" className="btn gold-btn">
            EXPLORE MENU
          </Link>
        </div>
      </section>

      <section className="container py-5 text-center">
        <p className="gold-text">OUR SPECIALTIES</p>
        <h2>Discover Our Popular Dishes</h2>

        <div className="row g-4 mt-3">
          {[
            ["Pizza", "photo-1513104890138-7c749659a591", "$12"],
            ["Burger", "photo-1568901346375-23c9450c58cd", "$10"],
            ["Pasta", "photo- pasta", "$14"]
          ].slice(0, 2).map((food, index) => (
            <div className="col-md-6" key={index}>
              <div className="food-card">
                <img
                  src={`https://images.unsplash.com/${food[1]}?w=700`}
                  alt={food[0]}
                />
                <div className="p-3">
                  <h4>{food[0]}</h4>
                  <h5 className="price">{food[2]}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link to="/menu" className="btn gold-btn mt-4">
          View Full Menu
        </Link>
      </section>
    </>
  );
}

export default Home;