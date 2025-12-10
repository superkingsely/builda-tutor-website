"use client"
import { motion } from "framer-motion";
import Image from "next/image";
import About from "@/assets/Images/img/About.png";

const AboutIntroSectionComponent = () => {
    return (
        <div className="offwhite_bg">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <Image src={About.src} alt="About Biuda Info" width={1728} height={742} />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <h1 className="text-2xl font-extrabold text-center mt-24 mb-12">
                    <span className="pry_color">Biuda</span> is committed to <span className="pry_color">empowering</span> children and teenagers to become Tomorrow&apos;s<br />
                    Innovators by grooming them into <span className="pry_color">exceptional tech talent.</span>
                </h1>
                <p className="text-base text-center w-11/12 lg:w-9/12 mx-auto font-semibold pb-10">
                   We are building a learning playground.
                </p>
            </motion.div>
        </div>
    )
}

export default AboutIntroSectionComponent;
