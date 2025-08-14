
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveGiftData } from "../utils/localStorageHelpers";

function Shop() {
  const [giftType, setGiftType] = useState("");
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!giftType || !amount || !email || !deliveryTime) {
      alert("Please fill in all fields");
      return;
    }
    saveGiftData({ giftType, amount, email, deliveryTime, message });
    navigate("/Gifts");
  };

  return (
    <div className="select-gift">
      <h1>Send a Gift Card</h1>
      <select value={giftType} onChange={(e) => setGiftType(e.target.value)}>
        <option value="">Select Card Type</option>
        <option value="Amazon">Amazon</option>
        <option value="iTunes">iTunes</option>
        <option value="Steam">Steam</option>
        <option value="Razer">Razer</option>
      </select>
      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="email"
        placeholder="Recipient Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)}>
        <option value="">Delivery Time</option>
        <option value="Now">Now</option>
        <option value="Later">Later</option>
      </select>
      <textarea
        placeholder="Optional Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={handleSubmit}>Send Gift Card</button>
    </div>
  );
}

export default Shop;