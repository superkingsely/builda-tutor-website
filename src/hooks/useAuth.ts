import { useApiMutation } from "@/lib/api/hooks";
import { useRouter } from "next/navigation";
import { setCookie, deleteCookie } from "cookies-next";
import { showToast } from "@/lib/showNotification";
import { AxiosError } from "axios";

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

// Helper function to get user-friendly error messages
const getErrorMessage = (error: any): string => {
  console.log("Registration error:", error);

  // Check if it's a timeout error
  if (error?.code === "ECONNABORTED") {
    return "Request timeout. Please check your internet connection and try again.";
  }

  // Check if it's a network error
  if (error?.message === "Network Error") {
    return "Network error. Please check your internet connection.";
  }

  // Check for API response errors
  if (error?.response?.data?.responseMsg) {
    return error.response.data.responseMsg;
  }

  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // Check for validation errors
  if (error?.response?.data?.errors) {
    const errors = error.response.data.errors;
    const firstError = Object.values(errors)[0];
    if (Array.isArray(firstError)) {
      return firstError[0];
    }
  }

  // Status-based messages
  if (error?.response?.status === 400) {
    return "Invalid request. Please check your input.";
  }

  if (error?.response?.status === 409) {
    return "This email is already registered. Please login instead.";
  }

  if (error?.response?.status === 500) {
    return "Server error. Please try again later.";
  }

  // Default message
  return "Registration failed. Please try again.";
};

export function useRegister() {
  const router = useRouter();

  return useApiMutation<AuthResponse, RegisterData>("/profile", "post", {
    onSuccess: (data) => {
      console.log("Registration successful:", data);

      showToast({
        type: "success",
        message: data.message || "Registration successful! Please login.",
        duration: 3000,
      });

      // Small delay before redirect to ensure toast is visible
      setTimeout(() => {
        router.push("/auth/login");
      }, 1000);
    },
    onError: (error) => {
      console.log("Mutation error:", error);

      const errorMessage = getErrorMessage(error);

      showToast({
        type: "error",
        message: errorMessage,
        duration: 4000,
      });
    },
  });
}

// Login Hook
export function useLogin() {
  const router = useRouter();

  return useApiMutation<AuthResponse, LoginData>("/auth/login", "post", {
    onSuccess: (data) => {
      setCookie("auth_token", data.data.token, {
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      setCookie("refresh_token", data.data.refreshToken, {
        maxAge: 60 * 60 * 24 * 30,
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
        router.push("/auth/complete-profile");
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
      const errorMessage = getErrorMessage(error);

      showToast({
        type: "error",
        message: errorMessage,
        duration: 4000,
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
        const errorMessage = getErrorMessage(error);

        showToast({
          type: "error",
          message: errorMessage,
          duration: 4000,
        });
      },
    }
  );
}

export function useLogout() {
  const router = useRouter();

  return useApiMutation<AuthResponse, void>("/auth/logout", "post", {
    onSuccess: () => {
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
      deleteCookie("auth_token");
      deleteCookie("refresh_token");
      deleteCookie("user_role");
      deleteCookie("user_data");

      router.push("/auth/login");
    },
  });
}
