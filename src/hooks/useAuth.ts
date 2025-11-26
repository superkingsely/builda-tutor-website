import { useApiMutation } from "@/lib/api/hooks";
import { useRouter } from "next/navigation";
import { setCookie, deleteCookie } from "cookies-next";
import { showToast } from "@/lib/showNotification";

interface RegisterData {
  email: string;
  password: string;
  phoneNumber: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface CompleteProfileData {
  studentName: string;
  guardianName: string;
  guardianPhone: string;
  age: string;
  profileImage?: string;
}

interface ForgotPasswordData {
  email: string;
}

interface ResetPasswordData {
  email: string;
  token: string;
  newPassword: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    refreshToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: "student" | "admin" | "parent";
      profileComplete?: boolean;
    };
  };
}

export function useRegister() {
  const router = useRouter();

  return useApiMutation<AuthResponse, RegisterData>("/profile", "post", {
    onSuccess: (data) => {
      showToast({
        type: "success",
        message: data.message || "Registration successful! Please login.",
      });

      // Redirect to login page after successful registration
      router.push("/auth/login");
    },
    onError: (error) => {
      showToast({
        type: "error",
        message:
          error.response?.data?.responseMsg ||
          "Registration failed. Please try again.",
      });
    },
  });
}

// Login Hook - Checks profile completion and redirects accordingly
export function useLogin() {
  const router = useRouter();

  return useApiMutation<AuthResponse, LoginData>("/auth/login", "post", {
    onSuccess: (data) => {
      // Store auth tokens
      setCookie("auth_token", data.data.token, {
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      setCookie("refresh_token", data.data.refreshToken, {
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      setCookie("user_role", data.data.user.role, {
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
        sameSite: "lax",
      });

      setCookie("user_data", JSON.stringify(data.data.user), {
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });

      showToast({
        type: "success",
        message: data.message || "Login successful!",
      });

      if (
        data.data.user.role === "student" &&
        !data.data.user.profileComplete
      ) {
        router.push("/students/complete-profile");
        return;
      }

      const roleRoutes: Record<string, string> = {
        student: "/students",
        admin: "/admin",
        parent: "/parent",
      };

      router.push(roleRoutes[data.data.user.role] || "/");
    },
    onError: (error) => {
      showToast({
        type: "error",
        message:
          error.response?.data?.responseMsg ||
          "Login failed. Please check your credentials.",
      });
    },
  });
}

export function useCompleteProfile() {
  const router = useRouter();

  return useApiMutation<AuthResponse, CompleteProfileData>(
    "/auth/profile",
    "put",
    {
      onSuccess: (data) => {
        const userData = JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("user_data")) ||
            "{}"
        );
        userData.profileComplete = true;

        setCookie("user_data", JSON.stringify(userData), {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
        });

        showToast({
          type: "success",
          message: data.message || "Profile completed successfully!",
        });
        router.push("/students");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg ||
            "Failed to complete profile. Please try again.",
        });
      },
    }
  );
}

// Forgot Password Hook
export function useForgotPassword() {
  const router = useRouter();

  return useApiMutation<AuthResponse, ForgotPasswordData>(
    "/auth/forgot-password",
    "post",
    {
      onSuccess: (data) => {
        showToast({
          type: "success",
          message:
            data.message || "Password reset instructions sent to your email!",
        });

        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg ||
            "Failed to send reset instructions.",
        });
      },
    }
  );
}

// Reset Password Hook
export function useResetPassword() {
  const router = useRouter();

  return useApiMutation<AuthResponse, ResetPasswordData>(
    "/auth/reset-password",
    "post",
    {
      onSuccess: (data) => {
        showToast({
          type: "success",
          message: data.message || "Password reset successful!",
        });

        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg || "Failed to reset password.",
        });
      },
    }
  );
}

// Logout Hook
export function useLogout() {
  const router = useRouter();

  return useApiMutation<AuthResponse, void>("/auth/logout", "post", {
    onSuccess: () => {
      // Clear all auth cookies
      deleteCookie("auth_token");
      deleteCookie("refresh_token");
      deleteCookie("user_role");
      deleteCookie("user_data");

      showToast({
        type: "success",
        message: "Logged out successfully!",
      });

      router.push("/auth/login");
    },
    onError: () => {
      // Clear cookies even on error
      deleteCookie("auth_token");
      deleteCookie("refresh_token");
      deleteCookie("user_role");
      deleteCookie("user_data");

      router.push("/auth/login");
    },
  });
}

// Get Current User Hook
export function useCurrentUser() {
  const router = useRouter();

  const clearAuthAndRedirect = () => {
    deleteCookie("auth_token");
    deleteCookie("refresh_token");
    deleteCookie("user_role");
    deleteCookie("user_data");
    router.push("/auth/login");
  };

  return {
    clearAuthAndRedirect,
  };
}
