'use client'
// NextJS Image
import Image from "next/image";
import { easeInOut, motion } from "framer-motion";
import AppleStore from "@/assets/Images/Apple Store.png";
import GoogleStore from "@/assets/Images/Google Store.png";


const SubTestimonialSectionComponent = () => {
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
    
    return (
        <motion.div
            variants={bannerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.4 }}
        
        className="py-2 pb-16 intro_bg">
            <motion.h2
                variants={fadeUp} 
            
            className="text-3xl font-bold mt-12 w-8/12 mx-auto text-center">
                Take <span className="pry_color">Learning</span> Everywhere <span className="pry_color">You Go! </span>
            </motion.h2>
            <motion.p
                variants={fadeUp} 
                className="custom_text2 w-9/12 max-w-lg mx-auto mt-3 text-center">
                Access tech courses, competitions, and certifications right from your fingertips.
            </motion.p>

            <motion.div
                variants={fadeUp} 
            
            className="flex justify-center gap-4 mt-6">
                <Image src={AppleStore} alt="App Store" width={150} height={50} className="cursor-pointer" />
                <Image src={GoogleStore} alt="Google Play" width={150} height={50} className="cursor-pointer" />
            </motion.div>
        </motion.div>
    )
}

export default SubTestimonialSectionComponent;
