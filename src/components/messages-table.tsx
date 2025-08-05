"use client";

import { Card, CardContent } from "./ui/card";
import { apiHelper } from "@/lib/api";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Message } from "@/shared/types/chat";
import { Skeleton } from "./ui/skeleton";
import { useQuery } from "@tanstack/react-query";

export function MessagesTable() {
  const { data } = useQuery({
    queryKey: ["/api/chat/list"],
    queryFn: () =>
      apiHelper.get<{ messages: Message[] }>("/api/chat/list?showAll=true"),
  });

  if (!data?.messages) {
    return <Skeleton className="w-full h-[360px] rounded-xl mx-auto" />;
  }

  return (
    <main className="flex flex-col w-full mx-auto">
      <Card className="w-full">
        <CardContent>
          <Table title="Messages">
            <TableCaption>
              A list of the <b>authenticated</b> user messages.
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>User ID</TableHead>
                <TableHead>Session ID</TableHead>
                <TableHead>Created at</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.messages.map((message) => (
                <TableRow key={message.id}>
                  <TableCell>{message.id}</TableCell>
                  <TableCell>{message.role}</TableCell>
                  <TableCell>{message.content}</TableCell>
                  <TableCell>{message.user_id}</TableCell>
                  <TableCell>{message.session_id}</TableCell>
                  <TableCell>{message.created_at}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
