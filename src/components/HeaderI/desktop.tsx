
import Image from "next/image";

// Navigations
import Link from "next/link";

// Pathname
import { usePathname } from "next/navigation";

// Images
import Logo from '@/assets/icons/Biuda.png';

interface Props {
    active: string
}

const DesktopHeaderComponent: React.FC<Props> = ({ active }) => {

    let element;

    const path = usePathname();

    const linkData = [
        { link: "/", txt: "Home" },
        { link: "/about", txt: "About Us" },
        { link: "/community", txt: "Community" },
        { link: "/mentor", txt: "Mentorship" },
        { link: "/careers", txt: "Careers" },
        { link: "/switch", txt: "Switch" },
    ]

    switch (active) {
        case "user":
            element = (
                <>
                    <div>
                        <ul className='inline'>

                            {linkData.map(
                                (item, index) => (
                                    <li
                                        key={index}
                                        className={`hover_orange_txt font-medium inline mx-4 cursor-pointer text-base ${item.link == path && "orange_txt"}`}
                                    >
                                        <Link href={item.link}>{item.txt}</Link>
                                    </li>
                                )
                            )}

                        </ul>
                    </div>
                    <div>
                        {/* <Link href="/auth/sign-in"
                            className='font-semibold text-[#FF6D00] mr-10'>
                            Sign In
                        </Link> */}
                        <Link
                        href="/login"
                        className="
                            rounded-xl 
                            py-3.5 px-4 
                            text-base font-semibold
                            bg-[#FF6D00] text-white border-2 border-white
                            hover:bg-white hover:text-[#FF6D00] hover:border-[#FF6D00]
                            transition-all duration-300
                        "
                        >
                        Register Now
                        </Link>



                        {/* <Link
                            href="/login"
                            className='
                            signup_btn rounded-xl py-3.5 px-4 text-white text-base bg-white font-semibold border-2 border-[#FF6D00]
                            hover_orange_txt hover:text-[#FF6D00] hover:bg-white hover:border-2 hover:border-[#FF6D00]
                        '
                        >
                            Register Now
                        </Link> */}

                    </div>
                </>
            )
            break;
        case "school":
            element = (
                // <button
                //     className='rounded-xl text-sm font-semibold text-white signup_btn py-2.5 px-4 md:px-8 md:py-3.5'
                // >Get Started</button>
                <a href='https://docs.google.com/forms/d/e/1FAIpQLScCwu-8CyBGY6LWWUeF6D4x0_abjnmTldvfRosEy_ndPkKYQQ/viewform?usp=header'>
                <button className='signup_btn rounded-xl py-4 text-base font-semibold px-16 text-white w-full sm:w-auto '>
                    Get Started
                </button>
                </a>
            )
    }

    return (
        <div className='flex justify-between lg:px-20 py-6 items-center'>
            <Link href="/">            <Image src={Logo.src} alt="Biuda's Logo" width={96} height={48} className='h-12 w-24' />
            </Link>

            {element}
        </div>
    )
}

export default DesktopHeaderComponent
