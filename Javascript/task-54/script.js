const ticket = {
  id: "SUP-104",
  status: "open",
  assignee: null,
  assign(user) {
    this.assignee = user;
    return `Assigned to ${user}`;
  },
  close(reason = "Resolved") {
    this.status = "closed";
    return `Closed: ${reason}`;
  },
};

function createAuditedCommand(action, actionName, auditEntries) {
  // The returned regular function receives its receiver from the eventual call site.
  return function auditedCommand(...args) {
    // apply forwards both the current receiver and the dynamic argument list.
    const result = action.apply(this, args);
    auditEntries.push({ action: actionName, result, at: new Date() });
    return result;
  };
}

const auditEntries = [];
const commands = {
  assign: createAuditedCommand(ticket.assign, "assign", auditEntries),
  close: createAuditedCommand(ticket.close, "close", auditEntries),
};

function render() {
  document.querySelector("#ticket").textContent = `${ticket.id} · ${ticket.status} · ${ticket.assignee ?? "unassigned"}`;
  const list = document.querySelector("#log");
  list.replaceChildren();
  auditEntries.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = `${entry.action}: ${entry.result}`;
    list.append(item);
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "assign") commands.assign.call(ticket, "Natalia");
  if (action === "close") commands.close.call(ticket, "Customer confirmed");
  render();
});

render();

// Predict: commands.assign("Alex") has an undefined/global receiver in strict/non-strict contexts.
// call(ticket, ...) supplies the intended receiver; apply inside the wrapper preserves it.
