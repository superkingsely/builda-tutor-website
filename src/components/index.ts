import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import CompleteProfile from "./Student/CompleteProfile";
import ForgetPassword from "./Auth/ForgetPassword";
import VerifyOtp from "./Auth/VerifyOtp";

// Sidebar Header
import { Sidebar } from "./Header/Sidebar";
import { DashboardHeader } from "./Header/DasboardHeader";
import { AdminSidebar } from "./Header/AdminSidebar";
import { AdminHeader } from "./Header/AdminHeader";

// Student
import { StudDashboardLayout } from "./Student/DashboardLayout";
import { CoursesLayout } from "./Student/AllCourses";
import { ProgressReportLayout } from "./Student/ProgressReport";
import { StudentProfile } from "./Student/StudentProfile";
import { ChatMessages } from "./Student/ChatMessages";
import { DeleteAccountContent } from "./Student/DeleteAccount";
import CourseDetailPage from "./Student/CourseDetailPage";
import CourseDetailSkeleton from "./Reuseables/CourseDetailSkeleton";
import QuizPage from "./Student/QuizPage";

// Admin
import AdminHome from "./Admin/AdminHome";
import AllCoursesAdmin from "./Admin/Allcourses";
import AllMentorsAdmin from "./Admin/AllMentors";
import AllStudents from "./Admin/AllStudents";
import StudentDetailPage from "./Admin/StudentDetailPage";
import TransactionsPage from "./Admin/AllTransactions";
import AllBlogs from "./Admin/AllBlogs";

export {
  Login,
  Signup,
  CompleteProfile,
  ForgetPassword,
  VerifyOtp,
  StudDashboardLayout,
  Sidebar,
  DashboardHeader,
  CoursesLayout,
  ProgressReportLayout,
  StudentProfile,
  ChatMessages,
  DeleteAccountContent,
  AdminHeader,
  AdminSidebar,
  AdminHome,
  AllCoursesAdmin,
  AllMentorsAdmin,
  AllStudents,
  StudentDetailPage,
  TransactionsPage,
  AllBlogs,
  CourseDetailPage,
  CourseDetailSkeleton,
  QuizPage,
};
