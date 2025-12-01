const isDevelopment = process.env.NODE_ENV === "development";

export const apiConfig = {
  // Actual API URL (used by proxy)
  actualApiUrl: process.env.NEXT_PUBLIC_API_URL || "",

  timeout: 60000,

  endpoints: {
    auth: {
      login: "/auth/login",
      signup: "/profile",
      refreshToken: "/auth/refresh-token",
      logout: "/auth/logout",
      verifyOtp: "/auth/verify-otp",
      forgotPassword: "/auth/forgot-password",
      completeProfile: "/profile",
    },
    student: {
      profile: "/student/profile",
      courses: "/student/courses",
      progress: "/student/progress",
      messages: "/student/messages",
    },
    admin: {
      dashboard: "/admin/dashboard",
      students: "/admin/students",
      courses: "/admin/courses",
      mentors: "/admin/mentors",
      transactions: "/admin/transactions",
      blogs: "/admin/blogs",
    },
    parent: {
      dashboard: "/parent/dashboard",
      children: "/parent/children",
    },
  },
};
