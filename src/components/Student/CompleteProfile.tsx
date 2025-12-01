"use client";

import Image from "next/image";
import logo from "@/assets/images/logo.png";
import bgImage from "@/assets/images/auth-bg.png";
import standingStudent from "@/assets/images/standing-person.png";
import overlayBg from "@/assets/images/overlay-bg.png";
import logoWhite from "@/assets/images/logo-white.png";
import React, { useEffect, useState } from 'react';
import { createSchema, useField } from '@/lib';
import { CustomButton } from '../Reuseables/Button';
import { FormField } from '../Form';
import Link from 'next/link';
import { PhoneSchema } from '../Auth/Signup';
import { ProfilePhotoUpload } from '../Reuseables/ProfilePhotoUpload';
import { CompleteProfileData, useCompleteProfile } from '@/hooks/useAuth';



function formatPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/\D/g, "");

  if (cleaned.startsWith("0")) {
    return `+234${cleaned.slice(1)}`;
  }

  if (cleaned.startsWith("234")) {
    return `+${cleaned}`;
  }

  if (!cleaned.startsWith("+")) {
    return `+${cleaned}`;
  }

  return cleaned;
}


export const NameSchema = createSchema(
  (value: string) =>
    /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(value.trim()),
  "Please enter a valid full name (letters and spaces only)"
);

export const AgeSchema = createSchema(
  (value) => /^[0-9]{1,3}$/.test(value) && parseInt(value) > 0 && parseInt(value) < 150,
  "Age must be a valid number"
);

const CompleteProfile = () => {
  const completeProfileMutation = useCompleteProfile();
  const [profileImage, setProfileImage] = useState<File | null>(null);

  const { value: phone, error: phoneError, handleChange: handlePhoneChange } = useField("", PhoneSchema);
  const { value: studentName, error: studentNameError, handleChange: handleStudentNameChange } = useField("", NameSchema);

  const { value: username, error: userNameError, handleChange: handleUserNameChange } = useField("", NameSchema);
  const { value: guardianName, error: guardianNameError, handleChange: handleGuardianNameChange } = useField("", NameSchema);
  const { value: guardianPhone, error: guardianPhoneError, handleChange: handleGuardianPhoneChange } = useField("", PhoneSchema);
  const { value: age, error: ageError, handleChange: handleAgeChange } = useField("", AgeSchema);

  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {
    setIsDisabled(
      !studentName ||
      !guardianName ||
      !phone ||
      !username ||
      !guardianPhone ||
      // !age ||
      !!userNameError ||
      !!studentNameError ||
      !!guardianNameError ||
      !!phoneError ||
      !!guardianPhoneError

      // !!ageError
    );
  }, [username, userNameError, studentName, guardianName, phone, guardianPhone, guardianPhoneError, studentNameError, guardianNameError, phoneError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isDisabled || completeProfileMutation.isPending) return;

    const profileData: CompleteProfileData = {
      phone: formatPhoneNumber(phone),
      username,
      studentName,
      guardianName,
      guardianPhone: formatPhoneNumber(guardianPhone),
    };

    completeProfileMutation.mutate(profileData);

    // // If you want to upload the profile image, you would need to convert it to base64 or handle file upload
    // if (profileImage) {
    //   // Convert to base64 or handle file upload here
    //   const reader = new FileReader();
    //   reader.onloadend = () => {
    //     profileData.profileImage = reader.result as string;
    //     completeProfileMutation.mutate(profileData);
    //   };
    //   reader.readAsDataURL(profileImage);
    // } else {
    //   completeProfileMutation.mutate(profileData);
    // }
  };

  return (
    <div className="h-screen relative flex flex-col items-center justify-center pt-20 lg:p-0 lg:px-32">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage.src})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${overlayBg.src})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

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
          <div className="hidden md:flex relative overflow-visible items-end justify-end h-full">
            <div className="absolute bottom-0 md:-right-28 lg:-right-60 z-30">
              <img
                src={standingStudent.src}
                alt="Person with laptop"
                className="w-full md:max-w-[600px] lg:max-w-[900px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="bg-white rounded-none md:rounded-l-3xl shadow-2xl p-4 md:p-0 md:px-4 flex flex-col justify-center h-full">
            <div>
              <div className="flex flex-col lg:flex-row items-center">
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
                <div className="flex flex-col text-center mx-auto space-y-1">
                  <h2 className="text-xl lg:text-2xl font-extrabold font-grotesk text-primary">
                    Complete Profile
                  </h2>
                  <p className="text-Bblack font-normal text-sm lg:text-base">
                    Let's know more about you and your goals
                  </p>
                </div>
              </div>

              <div className="pb-4 lg:-mt-4 max-w-md mx-auto md:ps-[5%] lg:ps-[15%]">
                <form onSubmit={handleSubmit} className="w-full">
                  <div className="grid w-full items-start gap-4 py-4">
                    <div className="py-4">
                      <ProfilePhotoUpload
                        onChange={(file) => setProfileImage(file)}
                      />
                    </div>

                    <FormField
                      label="Student's Name"
                      id="studentName"
                      type="text"
                      htmlFor="studentName"
                      placeholder="Enter name"
                      value={studentName}
                      onChange={handleStudentNameChange}
                      isInvalid={!!studentNameError}
                      errorMessage={studentNameError}
                    />
                    <FormField
                      label="Username"
                      id="username"
                      type="text"
                      htmlFor="username"
                      placeholder="Enter username"
                      value={username}
                      onChange={handleUserNameChange}
                      isInvalid={!!userNameError}
                      errorMessage={userNameError}
                    />
                    <FormField
                      label="Student Phone Number"
                      id="phone"
                      type="tel"
                      htmlFor="phone"
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={handlePhoneChange}
                      isInvalid={!!phoneError}
                      errorMessage={phoneError}
                      reqValue="*"
                      required
                    />

                    <FormField
                      label="Guardian's Name"
                      id="guardianName"
                      type="text"
                      htmlFor="guardianName"
                      placeholder="Enter name"
                      value={guardianName}
                      onChange={handleGuardianNameChange}
                      isInvalid={!!guardianNameError}
                      errorMessage={guardianNameError}
                    />

                    <FormField
                      label="Guardian's Phone Number"
                      id="phone"
                      type="tel"
                      htmlFor="phone"
                      placeholder="Enter phone number"
                      value={guardianPhone}
                      onChange={handleGuardianPhoneChange}
                      isInvalid={!!guardianPhoneError}
                      errorMessage={guardianPhoneError}
                      reqValue="*"
                      required
                    />

                    <FormField
                      label="Student's Age"
                      id="age"
                      type="text"
                      htmlFor="age"
                      placeholder="Enter age"
                      value={age}
                      onChange={handleAgeChange}
                      isInvalid={!!ageError}
                      errorMessage={ageError}
                      reqValue="*"
                      required
                    />
                  </div>
                  <div className="text-center">
                    <CustomButton
                      type="submit"
                      continueText="Complete Profile"
                      isLoading={completeProfileMutation.isPending}
                      isDisabled={isDisabled || completeProfileMutation.isPending}
                    />
                  </div>

                </form>


              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfile;