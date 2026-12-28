/* Мост AndroidRest: разрешение «поверх приложений» и перенос «Подход сделан» в дневник. Тест: rest.test.js */
(function (g) {
  function mark(day, n) {
    function open(e) { return (e.sets || []).filter(function (s) { return s && !s.done && !s.wu; }); }
    var done = 0;
    while (done < n) {
      var left = ((day && day.exercises) || []).filter(function (e) { return open(e).length; });
      if (!left.length) break;
      var cur = left.filter(function (e) { return e.sets.some(function (s) { return s.done && !s.wu; }); })[0] || left[0];
      open(cur)[0].done = true; done++;
    }
    return done;
  }
  g.FDRest = { mark: mark };
  if (typeof module !== "undefined") module.exports = g.FDRest;
  if (!g.document || !g.AndroidRest) return;
  var b = document.createElement("button");
  b.type = "button"; b.textContent = "⧉"; b.setAttribute("aria-label", "Показывать таймер поверх других приложений");
  b.onclick = function () { g.AndroidRest.askOverlay(); };
  b.style.cssText = "position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:40;width:48px;height:48px;border:0;border-radius:24px;background:#D8AB55;color:#140F0F";
  function sync() {
    b.style.display = g.AndroidRest.overlayAllowed() ? "none" : "";
    var A = g.FD77, q, changed = false;
    if (!A || document.hidden || A.kind() === "stu") return;
    try { q = JSON.parse(g.AndroidRest.takeDone()); } catch (e) { return; }
    Object.keys(q).forEach(function (d) {
      var day = A.ensure(d);
      if (mark(day, q[d])) { day.ed = 1; A.scheduleSave(d); changed = true; }
    });
    if (changed) A.render();
  }
  document.body.appendChild(b);
  document.addEventListener("visibilitychange", sync);
  g.addEventListener("load", sync);
})(typeof window !== "undefined" ? window : globalThis);
