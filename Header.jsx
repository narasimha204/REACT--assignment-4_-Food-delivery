import React, { useContext } from "react";
import { RestaurantContext } from "./RestaurantContext";

export default function Header({ cart, onCartClick }) {
  // useContext: Shares restaurant name and status
  const { restaurantName, restaurantStatus, user, setCurrentPage, setIsLoggedIn, toggleRestaurantStatus } = useContext(RestaurantContext);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="header">
      <div className="header-content">
        <div className="brand" onClick={() => setCurrentPage("menu")}>
          <h1>{restaurantName}</h1>
          <span 
            className={`status ${restaurantStatus.toLowerCase()}`}
            onClick={toggleRestaurantStatus}
            style={{ cursor: 'pointer' }}
          >
            {restaurantStatus}
          </span>
        </div>
        <div className="header-right">
          <span className="user">Hi, {user.name}</span>
          <button className="cart-btn" onClick={onCartClick}>
            🛒 {cartCount}
          </button>
          <button className="logout" onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      </div>
    </header>
  );
}