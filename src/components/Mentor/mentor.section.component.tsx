'use client'

import Image from "next/image";
import { easeInOut, motion } from "framer-motion";

// Images
// import Mentor from '@/assets/Images/Mentor.png';

// Mentors Images
// import Ganiyu from "@/assets/Mentors/Ganiyu.png";
import Joshua from "@/assets/Mentors/Joshua-.png";
import Shola from "@/assets/Mentors/Shola.png";
// import Elijah from "@/assets/Mentors/Elijah.png";
import Glory from "@/assets/Mentors/Glorypraise.png";
import Victor from "@/assets/Mentors/Victor.png";
// import Farouk from "@/assets/Mentors/Farouk.png";
// import Semilore from "@/assets/Mentors/Semilore.png";

const MentorSectionComponent = () => {

    const bannerContainer = {
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.3,
          },
        },
    };
      
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: easeInOut },
        },
    }; 


    const mentors = [ Joshua, Shola, Glory, Victor ];

    return (
        <div className='bg-white py-11 px-4 lg:px-20'>
             <motion.div
                        variants={bannerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: false, amount: 0.4 }}
                        className="text-center"
                        >
                <motion.h2
                variants={fadeUp}
                    className='text-2xl lg:mt-12 md:text-3xl font-extrabold'
                >Mentors
                </motion.h2>
                <motion.p
                variants={fadeUp} 
                className='text-base sub_txt md:w-[480px] mx-auto mt-3'>
                    Our mentors are top industry professionals who are passionate about guiding the next generation of tech leaders.
                </motion.p>
            </motion.div>

            {/* Mentor Images */}

            
            <motion.div
            variants={bannerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-12 md:grid-cols-12 pt-10 gap-10">

                {mentors.map((Mentor, index) => (
                     <motion.div
                        variants={fadeUp}
                        key={index} 
                        className='col-span-5 md:col-span-4 lg:col-span-3'
                        >
                    <Image key={ index } src={ Mentor.src } alt="Mentor section" width={349} height={379} className='col-span-5 md:col-span-4 lg:col-span-3' />
                    </motion.div>
                ))}

            </motion.div>
{/* mentorship view all button */}
            {/* <div className='text-center'>
                <button
                    className='additional_info_bg mt-14 mb-2 text-white text-base font-semibold py-3.5 px-14 rounded-xl'
                >View All</button>
            </div> */}
        </div>
    )
}

export default MentorSectionComponent;
