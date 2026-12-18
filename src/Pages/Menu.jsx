
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

function Menu() {
  const [category, setCategory] = useState('All');

  const dishes = [
    {
      name: 'Classic Beef Burger',
      category: 'Fast Food',
      price: '950',
      image: 'photo-1568901346375-23c9450c58cd',
      description: 'Juicy beef patty with fresh vegetables.'
    },
    {
      name: 'Italian Pasta',
      category: 'Main Course',
      price: '1200',
      image: 'photo-1473093295043-cdd812d0e601',
      description: 'Creamy Italian pasta with herbs.'
    },
    {
      name: 'Grilled Steak',
      category: 'Main Course',
      price: '2500',
      image: 'photo-1546833999-b9f581a1996d',
      description: 'Perfectly grilled steak with special sauce.'
    },
    {
      name: 'Cheese Pizza',
      category: 'Fast Food',
      price: '1400',
      image: 'photo-1513104890138-7c749659a591',
      description: 'Delicious pizza loaded with cheese.'
    },
    {
      name: 'Chocolate Cake',
      category: 'Desserts',
      price: '650',
      image: 'photo-1578985545062-69928b1d9587',
      description: 'Rich chocolate cake with cream.'
    },
    {
      name: 'Fresh Juice',
      category: 'Drinks',
      price: '350',
      image: 'photo-1600271886742-f049cd451bba',
      description: 'Freshly prepared seasonal fruit juice.'
    }
  ];

  const categories = [
    'All',
    'Fast Food',
    'Main Course',
    'Desserts',
    'Drinks'
  ];

  const filteredDishes =
    category === 'All'
      ? dishes
      : dishes.filter(item => item.category === category);

  return (
    <>
      <section className="page-banner menu-banner">
        <div className="container text-center">
          <span>DELICIOUS & FRESH</span>
          <h1>Our Menu</h1>
          <p>Explore our delicious food selection.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-subtitle">TASTE THE DIFFERENCE</span>
            <h2 className="section-title">Our Special Menu</h2>
          </div>

          <div className="menu-filters">
            {categories.map((item, index) => (
              <button
                key={index}
                className={`filter-btn ${category === item ? 'active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredDishes.map((dish, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="food-card menu-card">

                  <img
                    src={`https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=700&q=80`}
                    alt={dish.name}
                  />

                  <div className="food-card-body">
                    <div className="d-flex justify-content-between">
                      <h4>{dish.name}</h4>
                      <span className="food-price">
                        Rs. {dish.price}
                      </span>
                    </div>

                    <p>{dish.description}</p>

                    <div className="gold-stars">
                      <FaStar /><FaStar /><FaStar />
                      <FaStar /><FaStar />
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

export default Menu;