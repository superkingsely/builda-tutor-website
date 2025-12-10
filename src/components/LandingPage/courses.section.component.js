
import Image from "next/image";

// Images
import Courses from '@/assets/Images/course card.png';

const CourseSectionComponent = () => {

    return (
        <div className='bg-[#FFF0E5] py-11 px-4 lg:px-20'>
            <div className="text-center">
                <h2
                    className='text-2xl md:text-3xl font-extrabold'
                >Popular Courses</h2>
                <p className='text-base w-[340px] md:w-[480px] mx-auto mt-3'>
                    Explore diverse tech skills through our curated tracks designed for every young innovator
                </p>
            </div>

            <div className='grid grid-cols-12 md:grid-cols-6 mt-14 lg:mt-16 gap-5'>
                
                {[...Array(6)].map((_, index) => (
                    <Image key={ index } src={ Courses.src } width={496} height={500} alt="Course" className='col-span-6 md:col-span-2' />
                ))}
            </div>
        </div>
    )
}

export default CourseSectionComponent;
