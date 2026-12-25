import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount, selectCartItems } from './CartSlice.jsx';

// Plant catalogue grouped into three categories, with at least six unique
// houseplants per category. Each plant has a thumbnail, name, description
// and price. This is also the fallback data if the Express/MongoDB API
// (GET /api/plants) is not reachable.
export const plantsArray = [
  // Category 1: Indoor Plants (6 unique houseplants)
  { id: 1, name: 'Monstera Deliciosa', category: 'Indoor Plants', price: 25, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&auto=format&fit=crop', description: 'Famous for its dramatic split leaves, a statement indoor plant.' },
  { id: 2, name: 'Snake Plant', category: 'Indoor Plants', price: 18, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&auto=format&fit=crop', description: 'Nearly indestructible and purifies the air while you sleep.' },
  { id: 3, name: 'Peace Lily', category: 'Indoor Plants', price: 22, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&auto=format&fit=crop', description: 'Elegant white blooms and glossy leaves for low-light corners.' },
  { id: 4, name: 'Fiddle Leaf Fig', category: 'Indoor Plants', price: 45, image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&auto=format&fit=crop', description: 'Tall, sculptural and loved by interior designers everywhere.' },
  { id: 5, name: 'Golden Pothos', category: 'Indoor Plants', price: 15, image: 'https://images.unsplash.com/photo-1611211232932-da3113c5b960?w=400&auto=format&fit=crop', description: 'Fast-growing trailing vine that thrives almost anywhere.' },
  { id: 6, name: 'ZZ Plant', category: 'Indoor Plants', price: 28, image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400&auto=format&fit=crop', description: 'Glossy leaves and drought tolerance make it perfect for beginners.' },
  // Category 2: Succulents & Cacti (6 unique houseplants)
  { id: 7, name: 'Echeveria', category: 'Succulents & Cacti', price: 12, image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400&auto=format&fit=crop', description: 'A pretty rosette succulent that loves a sunny windowsill.' },
  { id: 8, name: 'Jade Plant', category: 'Succulents & Cacti', price: 16, image: 'https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400&auto=format&fit=crop', description: 'The classic "money plant" with thick, glossy green leaves.' },
  { id: 9, name: 'Aloe Vera', category: 'Succulents & Cacti', price: 14, image: 'https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?w=400&auto=format&fit=crop', description: 'Soothing gel inside sculptural leaves; a kitchen essential.' },
  { id: 10, name: 'Barrel Cactus', category: 'Succulents & Cacti', price: 20, image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&auto=format&fit=crop', description: 'A cheerful round cactus that needs very little water.' },
  { id: 11, name: 'Haworthia', category: 'Succulents & Cacti', price: 11, image: 'https://images.unsplash.com/photo-1508020268086-b7ce323578c0?w=400&auto=format&fit=crop', description: 'Striped, compact succulent ideal for desks and small pots.' },
  { id: 12, name: 'String of Pearls', category: 'Succulents & Cacti', price: 19, image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?w=400&auto=format&fit=crop', description: 'Cascading strands of bead-like leaves for hanging baskets.' },
  // Category 3: Flowering Plants (6 unique houseplants)
  { id: 13, name: 'Phalaenopsis Orchid', category: 'Flowering Plants', price: 35, image: 'https://images.unsplash.com/photo-1566907225247-0a1a6f3c0b9a?w=400&auto=format&fit=crop', description: 'Graceful long-lasting blooms that elevate any room.' },
  { id: 14, name: 'Anthurium', category: 'Flowering Plants', price: 27, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&auto=format&fit=crop', description: 'Glossy heart-shaped red flowers almost all year round.' },
  { id: 15, name: 'Hibiscus', category: 'Flowering Plants', price: 21, image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=400&auto=format&fit=crop', description: 'Big tropical blooms in vivid colours for sunny spots.' },
  { id: 16, name: 'Lavender', category: 'Flowering Plants', price: 17, image: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=400&auto=format&fit=crop', description: 'Fragrant purple flowers that bring calm to any space.' },
  { id: 17, name: 'Marigold', category: 'Flowering Plants', price: 10, image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=400&auto=format&fit=crop', description: 'Bright orange and yellow blooms, cheerful and hardy.' },
  { id: 18, name: 'African Violet', category: 'Flowering Plants', price: 16, image: 'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?w=400&auto=format&fit=crop', description: 'Velvety leaves with delicate violet flowers for indoors.' },
];

// Shared navigation bar shown on both the Product Listing and Cart pages.
// It has links to Home, Plants and Cart, plus a cart icon showing the
// total number of items in the cart, updated dynamically from Redux state.
export function Navbar({ onNavigate }) {
  const cartCount = useSelector(selectCartCount);
  return (
    <nav className="navbar">
      <span className="navbar-brand">Paradise Nursery</span>
      <div className="navbar-links">
        <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Home</a>
        <a href="#plants" onClick={(e) => { e.preventDefault(); onNavigate('plants'); }}>Plants</a>
        <a href="#cart" onClick={(e) => { e.preventDefault(); onNavigate('cart'); }} className="cart-link">
          Cart <span className="cart-icon" aria-label="cart">🛒</span>
          <span className="cart-count">{cartCount}</span>
        </a>
      </div>
    </nav>
  );
}

// ProductList component: displays plants grouped by category, each with a
// thumbnail, name and price, and an "Add to Cart" button that adds the
// product to the shopping cart, disables itself after the product is
// added, and increments the cart icon count in the navbar.
function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const [plants, setPlants] = useState(plantsArray);

  // Load plants from the MERN backend (Express + MongoDB) when available;
  // fall back to the built-in catalogue above if the API is unreachable.
  useEffect(() => {
    fetch('/api/plants')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API unavailable'))))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPlants(data);
      })
      .catch(() => setPlants(plantsArray));
  }, []);

  const categories = [...new Set(plants.map((plant) => plant.category))];
  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-page">
      <Navbar onNavigate={onNavigate} />
      <h1 className="page-title">Our Plants</h1>
      {categories.map((category) => (
        <section key={category} className="plant-category">
          <h2>{category}</h2>
          <div className="plant-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <article key={plant.id} className="plant-card">
                  <img src={plant.image} alt={plant.name} className="plant-thumbnail" />
                  <h3>{plant.name}</h3>
                  <p className="plant-description">{plant.description}</p>
                  <p className="plant-price">${plant.price.toFixed(2)}</p>
                  <button
                    type="button"
                    className="add-to-cart-btn"
                    disabled={isInCart(plant.id)}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
