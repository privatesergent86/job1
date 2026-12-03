// The ONLY file that knows where data comes from (mock or Flask).
// Pages call HR.api.*; to change the backend, edit this file only.
(function () {
  const c = HR.config;
  const clean = f => Object.fromEntries(Object.entries(f || {}).filter(e => e[1]));

  async function get(path, filters) {
    const res = await fetch(c.API_URL + path + "?" + new URLSearchParams(clean(filters)));
    if (!res.ok) throw new Error("API error " + res.status);
    return res.json();
  }

  HR.api = {
    async attendance(f = {}) {
      if (!c.USE_MOCK) return get("/attendance", f);
      return HR.mock.attendance.filter(r =>
        (!f.q || r.name.toLowerCase().includes(f.q.toLowerCase())) &&
        (!f.dept || r.dept === f.dept) &&
        (!f.status || HR.status(r) === f.status));
    },
    async weekly() {
      return c.USE_MOCK ? HR.mock.weekly : get("/attendance/weekly");
    },
    async departments() {
      if (!c.USE_MOCK) return get("/departments");
      return [...new Set(HR.mock.attendance.map(r => r.dept))].sort();
    }
  };
})();
