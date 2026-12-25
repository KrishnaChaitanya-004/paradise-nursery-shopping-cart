import React from 'react';

// AboutUs component: details about the Paradise Nursery company.
function AboutUs() {
  return (
    <section className="about-us">
      <h2>About Paradise Nursery</h2>
      <p>
        Welcome to <strong>Paradise Nursery</strong>, your online destination
        for beautiful, healthy houseplants. We started Paradise Nursery with a
        simple belief: every home deserves a little paradise, and plants are
        the easiest way to bring life, colour and calm into any space.
      </p>
      <p>
        Our team of passionate gardeners hand-picks every plant in our
        collection — from easy-care indoor favourites like the Monstera and
        Snake Plant, to charming succulents and cacti, to vibrant flowering
        plants that brighten any room. Each plant is inspected for health,
        potted with care, and packed securely so it arrives at your doorstep
        fresh and ready to thrive.
      </p>
      <p>
        Whether you are a first-time plant parent or a seasoned collector,
        Paradise Nursery is here to help you grow. Browse our categories, add
        your favourites to the cart, and let us bring paradise to your home.
      </p>
      <ul className="about-us-highlights">
        <li>Hand-picked, healthy houseplants</li>
        <li>Indoor plants, succulents &amp; cacti, and flowering plants</li>
        <li>Secure packaging and doorstep delivery</li>
        <li>Friendly care guidance for every plant</li>
      </ul>
    </section>
  );
}

export default AboutUs;
