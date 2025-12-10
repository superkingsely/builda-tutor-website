// PricingPlans.js
'use client'; // Next.js App Router compatibility

import { useState } from 'react';
import './PricingPlans.css';
import CourseRegistration from './CourseRegistration'; 
const pricingData = {
  Nigeria: {
    currency: '₦',
    plans: [
      { duration: 'Group class of 5 children', price: 20000, oldPrice: 30000, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 30000, oldPrice: 50000, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 40000, oldPrice: 70000, valid: '1 child' },
      { duration: '1-1 personal class', price: 50000, oldPrice: 80000, valid: '1 child' },
    ],
  },
  UK: {
    currency: '£',
    plans: [
      { duration: 'Group class of 5 children', price: 10, oldPrice: 15, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 15, oldPrice: 25, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 30, oldPrice: 40, valid: '1 child' },
      { duration: '1-1 personal class', price: 35, oldPrice: 50, valid: '1 child' },
    ],
  },
  US: {
    currency: '$',
    plans: [
      { duration: 'Group class of 5 children', price: 15, oldPrice: 20, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 20, oldPrice: 35, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 30, oldPrice: 40, valid: '1 child' },
      { duration: '1-1 personal class', price: 35, oldPrice: 50, valid: '1 child' },
    ],
  },
};

export default function PricingPlans() {
  const [country, setCountry] = useState('Nigeria');
  const [showModal, setShowModal] = useState(false);

  const { currency, plans } = pricingData[country];

  return (
    <div className="pricing-wrapper">
      <h2 className="title">Practical yet affordable</h2>

      <div className="plans">
        {plans.map((plan, index) => (
          <div className="plan-card" key={index}>
            <div className="plan-duration">{plan.duration}</div>
            <div className="price">
              <strong>{currency}{plan.price.toLocaleString()}</strong>
              <span className="old-price">{currency}{plan.oldPrice.toLocaleString()}</span>
            </div>

            {/* This button now correctly triggers the modal directly */}
            <button
              className="subscribe-btn"
              onClick={() => setShowModal(true)}
            >
              Register Now!
            </button>

            <p className="validity">Above price is for {plan.valid}</p>
          </div>
        ))}
      </div>

      {/*
        MODIFICATION HERE:
        We now render CourseRegistration and pass state to it as props.
        `isOpen` controls visibility, and `onClose` gives it a way to close itself.
      */}
      <CourseRegistration
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}