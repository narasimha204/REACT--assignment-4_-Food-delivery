import React, { useContext } from "react";
import { RestaurantContext } from "./RestaurantContext";

export default function MenuPage({ menu, onSelectFood }) {
  const { restaurantStatus } = useContext(RestaurantContext);
  const isRestaurantClosed = restaurantStatus === "Closed";

  return (
    <section className="section">
      <div className="menu-grid">
        <h2>Choose Your Food Category</h2>
        {isRestaurantClosed && (
          <div className="restaurant-closed-message">
            <h3>Sorry, we are currently closed</h3>
            <p>Please check back when we're open!</p>
          </div>
        )}
        <div className={`food-grid ${isRestaurantClosed ? 'disabled' : ''}`}>
          {menu.map((food) => (
            <div 
              key={food.id} 
              className={`food-card ${isRestaurantClosed ? 'disabled' : ''}`} 
              onClick={isRestaurantClosed ? null : () => onSelectFood(food)}
            >
              <div className="food-icon">{food.img}</div>
              <h3>{food.name}</h3>
              <p>{food.varieties.length} varieties available</p>
              {isRestaurantClosed && <div className="closed-overlay"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}