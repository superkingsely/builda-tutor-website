"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Images
import Logo from "@/assets/icons/Biuda.png";
// import AppleStore from "@/assets/Images/Apple Store.png";
// import GoogleStore from "@/assets/Images/Google Store.png";

// React Icons
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagramSquare, FaFacebookSquare, FaTiktok, FaLinkedin, FaYoutube } from "react-icons/fa";

const FooterComponent = () => {
  const [date, setDate] = useState<string>("");
  const path = usePathname();

  const hide = ["/personality/quiz", "/personality/quiz", "/auth/sign-in", "/auth/sign-up", "/auth/complete-profile", "/auth/forget-password", "/auth/reset-password", "/auth/otp"];

  const hideFooter = hide.includes(path);

  const linkData = [
    { link: "/", txt: "Home" },
    { link: "/courses", txt: "Courses" },
    { link: "/mentor", txt: "Mentorship" },
    { link: "/community", txt: "Community" },
    { link: "/about", txt: "About Us" },
  ];

  const openSocials = (url: string) => {
    window.open(url, '_blank');
  }

  useEffect(() => {
    setDate(new Date().getUTCFullYear().toString());
  }, []);

  return (
    <>
      {!hideFooter && (
        <div className="offwhite_bg px-6 md:px-6 lg:px-20 pt-16 pb-6">
          {/* Logo and Navigation */}
          <div className="flex flex-row justify-between text-left">
            <Image src={Logo.src} alt="Biuda Logo" width={96} height={48} className="h-12 w-24" />

            <ul className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-start gap-3 md:gap-6 lg:gap-8">
              {linkData.map((item, index) => (
                <li key={index} className={`text-base cursor-pointer hover_orange_txt ${item.link === path && "orange_txt"}`}>
                  <Link href={item.link}>{item.txt}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About and Social Links */}
          <div className="flex flex-row justify-between mt-10 md:gap-6 gap-0 text-left">
            <div className="md:w-6/12 lg:w-4/12">
              <h5 className="text-lg font-extrabold">Tech them young</h5>
         
            </div>

            <div className="flex flex-col md:items-start pl-6">
              {/* Social Icons */}
              <div className="flex  justify-end md:gap-4 gap-1 mt-4 w-full">
                <FaInstagramSquare 
                  className="md:text-3xl text-2xl hover:icon_instagram cursor-pointer" 
                  onClick={ () => openSocials("https://www.instagram.com/biudahq?igsh=bXp2azRtaGtpeGV4&utm_source=qr") }
                />
                <FaLinkedin className="md:text-3xl text-2xl icon_linkedin cursor-pointer" 
                  onClick={ () => openSocials("https://www.linkedin.com/company/biudahq/") }/>
                  <FaYoutube className="md:text-3xl text-2xl hover:icon_youtube cursor-pointer" 
                  onClick={ () => openSocials("https://www.youtube.com/@Biuda") }/>

                <FaXTwitter 
                  className="md:text-3xl text-2xl text-black cursor-pointer" 
                  onClick={ () => openSocials("https://x.com/biudahq?s=21") }
                />

                <FaFacebookSquare 
                  className="md:text-3xl text-2xl hover:icon_facebook cursor-pointer" 
                  onClick={ () => openSocials("https://www.facebook.com/share/1AeQ1zKQbh/?mibextid=wwXIfr") }
                />

                <FaTiktok 
                  className="md:text-3xl text-2xl text-black cursor-pointer" 
                  onClick={ () => openSocials("https://www.tiktok.com/@biudahq?_t=ZM-8vMZrB3dpn3&_r=1") }
                />
              </div>

              {/* App Store Buttons */}
              {/* <div className="flex justify-center md:justify-start gap-4 mt-6">
                <Image src={AppleStore.src} alt="App Store" width={120} height={40} className="h-8 w-24 md:h-10 md:w-32 cursor-pointer" />
                <Image src={GoogleStore.src} alt="Google Play Store" width={120} height={40} className="h-8 w-24  md:h-10 md:w-32 cursor-pointer" />
              </div> */}
            </div>
          </div>

          {/* Footer Bottom Section */}
          <div className="mt-8 border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-base font-semibold">
              Copyright © {date}. Biuda Tech Solutions Limited. All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-base font-semibold">Privacy Policy</Link>
              <Link href="/terms" className="text-base font-semibold">Terms & Condition</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FooterComponent;
