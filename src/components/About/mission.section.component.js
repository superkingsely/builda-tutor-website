"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Picture from "@/assets/Images/img/picture.png";

const MissionSectionComponent = () => {


    
    return (
        <div className="offwhite_bg md:flex px-4 lg:px-20 py-10">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="md:w-9/12 lg:w-7/12 md:pt-24 mb-8 lg:mb-2"
            >
                <h1 className="font-extrabold text-4xl mb-5">
                    Our Mission: Empowering Young<br />
                    Minds for the Future.
                </h1>
                <p className="text-base lg:w-9/12">
                  
                    Our programs are designed to inspire, educate, 
                    and equip children and teens with the skills they need to thrive in a digital world.
                </p>

                <button className="signup_btn mt-5 text-base font-semibold text-white py-3.5 px-6 rounded-xl">
                    Learn more about us
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6}}
                viewport={{ once: true, amount: 0.3  }}
                className="md:mt-20 lg:mt-0 md:ml-3 lg:mt-0"
            >
                <Image src={Picture.src} alt="Picture to display" width={690.26} height={565} />
            </motion.div>
        </div>
    )
}

export default MissionSectionComponent;
