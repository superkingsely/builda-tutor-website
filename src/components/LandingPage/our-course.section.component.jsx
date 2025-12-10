'use client'
import { useRef } from 'react';
import Image from "next/image";
import { easeInOut, motion } from "framer-motion";
import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';


import CourseImg1 from "@/assets/Images/img/car.png"
import CourseImg2 from "@/assets/Images/img/car-1.png"
import CourseImg3 from "@/assets/Images/img/car-2.png"

const videos = [
  {
    title: 'Design',
    description: 'Introduction to Design',
    thumbnail: CourseImg1, 
    videoId: 'DJ3WEj0HvhE',
  },
  {
    title: 'Coding',
    description: 'Introduction to Coding',
    thumbnail: CourseImg2,
    videoId: 'Fojuj6lecmA',
   
  },
  {
    title: 'Python',
    description: 'What is Python?',
    thumbnail: CourseImg1,
    videoId: 'kvk6sYfQ1Vk',
   
  },
  {
    title: 'Artificial Intelligence',
    description: 'Introduction to AI',
    thumbnail: CourseImg3,
    videoId: 'ABayodzaexc',
  },
  
  {
    title: 'Web Development',
    description: 'Intro to Web Development',
    thumbnail: CourseImg2,
    videoId: '5qzmPsIXxdA',
    
  },
  {
    title: 'Introduction to game development',
    description: 'Introduction to game development',
    thumbnail: CourseImg2,
    videoId: 'm-A3MBRvQt0',
    
  },
];

const OurCourseSectionComponent = () => {

  const [activeVideo, setActiveVideo] = useState(null);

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

    const scrollRef = useRef(null);

    const scroll = (direction) => {
      if (scrollRef.current) {
        const scrollAmount = 300;
        scrollRef.current.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth',
        });
      }
    };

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
                    See What Learning on Biuda Looks Like
                </motion.h2>
                <motion.p
                variants={fadeUp}
                 className='text-base  md:w-[480px] mx-auto my-4 mb-8'>
                   Watch a quick preview of our fun, interactive courses designed to make learning tech fun for children!
                </motion.p>
                </motion.div>

            <div 
             ref={scrollRef}
            className="overflow-x-auto no-scrollbar scroll-smooth">

       

<div className="flex flex-nowrap gap-6 p-6 min-w-max">
      {videos.map((video, index) => (
        <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden relative ">
          {activeVideo === index ? (
            <iframe
              className="w-full h-64"
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div
              className="relative"
              
            >
              <Image src={video.thumbnail} alt={video.title}   onClick={() => setActiveVideo(index)} className="cursor cursor-pointer w-full h-72 object-cover" />
              <div className="cursor cursor-pointer absolute bottom-0 left-0 right-0 bg-white p-4"  onClick={() => setActiveVideo(index)}>
                <h3 className="pry_color font-semibold text-sm lg:text-base">{video.title}</h3>
                <p className='text-xs lg:text-base'>{video.description}</p>
              </div>
              <div className="cursor-pointer absolute bottom-4 right-4 pry_bg rounded-full p-3"
              onClick={() => setActiveVideo(index)}
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6 4l10 6-10 6V4z" />
                </svg>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
               
            </div>
            <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => scroll('left')}
            className="pry_bg text-white p-2 rounded-md"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll('right')}
            className="pry_bg text-white p-2 rounded-md"
          >
            <FaChevronRight />
          </button>
        </div>
        </div>
    )
}

export default OurCourseSectionComponent;
