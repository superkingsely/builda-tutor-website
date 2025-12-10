'use client'

import Image from "next/image";
import { easeInOut, motion } from "framer-motion";

// Images
import Mentor from "@/assets/Images/img/Webinar-amico 1.png";
import Session from "@/assets/Images/img/Webinar-bro 1.png";
import LearnGrow from "@/assets/Images/img/Grades-cuate.png";

const MethodWorksSectionComponent = () => {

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
    const data = [
        { image: Mentor, title: "Choose a Learning Track", subTitle: "Pick a tech path that excites your child and matches their interests." },
        { image: Session, title: "Get Paired with a Mentor", subTitle: "We connect them to industry experts who will guide, inspire, and support their growth" },
        { image: LearnGrow, title: "Learn and grow", subTitle: "Gain real-world skills, hands-on experience, and the confidence to excel in tech." }
    ]

    return (
        <div className='offwhite_bg py-11 px-4 md:px-6 lg:px-20'>
            <motion.div
                        variants={bannerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: false, amount: 0.4 }}
                        className="text-center"
                        >
                <motion.h2
                variants={fadeUp}
                className='text-2xl lg:mt-14 md:text-3xl font-extrabold'>
                    How it works
                </motion.h2>
                <motion.p
                variants={fadeUp}
                 className='text-base w-96 md:w-[480px] mx-auto mt-4'>
                    Our mentorship program is designed to provide personalized guidance and support to help your child thrive in the tech world.
                </motion.p>
                </motion.div>

            <div className="grid md:grid-cols-6 pt-10 gap-10">
                {data.map((item, key) => (
                    <motion.div
                        key={key}
                        className="bg-white shadow-sm rounded-xl text-center px-6 py-10 md:col-span-2"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: key * 0.3 }}
                        viewport={{ once: true }}
                    >
                        <Image
                            src={item.image.src}
                            alt={item.title}
                            width={80}
                            height={80}
                            className="w-[80px] h-[80px] mx-auto"
                        />
                        <h2 className="text-2xl font-bold mt-10 mb-2">{item.title}</h2>
                        <p className="font-extralight">
                            {item.subTitle}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default MethodWorksSectionComponent;
