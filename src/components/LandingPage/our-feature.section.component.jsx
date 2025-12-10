'use client'

import Image from "next/image";
import { easeInOut, motion } from "framer-motion";

// Images
import live from "@/assets/Images/img/liveclass.png";
import AITraining from "@/assets/Images/img/AI-traning.png";
import Gamification from "@/assets/Images/img/gamification.png";
import SelfLearning from "@/assets/Images/img/self-learning.png";
import Mentorship from "@/assets/Images/img/mentorship.png";
import GlobalCommunity from "@/assets/Images/img/global-community.png";

const OurFeatureSectionComponent = () => {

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
        { image: live, title: "Live Classes", subTitle: "Our live classes let children learn in real time from tutors, ask questions and get feedbacks." },
        { image: SelfLearning, title: "Self-Paced Learning", subTitle: "Children learn at their own pace, revisit lessons, and progress comfortably on our App." },
        { image: Gamification, title: "Gamification", subTitle: "We make learning feel like play through animation, fun challenges and rewards." },
        { image: AITraining, title: "AI-Powered", subTitle: "We leverage AI to customize learning to each child's strengths and interests." },
      
        { image: Mentorship, title: "Mentorship", subTitle: "We connect children with expert mentors for guidance, answers, and confidence-building." },
        { image: GlobalCommunity, title: "Collaboration", subTitle: "We foster collaboration and shared learning experiences through projects." }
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
                   What makes us different?
                </motion.h2>
                <motion.p
                variants={fadeUp}
                 className='text-base  md:w-[480px] mx-auto my-4'>
                   We are redefining how children learn tech skills.
                </motion.p>
                </motion.div>

            <div className="overflow-x-auto no-scrollbar">
                <div className="flex items-center justify-center space-x-8 min-w-max px-4">
                {data.map((item, key) => (
                    <motion.div
                        key={key}
                        className="bg-white p-6  rounded-lg shadow-lg flex-shrink-0 mt-6 mb-6"
                        style={{width: '300px'}}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: key * 0.3 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full" style={{height: '60px'}}>
                        <Image
                            src={item.image.src}
                            alt={item.title}
                            width={50}
                            height={50}
                            className=" feature_img" 
                        />
                        </div>
                        <h2 className="text-xl font-bold  mb-2">{item.title}</h2>
                        <p className="font-extralight text-base">
                            {item.subTitle}
                        </p>
                    </motion.div>
                ))}
                </div>
            </div>
        </div>
    )
}

export default OurFeatureSectionComponent;
