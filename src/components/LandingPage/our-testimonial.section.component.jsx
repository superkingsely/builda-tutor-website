'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const videos = [
    {
    title: 'Game project',
    description: 'Muna',
    videoId: 'U0hxStEdZak',
  },
    {
    title: 'Web project',
    description: 'Jason',
    videoId: 'TUCn41HAKpQ',
  },
  {
    title: 'Python project',
    description: 'Isabelle',
    videoId: 'rH1XMjnWecM',
  },
  
    {
    title: 'Python project',
    description: 'Bryan',
    videoId: '7W5hQilCIx0',
  },
  {
    title: 'Python project',
    description: 'Robert',
    videoId: '2qimU0vu8gI',
  },
  {
    title: 'Game project',
    description: 'Chimmy',
    videoId: 'LZA8mL1M63A',
  },
  {
    title: 'Game project',
    description: 'Chimamanda',
    videoId: 'QDRN4E7NggQ',
  },
  {
    title: 'Game Project',
    description: 'Kamdi',
    videoId: 'eyjxDoeEOP8',
  },
];

const OurTestimonialSectionComponent = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollRef = useRef(null);

  const bannerContainer = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.3 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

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
    <div className="offwhite_bg py-11 px-4 md:px-6 lg:px-20">
      <motion.div
        variants={bannerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.4 }}
        className="text-center"
      >
        <motion.h2
          variants={fadeUp}
          className="text-2xl lg:mt-14 md:text-3xl font-extrabold"
        >
          Students' Project Showcase
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-base md:w-[480px] mx-auto my-4 mb-8"
        >
          Don't just take our words for it, watch our students present their projects instead!
        </motion.p>
      </motion.div>

      <div ref={scrollRef} className="overflow-x-auto no-scrollbar scroll-smooth">
        <div className="flex flex-nowrap gap-6 p-6 min-w-max">
          {videos.map((video, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden relative"
            >
              {activeVideo === index ? (
                <iframe
                  className="w-full h-64"
                  src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="relative cursor-pointer">
                  <img
                    src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                    alt={video.title}
                    onClick={() => setActiveVideo(index)}
                    className="w-full h-72 object-cover"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-white p-4"
                    onClick={() => setActiveVideo(index)}
                  >
                    <h3 className="pry_color font-semibold text-sm lg:text-base">
                      {video.title}
                    </h3>
                    <p className="text-xs lg:text-base">{video.description}</p>
                  </div>
                  <div
                    className="absolute bottom-4 right-4 pry_bg rounded-full p-3"
                    onClick={() => setActiveVideo(index)}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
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
  );
};

export default OurTestimonialSectionComponent;
