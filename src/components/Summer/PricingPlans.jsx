'use client';
import { useState } from 'react';
import './PricingPlans.css';
import CourseRegistration from './CourseRegistration'; 

const pricingData = {
  Nigeria: {
    currency: '₦',
    onceWeekly: [
      // { duration: 'Group class of 5 children', price: 20000, oldPrice: 30000, valid: '1 child' },
      { duration: 'Class of 3 children', price: 20000, oldPrice: 50000, valid: '1 child' },
      { duration: 'Class of 2 children', price: 25000, oldPrice: 40000, valid: '1 child' },
      { duration: '1-1 personal class', price: 30000, oldPrice: 50000, valid: '1 child' },
    ],
    twiceWeekly: [
      // { duration: 'Group class of 5 children', price: 35000, oldPrice: 50000, valid: '1 child' },
      { duration: 'Class of 3 children', price: 30000, oldPrice: 50000, valid: '1 child' },
      { duration: 'Class of 2 children', price: 40000, oldPrice: 65000, valid: '1 child' },
      { duration: '1-1 personal class', price: 50000, oldPrice:80000, valid: '1 child' },
    ],
  },
  UK: {
    currency: '£',
    onceWeekly: [
      // { duration: 'Group class of 5 children', price: 10, oldPrice: 15, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 15, oldPrice: 25, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 30, oldPrice: 40, valid: '1 child' },
      { duration: '1-1 personal class', price: 35, oldPrice: 50, valid: '1 child' },
    ],
    twiceWeekly: [
      // { duration: 'Group class of 5 children', price: 18, oldPrice: 25, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 25, oldPrice: 40, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 45, oldPrice: 65, valid: '1 child' },
      { duration: '1-1 personal class', price: 60, oldPrice: 90, valid: '1 child' },
    ],
  },
  US: {
    currency: '$',
    onceWeekly: [
      // { duration: 'Group class of 5 children', price: 15, oldPrice: 20, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 20, oldPrice: 35, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 30, oldPrice: 40, valid: '1 child' },
      { duration: '1-1 personal class', price: 35, oldPrice: 50, valid: '1 child' },
    ],
    twiceWeekly: [
      // { duration: 'Group class of 5 children', price: 25, oldPrice: 40, valid: '1 child' },
      { duration: 'Group class of 3 children', price: 35, oldPrice: 55, valid: '1 child' },
      { duration: 'Group class of 2 children', price: 50, oldPrice: 70, valid: '1 child' },
      { duration: '1-1 personal class', price: 70, oldPrice: 100, valid: '1 child' },
    ],
  },
};

export default function PricingPlans() {
  const [country, setCountry] = useState('Nigeria');
  const [frequency, setFrequency] = useState('twiceWeekly');
  const [showModal, setShowModal] = useState(false);

  const { currency } = pricingData[country];
  const plans = pricingData[country][frequency];

  return (
    <div className="pricing-wrapper">
      <h2 className="title">Enrol your child for a result oriented tech training</h2>
      <p className="subtitle">Choose the number of classes that work best for you:</p>


      {/* Tabs for country */}
      {/* <div className="tab-group">
        {['Nigeria', 'UK', 'US'].map((c) => (
          <button
            key={c}
            className={`tab-btn ${country === c ? 'active' : ''}`}
            onClick={() => setCountry(c)}
          >
            {c}
          </button>
        ))}
      </div> */}

      {/* Tabs for frequency */}
      <div className="tab-group">
        <button
          className={`tab-btn ${frequency === 'onceWeekly' ? 'active' : ''}`}
          onClick={() => setFrequency('onceWeekly')}
        >
          Once Weekly
        </button>
        <button
          className={`tab-btn ${frequency === 'twiceWeekly' ? 'active' : ''}`}
          onClick={() => setFrequency('twiceWeekly')}
        >
          Twice Weekly
        </button>
      </div>

      {/* Plans */}
      <div className="plans">
        {plans.map((plan, index) => (
          <div className="plan-card" key={index}>
            <div className="plan-duration">{plan.duration}</div>
            <div className="price">
              <strong>{currency}{plan.price.toLocaleString()}</strong>
              <span className="old-price">{currency}{plan.oldPrice.toLocaleString()}</span>
              <p className="validity">per child per month</p>

            </div>
            <button className="subscribe-btn" onClick={() => setShowModal(true)}>
              Register Now!
            </button>
          
          </div>
        ))}
      </div>

      <CourseRegistration
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}
