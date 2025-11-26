"use client";

import React from "react";
import {
  BookOpen,
  Users,
  GraduationCap,
  School,
  Package,
  Download,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AdminStatCard } from "../Reuseables/AdminStatCard";


const userActivityData = [
  { month: "Apr", value: 450 },
  { month: "May", value: 250 },
  { month: "Jun", value: 550 },
  { month: "Jul", value: 350 },
  { month: "Aug", value: 700 },
  { month: "Sept", value: 950 },
  { month: "Oct", value: 450 },
  { month: "Nov", value: 850 },
  { month: "Dec", value: 650 },
  { month: "Jan", value: 750 },
];

const financialData = [
  { month: "Jan", revenue: 850, courseSold: 450 },
  { month: "Feb", revenue: 900, courseSold: 300 },
  { month: "Mar", revenue: 650, courseSold: 650 },
  { month: "Apr", revenue: 700, courseSold: 200 },
  { month: "May", revenue: 250, courseSold: 200 },
  { month: "Jun", revenue: 300, courseSold: 250 },
  { month: "Jul", revenue: 850, courseSold: 600 },
  { month: "Aug", revenue: 900, courseSold: 550 },
  { month: "Sept", revenue: 700, courseSold: 300 },
  { month: "Oct", revenue: 350, courseSold: 350 },
  { month: "Nov", revenue: 250, courseSold: 200 },
  { month: "Dec", revenue: 950, courseSold: 150 },
];



const AdminHome: React.FC = () => {

  return (
    <div className="md:p-4 lg:p-8">
      <div className="flex justify-end mb-6">
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg flex items-center gap-2">
          <span className="text-xl">+</span>
          Create Course
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-5 gap-6 mb-8">
        <AdminStatCard
          icon={GraduationCap}
          value="1450"
          label="No. of Students"
          color="#ff9f43"
          percentage={60}
        />
        <AdminStatCard
          icon={BookOpen}
          value="100"
          label="No. of Courses"
          color="#a55eea"
          percentage={45}
        />
        <AdminStatCard
          icon={Package}
          value="300"
          label="Completed Course"
          color="#ffc107"
          percentage={55}
        />
        <AdminStatCard
          icon={School}
          value="20"
          label="No. of Schools"
          color="#ff6b6b"
          percentage={35}
        />
        <AdminStatCard
          icon={Users}
          value="30"
          label="No. of Mentors"
          color="#4b4b4b"
          percentage={50}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* User Activities */}
        <div className="col-span-2 bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Users Activities
            </h2>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-2">
                Monthly <ChevronDown className="w-4 h-4" />
              </button>
              <button className="p-2 border border-gray-300 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                stroke="#888"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#888" style={{ fontSize: "12px" }} />
              <Tooltip />
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="#ff9f43"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="#ff9f43"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#ff9f43"
                strokeWidth={3}
                fill="url(#colorValue)"
                dot={{ fill: "#ff9f43", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Course Completion */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Course Completion
            </h2>
            <button className="p-2 border border-gray-300 rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-center h-64">
            <div className="relative w-48 h-48">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="#f3f4f6"
                  strokeWidth="24"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="#ff9f43"
                  strokeWidth="24"
                  fill="none"
                  strokeDasharray={`${70 * 5.03} 503`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-800">
                    70%
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 text-xs text-gray-500">
                0%
              </div>
              <div className="absolute bottom-0 right-0 text-xs text-gray-500">
                100%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Top Performing Courses */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Top Performing Courses
            </h2>
            <button className="p-2 border border-gray-300 rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { title: "Basic UI/UX Design Fundamentals", width: "90%", views: 100 },
              { title: "Basic Front-end Fundamentals", width: "60%", views: 60 },
              { title: "Basic Back-end Fundamentals", width: "40%", views: 40 },
            ].map((course, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    {course.title}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{ width: course.width }}
                    ></div>
                  </div>
                </div>
                <span className="ml-4 text-sm text-gray-500">
                  {course.views} views
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Analysis */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Financial Analysis
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span className="text-xs text-gray-600">
                  Total Revenue
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-xs text-gray-600">
                  Course Sold
                </span>
              </div>
              <button className="p-2 border border-gray-300 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={financialData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                stroke="#888"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#888" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Bar
                dataKey="revenue"
                fill="#ff9f43"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="courseSold"
                fill="#a55eea"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

  );
};

export default AdminHome;
