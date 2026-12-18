import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/secure")) {
    if (!request.cookies.get("refreshToken")) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  } else {
    if (request.cookies.get("refreshToken")) {
      return NextResponse.redirect(new URL("/secure", request.url));
    }
  }
}

export const config = {
  matcher: ["/secure", "/secure/:path*", "/"],
};
