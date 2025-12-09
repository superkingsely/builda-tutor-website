export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "",
  timeout: 60000,
  endpoints: {
    auth: {
      login: "/auth/login",
      signup: "/profile",
      refreshToken: "/auth/refresh-token",
      logout: "/auth/logout",
      verifyOtp: "/auth/verify-otp",
      forgotPassword: "/auth/forgot-password",
      resetPassword: "/auth/reset-password",
      completeProfile: "/profile",
    },
    student: {
      profile: "/student/profile",
      courses: "/courses",
      courseById: (id: string) => `/courses/full-data/${id}`,
      registerCourse: (id: string) => `/courses/register/${id}`,
      courseProgress: "/progress/all",
      progressById: (id: string) => `/progress/${id}`,
      quiz: "/quiz",
      quizById: (id: string) => `/quiz/${id}`,
      quizByLessonId: (lessonId: string) => `/quiz/lesson/${lessonId}`,
      submitQuiz: "/progress/record/lesson",
      messages: "/student/messages",
      updateProfile: "/student/profile",
      deleteAccount: "/student/account",
    },
    admin: {
      dashboard: "/admin/dashboard",
      students: "/admin/students",
      studentById: (id: string) => `/admin/students/${id}`,
      searchStudents: "/admin/students/search",
      createStudent: "/admin/students",
      updateStudent: (id: string) => `/admin/students/${id}`,
      deleteStudent: (id: string) => `/admin/students/${id}`,
      courses: "/admin/courses",
      courseById: (id: string) => `/admin/courses/${id}`,
      createCourse: "/admin/courses",
      updateCourse: (id: string) => `/admin/courses/${id}`,
      deleteCourse: (id: string) => `/admin/courses/${id}`,
      mentors: "/admin/mentors",
      mentorById: (id: string) => `/admin/mentors/${id}`,
      createMentor: "/admin/mentors",
      updateMentor: (id: string) => `/admin/mentors/${id}`,
      deleteMentor: (id: string) => `/admin/mentors/${id}`,
      transactions: "/admin/transactions",
      transactionById: (id: string) => `/admin/transactions/${id}`,
      blogs: "/admin/blogs",
      blogById: (id: string) => `/admin/blogs/${id}`,
      createBlog: "/admin/blogs",
      updateBlog: (id: string) => `/admin/blogs/${id}`,
      deleteBlog: (id: string) => `/admin/blogs/${id}`,
    },
    parent: {
      dashboard: "/parent/dashboard",
      children: "/parent/children",
      childById: (id: string) => `/parent/children/${id}`,
    },
  },
};

// Helper function to build endpoint URLs
export function buildEndpoint(
  endpoint: string | ((arg: string) => string),
  arg?: string
): string {
  if (typeof endpoint === "function" && arg) {
    return endpoint(arg);
  }
  return endpoint as string;
}
