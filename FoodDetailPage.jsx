import React from "react";

export default function FoodDetailPage({ food, addToCart, onBack, restaurantStatus }) {
  if (!food) return null;

  return (
    <section className="section">
      <div className="detail-container">
        <button onClick={onBack} className="back-btn">← Back to Menu</button>
        <h2>{food.img} {food.name} Varieties</h2>
        <div className="variety-list">
          {food.varieties.map((item) => (
            <div key={item.id} className="variety-card">
              <div>
                <h3>{item.name}</h3>
                <p className="desc">{item.desc}</p>
                <p className="price">₹{item.price}</p>
              </div>
              <button
                onClick={() => addToCart({...item, category: food.name })}
                disabled={restaurantStatus === "Closed"}
                className="btn-add-cart"
              >
                {restaurantStatus === "Closed" ? "Closed" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}