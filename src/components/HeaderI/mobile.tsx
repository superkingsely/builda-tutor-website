"use client";

import React, { useState } from 'react';

import Image from "next/image";

// Navigations
import Link from "next/link";

// Images
import Logo from '@/assets/icons/Biuda.png';

// React Icons
// import { RiMenu2Line } from "react-icons/ri";
import { MdOutlineCancel } from "react-icons/md";
import { Menu } from "lucide-react"

interface Props {
    active: string
}

const MobileHeaderComponent: React.FC<Props> = ({ active }) => {

    const [display, setDisplay] = useState(false);

    let element;

    switch(active) {
        case "user": 
            element = <Menu className='text-3xl pry_color' onClick={ () => setDisplay(!display) } size={40} />
            break;
        case "school":
            element = (
                <button 
                    className='rounded-xl text-sm font-semibold text-white signup_btn py-2.5 px-4 md:px-8 md:py-3'
                >Get Started</button>
            )
    }

    return (
        <div>
            <div className='flex justify-between px-5 py-3.5'>
            <Link href="/">               
                <Image src={ Logo.src } alt="Biuda&rsquo;s Logo" width={80} height={40} className='h-10 w-20' />
            </Link>

                { element }
            </div>

            {
                display &&
                <div 
                    className={`
                        bg-white py-4 px-8 top-0 left-0 right-0 bottom-0 w-full h-screen absolute
                        transition-transform duration-1000 delay-75 ease-in-out translate-y-full hover:translate-y-0
                    `}
                >

                    <div className='flex justify-between pt-8 pb-5 mb-4 border-b'>
                        <Link href="/" onClick={ () => setDisplay(false) }>               
                            <Image src={ Logo.src } alt="Biuda&rsquo;s Logo" width={80} height={40} className='h-10 w-20' />
                        </Link>

                        <MdOutlineCancel 
                            onClick={ () => setDisplay(false) } 
                            className='text-3xl'
                        />
                    </div>

                    <ul>
                        <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/" onClick={ () => setDisplay(false) } >Home</Link>
                        </li>
                           <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/about" onClick={ () => setDisplay(false) } >About Us</Link>
                        </li>
                     
                        <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/mentor" onClick={ () => setDisplay(false) } >Mentorship</Link>
                        </li>
                        <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/community" onClick={ () => setDisplay(false) } >Community</Link>
                        </li>
                        <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/careers" onClick={ () => setDisplay(false) } >Careers</Link>
                        </li>
                         <li className='text-black font-semibold text-base px-4 py-2.5 cursor-pointer'>
                            <Link href="/switch" onClick={ () => setDisplay(false) } >Switch</Link>
                        </li>
                        {/* <Link href="/auth/sign-in" className='pry_color font-semibold text-base px-4 py-2.5 cursor-pointer' onClick={ () => setDisplay(false) } >
                            Sign In
                        </Link> */}
                        <Link className='pry_color font-semibold text-base px-4 py-2.5 cursor-pointer bg-white bg-white font-semibold border-2 border-[#FF6D00]
                            hover_orange_txt hover:bg-white hover:border-2 hover:border-[#FF6D00]' href="/#enrol"  onClick={ () => setDisplay(false) } >
                            Register Now
                        </Link>
                    </ul>
                </div>
            }
        </div>
    )
}

export default MobileHeaderComponent;
