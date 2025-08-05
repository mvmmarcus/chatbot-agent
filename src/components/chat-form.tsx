"use client";

import { Card, CardContent, CardHeader } from "./ui/card";
import { ChatComponent } from "./chat";
import { Skeleton } from "./ui/skeleton";
import { Message } from "@/shared/types/chat";
import { useQuery } from "@tanstack/react-query";
import { apiHelper } from "@/lib/api";

export function ChatForm() {
  const { data, isFetching, error } = useQuery({
    queryKey: ["/api/chat/list"],
    queryFn: () => apiHelper.get<{ messages: Message[] }>("/api/chat/list"),
  });

  return (
    <main className="flex flex-1 flex-col items-center justify-center w-full mx-auto">
      {isFetching ? (
        <Skeleton className="w-full h-[360px] max-w-[760px] rounded-xl mx-auto" />
      ) : (
        <Card>
          <CardHeader>AI Chatbot</CardHeader>
          <CardContent>
            <ChatComponent historyMessages={data?.messages || []} />
          </CardContent>
        </Card>
      )}
      {error && <div>Error loading chat messages.</div>}
    </main>
  );
}
