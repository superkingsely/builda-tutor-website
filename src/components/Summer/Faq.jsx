"use client";
import { useState } from "react";

const faqData = [
  {
    question: "What is the success rate of Biuda?",
    answer:
      "We are an innovative edtech brand committed to teaching children tech skills. We have impacted over 2,000 students across different countries, and we have testimonials on this page and on our social media platforms.",
  },
  {
    question: "How many hour/day per week is class?",
    answer:
      "We have different plans based on your child's convenience, leaving room for the children to have time for other activities.",
  },
  {
    question: "What day of the week is class?",
    answer:
      "We have classes week long. You choose what days work best for your child.",
  },
  {
    question: "What time is class?",
    answer:
      "Our classes are flexible. You choose what time works best for your child.After school hours and weekends are usually best for most children.",
  },
  {
    question: "What's the duration of each class?",
    answer:
      "usually 1-2 hours depending on the age group and the program your child is enrolled in.",
  },
  {
    question: "Is it compulsory for my child to own a laptop?",
    answer:
      "Not necessarily. A tablet or smartphone can work, but a laptop is recommended for the best experience.",
  },
  {
    question: "What curriculum will be used?",
    answer:
      "We have expertly designed and verified curriculum for our programs.",
  },
  {
    question: "How many children per class?",
    answer:
      "This depends on your choice of learning for your child, but we have different class structures that remain affordable.",
  },
  {
    question: "Where would class be hosted?",
    answer: "We'll host our classes live on Google Meet and our learning platform.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqData.map((item, index) => (
          <div key={index} className={`faq-item ${openIndex === index ? "open" : ""}`}>
            <div className="faq-question" onClick={() => toggleFaq(index)}>
              {item.question}
              <span>{openIndex === index ? "−" : "+"}</span>
            </div>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
