import React, { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all fields");
      return;
    }
    onLogin(form);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome to Foodie Hub 🍕</h1>
        <p>Login to start ordering</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value })}
            required
          />
          <textarea
            placeholder="Delivery Address"
            value={form.address}
            onChange={(e) => setForm({...form, address: e.target.value })}
            required
          />
          <button type="submit">Start Ordering</button>
        </form>
      </div>
    </div>
  );
}
