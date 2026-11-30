const savedSettings = {
  theme: "light",
  notifications: { email: true, desktop: false },
};

function cloneSettings(settings) {
  // Spread is shallow, so copy the nested object explicitly as well.
  return { ...settings, notifications: { ...settings.notifications } };
}

function updateSetting(settings, section, key, value) {
  if (section === "root") return { ...settings, [key]: value };

  return {
    ...settings,
    [section]: {
      ...settings[section],
      [key]: value,
    },
  };
}

let draft = cloneSettings(savedSettings);
const form = document.querySelector("#settings-form");
const theme = document.querySelector("#theme");
const email = document.querySelector("#email");
const desktop = document.querySelector("#desktop");
const status = document.querySelector("#status");

function renderDraft() {
  theme.value = draft.theme;
  email.checked = draft.notifications.email;
  desktop.checked = draft.notifications.desktop;
}

theme.addEventListener("change", () => {
  draft = updateSetting(draft, "root", "theme", theme.value);
});
email.addEventListener("change", () => {
  draft = updateSetting(draft, "notifications", "email", email.checked);
});
desktop.addEventListener("change", () => {
  draft = updateSetting(draft, "notifications", "desktop", desktop.checked);
});

document.querySelector("#reset").addEventListener("click", () => {
  draft = cloneSettings(savedSettings);
  status.textContent = "Draft reset.";
  renderDraft();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = `Would save: ${JSON.stringify(draft)}`;
});

renderDraft();

// Predict: const shallow = { ...savedSettings }; shallow.notifications.email = false;
// This mutates savedSettings.notifications because both objects share the nested reference.
