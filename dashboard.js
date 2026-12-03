// Dashboard page: stat cards + weekly chart.
(async function () {
  const $ = HR.$;
  $("#today").textContent = HR.longDate();
  try {
    const rows = await HR.api.attendance({});
    const n = HR.countByStatus(rows);
    $("#s-total").textContent = rows.length;
    Object.keys(n).forEach(k => $("#s-" + k).textContent = n[k]);

    const week = await HR.api.weekly();
    $("#chart").innerHTML = week.map(d => {
      const total = d.present + d.late + d.absent;
      const h = (d.present + d.late) / total;
      return '<div class="bar"><div class="col" style="height:calc((100% - 24px) * ' + h.toFixed(2) + ')">' +
        '<i class="late" style="flex:' + d.late + '"></i><i style="flex:' + d.present + '"></i></div>' +
        "<span>" + HR.esc(d.day) + "</span></div>";
    }).join("");
  } catch (e) { console.error(e); }
})();
