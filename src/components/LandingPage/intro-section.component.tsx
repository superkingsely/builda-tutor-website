"use client";

import React, { useState } from 'react';

// Framer Motion
import { easeInOut, motion } from 'framer-motion';

// Navigation
import { usePathname, useRouter } from "next/navigation";

import Image from "next/image";
// import expertIcon from "@/assets/Images/expert.png"
// import futureIcon from "@/assets/Images/future.png"
// import personalizedIcon from "@/assets/Images/personalized.png"

// Images
import Intro from "@/assets/Images/img/intro.png";
import SchoolIntro from '@/assets/Images/img/school_intro.png';

// Components
// import IntroMessageComponent from './intro-message.component';
// import OurFeatureSectionComponent from './our-feature.section.component';
// import PartnersSectionComponent from "./partners.section.component";
import { Typewriter } from './typewriting.component';
// import { Link } from 'lucide-react';
// import Link from 'next/link';

interface Props {
    screen: string
}

const IntroSectionComponent: React.FC<Props> = ({ screen }) => {

    const router = useRouter();
    const path = usePathname();

    const [section, setSection] = useState(path);

    let header;
    let subTitle;
    let image;

    const activeSectionStyle = "py-1 px-4 font-medium rounded-3xl active_switch_btn border-2 border-white text-white";
    const sectionStyle = "py-1 px-4 font-medium text-white"

    switch(screen) {
        case "user":
            header = (
                <h1 className={`text-2xl text-center md:text-left md:text-3xl lg:text-6xl font-extrabold max-w-md`}>Future
                   
                    <span> Tech </span> <br />
                    {/* <span className="pry_color">Innovators!</span> */}
                    <Typewriter /> <br />
                    are
                    <span className="pry_color !important"> built</span>  here.<br/>
                </h1>
            );
            subTitle = (
                <>
                <div className='w-full flex md:block justify-center'>
                    <p className="mt-2 text-center md:text-left md:mt-6 mb-2 md:mb-10 w-80 md:w-96 font-light md:font-medium text-xm md:text-sm subtitle_color">
                We make learning tech skills fun for children.
                    </p>
                </div>
                    <div className="text-center md:text-left">
                    {/* <Link href='https://forms.gle/9jeLM6vcr5D5cKHSA'>
                        <button 
                            className="signup_btn rounded-xl py-4 text-base font-semibold px-16 text-white w-"
                            // onClick={ () => router.push('/auth/sign-up') }
                        >
                            Join For Free! 
                        </button>
                        </Link>*/}
                                     <button 
                            className="signup_btn rounded-xl py-4 text-base font-semibold px-16 text-white w-"
                            onClick={ () => window.open("https://wa.link/t87ye4")}
                          
                        >
                             Register Now! 

                
                        </button>
                        
                        
                    </div>
                </>
                
            );
            image = Intro.src
            break;
        case "school":
            header = (
                <h1 className={`text-2xl text-center md:text-left md:text-3xl lg:text-6xl font-extrabold`}>
                    Bring <span className="orange_txt">Future-Ready</span><br/>
                    <span className="orange_txt">Tech Education</span> <span>to</span><br/>
                    Your <span className="orange_txt">Classroom</span>
                </h1>
            );
            subTitle = (
                <>
                    <div className='w-full flex md:block justify-center'>
                    <p className="mt-2 text-center md:text-left md:mt-6 mb-2 md:mb-10 w-80 md:w-96 font-light md:font-medium text-xm md:text-sm subtitle_color ">
                        
                        We empower schools to inspire innovation and prepare students for a tech-driven future.
                    
                    </p>
                    </div>

                    <button className='signup_btn rounded-xl py-4 text-base font-semibold px-16 text-white w-full sm:w-auto ' onClick={ () => window.open("https://wa.link/f4rq1v")}>
                        Register Now
                    </button>
                
                </>
            );
            image = SchoolIntro.src
            break;
        default:
            header = (<>Header</>);
            subTitle = (<>Sub-title</>);
            break;
    }

    const selectSection = (pathName: string) => {
        if(path !== pathName) {
            setSection(pathName);
            router.push(pathName);
        }
    }

    return (
        <div className="intro_bg">
            <motion.div 
                // initial={{ opacity: 0 }}
                // whileInView={{ opacity: 1 }}
                className="px-4 md:px-6 md:flex lg:px-20"
            >
                <motion.div 
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: easeInOut }}
                    className="flex-1 pt-16 pb-14 lg:pb-20"
                >
                    <div className='md:text-left text-center'>
                    <div className="inline-flex px-1.5 py-1 mb-8 switch_btn rounded-3xl border-2 border-white">
                        <button 
                            className={ section == "/" ? activeSectionStyle : sectionStyle }
                            onClick={ () => selectSection("/") }
                        >
                            Parent/Student
                        </button>
                        <button 
                            className={ section != "/" ? activeSectionStyle : sectionStyle }
                            onClick={ () => selectSection("/school") }
                        >
                            Biuda Schools
                        </button>
                    </div>

                    { header }

                    { subTitle }
                    </div>
                </motion.div>
                <motion.div 
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="md:block"
                >
                    <Image 
                        src={ image ?? "" } 
                        alt="Biuda&rsquo;s Logo" 
                        width={596} 
                        height={624} 
                        className="mt-0 md:mt-16 lg:mt-1"
                        // style={{ height: 624, width: 596, marginTop: "-14px", marginBottom: "12px" } } 
                    />
                </motion.div>
            </motion.div>

            {
    screen !== "school" &&
    // <motion.div 
    //     variants={{
    //         hidden: { opacity: 0 },
    //         show: {
    //             opacity: 1,
    //             transition: {
    //             staggerChildren: 0.2,
    //             },
    //         },
    //     }}
    //     initial="hidden"
    //     animate="show"
    //     whileInView="show"
    //     viewport={{ once: true, amount: 0.3 }} 
    //     className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1 md:gap-6 max-w-6xl mx-auto"
    // >
    //     <IntroMessageComponent 
    //         bg="#FFD7B3" 
    //         title="Personalized Learning" 
    //         description="Tailored lessons designed to match your child’s unique learning style."
    //         icon={personalizedIcon} 
    //     />
    //     <IntroMessageComponent 
    //         bg="#DBBAFF" 
    //         title="Expert Mentors" 
    //         description="70+ experienced mentors and resources to guide their journey effectively." 
    //         icon={expertIcon} 
    //     />
    //     <div className="col-span-2 flex justify-center items-center md:col-span-1 custom_intro ml-30">
            
    //     <IntroMessageComponent 
    //         bg="#BAF0DC" 
    //         title="Future-Ready Skills" 
    //         description="Equip your child with essential tools for tomorrow’s career success." 
    //         icon={futureIcon}
        
    //     />
    // </div>
    // </motion.div>
    <div>
        {/* <OurFeatureSectionComponent />
        <PartnersSectionComponent />  */}
    </div>
}
    
        </div>
    )
}

export default IntroSectionComponent;
