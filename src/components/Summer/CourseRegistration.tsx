'use client';

import React from 'react';

interface CourseRegistrationProps {
  isOpen: boolean;
  onClose: () => void;
}

const CourseRegistration: React.FC<CourseRegistrationProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Payment Methods</h2>

        <div className="payment-option">
          <h3><strong>Naira Direct Bank Transfer</strong>  </h3>
          <p>
            <strong>Account Name:</strong> Biuda Tech Solutions Limited <br />
            <strong>Account Number:</strong> 1030296846 <br />
            <strong>Bank:</strong> First City Monument Bank (FCMB)
          </p>
              <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSey1U2zMxUv8OFZhtpACLuC4aThbtsrJ6-wgSx0M07Ks2GI-Q/viewform?usp=header"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="proof-btn">Submit Proof of Payment</button>
        </a>
        </div>

    
        <br/>
        <p>Or:</p>
        <br/>
        <div className="payment-option">
          <h3> <strong>Pay Online directly</strong> </h3>
          <a
            href="https://paystack.shop/pay/biudasummer2025"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="paystack-btn">Pay via Paystack</button>
          </a>
        </div>

     

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          width: 90%;
          max-width: 500px;
          position: relative;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
        }
        h2 {
          margin-bottom: 1rem;
        }
        .payment-option {
          margin-bottom: 1.5rem;
        }
        .paystack-btn,
        .proof-btn,
        .close-btn {
          display: block;
          width: 100%;
          padding: 10px;
          margin-top: 0.5rem;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 1rem;
        }
        .paystack-btn {
          background: #0aa83f;
          color: white;
        }
        .proof-btn {
          background: #f59e0b;
          color: white;
        }
        .close-btn {
          background: #e53e3e;
          color: white;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
};

export default CourseRegistration;
