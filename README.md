# Paradise Nursery Shopping Application

## Project Name
**Paradise Nursery — Online Plant Shop Shopping Cart Application**

Paradise Nursery is a dynamic e-commerce web application for an online plant
shop. Customers can browse houseplants by category, view each plant's image,
name, description and price, add plants to a shopping cart, adjust quantities,
remove items, and see dynamically updated item totals and the total cart amount.

## Tech Stack (MERN)
- **MongoDB** — plant and order data (via Mongoose models in `server/models/`)
- **Express.js** — REST API in `server/` (`GET /api/plants`, `POST /api/orders`)
- **React** — user interface in `src/` (built with Vite)
- **Node.js** — runtime for the Express server
- **Redux Toolkit** — shopping cart state management (`src/CartSlice.jsx`)

## Features
- Landing page with the Paradise Nursery company name and a "Get Started" button
- About Us section describing the company
- Product listing page with at least six unique houseplants in each of three
  categories: Indoor Plants, Succulents & Cacti, and Flowering Plants
- Every plant shows a thumbnail, name, description and price
- "Add to Cart" buttons that add the plant, disable after adding, and increment
  the cart icon count in the navigation bar
- Navigation bar with Home, Plants and Cart links on the Product Listing and
  Cart pages, with a dynamically updated cart item count
- Shopping cart page showing each plant's thumbnail, name, unit price,
  quantity controls (+ / −), per-plant total cost, a delete button, the total
  cart amount, a checkout button ("Coming Soon") and a continue shopping button

## Project Structure
```text
paradise-nursery-shopping-cart/
├── index.html
├── package.json
├── vite.config.js
├── server/
│   ├── index.js              # Express + MongoDB server entry point
│   ├── data/plants.js        # Seed plant catalogue
│   ├── models/Plant.js       # Mongoose plant model
│   ├── models/Order.js       # Mongoose order model
│   └── routes/               # Plant and order API routes
└── src/
    ├── main.jsx              # React entry point with Redux Provider
    ├── store.js              # Redux store
    ├── App.jsx               # Landing page (company name + Get Started)
    ├── App.css               # Styles incl. landing page background image
    ├── AboutUs.jsx           # Company details
    ├── ProductList.jsx       # Plant categories, Add to Cart, navbar
    ├── CartItem.jsx          # Shopping cart page
    └── CartSlice.jsx         # Redux slice for the shopping cart
```

## How to Run
```bash
npm install
cp .env.example .env   # set MONGODB_URI if you have a MongoDB database
npm run dev            # runs the Express API (port 5000) and React app together
```

The React app also works on its own with `npm run client`; if the API is not
reachable, the product listing falls back to the built-in plant catalogue.
