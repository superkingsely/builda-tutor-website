"use client";

// Framer Motion
import { easeInOut, motion } from 'framer-motion';

// Image
import BG from '@/assets/Images/img/personality_banner.png';
import Link from 'next/link';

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

const JoinCommunitySectionComponent = () => {

    return (
        <motion.div 
            variants={ctaContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            className='w-full h-96' style={{ backgroundImage: `url(${BG.src})`, backgroundPosition: "center", backgroundSize: "cover" }}
        >
            <motion.h1 
                variants={fadeUp} 
                className='text-center text-2xl md:text-3xl lg:text-4xl font-bold pt-16 title_txt mx-auto'
            >
                Connect with a Vibrant Learning Community!
            </motion.h1>
            <motion.p 
                className='text-sm md:text-base w-11/12 lg:w-6/12 text-center mt-5 mx-auto'
                variants={fadeUp}
            >
                Enroll your children to become part of a collaborative environment where learners and mentors come together to inspire, 
                share, and grow. Joining the Biuda community opens the door to discussions, 
                project showcases, and valuable feedback tailored to their tech journey.
            </motion.p>

            <Link href="/#enrol">
                    <motion.button
                className='additional_info_bg text-white mt-10 text-base font-semibold py-4 px-10 rounded-xl flex items-center justify-center mx-auto'
                variants={fadeUp}
                
            >Join Community</motion.button></Link>
    
        </motion.div>
    )
}

export default JoinCommunitySectionComponent;
