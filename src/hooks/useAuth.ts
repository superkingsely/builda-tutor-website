import { useApiMutation } from "@/lib/api/hooks";
import { useRouter } from "next/navigation";
import { setCookie, deleteCookie } from "cookies-next";
import { showToast } from "@/lib/showNotification";
import { apiConfig } from "@/lib/api/config";
import { getCookie } from "cookies-next/client";

interface RegisterData {
  email: string;
  password: string;
  phoneNumber: string;
}

interface LoginData {
  email: string;
  password: string;
}

export interface CompleteProfileData {
  phone: string;
  username?: string;
  studentName: string;
  guardianName: string;
  guardianPhone: string;
  age?: string;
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

interface LoginAuthResponse {
  responseCode: string;
  responseMsg: string;
  responseData: {
    token: string;
    refreshToken?: string;
    userDetails: {
      id: string;
      email: string;
      phone: string | null;
      studentName: string | null;
      role?: string;
      isProfileActive: boolean;
    };
  };
}

export function useRegister() {
  const router = useRouter();

  return useApiMutation<AuthResponse, RegisterData>(
    apiConfig.endpoints.auth.signup,
    "POST",
    {
      onSuccess: (data) => {
        showToast({
          type: "success",
          message: data.message || "Registration successful! Please login.",
        });
        router.push("/auth/login");
      },
      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseData ||
            "Registration failed. Please try again.",
        });
      },
    }
  );
}

export function useLogin() {
  const router = useRouter();

  return useApiMutation<LoginAuthResponse, LoginData>(
    apiConfig.endpoints.auth.login,
    "POST",
    {
      onSuccess: (data) => {
        const { token, refreshToken, userDetails } = data.responseData;

        // Store tokens
        setCookie("auth_token", token, {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        });

        setCookie("refresh_token", refreshToken ?? "", {
          maxAge: 60 * 60 * 24 * 30,
          path: "/",
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        });

        // Store user data (role is optional / unused)
        setCookie("user_data", JSON.stringify(userDetails), {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
        });

        showToast({
          type: "success",
          message: data.responseMsg || "Login successful!",
        });

        router.push("/auth/complete-profile");
      },

      onError: (error) => {
        showToast({
          type: "error",
          message:
            error.response?.data?.responseMsg ||
            "Login failed. Please check your credentials.",
        });
      },
    }
  );
}

export function useCompleteProfile() {
  const router = useRouter();

  return useApiMutation<AuthResponse, CompleteProfileData>(
    apiConfig.endpoints.auth.completeProfile,
    "PUT",
    {
      onSuccess: (data) => {
        // Get existing user cookie
        const userCookie = getCookie("user_data");
        let userData = userCookie ? JSON.parse(userCookie as string) : {};

        // Update the profileComplete flag
        userData.profileComplete = true;

        // Save back to cookies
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
export function useForgotPassword() {
  const router = useRouter();

  return useApiMutation<AuthResponse, ForgotPasswordData>(
    apiConfig.endpoints.auth.forgotPassword,
    "POST",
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

export function useResetPassword() {
  const router = useRouter();

  return useApiMutation<AuthResponse, ResetPasswordData>(
    apiConfig.endpoints.auth.resetPassword,
    "POST",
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

export function useLogout() {
  const router = useRouter();

  return useApiMutation<AuthResponse, void>(
    apiConfig.endpoints.auth.logout,
    "POST",
    {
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
    }
  );
}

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
