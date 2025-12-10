"use client";

import React from 'react';

// Framer Motion
import { easeInOut, motion } from 'framer-motion';

// Next Image
import Image from "next/image";

// Images
import Mentor from '@/assets/Images/img/Mask group.png';
import Community from '@/assets/Images/img/community.png';
import Link from 'next/link';

interface Props {
    title?: React.ReactNode,
    section?: string,
    subtitle?: string,
    btnTxt?: string
}

const IntroSectionComponent:React.FC<Props> = ({ title, section, subtitle, btnTxt }) => {

    return (
        <div className='mentorship_intro_bg md:flex px-4 md:px-12 lg:px-20 md:py-12 pb-7'>
            <motion.div 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: easeInOut }}
                className='flex-1 pt-5 md:pt-8 lg:pt-20'
            >
                <p className='orange_txt text-xl text-center md:text-left font-bold'>{ section }</p>
                <h1 className='text-4xl md:text-3xl lg:text-5xl my-3.5 font-extrabold text-center md:text-left'>
                    { title }
                </h1>
                <p className='font-medium text-base md:w-5/6 text-center md:text-left' style={{maxWidth: '650px'}}>
                    { subtitle }
                </p>
                <Link href="/#enrol">
                <button
                    className='signup_btn text-white mt-10 text-base font-semibold py-4 px-10 rounded-xl flex items-center justify-center mx-auto md:mx-0'
                >{ btnTxt }</button>
                </Link>


            </motion.div>
            <motion.div 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="mt-8 md:mt-8 lg-mt-0"
            >
                <Image 
                    src={ section == "MentorShip" ? Mentor.src : Community.src } 
                    alt="Mentorship" 
                    width={664} 
                    height={643} 
                    className='md:w-80 md:h-96 lg:w-full mentor_intro_img' 
                />
            </motion.div>
        </div>
    )
}

export default IntroSectionComponent;
