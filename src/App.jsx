import React, { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

// App component: the Paradise Nursery landing page with the company name
// and a "Get Started" button that takes the customer to the product
// listing page. It also switches between the Home (landing), Plants
// (product listing) and Cart (shopping cart) pages.
function App() {
  const [page, setPage] = useState('home');

  if (page === 'plants') {
    return <ProductList onNavigate={setPage} />;
  }

  if (page === 'cart') {
    return <CartItem onNavigate={setPage} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="landing-tagline">
          Bring home a little paradise — beautiful, healthy houseplants
          delivered to your door.
        </p>
        <button
          type="button"
          className="get-started-btn"
          onClick={() => setPage('plants')}
        >
          Get Started
        </button>
      </div>
      <AboutUs />
    </div>
  );
}

export default App;
