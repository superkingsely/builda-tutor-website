'use client'

import { useState, useRef } from "react";

// Framer Motion
import { easeInOut, motion, useInView } from 'framer-motion';

// import youtube from '../../assets/Images/youtube.png'

const IntroVideoSectionComponent = () => {
  const [playing, setPlaying] = useState(false);

  const ref = useRef();
  const isInView = useInView(ref, { once: false });

  return (

 <motion.div 
      className="offwhite_bg flex justify-center items-center px-4 pt-16 pb-16"
      ref={ref}
      initial={{ opacity: 0, y: 100 }} 
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeInOut }}
    >
      <div className="w-full max-w-2xl">

        <iframe 
          width="100%" 
          src="https://www.youtube.com/embed/Fojuj6lecmA?si=S26x8B6OWBYu-SuN" 
          title="YouTube video player" 
          frameorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          className="rounded-lg demo_video"
          // referrerpolicy="strict-origin-when-cross-origin" 
          // allowfullscreen
        ></iframe>
       
        {!playing && (
          <button
            className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg"
            onClick={() => setPlaying(true)}
          >
            {/* <img src="" alt="Play" className="w-20 h-20" /> */}
          </button>
        )}
      </div> 
    </motion.div>
  );
}
export default IntroVideoSectionComponent;
