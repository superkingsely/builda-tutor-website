"use client";

// Framer Motion
import { easeInOut, motion } from 'framer-motion';

// Images
import CTA from '@/assets/Images/CTA-new.png';

// Icons
import { IoIosSend } from "react-icons/io";

const CTASectionComponent = () => {

    const ctaContainer = {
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
          transition: { duration: 0.6, ease: easeInOut },
        },
    };      

    return (
        <motion.div
            variants={ctaContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            className="overflow-hidden flex flex-col items-center justify-center text-center text-black px-6 md:pt-12 md:pb-12"
            style={{
                backgroundImage: `url(${CTA.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            >
            <motion.h2
                className="text-2xl md:text-4xl font-bold mt-16 mb-4"
                variants={fadeUp}
            >
                Stay updated with the latest
            </motion.h2>

            <motion.p
                className="max-w-2xl text-sm md:text-base font-medium mb-6"
                variants={fadeUp}
            >
                Stay connected with the future of tech! Subscribe to our newsletter for expert insights, exclusive updates, and exciting opportunities in the world of technology. Don&apos;t miss out—join now!
            </motion.p>

            <motion.div
                className="flex items-center bg-white px-4 py-2.5 rounded-xl w-7/12 md:w-5/12 lg:w-4/12 mb-10"
                variants={fadeUp}
            >
                <input 
                type="email" 
                placeholder="Enter Your Email" 
                className="w-full flex-1 border-none focus:ring-0" 
                />
                <IoIosSend className="text-3xl orange_txt cursor-pointer" />
            </motion.div>
            </motion.div>

    )
}

export default CTASectionComponent;
