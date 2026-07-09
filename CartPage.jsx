import React, { useContext } from "react";
import { RestaurantContext } from "./RestaurantContext";

export default function CartPage({ cart, updateQty, removeFromCart, total, onCheckout }) {
  const { user } = useContext(RestaurantContext);

  return (
    <section className="section">
      <div className="cart-container">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p className="empty">Your cart is empty</p>
        ) : (
          <>
            <div className="order-info">
              <p><strong>Order Time:</strong> {new Date().toLocaleString()}</p>
              <p><strong>Delivery Location:</strong> {user.address}</p>
              <p><strong>Estimated Delivery:</strong> 30-40 mins</p>
            </div>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div>
                    <h4>{item.name}</h4>
                    <p>₹{item.price} each</p>
                  </div>
                  <div className="qty-controls">
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => updateQty(item.id, Number(e.target.value))}
                    />
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <h3>Total: ₹{total}</h3>
              <button onClick={onCheckout} className="btn-checkout">Proceed to Payment</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}