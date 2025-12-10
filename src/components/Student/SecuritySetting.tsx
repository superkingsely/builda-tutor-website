"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PasswordField } from "../Form"
import { useField } from "@/lib"
import { PasswordSchema } from "../Auth/Login"

interface SecurityProps {
  onSave?: (data: {
    currentPassword: string
    newPassword: string
    retypePassword: string
  }) => void
}

export function SecuritySettings({ onSave }: SecurityProps) {
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    retypePassword: "",
  })

  // Field-level validation for each password field
  const {
    value: currentPassword,
    error: currentPasswordError,
    handleChange: handleCurrentPasswordChange,
  } = useField(passwords.currentPassword, PasswordSchema)

  const {
    value: newPassword,
    error: newPasswordError,
    handleChange: handleNewPasswordChange,
  } = useField(passwords.newPassword, PasswordSchema)

  const {
    value: retypePassword,
    error: retypePasswordError,
    handleChange: handleRetypePasswordChange,
  } = useField(passwords.retypePassword, PasswordSchema)

  // Sync local and parent state
  const handlePasswordUpdate = (field: string, value: string) => {
    setPasswords((prev) => ({ ...prev, [field]: value }))
  }

  // Save handler
  const handleSaveChanges = () => {
    if (onSave) {
      onSave(passwords)
    }
    //console.log("Saved Passwords:", passwords)
  }

  return (
    <div>
      <div className="flex flex-row items-center justify-between mb-4">
        <div>
          <h2 className="font-semibold">Security</h2>
          <p className="text-sm text-muted-foreground">
            This section holds security details
          </p>
        </div>
        <Button
          onClick={handleSaveChanges}
          className="bg-primary hover:bg-primary/90"
        >
          Save Changes
        </Button>
      </div>

      <div className="space-y-4">
        <PasswordField
          PasswordText="Current Password"
          placeholderText={currentPassword}
          passwordError={currentPasswordError}
          handlePasswordChange={(value) => {
            handleCurrentPasswordChange(value)
            handlePasswordUpdate("currentPassword", value)
          }}
        />

        <PasswordField
          PasswordText="New Password"
          placeholderText={newPassword}
          passwordError={newPasswordError}
          handlePasswordChange={(value) => {
            handleNewPasswordChange(value)
            handlePasswordUpdate("newPassword", value)
          }}
        />

        <PasswordField
          PasswordText="Retype New Password"
          placeholderText={retypePassword}
          passwordError={retypePasswordError}
          handlePasswordChange={(value) => {
            handleRetypePasswordChange(value)
            handlePasswordUpdate("retypePassword", value)
          }}
        />
      </div>
    </div>
  )
}
