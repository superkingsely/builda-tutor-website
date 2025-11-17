"use client";

import React, { useState } from "react";
import { ArrowBigDown, ArrowBigUp, Filter, Plus } from "lucide-react";
import { AdminStatCard } from "../Reuseables/AdminStatCard";
import { Checkbox, useDisclosure } from "@heroui/react";
import { Pagination } from "../Reuseables/Pagination";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AddStudent } from "./AddStudent";
import { AddButton } from "../Reuseables/AddReuseable";

const AllStudents: React.FC = () => {
  const router = useRouter();
  const [filters, setFilters] = useState({
    inactive: false,
    active: true,
    gender: false,
    new: false,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();


  const itemsPerPage = 6;
  const totalPages = Math.ceil(studentsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedStudents = studentsData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleFilterChange = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (<>
    <div className="md:p-4 lg:p-10">

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end mb-6 gap-4">
        <div className="flex items-center gap-4 flex-wrap">
          <button className="flex items-center gap-2 text-foreground hover:bg-secondary px-3 py-2 rounded-lg transition-colors">
            <Filter className="w-6 h-6" />
            <span className="text-sm font-medium">Filter</span>
          </button>

          {Object.keys(filters).map((key) => (
            <div key={key} className="flex items-center gap-3">
              <Checkbox
                size="sm"
                id={key}
                checked={filters[key as keyof typeof filters]}
                onChange={() => handleFilterChange(key as keyof typeof filters)}
                className="w-6 h-6"
                color="primary"
              />

              <label
                htmlFor={key}
                className="text-sm text-foreground cursor-pointer capitalize"
              >
                {key}
              </label>
            </div>
          ))}

          <AddButton
            label="Add Student"
            onClick={onOpen}
            icon={<Plus size={14} className="text-primary" />}
            iconWrapperClassName="bg-white w-5 h-5 rounded-xs flex items-center justify-center"
            className="bg-primary text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          icon={ArrowBigDown}
          value="1450"
          label="No. of Students"
          color="#FF6D00"
          percentage={60}
          bgColor="#333333"
          textColor="#ffffff"
          rotation={90}
        />
        <AdminStatCard
          icon={ArrowBigUp}
          value="100"
          label="No. of Inactive Students"
          color="#FF6D00"
          percentage={45}
          bgColor="#333333"
          textColor="#ffffff"
          rotation={90}
        />
        <AdminStatCard
          icon={ArrowBigDown}
          value="300"
          label="No. of Active Students"
          color="#4CAF50"
          percentage={55}
          bgColor="#333333"
          textColor="#ffffff"
          rotation={90}
        />
        <AdminStatCard
          icon={ArrowBigUp}
          value="20"
          label="No. of New Students"
          color="#FFD700"
          percentage={35}
          bgColor="#333333"
          textColor="#ffffff"
          rotation={90}
        />
      </div>


      <div className="bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className=" bg-secondary/50">
                <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Name
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm md:text-base font-semibold text-foreground hidden sm:table-cell">
                  Email address
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm md:text-base font-semibold text-foreground hidden md:table-cell">
                  Phone Number
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm md:text-base font-semibold text-foreground hidden lg:table-cell">
                  Gender
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm  md:text-base font-semibold text-foreground hidden lg:table-cell">
                  Enrolled Courses
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm md:text-base font-semibold text-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="w-full">
              {displayedStudents.map((student) => (
                <tr
                  onClick={() => router.push(`/admin/students/${student.id}`)}
                  className="hover:bg-secondary/30 transition-colors cursor-pointer"
                >
                  <Link href={`/admin/students/${student.id}`} key={student.id} className="w-full">

                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-black font-medium">
                      {student.name}
                    </td>
                  </Link>
                  <td className="px-4 md:px-6 py-4 text-sm md:text-base text-black hidden sm:table-cell">
                    {student.email}
                  </td>
                  <td className="px-4 md:px-6 py-4 text-sm md:text-base text-black hidden md:table-cell">
                    {student.phone}
                  </td>
                  <td className="px-4 md:px-6 py-4 text-sm md:text-base text-black hidden lg:table-cell">
                    {student.gender}
                  </td>
                  <td className="px-4 md:px-6 py-4 text-sm md:text-base text-black hidden lg:table-cell">
                    {student.enrolledCourses}
                  </td>
                  <td className="px-4 md:px-6 py-4 text-sm">
                    <span
                      className={`font-medium ${student.status === "Active"
                        ? "text-green-600"
                        : "text-orange-600"
                        }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>

              ))}
            </tbody>
          </table>
        </div>
      </div>


      <div className="mt-6">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>

    <AddStudent
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      onClose={onClose}
      onSave={() => {
        onClose();
      }}
    />
  </>
  );
};

export default AllStudents;



export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  enrolledCourses: string;
  status: "Active" | "Inactive";
  registrationDate: string;
  lastLogin: string;
  currentEnrollments: { name: string; progress: number }[];
  completedCourses: { name: string; completionDate: string }[];
  performanceMetrics: {
    averageScore: number;
    quizAttempts: number;
    assignmentsSubmitted: number;
  };
  activityLog: { action: string; time: string }[];
  aiInsights: {
    engagementLevel: string;
    performanceSummary: string;
    recommendations: string[];
  };
}

export const studentsData: Student[] = [
  {
    id: 1,
    name: "Joshua Ponmile",
    email: "xyz@gmail.com",
    phone: "+23490 723 7281",
    gender: "Male",
    enrolledCourses: "Product Design",
    status: "Inactive",
    registrationDate: "2023-08-10",
    lastLogin: "2025-10-25 09:23 AM",
    currentEnrollments: [
      { name: "UI/UX Fundamentals", progress: 40 },
      { name: "Figma Advanced", progress: 20 },
    ],
    completedCourses: [
      { name: "Intro to Product Thinking", completionDate: "2024-06-10" },
    ],
    performanceMetrics: {
      averageScore: 78,
      quizAttempts: 12,
      assignmentsSubmitted: 9,
    },
    activityLog: [
      { action: "Viewed 'Figma Advanced' course", time: "2 days ago" },
      { action: "Updated profile details", time: "4 days ago" },
      { action: "Completed 'Intro to Product Thinking'", time: "3 months ago" },
    ],
    aiInsights: {
      engagementLevel: "Low",
      performanceSummary:
        "Student shows moderate performance but declining engagement in recent weeks.",
      recommendations: [
        "Send engagement reminder email",
        "Offer design challenges to increase participation",
        "Schedule mentorship session with design lead",
      ],
    },
  },
  {
    id: 2,
    name: "Edward Frank",
    email: "xyz@gmail.com",
    phone: "+44 7040 111111",
    gender: "Male",
    enrolledCourses: "Artificial Intelligence",
    status: "Active",
    registrationDate: "2024-01-15",
    lastLogin: "2025-10-26 03:50 PM",
    currentEnrollments: [
      { name: "Machine Learning Basics", progress: 80 },
      { name: "Neural Networks", progress: 60 },
    ],
    completedCourses: [
      { name: "Python for AI", completionDate: "2024-11-10" },
      { name: "Data Preprocessing Techniques", completionDate: "2025-02-02" },
    ],
    performanceMetrics: {
      averageScore: 92,
      quizAttempts: 20,
      assignmentsSubmitted: 18,
    },
    activityLog: [
      { action: "Completed 'Python for AI'", time: "8 months ago" },
      { action: "Scored 95% in Neural Networks quiz", time: "5 days ago" },
      { action: "Viewed AI Insights dashboard", time: "Yesterday" },
    ],
    aiInsights: {
      engagementLevel: "High",
      performanceSummary:
        "Consistently performing above average with strong quiz and assignment completion rates.",
      recommendations: [
        "Nominate for 'Top Performer' badge",
        "Invite to peer mentoring program",
        "Assign advanced AI project next semester",
      ],
    },
  },
  {
    id: 3,
    name: "Mary Daniels",
    email: "maryd@example.com",
    phone: "+1 555-222-3333",
    gender: "Female",
    enrolledCourses: "Cybersecurity",
    status: "Active",
    registrationDate: "2024-05-20",
    lastLogin: "2025-10-27 07:40 AM",
    currentEnrollments: [
      { name: "Ethical Hacking", progress: 65 },
      { name: "Network Security Fundamentals", progress: 85 },
    ],
    completedCourses: [
      { name: "Intro to Cybersecurity", completionDate: "2024-09-10" },
    ],
    performanceMetrics: {
      averageScore: 88,
      quizAttempts: 14,
      assignmentsSubmitted: 12,
    },
    activityLog: [
      { action: "Watched lesson on SQL Injection", time: "3 hours ago" },
      { action: "Completed Network Security module", time: "1 week ago" },
    ],
    aiInsights: {
      engagementLevel: "Medium",
      performanceSummary:
        "Student maintains consistent participation with solid progress in security modules.",
      recommendations: [
        "Encourage completion of pending Ethical Hacking course",
        "Share recent threat analysis article",
      ],
    },
  },
  {
    id: 4,
    name: "Joshua Ponmile",
    email: "xyz@gmail.com",
    phone: "+23490 723 7281",
    gender: "Male",
    enrolledCourses: "Product Design",
    status: "Active",
    registrationDate: "2024-03-02",
    lastLogin: "2025-10-26 11:15 AM",
    currentEnrollments: [
      { name: "Design Systems in Figma", progress: 55 },
    ],
    completedCourses: [
      { name: "UI Basics", completionDate: "2024-07-12" },
      { name: "UX Research Techniques", completionDate: "2025-01-28" },
    ],
    performanceMetrics: {
      averageScore: 81,
      quizAttempts: 10,
      assignmentsSubmitted: 10,
    },
    activityLog: [
      { action: "Commented on Design Forum", time: "2 days ago" },
      { action: "Completed UX Research course", time: "3 months ago" },
    ],
    aiInsights: {
      engagementLevel: "High",
      performanceSummary:
        "Student shows steady engagement and a strong grasp of design fundamentals.",
      recommendations: [
        "Assign collaborative design task",
        "Introduce new Figma plugin project",
      ],
    },
  },
  {
    id: 5,
    name: "Edward Frank",
    email: "xyz@gmail.com",
    phone: "+44 7040 111111",
    gender: "Male",
    enrolledCourses: "Artificial Intelligence",
    status: "Active",
    registrationDate: "2023-12-10",
    lastLogin: "2025-10-20 10:12 AM",
    currentEnrollments: [
      { name: "Deep Learning Applications", progress: 70 },
    ],
    completedCourses: [
      { name: "Intro to Machine Learning", completionDate: "2024-03-21" },
      { name: "AI Ethics", completionDate: "2024-08-18" },
    ],
    performanceMetrics: {
      averageScore: 90,
      quizAttempts: 22,
      assignmentsSubmitted: 20,
    },
    activityLog: [
      { action: "Scored 100% in AI Ethics", time: "1 month ago" },
      { action: "Viewed Deep Learning lecture", time: "4 days ago" },
    ],
    aiInsights: {
      engagementLevel: "High",
      performanceSummary:
        "Student consistently performs at an advanced level and engages in all sessions.",
      recommendations: [
        "Assign as peer reviewer for group projects",
        "Encourage research paper submission",
      ],
    },
  },
  {
    id: 6,
    name: "Daniel Okon",
    email: "daniel.okon@example.com",
    phone: "+23481 333 4444",
    gender: "Male",
    enrolledCourses: "Frontend Development",
    status: "Active",
    registrationDate: "2024-04-25",
    lastLogin: "2025-10-27 09:15 AM",
    currentEnrollments: [
      { name: "React Advanced Patterns", progress: 90 },
      { name: "TypeScript in Practice", progress: 65 },
    ],
    completedCourses: [
      { name: "HTML & CSS Mastery", completionDate: "2024-07-01" },
      { name: "JavaScript Essentials", completionDate: "2024-09-20" },
    ],
    performanceMetrics: {
      averageScore: 95,
      quizAttempts: 17,
      assignmentsSubmitted: 15,
    },
    activityLog: [
      { action: "Completed React project submission", time: "Yesterday" },
      { action: "Started TypeScript module", time: "2 weeks ago" },
    ],
    aiInsights: {
      engagementLevel: "Very High",
      performanceSummary:
        "Exceptional progress across multiple modules with strong practical understanding.",
      recommendations: [
        "Feature in monthly student spotlight",
        "Offer mentorship role for new learners",
      ],
    },
  },
];
