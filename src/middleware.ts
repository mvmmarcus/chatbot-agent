import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { authService } from "./services/auth.service";
import { UrlPaths } from "./shared/types/paths";

export async function middleware(req: NextRequest) {
  const cookieStorage = await cookies();

  const accessToken = cookieStorage.get("sb-access-token")?.value;

  const user = await authService.getUser(accessToken);

  if (!user) {
    return NextResponse.redirect(new URL(UrlPaths.SignIn, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin", "/api/chat/:path*"],
};
