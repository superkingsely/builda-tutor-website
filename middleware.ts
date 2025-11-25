import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define route access rules
const publicRoutes = [
  "/auth/login",
  "/auth/signup",
  "/auth/forget-password",
  "/auth/verify",
];
const authRoutes = [
  "/auth/login",
  "/auth/signup",
  "/auth/forget-password",
  "/auth/verify",
];
const studentRoutes = [
  "/students",
  "/students/courses",
  "/students/progress-report",
  "/students/profile",
  "/students/messages",
  "/students/delete-account",
];
const adminRoutes = ["/admin"]; // Temporarily public
const parentRoutes = ["/parent"]; // Temporarily public

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get tokens from cookies
  const authToken = request.cookies.get("auth_token")?.value;
  const userRole = request.cookies.get("user_role")?.value;

  // Allow public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    // If already authenticated and trying to access auth pages, redirect to dashboard
    if (authToken && authRoutes.some((route) => pathname.startsWith(route))) {
      if (userRole === "student") {
        return NextResponse.redirect(new URL("/students", request.url));
      } else if (userRole === "admin") {
        return NextResponse.redirect(new URL("/admin", request.url));
      } else if (userRole === "parent") {
        return NextResponse.redirect(new URL("/parent", request.url));
      }
    }
    return NextResponse.next();
  }

  // Check if accessing complete-profile route
  if (pathname.startsWith("/auth/complete-profile")) {
    if (!authToken) {
      return NextResponse.redirect(new URL("/auth/signup", request.url));
    }
    return NextResponse.next();
  }

  // Protect student routes
  if (studentRoutes.some((route) => pathname.startsWith(route))) {
    if (!authToken) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (userRole !== "student") {
      return NextResponse.redirect(new URL("/403", request.url));
    }

    return NextResponse.next();
  }

  // Admin routes (temporarily allow public access)
  if (adminRoutes.some((route) => pathname.startsWith(route))) {
    // TODO: Uncomment when admin endpoints are ready
    // if (!authToken) {
    //   return NextResponse.redirect(new URL('/auth/login', request.url))
    // }
    // if (userRole !== 'admin') {
    //   return NextResponse.redirect(new URL('/403', request.url))
    // }
    return NextResponse.next();
  }

  // Parent routes (temporarily allow public access)
  if (parentRoutes.some((route) => pathname.startsWith(route))) {
    // TODO: Uncomment when parent endpoints are ready
    // if (!authToken) {
    //   return NextResponse.redirect(new URL('/auth/login', request.url))
    // }
    // if (userRole !== 'parent') {
    //   return NextResponse.redirect(new URL('/403', request.url))
    // }
    return NextResponse.next();
  }

  // Default: redirect to login if no token
  if (!authToken && pathname !== "/") {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
