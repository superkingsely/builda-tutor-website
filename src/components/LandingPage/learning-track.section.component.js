"use client";

import React, { useRef } from 'react';

import Image from "next/image";

// Framer Motion
import { easeInOut, motion, useInView } from 'framer-motion';

// Images
import Tracks from '@/assets/Images/img/tracks.png';
import Frontend from "@/assets/Images/img/frontend.png";
import Backend from "@/assets/Images/img/design.png";
import Design from "@/assets/Images/img/backend.png";
import AI from "@/assets/Images/img/ai.png";

const LearningTrackSectionComponent = () => {

    const ref = useRef();
    const isInView = useInView(ref, { once: false });

    const tracks = [
        { image: Frontend, title: "Coding", duration: 0.8, subTitle: "Build programmes and websites using Python, HTML, CSS, Javascript" },
        { image: Backend, title: "Game Dev", duration: 1.8, subTitle: "Master the principles and logic behind game design using Scratch, Roblox, etc." },
        { image: Design, title: "Design", duration: 2.6, subTitle: "Create visually appealing masterpieces either in design, animation, etc." },
        { image: AI, title: "Artificial Intelligence", duration: 3.4, subTitle: "Master the skill of the future using Artificial Intelligence" }
    ]

    return (
        <motion.div 
            ref={ref}
            initial={{ opacity: 0, y: 50 }} 
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: easeInOut }}
            className='offwhite_bg py-11 px-4 lg:px-20'
        >

            <div className='md:flex md:grid md:grid-cols-2'>

                <div className="text-center block md:hidden">
                    <h2
                        className='text-2xl lg:text-3xl md:text-2xl font-extrabold'
                    >Choose Your Learning Track</h2>
                    <p className='lg:text-base md:text-sm w-[340px] md:w-[480px] mx-auto mt-3'>
                        Explore diverse tech skills through our curated tracks designed for every young innovator
                    </p>
                </div>

                <div className="md:col-span-1">
                    <Image 
                        src={ Tracks.src } 
                        alt="Tracks Image" 
                        className='block lg:block'
                        width={566}
                        height={604}
                        // style={{ height: 604, width: 566, marginTop: "-14px", marginBottom: "12px" }} 
                    />
                </div>

                <div className="md:col-span-1">

                    <div className="text-center hidden md:block">
                        <h2
                            className='text-2xl lg:text-3xl md:text-2xl font-extrabold'
                        >Choose Your Learning Track</h2>
                        <p className='lg:text-base md:text-sm w-[340px] md:w-[480px] mx-auto mt-3'>
                            Explore diverse tech skills through our curated tracks designed for every young innovator
                        </p>
                    </div>
                    <div className='grid grid-cols-12 md:grid-cols-6 lg:mt-20 md:mt-8 lg:mt-20' >
                        
                        {
                            tracks.map( (item, key) => (
                                <motion.div 
                                    key={ key } 
                                    className="col-span-6 md:col-span-3 px-4"
                                    ref={ref}
                                    initial={{ opacity: 0, y: 50 }} 
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: item.duration, ease: "easeOut" }}
                                >
                                    <Image src={ item.image.src } alt={ item.title } width={50} height={50} className='w-[50px] h-[50px]' />
                                    <p className='text-sm font-extrabold'>{ item.title }</p>
                                    <p className='lg:text-base md:text-sm lg:w-[316px]'>
                                        { item.subTitle }
                                    </p>
                                </motion.div>
                            ) )
                        }

                    </div>

                </div>

            </div>
        </motion.div>
    )
}

export default LearningTrackSectionComponent;
