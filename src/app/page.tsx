import { TicketDashboard } from "@/features/tickets/ticket-dashboard";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">Support Tickets</h1>
      <TicketDashboard />
    </main>
  );
}
