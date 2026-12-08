(() => {
  const settings = {
    wifi: true,
    bluetooth: false,
    notifications: false,
    dark: false
  };
  const storageKey = "settings-toggle-ui-preferences";
  const controls = {
    wifi: [document.getElementById("basic-wifi"), document.getElementById("premium-wifi")],
    bluetooth: [document.getElementById("premium-bluetooth")],
    notifications: [document.getElementById("basic-notifications"), document.getElementById("premium-notifications")],
    dark: [document.getElementById("basic-dark"), document.getElementById("premium-dark")]
  };
  const status = document.getElementById("sync-status");

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (saved && typeof saved === "object") {
      Object.keys(settings).forEach(key => {
        if (typeof saved[key] === "boolean") settings[key] = saved[key];
      });
    }
  } catch (_) {
    // Continue with defaults if storage is unavailable or invalid.
  }

  function render() {
    Object.entries(controls).forEach(([key, elements]) => {
      elements.forEach(input => {
        input.checked = settings[key];
        input.setAttribute("aria-checked", String(settings[key]));
      });
    });
    document.body.classList.toggle("dark-theme", settings.dark);
    status.classList.add("updated");
    status.querySelector("span:last-child").textContent = "All preferences are up to date";
  }

  Object.entries(controls).forEach(([key, elements]) => {
    elements.forEach(input => {
      input.addEventListener("change", () => {
        settings[key] = input.checked;
        render();
        try {
          localStorage.setItem(storageKey, JSON.stringify(settings));
        } catch (_) {
          // The UI remains functional without persistent storage.
        }
      });
    });
  });

  render();
})();
