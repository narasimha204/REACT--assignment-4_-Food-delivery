import React, { useContext } from "react";
import { RestaurantContext } from "./RestaurantContext";

export default function Footer() {
  const { restaurantName } = useContext(RestaurantContext);
  return (
    <footer className="footer">
      <p>© 2025 {restaurantName} | Fast & Fresh Delivery</p>
    </footer>
  );
}