import { NextRequest, NextResponse } from "next/server";
import { APIError, errorHandler } from "@/lib/error-handler";
import { authService } from "@/services/auth.service";
import { cookies } from "next/headers";
import { HttpMessages, HttpStatus } from "@/shared/types/http";
import { apolloClient } from "@/lib/apollo-client";
import { GET_CHAT_LIST, GET_CHAT_LIST_BY_SESSION } from "@/lib/queries";
import { GetChatListResponse } from "@/shared/types/chat";

export const GET = async (req: NextRequest) => {
  try {
    const searchParams = req.nextUrl.searchParams;
    const showAll = Boolean(searchParams.get("showAll"));

    const cookieStorage = await cookies();

    const accessToken = cookieStorage.get("sb-access-token")?.value;
    const sessionId = cookieStorage.get("@AIChatbot:userSession")?.value;

    const user = await authService.getUser(accessToken);

    if (!user || !sessionId) {
      throw new APIError(HttpMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
    }

    const { data: queryData } = await apolloClient.query<GetChatListResponse>({
      query: showAll ? GET_CHAT_LIST : GET_CHAT_LIST_BY_SESSION,
      variables: showAll ? {} : { sessionId },
    });

    return NextResponse.json({
      messages:
        queryData?.chatsCollection?.edges?.map((item) => item.node) || [],
    });
  } catch (error) {
    return errorHandler(error);
  }
};
