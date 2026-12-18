// Chhota in-memory TTL cache
export class TTLCache {
  constructor(ttlMs) { this.ttlMs = ttlMs; this.store = new Map(); }
  get(key) {
    const e = this.store.get(key);
    return e && Date.now() - e.at < this.ttlMs ? e.value : undefined;
  }
  getStale(key) { return this.store.get(key)?.value; }
  set(key, value) { this.store.set(key, { value, at: Date.now() }); }
}
