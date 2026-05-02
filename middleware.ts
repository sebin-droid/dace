import { auth } from "@/auth";

export default auth((req) => {
  const protectedRoutes = ["/dashboard", "/admin", "/licenses", "/portal"];
  const isProtected = protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route));
  if (!req.auth && isProtected) {
    const url = new URL("/login", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return Response.redirect(url);
  }
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"]
};
