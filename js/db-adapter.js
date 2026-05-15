(function () {
  const memory = new Map();

  function readRaw(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return memory.has(key) ? memory.get(key) : null;
    }
  }

  function writeRaw(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      memory.set(key, value);
    }
    return true;
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      memory.delete(key);
    }
    return true;
  }

  function read(key, fallback = null) {
    const raw = readRaw(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    return writeRaw(key, JSON.stringify(value));
  }

  function merge(key, patch) {
    const current = read(key, {});
    const next = Object.assign({}, current, patch || {});
    write(key, next);
    return next;
  }

  window.DbAdapter = {
    read,
    write,
    merge,
    remove,
    getRaw: readRaw,
    setRaw: writeRaw
  };
})();
