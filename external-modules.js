(function () {
  "use strict";

  const storageKey = "assia.privateModuleConfig.v1";
  const defaultConfig = Object.freeze({
    enabled: false,
    url: "",
    origins: ["https://modules.example.com"]
  });

  function readConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      return saved && typeof saved === "object" ? { ...defaultConfig, ...saved } : defaultConfig;
    } catch (_) {
      return defaultConfig;
    }
  }

  function validateHttpsUrl(value, allowedOrigins) {
    if (!value) return null;
    let url;
    try {
      url = new URL(value);
    } catch (_) {
      return null;
    }
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return allowedOrigins.includes(url.origin) ? url.href : null;
  }

  window.assiaExternalModules = {
    async load() {
      const config = readConfig();
      if (!config.enabled || !config.url) return { loaded: false, reason: "disabled" };

      const url = validateHttpsUrl(config.url, config.origins);
      if (!url) return { loaded: false, reason: "untrusted-origin" };

      try {
        const response = await fetch(url, {
          credentials: "omit",
          cache: "no-store",
          headers: { "Accept": "application/javascript" }
        });
        if (!response.ok) throw new Error("module-http-" + response.status);

        const source = await response.text();
        const blob = new Blob([source], { type: "application/javascript" });
        const blobUrl = URL.createObjectURL(blob);
        try {
          await import(blobUrl);
          return { loaded: true };
        } finally {
          URL.revokeObjectURL(blobUrl);
        }
      } catch (_) {
        return { loaded: false, reason: "load-failed" };
      }
    }
  };
})();
