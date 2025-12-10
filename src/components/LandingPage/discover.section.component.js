"use client";

import React, { useRef } from 'react';

// Framer Motion
import { easeInOut, motion, useInView } from 'framer-motion';

import Image from "next/image";

// Images
import Discovery from "@/assets/Images/img/discovery.png";
import Link from 'next/link';

const DiscoverSectionComponent = () => {

    const ref = useRef();
    const isInView = useInView(ref, { once: false });

    return (
        <motion.div 
            ref={ref}
            initial={{ opacity: 0, y: 50 }} 
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="offwhite_bg text-center md:text-left px-4 md:px-6 md:flex lg:flex lg:px-20"
        >
            
            <div className="flex-1 pr-6">
                <h2 className="text-3xl lg:text-4xl md:text-xl font-extrabold pt-14">
                    Discover Your Child&rsquo;s<br />Hidden Talents
                </h2>
                <p className="mt-5 md:mb-10 md:text-xs lg:text-base w-70 md:w-[60%] lg:w-[60%] font-normal custom_text md:px-0">
                    Every child is unique! Discover their strengths, interests, and ideal career path with our AI-powered personality test.
                </p>
                <Link href="/personality">
                <button 
                    className="unique_button mt-10 md:w-150"
                >
                    Take the Quiz 
                </button>
                </Link>
                    
            </div>
            <div className="block md:block mt-14 lg:block">
                <Image src={ Discovery} alt="Discovery" width={300} height={200} style={{ height: 280, width: 450 }} />
            </div>
        </motion.div>
    )
}

export default DiscoverSectionComponent;
