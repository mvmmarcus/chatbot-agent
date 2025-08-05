import { NextRequest, NextResponse } from "next/server";
import { APIError, errorHandler } from "@/lib/error-handler";
import { authService } from "@/services/auth.service";
import { chatService } from "@/services/chat.service";
import { HttpMessages, HttpStatus } from "@/shared/types/http";
import { validateRequest } from "@/lib/zod";
import { chatSchemas } from "@/schemas/chat";
import { ChatResponseMessages } from "../types";
import { cookies } from "next/headers";

export const POST = async (req: NextRequest) => {
  try {
    const data = await req.json();

    const { messages } = validateRequest(data, chatSchemas.create);

    if (!messages) {
      throw new APIError(
        ChatResponseMessages.BAD_REQUEST,
        HttpStatus.BAD_REQUEST
      );
    }

    const cookieStorage = await cookies();

    const accessToken = cookieStorage.get("sb-access-token")?.value;
    const sessionId = cookieStorage.get("@AIChatbot:userSession")?.value;

    const user = await authService.getUser(accessToken);

    if (!user || !sessionId) {
      throw new APIError(HttpMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
    }

    const stream = await chatService.create({
      userId: user.id,
      sessionId,
      messages,
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/plain",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    return errorHandler(error);
  }
};
