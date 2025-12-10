"use client";

import React, { useRef } from 'react';

// BG Image
import BGImage from '@/assets/Images/img/legal_banner.png';

// Framer Motion
import { motion, useInView } from 'framer-motion';

import Image from "next/image";
import AppleStore from "@/assets/Images/img/Apple Store.png";
import mockup from "@/assets/Images/img/mockup.png";

import GoogleStore from "@/assets/Images/img/Google Store.png";

const testimonials = [
  {
    name: "Eunice Okumah",
    position: "CEO, Integrated Academy",
    review:
      "Biuda’s commitment to empowering the next generation of tech leaders is truly inspiring. Their hands-on, project-based learning model aligns perfectly with the future of education.",
    date: "21/07/2025",
  },
  {
    name: "Akinolamide",
    position: "CEO, Witstart",
    review:
      "Working with Biuda has been an absolute pleasure. Their programs not only teach coding but instill a mindset of innovation and creativity in young learners.",
    date: "21/07/2025",
  },
  {
    name: "Samuri Nathaniel",
    position: "Founder, Dengtel Institute",
    review:
      "Biuda has set a new standard in tech education. The feedback from participants has been overwhelmingly positive, and it’s clear they are making a lasting impact.",
    date: "21/07/2025",
  },
  {
    name: "Abigael Kazeem",
    position: "CEO, Eliora School of Design",
    review:
      "I've been impressed by Biuda's approach to merging creativity with technology. They are helping to shape well-rounded individuals who can think outside the box.",
    date: "21/07/2025",
  },
];

const TestimonialsSectionComponent = () => {

  const ref = useRef();
  const isInView = useInView(ref, { once: false });

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  
  const card = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const textContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  

  return (
    <motion.section 
      className="offwhite_bg lg:py-8 lg:px-2 md:px-16 pt-16 pb-16"
      ref={ref}
      initial={{ opacity: 0, y: 50 }} 
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2 className="text-3xl text-center font-bold text-black mb-8">
        <span className="pry_color">Voice</span> of <span className="pry_color">Trust</span>
      </h2>

  
      <div className="overflow-x-auto no-scrollbar">
        <motion.div
          className="flex items-center justify-center space-x-8 min-w-max px-4"
          variants={container}
          viewport={{ once: false, amount: 0.3 }} 
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={card}
              className="bg-white p-6  rounded-lg shadow-lg w-80 flex-shrink-0 mt-6 mb-6"
            >
              <div className="flex mb-2">
                {Array(5).fill("⭐").map((star, i) => (
                  <span key={i} className="text-yellow-500 text-lg">{star}</span>
                ))}
              </div>
              <p className="text-xs">{testimonial.review}</p>
              <hr className="my-3" />
              <h3 className="font-bold text-black">{testimonial.name}</h3>
              <div className="flex justify-between items-center">
                <p className="custom_text2 text-left text-sm">{testimonial.position}</p>
                <p className="custom_text2  text-xs mt-1">{testimonial.date}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>


      <motion.div
        variants={textContainer}
        style={{ backgroundImage: `linear-gradient(rgba(255, 194, 0, 1), rgba(255, 109, 0, 1)), url("${ BGImage }")` }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
        className='flex justify-center items-center flex-col mt-12 lg:flex-row'
      >
         <Image src={mockup} alt="App Store" height={600} />

        <div>
        <motion.h3
          className="text-2xl font-bold mt-12 text-center"
          variants={fadeUp}
        >
          Take <span className="text-white">Learning</span> Everywhere <span className="text-white">You Go!</span>
        </motion.h3>

        <motion.p
          className="custom_text2 max-w-lg mx-auto mt-2 text-center"
          variants={fadeUp}
        >
          Access tech courses, competitions, and certifications right from your fingertips.
        </motion.p>

        <motion.div
          className="flex justify-center gap-4 mt-6 mb-6 md:mb-12"
          variants={fadeUp}
        >
          <Image src={AppleStore} alt="App Store" width={150} height={50} />
          <Image src={GoogleStore} alt="Google Play" width={150} height={50} />
        </motion.div>
        </div>
      </motion.div>

    </motion.section>
  );
};

export default TestimonialsSectionComponent;
