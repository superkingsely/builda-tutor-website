"use client"
import { motion } from "framer-motion";

const ChooseUsSectionComponent = () => {

    const data = [
        { title: "Hands-On, Real-World Learning", subtitle: "We believe that the best way to learn is by doing. That's why our programs focus on hands-on, project-based learning that mirrors real-world scenarios. Whether students are building their first app, designing a robot, or brainstorming solutions to global challenges, our curriculum is designed to be both engaging and practical. This approach not only enhances understanding but also builds the confidence students need to take on challenges beyond the classroom.", bg: "#333333", text: "#FFFFFF" },
        { title: "A Proven Track Record of Impact", subtitle: "Since our inception, Biuda has empowered over 10,000 young learners worldwide with skills that go beyond the classroom. From coding workshops to robotics labs, our programs have consistently equipped children and teens with the tools to navigate and excel in the digital age. Each student we reach represents a story of transformation, where curiosity meets opportunity, and potential turns into tangible success.", bg: "#FFD700", text: "#333333" },
        { title: "A Team of Passionate Experts", subtitle: "Behind every Biuda program is a dedicated team of educators, technologists, and mentors who share a singular vision: to nurture and inspire the next generation of innovators. Our team combines years of experience with a deep understanding of emerging technologies and educational strategies. But more than their expertise, it's their passion for making a difference that resonates with every student they teach.", bg: "#FF6D00", text: "#FFFFFF" }
    ];

    return (
        <div className="offwhite_bg px-4 lg:px-20">
            <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <h2 className='text-2xl pt-8 lg:pt-14 md:text-3xl font-extrabold'>Why choose us</h2>
                <p className='text-base txt_w mx-auto mt-3'>
                    We make learning tech fun and flexible for kids. It&rsquo;s not just about learning, it&rsquo;s getting children interested in learning.
                </p>
            </motion.div>
            <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, }} >
            <div className="grid grid-cols-12 pt-10 gap-3 pb-7 lg:pb-2">
                {data.map((item, key) => (
                    <motion.div
                        key={key}
                        className="col-span-12 md:col-span-4 lg:col-span-4 p-5 rounded-xl text-center"
                        style={{ background: item.bg, color: item.text }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 * key, duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h1 className="font-extrabold text-2xl mb-4">{item.title}</h1>
                        <p className="text-sm font-light">{item.subtitle}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
        </div>
    );
};

export default ChooseUsSectionComponent;
