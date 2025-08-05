import { APIError, errorHandler } from "@/lib/error-handler";
import { validateRequest } from "@/lib/zod";
import { authSchemas } from "@/schemas/auth";
import { authService } from "@/services/auth.service";
import { HttpStatus } from "@/shared/types/http";
import { NextResponse } from "next/server";
import { AuthResponseMessages } from "../types";
import { cookies } from "next/headers";
import { sessionService } from "@/services/session.service";

export const POST = async (req: Request) => {
  try {
    const data = await req.json();

    const { email, password } = validateRequest(data, authSchemas.signIn);

    if (!email || !password) {
      throw new APIError(
        AuthResponseMessages.BAD_REQUEST,
        HttpStatus.BAD_REQUEST
      );
    }

    const session = await authService.signUp(email, password);

    const sessionId = await sessionService.createSession(
      session?.user.id as string
    );

    const cookieStorage = await cookies();

    const response = NextResponse.json({
      message: AuthResponseMessages.SUCCESS_SIGN_UP,
      session,
    });

    const cookieConfig = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    };

    if (session) {
      cookieStorage.set("@AIChatbot:userSession", JSON.stringify(sessionId));
      cookieStorage.set("@AIChatbot:user", JSON.stringify(session.user));
      cookieStorage.set("sb-access-token", session.access_token);

      response.cookies.set({
        name: "sb-access-token",
        value: session.access_token,
        ...cookieConfig,
      });

      response.cookies.set({
        name: "@AIChatbot:userSession",
        value: sessionId,
        ...cookieConfig,
      });
    }

    return response;
  } catch (error) {
    return errorHandler(error);
  }
};
