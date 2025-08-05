import { MessagesTable } from "@/components/messages-table";

export default function Admin() {
  return (
    <main className="w-full h-full min-h-screen mx-auto py-10 px-4 sm:px-16">
      <h2 className="mb-6">Messages</h2>

      <MessagesTable />
    </main>
  );
}
