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

interface VerifyOtpData {
  email: string;
  otp: string;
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

// Register Hook
export function useRegister() {
  const router = useRouter();

  return useApiMutation<AuthResponse, RegisterData>("/profile", "post", {
    onSuccess: (data) => {
      // Store temporary auth data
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

      showToast({
        type: "success",
        message: data.message || "Registration successful!",
      });

      // Route to OTP verification
      router.push("/auth/complete-profile");
    },
    onError: (error) => {
      showToast({
        type: "error",
        message:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      });
    },
  });
}

// Verify OTP Hook
export function useVerifyOtp() {
  const router = useRouter();

  return useApiMutation<AuthResponse, VerifyOtpData>(
    "/auth/verify-otp",
    "post",
    {
      onSuccess: (data) => {
        showToast({
          type: "success",
          message: data.message || "Email verified successfully!",
        });

        // Route to complete profile
        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.message || "Invalid OTP. Please try again.",
        });
      },
    }
  );
}

// Complete Profile Hook
export function useCompleteProfile() {
  const router = useRouter();

  return useApiMutation<AuthResponse, CompleteProfileData>(
    "/auth/profile",
    "put",
    {
      onSuccess: (data) => {
        // Update user data in cookies
        setCookie("profile_complete", "true", {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
        });

        showToast({
          type: "success",
          message: data.message || "Profile completed successfully!",
        });

        // Route to login
        router.push("/auth/verify");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.message ||
            "Failed to complete profile. Please try again.",
        });
      },
    }
  );
}

// Login Hook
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

      // Store user data
      setCookie("user_data", JSON.stringify(data.data.user), {
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });

      showToast({
        type: "success",
        message: data.message || "Login successful!",
      });

      // Check if profile is complete
      if (
        data.data.user.role === "student" &&
        !data.data.user.profileComplete
      ) {
        router.push("/auth/complete-profile");
        return;
      }

      // Redirect based on role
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
          error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      });
    },
  });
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

        // Optionally redirect to a confirmation page
        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.message ||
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
          message: error.response?.data?.message || "Failed to reset password.",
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
      deleteCookie("profile_complete");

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
      deleteCookie("profile_complete");

      router.push("/auth/login");
    },
  });
}

// Get Current User Hook (for fetching user data)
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
