"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@heroui/react"
import { Label } from "@/components/ui/label"
import { Upload } from "lucide-react"
import { useField } from "@/lib"
import { NameSchema } from "./CompleteProfile"
import { EmailSchema } from "../Auth/Login"
import { PhoneSchema } from "../Auth/Signup"
import { z } from "zod"
import { FormField } from "../Form"

interface BasicInformationProps {
  formData: {
    fullName: string
    email: string
    phoneNumber: string
    age: string
    country: string
  }
  onInputChange: (field: string, value: string) => void
}

export function BasicInformation({ formData, onInputChange }: BasicInformationProps) {

  const {
    value: fullName,
    error: fullNameError,
    handleChange: handleFullNameChange,
  } = useField(formData.fullName, NameSchema)

  const {
    value: email,
    error: emailError,
    handleChange: handleEmailChange,
  } = useField(formData.email, EmailSchema)

  const {
    value: phoneNumber,
    error: phoneError,
    handleChange: handlePhoneChange,
  } = useField(formData.phoneNumber, PhoneSchema)

  const {
    value: age,
    error: ageError,
    handleChange: handleAgeChange,
  } = useField(formData.age, z.string().min(1, "Age is required"))

  const {
    value: country,
    error: countryError,
    handleChange: handleCountryChange,
  } = useField(formData.country, z.string().min(1, "Country is required"))


  const handleChange = (
    field: string,
    value: string,
    callback: (v: string) => void
  ) => {
    callback(value)
    onInputChange(field, value)
  }

  return (
    <div className="space-y-6">
      {/* Profile Picture Section */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex md:flex-row flex-col justify-between items-center text-center space-y-4">
            <div className="flex  gap-4 justify-center items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
                <img
                  src="/student-profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{formData.fullName}</h3>
                <p className="text-sm text-muted-foreground">{formData.email}</p>
              </div>
            </div>
            <button className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload New Image
            </button>

          </div>
        </CardContent>
      </Card>

      {/* Basic Information Form */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            This section holds your basic info that will be used to personalize your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <FormField
            label="Full Name"
            id="fullName"
            type="text"
            htmlFor="fullName"
            placeholder={fullName}
            value={fullName}
            onChange={(value) =>
              handleChange("fullName", value, handleFullNameChange)
            }
            isInvalid={!!fullNameError}
            errorMessage={fullNameError}
          />
          <FormField
            label="Email"
            id="email"
            type="email"
            htmlFor="email"
            placeholder={email}
            value={email}
            onChange={(value) =>
              handleChange("email", value, handleEmailChange)
            }
            isInvalid={!!emailError}
            errorMessage={emailError}
          />

          <FormField
            label="Phone Number"
            id="phoneNumber"
            type="tel"
            htmlFor="phoneNumber"
            placeholder={phoneNumber}
            value={phoneNumber}
            onChange={(value) =>
              handleChange("phoneNumber", value, handlePhoneChange)
            }
            isInvalid={!!phoneError}
            errorMessage={phoneError}
          />

          <FormField
            label="Age"
            id="age"
            type="text"
            htmlFor="age"
            placeholder={age}
            value={age}
            onChange={(value) =>
              handleChange("age", value, handleAgeChange)
            }
            isInvalid={!!ageError}
            errorMessage={ageError}
          />

          <FormField
            label="Country"
            id="country"
            type="text"
            htmlFor="country"
            placeholder={country}
            value={country}
            onChange={(value) =>
              handleChange("country", value, handleCountryChange)
            }
            isInvalid={!!countryError}
            errorMessage={countryError}
          />

        </CardContent>
      </Card>
    </div>
  )
}
