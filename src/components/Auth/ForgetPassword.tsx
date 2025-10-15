"use client";

import Image from "next/image";
import logo from "@/assets/images/logo.png";
import bgImage from "@/assets/images/auth-bg.png";
import securityImg from "@/assets/images/security.png"
import overlayBg from "@/assets/images/overlay-bg.png";
import logoWhite from "@/assets/images/logo-white.png";
import React, { useEffect, useState } from 'react';
import { useField } from '@/lib';
import { useRouter } from 'next/navigation';
import { CustomButton } from '../Reuseables/Button';
import { FormField } from '../Form';
import Link from 'next/link';
import { EmailSchema } from './Login';



const ForgetPassword = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { value: email, error: emailError, handleChange: handleEmailChange } = useField("", EmailSchema);


  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {

    setIsDisabled(!email || !!emailError);
  }, [email, emailError]);



  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // login logic here
  };

  return (
    <div className="h-screen relative flex flex-col items-center justify-center pt-20 lg:p-0 lg:px-32">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage.src})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* Orange Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${overlayBg.src})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />
      <div className="hidden lg:flex items-start">
        <Image
          src={logo.src}
          alt="logo"
          width={120}
          height={120}
          className="w-24 h-auto object-contain"
          loading="lazy"
        />
      </div>


      {/* mobile logo */}
      <div className="md:hidden absolute top-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center space-y-4">
        <Link href="/">
          <img
            src={logoWhite.src}
            alt="logo"
            className="w-24 h-auto object-contain drop-shadow-lg"
            loading="lazy"
          />
        </Link>
      </div>


      <div className="relative z-10 w-full mx-auto bg-white md:bg-gradient-to-b md:from-white/70 md:to-white/40 rounded-b-none rounded-t-4xl md:rounded-3xl shadow-lg h-full md:h-[90vh] lg:overflow-hidden overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] h-full">

          <div className="pt-6 flex flex-col md:hidden text-center items-center justify-center mx-auto space-y-1">
            <h2 className="text-xl lg:text-2xl font-extrabold font-grotesk text-primary">
              Forget Password
            </h2>
            <p className="text-text-Bblack font-normal text-sm lg:text-base">
              Enter your email to reset password
            </p>
          </div>

          <div className="flex flex-col md:flex-row relative overflow-visible items-center justify-center md:items-end md:justify-end h-full">
            <div className="relative md:absolute md:bottom-0 right-0 md:-right-10 lg:-right-28 z-30">
              <img
                src={securityImg.src}
                alt="Person with laptop"
                className="w-full max-w-[250px] md:max-w-[600px] lg:max-w-[900px] object-contain drop-shadow-2xl mx-auto"
              />
            </div>
          </div>


          <div className="bg-white md:backdrop-blur-sm rounded-none md:rounded-l-3xl shadow-2xl p-4 md:pt-4 md:p-0 md:px-4 flex flex-col h-full">



            {/* Header logo stays at the top */}
            <div className="hidden lg:flex items-start p-4">
              <Image
                src={logo.src}
                alt="logo"
                width={120}
                height={120}
                className="w-24 h-auto object-contain"
                loading="lazy"
              />
            </div>

            {/* Centered form below */}
            <div className="flex flex-col flex-1 justify-center">
              <div className="md:py-4 w-full md:max-w-md mx-auto flex flex-col justify-center -pt-8 md:pt-0">
                <div className="hidden md:flex flex-col text-center items-center justify-center mx-auto space-y-1">
                  <h2 className="text-xl lg:text-2xl font-extrabold font-grotesk text-primary">
                    Forget Password
                  </h2>
                  <p className="text-text-Bblack font-normal text-sm lg:text-base">
                    Enter your email to reset password
                  </p>
                </div>

                <form onSubmit={handleLogin} className="w-full ">
                  <div className="grid w-full items-start gap-4 py-4">
                    <FormField
                      label="Email address"
                      id="email"
                      type="email"
                      htmlFor="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={handleEmailChange}
                      isInvalid={!!emailError}
                      errorMessage={emailError}
                      reqValue="*"
                    />
                  </div>
                </form>

                {/* Proceed Button */}
                <div className="text-center">
                  <CustomButton
                    continueText="Proceed"
                    isLoading={isSubmitting}
                    isDisabled={isDisabled}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ForgetPassword;
