import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const publicPaths = ["/", "/login", "/terms", "/privacy", "/banned"];

function isPublicPath(pathname: string): boolean {
  if (publicPaths.includes(pathname)) return true;
  if (pathname.startsWith("/api/auth")) return true;
  if (/^\/listings\/[^/]+$/.test(pathname)) return true;
  return false;
}

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth?.user;
  const session = req.auth as unknown as {
    isAdmin?: boolean;
    isBanned?: boolean;
    user?: { id: string };
  };

  if (isPublicPath(pathname)) {
    if (pathname === "/login" && isLoggedIn) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  if (!isLoggedIn) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (session.isBanned && pathname !== "/banned") {
    return NextResponse.redirect(new URL("/banned", req.url));
  }

  if (pathname.startsWith("/admin") && !session.isAdmin) {
    return NextResponse.rewrite(new URL("/not-found", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.svg|og-default.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
