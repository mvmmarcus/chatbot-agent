import { NextResponse } from "next/server";
import { APIError, errorHandler } from "@/lib/error-handler";
import { authService } from "@/services/auth.service";
import { sessionService } from "@/services/session.service";
import { cookies } from "next/headers";
import { HttpMessages, HttpStatus } from "@/shared/types/http";

export const POST = async () => {
  try {
    const cookieStorage = await cookies();

    const accessToken = cookieStorage.get("sb-access-token")?.value;

    const user = await authService.getUser(accessToken);

    if (!user) {
      throw new APIError(HttpMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
    }

    const sessionId = await sessionService.createSession(user.id);

    cookieStorage.set("@AIChatbot:userSession", sessionId);

    return NextResponse.json({
      sessionId,
    });
  } catch (error) {
    return errorHandler(error);
  }
};
