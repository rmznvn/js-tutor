function createAttemptLimiter({ maxAttempts = 3, windowMs = 10_000 } = {}) {
  // These records are private closure state. Outside code cannot replace the array.
  let attempts = [];

  function removeExpired(now) {
    const cutoff = now - windowMs;

    // Reassignment makes expired record objects unreachable from this closure.
    // Garbage collection timing remains controlled by the JavaScript engine.
    attempts = attempts.filter((attempt) => attempt.at > cutoff);
  }

  function tryAttempt(now = Date.now()) {
    removeExpired(now);

    if (attempts.length >= maxAttempts) {
      const oldestAttempt = attempts[0];
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: Math.max(0, oldestAttempt.at + windowMs - now),
      };
    }

    attempts.push({ at: now });
    return {
      allowed: true,
      remaining: maxAttempts - attempts.length,
      retryAfterMs: 0,
    };
  }

  function getStatus(now = Date.now()) {
    removeExpired(now);
    const retryAfterMs =
      attempts.length >= maxAttempts
        ? Math.max(0, attempts[0].at + windowMs - now)
        : 0;

    return {
      used: attempts.length,
      remaining: maxAttempts - attempts.length,
      retryAfterMs,
    };
  }

  function reset() {
    // The old array and its record objects are no longer retained by the limiter.
    attempts = [];
  }

  // Return methods that close over the same private attempts binding.
  return { tryAttempt, getStatus, reset };
}

const limiter = createAttemptLimiter({ maxAttempts: 3, windowMs: 10_000 });
const submitButton = document.querySelector("#submit");
const resetButton = document.querySelector("#reset");
const statusElement = document.querySelector("#status");
const messageElement = document.querySelector("#message");

function formatSeconds(milliseconds) {
  // ceil prevents showing zero while a fraction of a second still remains.
  return Math.ceil(milliseconds / 1_000);
}

function renderStatus() {
  const status = limiter.getStatus();
  statusElement.textContent = `${status.used} used · ${status.remaining} remaining`;

  if (status.retryAfterMs === 0 && messageElement.dataset.blocked === "true") {
    messageElement.textContent = "You may submit again.";
    messageElement.dataset.blocked = "false";
  }
}

submitButton.addEventListener("click", () => {
  const result = limiter.tryAttempt();

  if (result.allowed) {
    messageElement.textContent = `Accepted. ${result.remaining} attempt(s) left.`;
    messageElement.dataset.blocked = "false";
  } else {
    messageElement.textContent = `Too many attempts. Try again in ${formatSeconds(result.retryAfterMs)} second(s).`;
    messageElement.dataset.blocked = "true";
  }

  renderStatus();
});

resetButton.addEventListener("click", () => {
  limiter.reset();
  messageElement.textContent = "Limiter reset.";
  messageElement.dataset.blocked = "false";
  renderStatus();
});

// Refresh only the display; the limiter itself still calculates from timestamps.
setInterval(renderStatus, 1_000);
renderStatus();
