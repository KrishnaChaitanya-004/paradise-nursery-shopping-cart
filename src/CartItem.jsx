import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, selectCartItems, selectCartTotal, updateQuantity } from './CartSlice.jsx';
import { Navbar } from './ProductList.jsx';

// CartItem component: the Shopping Cart page for Paradise Nursery.
// It shows the total cart amount, and for each plant in the cart a
// thumbnail, name, unit price and total cost, with buttons to increase
// and decrease the quantity and a delete button to remove the item.
// It also includes a checkout button ("Coming Soon") and a continue
// shopping button that links back to the product listing page.
function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotal);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  const handleDelete = (item) => {
    dispatch(removeItem(item.id));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon');
    alert('Coming Soon');
  };

  return (
    <div className="cart-page">
      <Navbar onNavigate={onNavigate} />
      <h1 className="page-title">Shopping Cart</h1>

      <p className="cart-total-amount">
        Total Cart Amount: ${totalAmount.toFixed(2)}
      </p>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Add some plants to get started!</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-thumbnail" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
                <p>Total Cost: ${(item.price * item.quantity).toFixed(2)}</p>
                <div className="quantity-controls">
                  <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => handleDecrease(item)}>
                    −
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => handleIncrease(item)}>
                    +
                  </button>
                </div>
              </div>
              <button type="button" className="delete-btn" onClick={() => handleDelete(item)}>
                Delete
              </button>
            </article>
          ))}
        </div>
      )}

      {checkoutMessage && <p className="checkout-message">{checkoutMessage}</p>}

      <div className="cart-actions">
        <button type="button" className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
        <button type="button" className="continue-shopping-btn" onClick={() => onNavigate('plants')}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default CartItem;
