/* Family pages for the standalone site: kept in this browser only, never sent anywhere. */
(() => {
  const KEY = 'duurve-family', subs = new Set();
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } };
  const tell = () => { const d = read(), s = { metadata: { fromCache: false }, docs: Object.entries(d).map(([id, v]) => ({ id, data: () => v })) }; subs.forEach(f => f(s)) };
  const write = d => { localStorage.setItem(KEY, JSON.stringify(d)); tell() };
  const merge = (a, b) => { for (const [k, v] of Object.entries(b)) { if (v === null) delete a[k]; else if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object') merge(a[k], v); else a[k] = v } return a };
  const db = {
    collection: () => ({ onSnapshot(f) { subs.add(f); setTimeout(tell); return () => subs.delete(f) } }),
    doc: p => { const id = p.split('/')[1]; return {
      async set(v) { const d = read(); d[id] = v; write(d) },
      async update(v) { const d = read(); if (!d[id]) throw new Error('missing'); merge(d[id], v); write(d) },
      async delete() { const d = read(); delete d[id]; write(d) } } }
  };
  addEventListener('storage', e => { if (e.key === KEY) tell() });
  globalThis.duurve = { local: true, use: async n => n === 'db' ? db : n === 'user' ? { can: async () => true } : n === 'downloads' ? { async save({ filename, data }) { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000) } } : null };
})();
