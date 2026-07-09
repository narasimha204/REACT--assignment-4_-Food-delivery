import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RestaurantContext } from './components/RestaurantContext';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import MenuPage from './components/MenuPage';
import FoodDetailPage from './components/FoodDetailPage';
import CartPage from './components/CartPage';
import PaymentPage from './components/PaymentPage';
import Footer from './components/Footer';
import './App.css';

const defaultMenu = [
  {
    id: 1,
    name: "Pizza",
    img: "🍕",
    varieties: [
      { id: 11, name: "Chicken Pizza", price: 349, desc: "Loaded with chicken & cheese" },
      { id: 12, name: "Veg Pizza", price: 299, desc: "Fresh veggies & mozzarella" },
      { id: 13, name: "Mushroom Pizza", price: 329, desc: "Mushroom & bell pepper" },
      { id: 14, name: "Paneer Pizza", price: 339, desc: "Spicy paneer tikka" },
    ]
  },
  {
    id: 2,
    name: "Burger",
    img: "🍔",
    varieties: [
      { id: 21, name: "Chicken Burger", price: 179, desc: "Crispy chicken patty" },
      { id: 22, name: "Veg Burger", price: 149, desc: "Aloo tikki special" },
      { id: 23, name: "Cheese Burger", price: 169, desc: "Double cheese burst" },
    ]
  },
  {
    id: 3,
    name: "Pasta",
    img: "🍝",
    varieties: [
      { id: 31, name: "Alfredo Pasta", price: 249, desc: "Creamy white sauce" },
      { id: 32, name: "Arrabiata Pasta", price: 229, desc: "Spicy red sauce" },
    ]
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "", phone: "", address: "" });
  const [restaurantName, setRestaurantName] = useState("Foodie Hub");
  const [restaurantStatus, setRestaurantStatus] = useState("Open");
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState("login");
  const [selectedFood, setSelectedFood] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    setMenu(defaultMenu);
  }, []);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1, addedAt: Date.now() }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));
  }, [removeFromCart]);

  const toggleRestaurantStatus = useCallback(() => {
    setRestaurantStatus((prev) => (prev === "Open" ? "Closed" : "Open"));
  }, []);

  const handleLogin = useCallback((userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentPage("menu");
  }, []);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  const handlePlaceOrder = useCallback((paymentInfo) => {
    const order = {
      id: "ORD" + Date.now(),
      items: cart,
      total: total,
      user: user,
      orderTime: new Date().toLocaleString(),
      estimatedDelivery: "30-40 mins",
      deliveryLocation: user.address,
      payment: paymentInfo
    };
    setOrderDetails(order);
    setCart([]);
    setCurrentPage("payment");
  }, [cart, user, total]);

  const contextValue = {
    restaurantName,
    restaurantStatus,
    setRestaurantName,
    toggleRestaurantStatus,
    user,
    isLoggedIn,
    setIsLoggedIn,
    setCurrentPage
  };

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onLogin={handleLogin} />;
      case "menu":
        return <MenuPage menu={menu} onSelectFood={(food) => { setSelectedFood(food); setCurrentPage("foodDetail"); }} />;
      case "foodDetail":
        return <FoodDetailPage food={selectedFood} addToCart={addToCart} onBack={() => setCurrentPage("menu")} restaurantStatus={restaurantStatus} />;
      case "cart":
        return <CartPage cart={cart} updateQty={updateQty} removeFromCart={removeFromCart} total={total} onCheckout={() => setCurrentPage("payment")} />;
      case "payment":
        return <PaymentPage cart={cart} total={total} user={user} orderDetails={orderDetails} onPlaceOrder={handlePlaceOrder} onBackToMenu={() => setCurrentPage("menu")} />;
      default:
        return <MenuPage menu={menu} onSelectFood={(food) => { setSelectedFood(food); setCurrentPage("foodDetail"); }} />;
    }
  };

  return (
    <RestaurantContext.Provider value={contextValue}>
      <div className="app">
        {isLoggedIn && <Header cart={cart} onCartClick={() => setCurrentPage("cart")} />}
        {renderPage()}
        <Footer />
      </div>
    </RestaurantContext.Provider>
  );
}
