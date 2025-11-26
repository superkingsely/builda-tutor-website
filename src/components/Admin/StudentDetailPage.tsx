"use client";

import React from "react";
import {
  Mail,
  Phone,
  Calendar,
  Clock,
  Award,
  ChevronLeft,
  Download,
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { studentsData } from "./AllStudents";

const StudentDetailPage = () => {
  const router = useRouter();
  const { id } = useParams();
  const studentId = Number(id);

  const student = studentsData.find((s) => s.id === studentId);

  const handleBack = () => router.push("/students");

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Student Not Found
          </h2>
          <button
            onClick={handleBack}
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
          >
            Back to Students
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
          <Download className="w-5 h-5" />
          <span>Export</span>
        </button>
      </div>

      {/* Student Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-center mx-auto">
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-orange-500 flex items-center justify-center text-white text-4xl md:text-5xl font-bold">
                {student.name.charAt(0)}
              </div>
              <h2 className="text-2xl md:text-[28px] font-semibold text-gray-900 mt-4">
                {student.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 text-left">
              <InfoItem icon={Mail} label="Email" value={student.email} />
              <InfoItem icon={Phone} label="Phone Number" value={student.phone} />
              <InfoItem
                icon={Award}
                label="Status"
                value={student.status}
                valueColor={
                  student.status === "Active"
                    ? "text-green-600"
                    : "text-orange-600"
                }
              />
              <InfoItem
                icon={Calendar}
                label="Registration Date"
                value={student.registrationDate}
              />
              <InfoItem icon={Clock} label="Last Login" value={student.lastLogin} />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
            <ActionButton text="Reset Password" color="bg-gray-900 hover:bg-gray-800" />
            <ActionButton text="Send Email" color="bg-green-500 hover:bg-green-600" />
            <ActionButton text="Deactivate Account" color="bg-red-500 hover:bg-red-600" />
            <ActionButton text="Delete Account" color="bg-orange-500 hover:bg-orange-600" />
          </div>
        </div>
      </div>

      {/* Academic Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Academic & Course Info */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              ACADEMIC & COURSE INFO
            </h3>

            {/* Current Enrollments */}
            <Section title="Current Enrollments">
              <ul className="divide-y divide-gray-100">
                {student.currentEnrollments.map((course, index) => (
                  <CourseCard
                    key={index}
                    index={index}
                    name={course.name}
                    progress={course.progress}
                  />
                ))}
              </ul>
            </Section>

            {/* Completed Courses */}
            <Section title="Completed Courses">
              <ul className="divide-y divide-gray-100">
                {student.completedCourses.map((course, index) => (
                  <CompletedCourseCard
                    key={index}
                    index={index}
                    name={course.name}
                    completionDate={course.completionDate}
                  />
                ))}
              </ul>
            </Section>

            {/* Performance Metrics */}
            <Section title="Performance Metrics">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MetricCard
                  title="Average Score"
                  value={`${student.performanceMetrics.averageScore}%`}
                  color="text-blue-600 bg-blue-50"
                />
                <MetricCard

                  title="Quiz Attempts"
                  value={String(student.performanceMetrics.quizAttempts)}
                  color="text-purple-600 bg-purple-50"
                />
                <MetricCard
                  title="Assignments Submitted"
                  value={String(student.performanceMetrics.assignmentsSubmitted)}
                  color="text-green-600 bg-green-50"
                />
              </div>
            </Section>
          </div>


          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">ACTIVITY LOG</h3>
            {student.activityLog.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-900 font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="bg-white rounded-lg shadow-sm p-6 lg:sticky lg:top-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            AI-GENERATED INSIGHTS
          </h3>
          {Object.entries(student.aiInsights).map(([key, value]) => (
            <div key={key} className="mb-6">
              <h4 className="text-sm font-semibold text-gray-700 mb-2 capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </h4>
              {Array.isArray(value) ? (
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  {value.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-600">{value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDetailPage;


const InfoItem = ({
  icon: Icon,
  label,
  value,
  valueColor = "text-gray-900",
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  valueColor?: string;
}) => (
  <div className="flex items-center gap-2">
    <Icon className="w-4 h-4 text-gray-500" />
    <p className="text-sm text-gray-800">
      <span className="font-medium">{label}:</span>{" "}
      <span className={valueColor}>{value}</span>
    </p>
  </div>
);

const ActionButton = ({ text, color }: { text: string; color: string }) => (
  <button className={`px-4 py-2 text-white rounded-lg transition-colors ${color}`}>
    {text}
  </button>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-8">
    <h4 className="text-lg font-semibold text-gray-900 mb-4">{title}</h4>
    {children}
  </div>
);

const CourseCard = ({
  index,
  name,
  progress,
}: {
  index: number;
  name: string;
  progress: number;
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-2">

    <div className="flex items-center gap-3">
      <div className="w-2 h-2 bg-black rounded-full flex-shrink-0" />
      <h5 className="font-medium text-black">Course {index + 1}:</h5>
      <span className="font-normal text-black">{name}</span>
    </div>
    <span className="text-sm text-gray-600">Progress: {progress}%</span>
  </div>
);

const CompletedCourseCard = ({
  index,
  name,
  completionDate,
}: {
  index: number;
  name: string;
  completionDate: string;
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-2">

    <div className="flex items-center gap-3">
      <div className="w-2 h-2 bg-black rounded-full flex-shrink-0" />
      <h4 className="font-medium text-black">Course {index + 1}:</h4>
      <span className="font-normal text-gray-900">{name}</span>
    </div>
    <span className="text-sm text-gray-600">
      Completion Date: {completionDate}
    </span>
  </div>
);

const MetricCard = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) => {
  const [textColor] = color.split(" ");
  return (
    <div className="">
      <p className="flex text-sm text-gray-600 mb-1">{title}: &nbsp;

        <span className={`text-2xl font-bold ${textColor}`}>{value}</span>
      </p>

    </div>
  );
};
