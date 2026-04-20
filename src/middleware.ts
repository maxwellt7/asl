import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/lp/")) {
    return NextResponse.next();
  }

  const response = NextResponse.next();

  // Assign a variant cookie if not present
  const existingVariant = request.cookies.get("_variant")?.value;
  if (!existingVariant) {
    const variant = Math.random() < 0.5 ? "a" : "b";
    response.cookies.set("_variant", variant, {
      httpOnly: false,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
  }

  // Assign visitor ID if not present
  const existingVid = request.cookies.get("_vid")?.value;
  if (!existingVid) {
    const vid = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    response.cookies.set("_vid", vid, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
  }

  return response;
}

export const config = {
  matcher: ["/lp/:path*"],
};
