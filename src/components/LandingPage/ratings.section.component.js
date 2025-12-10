// React Icons
import { IoStar } from "react-icons/io5";

const RatingsSectionComponent = () => {

    return (
        <div className='bg-white py-11 px-4 lg:px-20'>
            <div className="text-center mb-16">
                <h2
                    className='text-2xl md:text-3xl font-extrabold'
                >
                    What our students are saying about us
                </h2>
            </div>

            <div className="flex overflow-x-scroll" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>

                {[...Array(6)].map((_, index) => (
                    <div key={ index } className="shadow rounded-xl p-5 min-w-[320px] max-w-[320px] my-2 mr-10">
                        <div className="flex">
                            <IoStar className="mx- text-[#FFCE31]" />
                            <IoStar className="mx- text-[#FFCE31]" />
                            <IoStar className="mx- text-[#FFCE31]" />
                            <IoStar className="mx- text-[#FFCE31]" />
                            <IoStar className="mx- text-[#FFCE31]" />
                        </div>

                        <p className="text-base mt-5 mb-3">
                            Biuda has been a game-changer for me! I learned how to design my first app, 
                            and now my friends can&rsquo;t believe I built it myself. 
                            The live classes are super fun, and the instructors are amazing. 
                            I can&rsquo;t wait to try the AI track next!
                        </p>

                        <div className="border-t pt-5 flex justify-between">
                            <div className="flex">
                                <div className="bg-[#D9D9D9] w-[50px] h-[50px] rounded-full mr-2"></div>
                                <div>
                                    <h2 className="text-base font-semibold">Amina J</h2>
                                    <p className="text-sm">Mobile App Developer</p>
                                </div>
                            </div>
                            <p className="text-xs self-end mb-2">21/07/2025</p>
                        </div>
                    </div>
                ))}

            </div>

            <div className="text-center mb-6 md:mb-10 lg::mb-16 mt-14 lg:mt-24">
                <h2
                    className='text-2xl md:text-3xl font-extrabold'
                >
                    Our Partners
                </h2>
            </div>

            <div className="flex">
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
                <div className="bg-[#D9D9D9] w-[200px] h-[20px] md:h-[35px] lg:h-[70px] mx-2.5"></div>
            </div>

        </div>
    )
}

export default RatingsSectionComponent;
