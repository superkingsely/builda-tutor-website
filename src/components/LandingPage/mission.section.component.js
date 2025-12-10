"use client";

import React, { useRef } from 'react';

// Navigation
import { useRouter } from 'next/navigation'

// Framer Motion
import { easeInOut, motion, useInView } from 'framer-motion';

import Image from "next/image";
import kid from "@/assets/Images/img/image.png";

const MissionSectionComponent = () => {

  const router = useRouter();

  const ref = useRef();
  const isInView = useInView(ref, { once: false });

  return (
    <motion.section 
      className="intro_bg py-16 px-6 md:px-16"
      ref={ref}
      initial={{ opacity: 0, y: 50 }} 
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeInOut }}
    >
      {/* Header Section */}
      <motion.div 
        className="text-center max-w-4xl mx-auto"
        ref={ref}
        initial={{ opacity: 0, y: 50 }} 
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.0, ease: "easeOut" }}
      >
        <h1 className="text-2xl md:text-2xl font-extrabold">
          <span className="text-black">Biuda</span> is committed to
          <span className="pry_color"> empowering </span>
          children and teenagers to become Tomorrow&apos;s Innovators by grooming them into
          <span className="pry_color"> exceptional tech talent.</span>
        </h1>
        <motion.p 
          className="text-gray-700 text-base mt-6"
          ref={ref}
          initial={{ opacity: 0, y: 100 }} 
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
        We are not just an Edtech startup; we are a community of passionate educators, mentors, and industry professionals dedicated to making a lasting impact on society.
        </motion.p>
      </motion.div>

      {/* Content Section */}
      <div className="mt-12 grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }} 
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h2 className="text-2xl md:text-3xl font-extrabold">
            Our Mission: Empowering Young Minds for the Future.
          </h2>
          <p className="text-gray-700 mt-4">
            To empower children and teenagers to become tech talents through training and mentorship.
          </p>
          <button 
            className="unique_button mt-6"
            onClick={ () => router.push("/about") }
          >
            Learn more about us
          </button>
        </motion.div>

        {/* Image Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 50 }} 
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            src={kid}
            alt="Kids learning"
            width={500}
            height={360}
            className="rounded-lg"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}

export default MissionSectionComponent;
