/* Платформенный слой: iOS/Windows получают те же «мосты», что на Android (AndroidWidget, RestTimer). */
(function () {
  var C = window.Capacitor, P = (C && C.Plugins) || {}, E = window.fdElectron;
  var native = !!(C && C.isNativePlatform && C.isNativePlatform());
  document.documentElement.setAttribute("data-platform", native ? C.getPlatform() : E ? "windows" : "web");
  if (P.WidgetBridge && !window.AndroidWidget) {
    window.AndroidWidget = {
      update: function (j) { try { P.WidgetBridge.update({ json: String(j) }); } catch (e) {} },
      syncData: function (j) { try { P.WidgetBridge.syncData({ json: String(j) }); } catch (e) {} },
      pin: function () {}
    };
  }
  if (E && !window.AndroidWidget) {
    window.AndroidWidget = { update: function (j) { E.widget(String(j)); }, syncData: function () {}, pin: function () { E.pin(); return true; } };
  }
  if (E && E.onRefresh) E.onRefresh(function () { window.dispatchEvent(new Event("fd-widget-refresh")); });
  var LN = P.LocalNotifications;
  if (native && LN && !window.RestTimer) {
    window.RestTimer = {
      start: function (s) { LN.requestPermissions().then(function () { return LN.schedule({ notifications: [{ id: 9001, title: "Отдых закончен", body: "Пора на следующий подход", schedule: { at: new Date(Date.now() + s * 1000) } }] }); }).catch(function () {}); },
      cancel: function () { LN.cancel({ notifications: [{ id: 9001 }] }).catch(function () {}); }
    };
  }
  /* напоминания о привычках работают и при закрытом приложении: еженедельные локальные уведомления */
  function hid(id, d) { var h = 0, s = id + ":" + d; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) % 2000000000 + 10; }
  function sched() {
    if (!LN) return; var hs; try { hs = JSON.parse(localStorage.getItem("fd-habits") || "[]"); } catch (e) { hs = []; }
    LN.getPending().then(function (r) {
      var old = (r.notifications || []).filter(function (n) { return n.id >= 10 && n.id !== 9001; });
      return old.length ? LN.cancel({ notifications: old.map(function (n) { return { id: n.id }; }) }) : 0;
    }).then(function () {
      var list = [];
      hs.forEach(function (h) { if (!h.rem) return; var p = h.rem.split(":"); (h.on || [0, 1, 2, 3, 4, 5, 6]).forEach(function (d) { list.push({ id: hid(h.id, d), title: "FitDiary", body: (h.quit ? "Не забудьте: " : "Пора: ") + h.name, schedule: { on: { weekday: d + 1, hour: +p[0], minute: +p[1] }, allowWhileIdle: true } }); }); });
      if (list.length) return LN.requestPermissions().then(function () { return LN.schedule({ notifications: list }); });
    }).catch(function () {});
  }
  if (LN) {
    var t, o = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k) { o.apply(this, arguments); if (k === "fd-habits") { clearTimeout(t); t = setTimeout(sched, 500); } };
    setTimeout(sched, 3000);
  }
})();
