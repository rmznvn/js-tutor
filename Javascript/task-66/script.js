const profiles = [
  {
    id: 1,
    name: "  Ava Stone  ",
    contact: { email: "  AVA@EXAMPLE.COM ", phone: " +1 555 0100 " },
    preferences: { theme: "dark", newsletter: true },
    tags: ["  Design ", "", "REACT  "],
  },
  {
    id: 2,
    name: " Leo Park ",
    contact: { email: "LEO@example.com", phone: null },
    preferences: { theme: "", newsletter: false },
    tags: [],
  },
];

function sanitizeProfile(profile) {
  // JavaScript passes the reference value into this parameter.
  // We read through that reference but create new objects instead of mutating it.
  const cleanTags = profile.tags
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);

  return {
    ...profile,
    name: profile.name.trim(),
    contact: {
      ...profile.contact,
      email: profile.contact.email.trim().toLowerCase(),
      phone: profile.contact.phone?.trim() ?? "Not provided",
    },
    preferences: {
      ...profile.preferences,
      theme: profile.preferences.theme.trim() || "system",
    },
    tags: cleanTags,
  };
}

function compareReferences(original, copy) {
  return {
    rootCopied: original !== copy,
    contactCopied: original.contact !== copy.contact,
    preferencesCopied: original.preferences !== copy.preferences,
    tagsCopied: original.tags !== copy.tags,
  };
}

const profileSelect = document.querySelector("#profile");
const originalOutput = document.querySelector("#original");
const sanitizedOutput = document.querySelector("#sanitized");
const referenceCheck = document.querySelector("#reference-check");

function renderProfile() {
  const selectedId = Number(profileSelect.value);
  const original = profiles.find((profile) => profile.id === selectedId);

  if (!original) {
    originalOutput.textContent = "Profile not found.";
    sanitizedOutput.textContent = "";
    referenceCheck.textContent = "";
    return;
  }

  const sanitized = sanitizeProfile(original);
  const references = compareReferences(original, sanitized);

  originalOutput.textContent = JSON.stringify(original, null, 2);
  sanitizedOutput.textContent = JSON.stringify(sanitized, null, 2);
  referenceCheck.textContent = Object.entries(references)
    .map(([label, passed]) => `${label}: ${passed ? "yes" : "no"}`)
    .join(" · ");
}

profiles.forEach((profile) => {
  const option = document.createElement("option");
  option.value = String(profile.id);
  option.textContent = profile.name.trim();
  profileSelect.append(option);
});

profileSelect.addEventListener("change", renderProfile);
renderProfile();
