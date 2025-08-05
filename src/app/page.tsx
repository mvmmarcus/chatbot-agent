import { ChatForm } from "@/components/chat-form";

export default function Home() {
  return (
    <main className="flex w-full h-full min-h-screen mx-auto max-w-4xl py-10 px-4 sm:px-16">
      <ChatForm />
    </main>
  );
}
