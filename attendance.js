// Attendance page: filters + table.
(async function () {
  const $ = HR.$;
  const iso = HR.todayISO();
  $("#from").value = iso;
  $("#to").value = iso;

  try {
    (await HR.api.departments()).forEach(d =>
      $("#dept").insertAdjacentHTML("beforeend", "<option>" + HR.esc(d) + "</option>"));
  } catch (e) { console.error(e); }

  const rowHtml = r => {
    const s = HR.status(r);
    return "<tr><td>" + HR.esc(r.name) + "</td><td>" + HR.esc(r.dept) + "</td><td>" + (r.in || "–") +
      "</td><td>" + (r.out || "–") + "</td><td>" + HR.hours(r) +
      '</td><td><span class="badge ' + s + '">' + HR.LABELS[s] + "</span></td></tr>";
  };

  async function render() {
    const f = {q:$("#q").value.trim(), dept:$("#dept").value, status:$("#st").value, from:$("#from").value, to:$("#to").value};
    let rows = [];
    try { rows = await HR.api.attendance(f); } catch (e) { console.error(e); }
    $("#rows").innerHTML = rows.length ? rows.map(rowHtml).join("")
      : '<tr><td colspan="6" class="empty">No records match these filters.</td></tr>';
  }

  ["#q", "#dept", "#st", "#from", "#to"].forEach(id => $(id).addEventListener("input", render));
  $("#reset").addEventListener("click", () => {
    $("#q").value = ""; $("#dept").value = ""; $("#st").value = "";
    $("#from").value = iso; $("#to").value = iso;
    render();
  });
  render();
})();
