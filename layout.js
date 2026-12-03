// Builds the sidebar on every page and handles the light/dark theme.
(function () {
  // [label, file, page id]. A null file means "not built yet".
  const NAV = [
    ["Dashboard", "index.html", "dashboard"],
    ["Attendance", "attendance.html", "attendance"],
    ["Employees", null], ["Schedules", null], ["Leave", null], ["Reports", null]
  ];

  let theme = null;
  try { theme = localStorage.getItem("hr-theme"); } catch (e) {}
  theme = theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;

  const page = document.body.dataset.page;
  HR.$("#sidebar").innerHTML =
    '<div class="brand">HR Pulse</div>' +
    NAV.map(n => n[1]
      ? '<a href="' + n[1] + '"' + (n[2] === page ? ' class="on"' : "") + ">" + n[0] + "</a>"
      : '<span class="soon">' + n[0] + "</span>").join("") +
    '<button class="theme" type="button">Toggle theme</button>';

  HR.$(".theme").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("hr-theme", theme); } catch (e) {}
  });
})();
