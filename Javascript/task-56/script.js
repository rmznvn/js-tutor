const tickets = [
  { id: "A-1", subject: "Payment failed", priority: "high", createdAt: "2026-12-04T05:30:00Z" },
  { id: "A-2", subject: "Change email", priority: "normal", createdAt: "2026-12-04T02:00:00Z" },
  { id: "A-3", subject: "Broken record", priority: "high", createdAt: "invalid" },
];

const SLA_HOURS = { high: 2, normal: 8 };

function prepareSlaQueue(items, nowIso, locale = "en-GB") {
  const now = new Date(nowIso);
  if (Number.isNaN(now.getTime())) throw new Error("Invalid current time.");
  const dateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

  return items.map((ticket) => {
    const created = new Date(ticket.createdAt);
    const slaHours = SLA_HOURS[ticket.priority];
    if (Number.isNaN(created.getTime()) || slaHours === undefined) {
      return { ...ticket, status: "invalid", remainingMinutes: null, message: "Check ticket data" };
    }

    const deadline = new Date(created.getTime() + slaHours * 60 * 60 * 1000);
    const remainingMinutes = Math.ceil((deadline - now) / 60000);
    const status = remainingMinutes < 0 ? "overdue" : "open";
    const timing = remainingMinutes < 0
      ? `${Math.abs(remainingMinutes)} minute(s) overdue`
      : `${remainingMinutes} minute(s) remaining`;

    return { ...ticket, deadline, remainingMinutes, status, message: `${timing} · due ${dateFormatter.format(deadline)}` };
  }).toSorted((a, b) => {
    if (a.status === "invalid") return 1;
    if (b.status === "invalid") return -1;
    return a.remainingMinutes - b.remainingMinutes;
  });
}

function renderQueue(queue) {
  const list = document.querySelector("#tickets");
  list.replaceChildren();
  queue.forEach((ticket) => {
    const item = document.createElement("li");
    item.textContent = `${ticket.id} — ${ticket.subject}: ${ticket.message}`;
    item.dataset.status = ticket.status;
    list.append(item);
  });
}

renderQueue(prepareSlaQueue(tickets, "2026-12-04T07:00:00Z"));
