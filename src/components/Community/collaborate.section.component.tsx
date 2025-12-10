"use client";

// Framer
import { motion } from "framer-motion";
import { easeInOut } from "framer-motion";

// Next Js Image
import Image from 'next/image';

// Images
import Image1 from '@/assets/Images/img/image (1).png';
import Image2 from "@/assets/Images/img/image (2).png";

const parentVariant = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };
  
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeInOut
      },
    },
  };
  
  const slideLeft = {
    hidden: { opacity: 0, x: 50 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };
  
  const slideRight = {
    hidden: { opacity: 0, x: -50 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };
  

const CollaborateSectionComponent = () => {

    return (
        <motion.div
            className="offwhite_bg py-20 px-6 lg:px-24"
            variants={parentVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
        >
            <motion.h1
                className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center title_txt mx-auto"
                variants={fadeUpVariant}
            >
                Building Bridges of Collaboration and Creativity
            </motion.h1>

            <motion.p
                className="text-sm lg:text-base sub_txt md:w-[480px] mx-auto mt-3 text-center"
                variants={fadeUpVariant}
            >
                Your children can engage in dynamic discussions, showcase their talent, and collaborate on exciting challenges that bring tech ideas to life.
            </motion.p>

            {/* Section 1 */}
            <motion.div
                className="md:flex items-center justify-center mt-20"
                variants={parentVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.div variants={slideRight}>
                    <Image src={Image1.src} alt="No Image found" width={568} height={420} />
                </motion.div>
                <motion.div
                    className="mt-8 md:mt-0 md:w-6/12 md:ml-10"
                    variants={slideLeft}
                >
                    <h2 className="text-xl font-extrabold">Discussion Boards</h2>
                    <p className="md:text-sm lg:text-base mt-3.5 lg:mt-10">
                        We foster collaboration and creativity by offering spaces for coding challenges, 
                        design feedback, and AI innovations, where students and mentors engage in solving problems, 
                        refining concepts, and exploring cutting-edge ideas together.
                    </p>
                </motion.div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                className="md:flex md:flex-row-reverse justify-center items-center mt-20"
                variants={parentVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.div variants={slideLeft}>
                    <Image src={Image2.src} alt="No Image found" width={568} height={420} />
                </motion.div>
                <motion.div
                    className="mt-8 md:mt-0 md:w-6/12 md:mr-10"
                    variants={slideRight}
                >
                    <h2 className="text-xl font-extrabold">Showcase Projects Section</h2>
                    <p className="md:text-sm lg:text-base mt-3.5 md:mt-3 lg:mt-10">
                        Students can receive feedback on their projects from both peers and mentors, 
                        fostering a collaborative learning environment. 
                        Projects can be showcased based on specific criteria such as creativity, 
                        technical skill, and problem-solving approach, 
                        providing recognition and motivation for learners.
                    </p>
                </motion.div>
            </motion.div>
        </motion.div>
    )
}

export default CollaborateSectionComponent;
