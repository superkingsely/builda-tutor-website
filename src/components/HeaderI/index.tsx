"use client";

import React, { useState, useEffect } from 'react';

// Images
// import Icon from '@/assets/Icons/Biuda.png';

// Pathname
import { usePathname } from "next/navigation";

// Responsive designs
import DesktopHeaderComponent from './desktop';
import MobileHeaderComponent from './mobile';

// Other Information
import InfoHeaderComponent from './info-header.component';

const HeaderComponent = () => {

    const path = usePathname();

    const hide = ["/personality/quiz", "/personality/quiz", "/auth/sign-in", "/auth/sign-up", "/auth/complete-profile", "/auth/forget-password", "/auth/reset-password", "/auth/otp"];
    const show = [ "/", "/school" ];

    const [activeState, setActiveState] = useState("user");

    const hideHeader = hide.includes(path);

    const showInfo = show.includes(path);

    useEffect( () => {
        switch(path) {
            case "/":
                setActiveState("user");
                break;
            case "/school": 
                setActiveState("school");
                break;
            default:
                setActiveState("user");
                break;
        }
    }, [path] )

    console.log(path == "/personality");

    return (
        <>
            {
                !hideHeader &&
                <div className='sticky top-0 z-50'>
                    { showInfo && <InfoHeaderComponent active={ activeState } /> }
                    <div 
                        className={`
                            ${ 
                                path == "/personality" || path == "/personality/result" ? 
                                    "offwhite_bg border-b-2 shadow" 
                                : 
                                    "intro_bg" 
                            } 
                            bg-[${ showInfo ? "#F9EBE1" : "#F8F9FA" }] sm:block lg:hidden`
                        }
                    >
                        <MobileHeaderComponent active={ activeState } />
                    </div>
                    <div 
                        className={`
                            ${ 
                                path == "/personality" || path == "/personality/result" ? 
                                    "offwhite_bg border-b-2 shadow" 
                                : 
                                    "intro_bg" 
                            } 
                            bg-[${ showInfo ? "#F9EBE1" : "#F8F9FA" }] hidden lg:block`
                        }
                    >
                        <DesktopHeaderComponent active={ activeState } />
                    </div>
                </div>
            }
        </>
    )
}

export default HeaderComponent
