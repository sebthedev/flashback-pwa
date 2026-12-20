// Flashback PWA — Client-Side AES-256-GCM Vault Decryptor (Web Crypto API)
// Keeps private family timeline data encrypted at rest on GitHub Pages.

(function (global) {
  const VAULT_URL = "./ancestry-vault.json";
  const UNLOCKED_STORAGE_KEY = "flashback.ancestry.unlocked.v1";

  let memoryVault = null;

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function hydrateVault(rawObj) {
    if (!rawObj || !Array.isArray(rawObj.events) || !Array.isArray(rawObj.editions)) {
      throw new Error("Invalid vault payload");
    }
    return {
      schemaVersion: rawObj.schemaVersion || 1,
      generatedAt: rawObj.generatedAt || "",
      events: rawObj.events,
      editions: rawObj.editions,
      eventsById: Object.fromEntries(rawObj.events.map((e) => [e.id, e]))
    };
  }

  function loadRememberedVault() {
    if (memoryVault) return memoryVault;
    try {
      const raw = global.localStorage.getItem(UNLOCKED_STORAGE_KEY);
      if (!raw) return null;
      memoryVault = hydrateVault(JSON.parse(raw));
      return memoryVault;
    } catch (_) {
      return null;
    }
  }

  function isUnlocked() {
    return Boolean(loadRememberedVault());
  }

  function getVault() {
    return loadRememberedVault();
  }

  function lockVault() {
    memoryVault = null;
    try {
      global.localStorage.removeItem(UNLOCKED_STORAGE_KEY);
    } catch (_) {}
  }

  async function unlockWithPassphrase(passphrase, remember = true) {
    const clean = String(passphrase || "").trim();
    if (!clean) {
      throw new Error("Please enter your vault passphrase.");
    }
    if (!global.crypto || !global.crypto.subtle) {
      throw new Error("Web Crypto requires HTTPS or localhost.");
    }

    const resp = await fetch(VAULT_URL, { cache: "no-cache" });
    if (!resp.ok) {
      throw new Error("Could not load encrypted vault file.");
    }
    const envelope = await resp.json();
    if (!envelope || envelope.alg !== "AES-256-GCM" || !envelope.salt || !envelope.iv || !envelope.ct) {
      throw new Error("Unsupported vault format.");
    }

    const enc = new TextEncoder();
    const baseKey = await global.crypto.subtle.importKey(
      "raw",
      enc.encode(clean),
      "PBKDF2",
      false,
      ["deriveKey"]
    );

    const aesKey = await global.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: b64ToBytes(envelope.salt),
        iterations: envelope.iter || 310000,
        hash: "SHA-256"
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );

    let decryptedBuf;
    try {
      decryptedBuf = await global.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: b64ToBytes(envelope.iv) },
        aesKey,
        b64ToBytes(envelope.ct)
      );
    } catch (_) {
      throw new Error("Incorrect passphrase. Please try again.");
    }

    const jsonStr = new TextDecoder().decode(decryptedBuf);
    const parsed = JSON.parse(jsonStr);
    memoryVault = hydrateVault(parsed);

    if (remember) {
      try {
        global.localStorage.setItem(UNLOCKED_STORAGE_KEY, jsonStr);
      } catch (_) {}
    } else {
      try {
        global.localStorage.removeItem(UNLOCKED_STORAGE_KEY);
      } catch (_) {}
    }

    return memoryVault;
  }

  global.FlashbackVault = {
    isUnlocked,
    getVault,
    lockVault,
    unlockWithPassphrase
  };
})(window);
