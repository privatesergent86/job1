// Small helpers shared by every page.
HR.$ = (sel, root) => (root || document).querySelector(sel);
HR.LABELS = {present:"On time", late:"Late", missing:"Missing clock-out", absent:"Absent"};
HR.esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
HR.toMin = t => { const p = t.split(":"); return +p[0] * 60 + +p[1]; };
HR.todayISO = () => new Date().toLocaleDateString("en-CA");
HR.longDate = () => new Date().toLocaleDateString("en-KE", {weekday:"long", day:"numeric", month:"long", year:"numeric"});

// Business rule: one row of {in, out} -> present | late | missing | absent
HR.status = r => {
  if (!r.in) return "absent";
  if (!r.out) return "missing";
  const limit = HR.toMin(HR.config.SHIFT_START) + HR.config.GRACE_MINUTES;
  return HR.toMin(r.in) > limit ? "late" : "present";
};
HR.hours = r => {
  if (!r.in || !r.out) return "–";
  const m = HR.toMin(r.out) - HR.toMin(r.in);
  return Math.floor(m / 60) + "h " + String(m % 60).padStart(2, "0") + "m";
};
HR.countByStatus = rows => {
  const n = {present:0, late:0, missing:0, absent:0};
  rows.forEach(r => n[HR.status(r)]++);
  return n;
};
