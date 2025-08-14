
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getGiftData, clearGiftData } from "../utils/localStorageHelpers";

function Redeem() {
  const navigate = useNavigate();
  const giftData = getGiftData();

  if (!giftData) {
    navigate("/");
    return null;
  }

  return (
    <div className="redeem">
      <h1>Gift Card Sent Successfully 🎉</h1>
      <div className="gift-summary">
        <p><strong>Gift Type:</strong> {giftData.giftType}</p>
        <p><strong>Amount:</strong> ${giftData.amount}</p>
        <p><strong>Recipient Email:</strong> {giftData.email}</p>
        <p><strong>Delivery Time:</strong> {giftData.deliveryTime}</p>
      </div>
      <Link to="/Gifts"><button>View Gift</button></Link>
      <Link to="/"><button onClick={clearGiftData}>Back to Home</button></Link>
    </div>
  );
}

export default Redeem;