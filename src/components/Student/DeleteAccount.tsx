"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import feelingImg from "@/assets/images/feeling-pana.png"

export function DeleteAccountContent() {
  const [selectedReason, setSelectedReason] = useState("no-longer-using")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const reasons = [
    { id: "no-longer-using", label: "I'm no longer using my account" },
    { id: "too-expensive", label: "The service is too expensive" },
    { id: "dont-understand", label: "I don't understand how to use" },
    { id: "other", label: "Other" },
  ]

  const handleDeleteClick = () => {
    setShowConfirmation(true)
  }

  const handleConfirmDelete = () => {
    //console.log("Account deleted with reason:", selectedReason)
    // Handle actual deletion here
  }

  if (showConfirmation) {
    return (
      <div className="max-w-2xl">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold text-red-900 mb-4">Are you sure?</h2>
          <p className="text-red-700 mb-6">
            This action cannot be undone. Your account and all associated data will be permanently deleted.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => setShowConfirmation(false)} className="px-8">
              Cancel
            </Button>
            <Button onClick={handleConfirmDelete} className="px-8 bg-red-600 hover:bg-red-700 text-white">
              Delete Permanently
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Column: Form */}
      <div className="">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-[32px] font-bold text-black mb-2">We are sorry to see you go</h1>
            <p className="text-black text-base font-normal">
              If you'd like to reduce your email notifications, you can disable them here or if you just want to change
              your username, you can do that here. Be advised, account deletion is final. There will be no way to
              restore your account.
            </p>
          </div>

          {/* Reason Section */}
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-black mb-3">Why do you want to delete your account?</h2>

            <RadioGroup value={selectedReason} onValueChange={setSelectedReason}>
              <div className="space-y-3">
                {reasons.map((reason) => (
                  <div
                    key={reason.id}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedReason === reason.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                      }`}
                    onClick={() => setSelectedReason(reason.id)}
                  >
                    <RadioGroupItem value={reason.id} id={reason.id} />
                    <Label htmlFor={reason.id} className="cursor-pointer flex-1 font-medium">
                      {reason.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Delete Button */}
          <Button
            onClick={handleDeleteClick}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold"
          >
            Delete Account
          </Button>
        </div>
      </div>

      {/* Right Column: Illustration */}
      <div className="hidden lg:flex items-end justify-center">
        <img src={feelingImg.src} alt="Delete account illustration" className="w-full max-w-xs" />
      </div>
    </div>
  )
}
