'use client'; // if you're using Next 13+ app router

import { useState } from 'react';
import './PricingPlans.css';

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
      { duration: 'Group class of 5 children', price: 20, oldPrice: 35, valid: '1 child' },
      // { duration: 'Group class of 3 children', price: 15, oldPrice: 25, valid: '1 child' },
      //   { duration: 'Group class of 2 children', price: 30, oldPrice: 40, valid: '1 child' },
      // { duration: '1-1 personal class', price: 35, oldPrice: 50, valid: '1 child' },
    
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

export default function NewPricingPlans() {
  const [country, setCountry] = useState('UK');
  const { currency, plans } = pricingData[country];

  return (
    <div className="pricing-wrapper">
      <h2 className="title">Practical yet affordable</h2>

      {/* <div className="country-selector">
        <label htmlFor="country">Select your country</label>
        <select
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          {Object.keys(pricingData).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div> */}

      <div className="plans">
        {plans.map((plan, index) => (
          <div className="plan-card" key={index}>
            <h3 className="plan-title">Starting from</h3>
            {/* <div className="plan-duration">{plan.duration}</div> */}
            <div className="price">
              <strong>{currency}{plan.price.toLocaleString()}</strong>
              <span className="old-price">{currency}{plan.oldPrice.toLocaleString()}</span>
                   <p className="validity">per student per month</p>
            </div>
            <ul>
              <li>Small Group & 1:1 Tutoring</li>
              <li>Live Online Classes</li>
              <li>Interactive Learning Materials</li>
            </ul>
        
            <a href="https://www.eventbrite.co.uk/e/biuda-summer-camp-tickets-1553331489299"><button className="subscribe-btn">Register Now!</button></a>
            
       
          </div>
        ))}
      </div>
    </div>
  );
}
