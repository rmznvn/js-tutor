const incidents = [
  { id: 1, title: "Checkout latency", occurredAt: "2026-12-11T06:15:00Z" },
  { id: 2, title: "Search recovered", occurredAt: "2026-12-11T08:40:00Z" },
  { id: 3, title: "Invalid legacy record", occurredAt: "not-a-date" },
];

const offices = [
  {
    id: "london",
    label: "London",
    locale: "en-GB",
    timeZone: "Europe/London",
    formatIncident(incident) {
      // The method reads configuration from its receiver through this.
      const date = new Date(incident.occurredAt);
      if (Number.isNaN(date.getTime())) return `${incident.title} — invalid date`;

      const formatter = new Intl.DateTimeFormat(this.locale, {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: this.timeZone,
      });
      return `${incident.title} — ${formatter.format(date)}`;
    },
  },
  {
    id: "new-york",
    label: "New York",
    locale: "en-US",
    timeZone: "America/New_York",
    formatIncident(incident) {
      const date = new Date(incident.occurredAt);
      if (Number.isNaN(date.getTime())) return `${incident.title} — invalid date`;

      return `${incident.title} — ${new Intl.DateTimeFormat(this.locale, {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: this.timeZone,
      }).format(date)}`;
    },
  },
  {
    id: "tokyo",
    label: "Tokyo",
    locale: "ja-JP",
    timeZone: "Asia/Tokyo",
    // Reuse the same method implementation while keeping a different receiver.
    formatIncident: null,
  },
];

// Copy the London method by reference. When called as tokyo.formatIncident(),
// its receiver is still the Tokyo object, so this refers to Tokyo.
offices[2].formatIncident = offices[0].formatIncident;

const officeSelect = document.querySelector("#office");
const incidentList = document.querySelector("#incidents");

function renderIncidents() {
  const office = offices.find((item) => item.id === officeSelect.value);
  if (!office) {
    incidentList.textContent = "Office not found.";
    return;
  }

  // Passing office.formatIncident directly would lose its receiver inside map.
  // bind creates a new function whose this value is permanently set to office.
  const formatForOffice = office.formatIncident.bind(office);
  const labels = incidents.map(formatForOffice);

  incidentList.replaceChildren();
  labels.forEach((label) => {
    const item = document.createElement("li");
    item.textContent = label;
    incidentList.append(item);
  });
}

offices.forEach((office) => {
  const option = document.createElement("option");
  option.value = office.id;
  option.textContent = office.label;
  officeSelect.append(option);
});

officeSelect.addEventListener("change", renderIncidents);
renderIncidents();
