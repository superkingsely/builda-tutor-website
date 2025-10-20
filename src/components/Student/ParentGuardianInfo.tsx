"use client"

import { FormField } from "../Form"
import { useField } from "@/lib"
import { NameSchema } from "./CompleteProfile"
import { PhoneSchema } from "../Auth/Signup"
import { EmailSchema } from "../Auth/Login"

interface ParentGuardianInformationProps {
  formData: {
    guardianName: string
    guardianEmail: string
    guardianPhone: string
  }
  onInputChange: (field: string, value: string) => void
}

export function ParentGuardianInformation({
  formData,
  onInputChange,
}: ParentGuardianInformationProps) {
  const {
    value: guardianName,
    error: guardianNameError,
    handleChange: handleGuardianNameChange,
  } = useField(formData.guardianName, NameSchema)

  const {
    value: guardianEmail,
    error: guardianEmailError,
    handleChange: handleGuardianEmailChange,
  } = useField(formData.guardianEmail, EmailSchema)

  const {
    value: guardianPhone,
    error: guardianPhoneError,
    handleChange: handleGuardianPhoneChange,
  } = useField(formData.guardianPhone, PhoneSchema)

  // ✅ Sync local input with parent state
  const handleChange = (
    field: string,
    value: string,
    callback: (v: string) => void
  ) => {
    callback(value)
    onInputChange(field, value)
  }

  return (
    <div>
      <div>
        <h2 className="font-semibold">Parent/Guardian Information</h2>
        <p className="text-sm text-muted-foreground mb-4">
          This section holds your parent/guardian details
        </p>
      </div>

      <div className="space-y-4">
        <FormField
          label="Guardian's Name"
          id="guardianName"
          type="text"
          htmlFor="guardianName"
          placeholder="Enter guardian name"
          value={guardianName}
          onChange={(value) =>
            handleChange("guardianName", value, handleGuardianNameChange)
          }
          isInvalid={!!guardianNameError}
          errorMessage={guardianNameError}
        />

        <FormField
          label="Guardian's Email"
          id="guardianEmail"
          type="email"
          htmlFor="guardianEmail"
          placeholder="Enter guardian email"
          value={guardianEmail}
          onChange={(value) =>
            handleChange("guardianEmail", value, handleGuardianEmailChange)
          }
          isInvalid={!!guardianEmailError}
          errorMessage={guardianEmailError}
        />

        <FormField
          label="Guardian's Phone Number"
          id="guardianPhone"
          type="tel"
          htmlFor="guardianPhone"
          placeholder="Enter phone number"
          value={guardianPhone}
          onChange={(value) =>
            handleChange("guardianPhone", value, handleGuardianPhoneChange)
          }
          isInvalid={!!guardianPhoneError}
          errorMessage={guardianPhoneError}
        />
      </div>
    </div>
  )
}
