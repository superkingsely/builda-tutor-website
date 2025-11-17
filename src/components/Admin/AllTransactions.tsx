"use client"

import { useState } from "react"
import { Download, AlertCircle, CheckCircle2, ArrowBigDown, ArrowBigUp, HelpCircle, ChevronRight, DownloadIcon, ChevronDown, CheckCircle, ChevronUp } from 'lucide-react'



import { AdminStatCard } from "../Reuseables/AdminStatCard";
import { CustomSelect } from "../Form/SelectField";
interface Transaction {
  id: number
  userName: string
  coursePurchased: string
  amount: string
  status: "Paid" | "Pending" | "Failed"
  date: string
}

const transactionsData: Transaction[] = [
  {
    id: 1,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Paid",
    date: "09/15/2023",
  },
  {
    id: 2,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Paid",
    date: "09/15/2023",
  },
  {
    id: 3,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Pending",
    date: "09/15/2023",
  },
  {
    id: 4,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Paid",
    date: "09/15/2023",
  },
  {
    id: 5,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Paid",
    date: "09/15/2023",
  },
  {
    id: 6,
    userName: "Julia Emis",
    coursePurchased: "Basic UI/UX and Figma",
    amount: "₦10000",
    status: "Paid",
    date: "09/15/2023",
  },
]

export default function TransactionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("recent")
  const [statusFilter, setStatusFilter] = useState("all")

  const itemsPerPage = 6
  const totalPages = Math.ceil(transactionsData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const displayedTransactions = transactionsData.slice(startIndex, startIndex + itemsPerPage)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "text-green-600 bg-green-50"
      case "Pending":
        return "text-orange-600 bg-orange-50"
      case "Failed":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <>
      <div className="md:p-4 lg:p-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            className="rounded-lg p-6 shadow-sm border bg-white/95"
          >
            <div className="flex items-center justify-between">
              <div className="relative w-16 h-16 bg-primary rounded-lg">

                <div className="absolute inset-0 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-white" />
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-black">
                  #2,000,000
                </h2>
                <p className="text-sm mt-1 text-black">
                  Total Revenue
                </p>
              </div>
            </div>
          </div>

          <AdminStatCard
            icon={ArrowBigUp}
            value="100"
            label="Paid"
            color="#49BA8A"
            percentage={45}
            bgColor="#ffffff"
            textColor="#000000"
            rotation={90}
          />
          <AdminStatCard
            icon={ArrowBigDown}
            value="300"
            label="Pending"
            color="#FFCE31"
            percentage={55}
            bgColor="#ffffff"
            textColor="#000000"
            rotation={90}
          />
          <AdminStatCard
            icon={ArrowBigUp}
            value="20"
            label="Failed"
            color="#FF004F"
            percentage={35}
            bgColor="#ffffff"
            textColor="#000000"
            rotation={90}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Table */}
          <div className="lg:col-span-2 space-y-6">

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-foreground">Transaction Details</h2>
              <div className="flex items-center gap-2 flex-wrap">
                <p>Sort by:</p>

                <CustomSelect
                  label="Payment Status"
                  placeholder="Choose status"
                  width="w-[200px]"
                  borderColor="border-none"
                  options={[
                    { label: "Paid", value: "paid" },
                    { label: "Pending", value: "pending" },
                    { label: "Failed", value: "failed" },
                  ]}
                  onChange={(value) => console.log("Selected:", value)}
                />
              </div>
            </div>


            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50">
                      <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                        User Name
                      </th>
                      <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground hidden sm:table-cell">
                        Course Purchased
                      </th>
                      <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">Amount</th>
                      <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                      <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground hidden md:table-cell">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedTransactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                        <td className="px-4 md:px-6 py-4 text-sm text-foreground font-medium">{transaction.userName}</td>
                        <td className="px-4 md:px-6 py-4 text-sm text-muted-foreground hidden sm:table-cell">
                          {transaction.coursePurchased}
                        </td>
                        <td className="px-4 md:px-6 py-4 text-sm text-foreground font-medium">{transaction.amount}</td>
                        <td className="px-4 md:px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                            {transaction.status}
                          </span>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-sm text-muted-foreground hidden md:table-cell">
                          {transaction.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <button className="px-3 py-2 text-sm font-medium text-primary hover:bg-secondary rounded-lg transition-colors">
                ← Prev
              </button>

              {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${currentPage === page ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-foreground"
                    }`}
                >
                  {page}
                </button>
              ))}

              <button className="px-3 py-2 text-sm font-medium text-primary hover:bg-secondary rounded-lg transition-colors">
                Next →
              </button>
            </div>
          </div>

          {/* Payment Details */}
          <div className="lg:col-span-1 space-y-6">
            <p className="text-sm text-muted-foreground mt-2">Receipt</p>
            {/* Payment Details */}
            <div className="bg-card rounded-lg p-6 space-y-6 mt-6">
              <div className="flex flex-col items-center justify-center mb-6 space-y-4">
                <div className="bg-[#23A26D1F] p-4  rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />

                </div>
                <p className="text-sm text-muted-foreground mb-1">Payment Received</p>
                <p className="text-2xl md:text-3xl font-bold text-foreground">₦1,000,000</p>

              </div>

              <div className="flex justify-between">
                <h3 className="font-semibold text-foreground">Payment Details</h3>
                <ChevronUp />

              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Payment Status</span>
                  <span className="text-sm font-medium text-green-600">Successful</span>
                </div>

                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Payment Method</span>
                  <span className="text-sm font-medium text-foreground">Transfer</span>
                </div>

                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Total Payment</span>
                  <span className="text-sm font-medium text-foreground">₦1,200,000</span>
                </div>
              </div>

              {/* Alert Card */}
              <div className="p-4 space-y-2">
                <div className="flex justify-between gap-3 items-center">
                  <div className="bg-gray-200 rounded-full p-4">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-red-900">Trouble with your Payment?</p>
                    <p className="text-xs text-red-700 mt-1">
                      Let us know at the help center now!
                    </p>
                  </div>
                  <div>
                    <ChevronRight />
                  </div>
                </div>
              </div>


              <div className="pt-4">
                <button className="w-full py-2 gap-2 border border-orange-500 text-primary text-center flex items-center justify-center rounded-lg text-sm font-medium transition-colors">
                  <DownloadIcon /> Get PDF Receipt
                </button>
              </div>
            </div>


          </div>
        </div>

      </div>
    </>
  )
}
