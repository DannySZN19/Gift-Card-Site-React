
import React from 'react';
import { useNavigate } from "react-router-dom";
import { getGiftData } from "../utils/localStorageHelpers";

function Gifts() {
    
  const navigate = useNavigate();
  const giftData = getGiftData();

  const handleSendGift = () => {
    if (!giftData) {
      alert("No gift data found");
      navigate("/Shop");
      return null;
    }
    navigate("/Reedem");
  }

  return (
    <div className="my-gifts">
      <h1>Review your gift</h1>
      <div className="gift-review-list">
        <div className="gift-review-item">
          <div className="gift-review-icon">
            🎁
          </div>
          <div className="gift-review-details">
            <strong>${giftData.amount}</strong>
            <span>{giftData.giftType} Gift Card</span>
          </div>
        </div>
        <div className="gift-review-item">
          <div className="gift-review-icon">
            {/* Email icon */}
            📧
          </div>
          <div className="gift-review-details">
            <strong>{giftData.email}</strong>
            <span>Recipient email</span>
          </div>
        </div>
        <div className="gift-review-item">
          <div className="gift-review-icon">
            {/* Clock icon */}
            ⏰
          </div>
          <div className="gift-review-details">
            <strong>{giftData.deliveryTime}</strong>
            <span>Delivery time</span>
          </div>
        </div>
      </div>
      <button onClick={handleSendGift}>Send Gift</button>
      
    </div>
  );
}

export default Gifts;
