"use client"

import { useState } from "react"
import { BasicInformation } from "./BasicInformation"
import { ParentGuardianInformation } from "./ParentGuardianInfo"
import { SecuritySettings } from "./SecuritySetting"
import { Card } from "../ui/card"
import { Button } from "@heroui/react"
import { Trash2 } from "lucide-react"

export function StudentProfile() {
  const [formData, setFormData] = useState({
    fullName: "David Johnson",
    email: "johndoe@gmail.com",
    phoneNumber: "+1 (555) 123-4567",
    age: "16",
    country: "United States",
    guardianName: "Sarah Johnson",
    guardianEmail: "sarah.johnson@gmail.com",
    guardianPhone: "+1 (555) 987-6543",
  })


  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    // console.log("Profile saved:", formData)
  }

  return (
    <>

      <div className="flex gap-3 justify-end">
        <Button
          variant="bordered"
          className="border border-[#FF6D00] text-destructive hover:bg-destructive/10 bg-transparent rounded-lg"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Account
        </Button>
        <Button onPress={handleSave} className="bg-primary hover:bg-primary/90 rounded-lg px-8 text-white font-semibold">
          Save
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

        <BasicInformation formData={formData} onInputChange={handleInputChange} />


        <Card className="space-y-6 p-4">
          <ParentGuardianInformation formData={formData} onInputChange={handleInputChange} />
          <SecuritySettings onSave={handleSave} />
        </Card>
      </div>
    </>

  )
}
