import { useState } from "react";

const initialTickets = [
  { id: 1, subject: "Cannot export report", customer: "Ava Stone", status: "open", priority: "high" },
  { id: 2, subject: "Update billing email", customer: "Leo Park", status: "pending", priority: "normal" },
  { id: 3, subject: "Keyboard shortcut issue", customer: "Mina Cole", status: "resolved", priority: "normal" },
  { id: 4, subject: "Login code expired", customer: "Noah Reed", status: "open", priority: "high" },
];

function TicketCard({ ticket, onResolve }) {
  return (
    <li>
      <h2>{ticket.subject}</h2>
      <p>{ticket.customer} · {ticket.priority} priority · {ticket.status}</p>
      <button
        type="button"
        disabled={ticket.status === "resolved"}
        onClick={() => onResolve(ticket.id)}
      >
        {ticket.status === "resolved" ? "Resolved" : "Mark resolved"}
      </button>
    </li>
  );
}

export default function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  function resolveTicket(ticketId) {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: "resolved" }
          : ticket,
      ),
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const visibleTickets = tickets.filter((ticket) => {
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    const searchableText = `${ticket.subject} ${ticket.customer}`.toLowerCase();
    const matchesQuery = searchableText.includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  // Counts come from the source list, so filtering the screen does not change them.
  const openCount = tickets.filter((ticket) => ticket.status === "open").length;
  const unresolvedCount = tickets.filter((ticket) => ticket.status !== "resolved").length;

  return (
    <main>
      <h1>Support inbox</h1>
      <p>{openCount} open · {unresolvedCount} unresolved</p>

      <div className="filters">
        <label>
          Search
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Subject or customer"
          />
        </label>
        <label>
          Status
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
          </select>
        </label>
      </div>

      {visibleTickets.length === 0 ? (
        <p>No tickets match the current filters.</p>
      ) : (
        <ul>
          {visibleTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} onResolve={resolveTicket} />
          ))}
        </ul>
      )}
    </main>
  );
}
