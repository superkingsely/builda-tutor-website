import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const words = ["Innovators!", "Entrepreneurs!", "Talents!"];

export const Typewriter = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[wordIndex];
    if (charIndex < currentWord.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + currentWord[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 100); // typing speed (ms)
      return () => clearTimeout(timeout);
    }

    // Wait before deleting/next word
    const switchTimeout = setTimeout(() => {
      setDisplayText("");
      setCharIndex(0);
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000); // change word every 5s

    return () => clearTimeout(switchTimeout);
  }, [charIndex, wordIndex]);

  return (
    <motion.span
      className="pry_color"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {displayText}
      <span className="animate-pulse">|</span>
    </motion.span>
  );
};
