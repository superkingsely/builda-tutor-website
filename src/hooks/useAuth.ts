import { useApiMutation } from "@/lib/api/hooks";
import { useRouter } from "next/navigation";
import { setCookie } from "cookies-next";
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

interface UpdateProfile {
  phone: string;
  username: string;
  studentName: string;
  guardianName: string;
  guardianPhone: string;
}
interface AuthResponse {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: "student" | "admin" | "parent";
  };
}

export function useLogin() {
  const router = useRouter();

  return useApiMutation<AuthResponse, LoginData>("/auth/login", "post", {
    onSuccess: (data) => {
      setCookie("auth_token", data.token, {
        maxAge: 60 * 60 * 24 * 7,
      });
      setCookie("refresh_token", data.refreshToken, {
        maxAge: 60 * 60 * 24 * 30,
      });
      setCookie("user_role", data.user.role);

      showToast({
        type: "success",
        message: "Login successful!",
      });

      // Redirect based on role
      const roleRoutes = {
        student: "/students",
        admin: "/admin",
        parent: "/parent",
      };
      router.push(roleRoutes[data.user.role]);
    },
    onError: (error) => {
      showToast({
        type: "error",
        message: error.response?.data?.message || "Login failed",
      });
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useApiMutation<AuthResponse, RegisterData>("/profile", "post", {
    onSuccess: (data) => {
      setCookie("auth_token", data.token, {
        maxAge: 60 * 60 * 24 * 7,
      });
      setCookie("refresh_token", data.refreshToken, {
        maxAge: 60 * 60 * 24 * 30,
      });
      setCookie("user_role", data.user.role);

      showToast({
        type: "success",
        message: "Registration successful!",
      });

      router.push("/complete-profile");
    },
    onError: (error) => {
      showToast({
        type: "error",
        message: error.response?.data?.message || "Registration failed",
      });
    },
  });
}

export function useCompleteProfile() {
  const router = useRouter();

  return useApiMutation<AuthResponse, UpdateProfile>("/profile", "put", {
    onSuccess: (data) => {
      setCookie("auth_token", data.token, {
        maxAge: 60 * 60 * 24 * 7,
      });
      setCookie("refresh_token", data.refreshToken, {
        maxAge: 60 * 60 * 24 * 30,
      });
      setCookie("user_role", data.user.role);

      showToast({
        type: "success",
        message: "Profile Updated Successful!",
      });

      router.push("/login");
    },
    onError: (error) => {
      showToast({
        type: "error",
        message: error.response?.data?.message || "Update Failed",
      });
    },
  });
}
