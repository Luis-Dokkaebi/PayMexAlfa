import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken, readAccessCode, timingSafeEqual } from "@/lib/access";

/**
 * VIP gate. When ACCESS_CODE is set, every page requires the access cookie.
 * When ACCESS_CODE is empty, the platform is open.
 */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  const code = readAccessCode();
  if (!code) {
    return NextResponse.next();
  }

  const cookie = request.cookies.get(ACCESS_COOKIE)?.value ?? "";
  const expected = await accessToken(code);
  if (timingSafeEqual(cookie, expected)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/access";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!access|_next/static|_next/image|brand/|favicon.ico|icon.png|apple-icon.png).*)"],
};
