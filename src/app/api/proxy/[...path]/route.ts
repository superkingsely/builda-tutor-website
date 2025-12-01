import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://dev-biuda-backend.onrender.com";

async function proxyRequest(
  request: NextRequest,
  path: string,
  method: string
) {
  try {
    const url = `${API_BASE_URL}${path}`;
    console.log(`🔄 [PROXY] ${method} ${url}`);

    // Get request body for non-GET/DELETE requests
    let body = null;
    if (method !== "GET" && method !== "DELETE" && method !== "HEAD") {
      const contentType = request.headers.get("content-type");

      // Handle different content types
      if (contentType?.includes("multipart/form-data")) {
        body = await request.formData();
      } else if (contentType?.includes("application/json")) {
        try {
          body = await request.json();
        } catch (e) {
          console.log("⚠️ No JSON body");
        }
      } else {
        try {
          body = await request.text();
        } catch (e) {
          console.log("⚠️ No body");
        }
      }
    }

    // Forward headers from client
    const headers: HeadersInit = {
      "Content-Type": request.headers.get("content-type") || "application/json",
    };

    // Forward Authorization header if present
    const authToken = request.headers.get("authorization");
    if (authToken) {
      headers["Authorization"] = authToken;
    }

    // Forward cookies if present
    const cookies = request.headers.get("cookie");
    if (cookies) {
      headers["Cookie"] = cookies;
    }

    // Make the proxied request
    const fetchOptions: RequestInit = {
      method,
      headers,
    };

    // Add body if it exists
    if (body) {
      if (body instanceof FormData) {
        fetchOptions.body = body;
        // Remove Content-Type to let browser set it with boundary
        delete (headers as any)["Content-Type"];
      } else if (typeof body === "string") {
        fetchOptions.body = body;
      } else {
        fetchOptions.body = JSON.stringify(body);
      }
    }

    const response = await fetch(url, fetchOptions);

    console.log(`✅ [PROXY] Status: ${response.status}`);

    // Get response data
    const contentType = response.headers.get("content-type");
    let data;

    if (contentType?.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    // Create response with same status code
    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });

    // Forward response headers
    response.headers.forEach((value, key) => {
      // Skip headers that shouldn't be forwarded
      if (
        !["content-encoding", "content-length", "transfer-encoding"].includes(
          key.toLowerCase()
        )
      ) {
        nextResponse.headers.set(key, value);
      }
    });

    return nextResponse;
  } catch (error: any) {
    console.error("❌ [PROXY] Error:", error.message);

    return NextResponse.json(
      {
        success: false,
        responseMsg: error.message || "Proxy request failed",
        error: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return proxyRequest(request, `/${path.join("/")}`, "POST");
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;

  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();
  const fullPath = queryString
    ? `/${path.join("/")}?${queryString}`
    : `/${path.join("/")}`;

  return proxyRequest(request, fullPath, "GET");
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return proxyRequest(request, `/${path.join("/")}`, "PUT");
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return proxyRequest(request, `/${path.join("/")}`, "DELETE");
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return proxyRequest(request, `/${path.join("/")}`, "PATCH");
}
