"use client";


import logo from "@/assets/images/logo.png";
import bgImage from "@/assets/images/auth-bg.png";
import sittingStuden from "@/assets/images/student.png";
import overlayBg from "@/assets/images/overlay-bg.png";
import logoWhite from "@/assets/images/logo-white.png";
import React, { useEffect, useState } from 'react';
import { Tabs, TabsList, TabsContent, TabsTrigger } from '../ui/tabs';
import { createSchema, useField } from '@/lib';
import { useRouter } from 'next/navigation';
import { CustomButton } from '../Reuseables/Button';
import { FormField, PasswordField } from '../Form';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useLogin } from "@/hooks/useAuth";



export const EmailSchema = createSchema((value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}, "Please enter a valid email address");

export const PasswordSchema = createSchema(
  (value) => value.length >= 4,
  "Password must be at least 4 characters"
);

const Login = () => {
  const loginMutation = useLogin();

  const router = useRouter();

  const { value: email, error: emailError, handleChange: handleEmailChange } = useField("", EmailSchema);
  const {
    value: password,
    error: passwordError,
    handleChange: handlePasswordChange,
  } = useField("", PasswordSchema);

  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {
    setIsDisabled(!email || !password || !!passwordError || !!emailError);
  }, [email, emailError, password, passwordError]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isDisabled || loginMutation.isPending) return;


    loginMutation.mutate({
      email,
      password,
    }, {
      onError: (error) => {
        console.error("Mutation error:", error);
      }
    });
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


      <div className="relative z-10 w-full mx-auto bg-gradient-to-b from-white/70 to-white/40 rounded-b-none rounded-t-4xl md:rounded-3xl shadow-lg h-full md:h-[90vh] lg:overflow-hidden overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] h-full">


          {/* Right Illustration */}
          <div className="hidden md:flex relative overflow-visible items-end justify-end h-full">
            <div className="absolute bottom-0 md:-right-28 lg:-right-60 z-30">
              <img
                src={sittingStuden.src}
                alt="Person with laptop"
                className="w-full md:max-w-[600px] lg:max-w-[900px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>



          {/* Left Login Section */}
          <div className="bg-white/95 backdrop-blur-sm rounded-l-3xl shadow-2xl p-4 md:p-4 flex flex-col justify-center h-full">
            <div>
              {/* Header */}
              <div className="flex flex-col lg:flex-row items-start">
                <div className="hidden lg:flex items-start">
                  <img
                    src={logo.src}
                    alt="logo"
                    className="w-24 h-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col text-center items-center justify-center mx-auto">
                  <h2 className="text-xl lg:text-2xl font-extrabold font-grotesk text-primary mb-2">
                    Welcome Back
                  </h2>
                  <p className="text-text-Bblack font-normal text-sm lg:text-base">
                    Login to your account
                  </p>
                </div>
              </div>

              {/* Tabs + Forms */}
              <div className="py-4 max-w-md mx-auto md:ps-[5%] lg:ps-[15%]">
                <Tabs defaultValue="email" className="w-full mx-auto">
                  <TabsList className="flex justify-center mx-auto gap-4 mb-6">
                    <TabsTrigger
                      value="email"
                      className="data-[state=active]:bg-black data-[state=active]:text-white px-6 py-4 rounded-lg border border-gray-300 transition-colors duration-200"
                    >
                      Email
                    </TabsTrigger>
                    <TabsTrigger
                      value="phone"
                      className="data-[state=active]:bg-black data-[state=active]:text-white 
                px-6 py-4 rounded-lg transition-colors duration-200 font-semibold text-base"
                    >
                      Phone Number
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="email">
                    <form onSubmit={handleLogin} className="w-full">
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

                        <div>

                          <PasswordField
                            PasswordText="Password"
                            placeholderText="Enter your password"
                            passwordError={passwordError}
                            handlePasswordChange={handlePasswordChange}
                          />


                          <Link href="/forgot-password"
                            className="hover:text-primary text-black font-semibold text-base -pt-4">
                            Forget password?
                          </Link>
                        </div>
                      </div>
                      <div className="text-center">
                        <CustomButton
                          type="submit"
                          continueText="Proceed"
                          isLoading={loginMutation.isPending}
                          isDisabled={isDisabled || loginMutation.isPending}
                        />
                      </div>

                    </form>
                  </TabsContent>

                  <TabsContent value="phone">
                    <form onSubmit={handleLogin} className="w-full">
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
                        />

                        <div>
                          <PasswordField
                            PasswordText="Password"
                            placeholderText="Enter your password"
                            passwordError={passwordError}
                            handlePasswordChange={handlePasswordChange}
                          />

                          <Link href="/forgot-password"
                            className="hover:text-primary text-black font-semibold text-base -pt-4">
                            Forget password
                          </Link>
                        </div>
                      </div>

                      <div className="text-center">

                        <CustomButton
                          type="submit"
                          continueText="Proceed"
                          isLoading={loginMutation.isPending}
                          isDisabled={isDisabled || loginMutation.isPending}
                        />
                      </div>

                    </form>
                  </TabsContent>
                </Tabs>



                {/* Proceed Button */}


                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white px-4 text-gray-500">Or continue with</span>
                  </div>
                </div>


                <div className="grid grid-cols-3 gap-3">
                  {/* Google */}
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 lg:h-11 rounded-full border-gray-200 bg-transparent hover:bg-[#4285F4]/10 text-[#4285F4]"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                  </Button>

                  {/* Apple */}
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 lg:h-11 rounded-full border-gray-200 hover:bg-gray-50 bg-transparent"
                  >
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                  </Button>

                  {/* Facebook */}
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 lg:h-11 rounded-full border-gray-200 bg-transparent hover:bg-[#1877F2]/10 text-[#1877F2]"
                  >
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Button>
                </div>




                <p className="text-center text-sm text-gray-600 pt-2">
                  Don't have an account?{" "}
                  <Link href="/auth/signup" className="font-medium text-orange-500 hover:text-orange-600">
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Login;
