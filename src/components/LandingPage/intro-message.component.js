import Image from "next/image";

// Framer Motion
import { motion } from "framer-motion";

const IntroMessageComponent = ({ bg, title, description, icon}) => {
    return (
        <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, }}
            className={`my-4 lg:my-0 px-auto flex md:py-12 md:px-6 py-6 px-3 rounded-xl lg:w-[360px] mx-4`} 
            style={{ background: bg }}
        >
            {/* <div 
                className="bg-white mr-3 w-[40px] h-[30px] md:w-[40px] md:h-[40px] lg:w-[80px] lg:h-[45px]" 
                style={{ borderRadius: "50%" }}
            >
            </div> */}
            <div className="flex items-start gap-1">
                <div className="flex flex-col">
                <Image src={icon} alt="icon" width={50} height={50} className="mr-2 md:mr-2"  />
                 <div>
                    
                 </div>
                </div>
                <div>
                <p className="text-xs md:text-lg font-extrabold">{title}</p>
                <p className="text-xs md:text-sm mt-1.5 font-light">{description}</p>
                </div>
            </div>
        </motion.div>
    );
}

export default IntroMessageComponent;