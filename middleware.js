import { NextResponse } from "next/server";
import { verify } from "@/lib/session";

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/acces")) return NextResponse.next();

  const role = await verify(req.cookies.get("session")?.value);
  if (!role) return NextResponse.redirect(new URL("/acces", req.url));

  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && role !== "admin") {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };
