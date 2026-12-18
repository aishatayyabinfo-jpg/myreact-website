import React, { useState } from 'react';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      url: 'photo-1517248135467-4c7edcad34c4',
      title: 'Beautiful Restaurant'
    },
    {
      url: 'photo-1414235077428-338989a2e8c0',
      title: 'Fine Dining'
    },
    {
      url: 'photo-1546833999-b9f581a1996d',
      title: 'Grilled Steak'
    },
    {
      url: 'photo-1473093295043-cdd812d0e601',
      title: 'Italian Pasta'
    },
    {
      url: 'photo-1568901346375-23c9450c58cd',
      title: 'Special Burger'
    },
    {
      url: 'photo-1513104890138-7c749659a591',
      title: 'Fresh Pizza'
    },
    {
      url: 'photo-1578985545062-69928b1d9587',
      title: 'Chocolate Dessert'
    },
    {
      url: 'photo-1600271886742-f049cd451bba',
      title: 'Fresh Juice'
    },
    {
      url: 'photo-1515003197210-e0cd7184f8b5',
      title: 'Delicious Food'
    }
  ];

  return (
    <>
      <section className="page-banner gallery-banner">
        <div className="container text-center">
          <span>OUR BEAUTIFUL MOMENTS</span>
          <h1>Food Gallery</h1>
          <p>A little look into our world of flavours.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-subtitle">OUR COLLECTION</span>
            <h2 className="section-title">Explore Our Gallery</h2>
          </div>

          <div className="row g-4">
            {images.map((image, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div
                  className="gallery-item"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={`https://images.unsplash.com/${image.url}?auto=format&fit=crop&w=800&q=80`}
                    alt={image.title}
                  />
                  <div className="gallery-overlay">
                    <h4>{image.title}</h4>
                    <span>View Image +</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {selectedImage && (
        <div
          className="gallery-modal"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <img
            src={`https://images.unsplash.com/${selectedImage.url}?auto=format&fit=max&w=1200&q=90`}
            alt={selectedImage.title}
          />

          <h5>{selectedImage.title}</h5>
        </div>
      )}
    </>
  );
}

export default Gallery;