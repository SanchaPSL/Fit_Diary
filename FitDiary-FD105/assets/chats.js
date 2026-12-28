/* Экран «Чаты»: личные, тренер или ученики, группы. */
(function () {
  var fab, box, pane, current = "friends";
  var css = document.createElement("style");
  css.textContent = "#fdChatFab{bottom:calc(env(safe-area-inset-bottom,0px) + var(--fdchat,194px) + var(--fdlift,0px))!important;font-size:22px}#fdChatFab[hidden]{display:none!important}" +
    "#tabs [data-t=chat]{display:none!important}.g91{z-index:1000!important}" +
    "#fdChats{position:fixed;inset:0;z-index:95;overflow:auto;background:var(--bg,#14100f);padding:calc(12px + env(safe-area-inset-top,0px)) 16px 32px}" +
    "#fdChats header{display:flex;justify-content:space-between;align-items:center}#fdChats nav{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}" +
    "#fdChats button{min-height:48px}#fdChats nav button[aria-pressed=true]{background:#efc478;color:#1c1512}#fdChats .row{display:block;width:100%;margin:8px 0;text-align:left}";
  document.head.appendChild(css);
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function button(text, fn, cls) { var b = el("button", cls || "btn", text); b.type = "button"; b.onclick = fn; return b; }
  function close() { if (box) box.remove(); box = null; }
  function go(tab) { close(); window.FD77.tab = tab; window.FD77.show(); }
  function student(sid) {
    close();
    var b = button("", null); b.setAttribute("data-act", "openChat"); b.setAttribute("data-sid", sid); b.hidden = true;
    document.querySelector("main").appendChild(b); b.click(); b.remove();
  }
  function show(name) {
    current = name; var A = window.FD77, cfg = A.cfg;
    [].forEach.call(box.querySelectorAll("nav button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === name)); });
    pane.textContent = ""; pane.id = name === "friends" ? "fdch-friends" : "fdch";
    if (name === "friends") {
      var old = document.getElementById("fd83"); if (old) old.remove();
      if (window.FDFriends) window.FDFriends();
    } else if (name === "groups") {
      pane.appendChild(button("Открыть мои группы", function () { if (window.FDGroups) window.FDGroups(); }, "btn primary row"));
    } else if (cfg.role === "coach") {
      var list = A.roster || {}, ids = Object.keys(list);
      if (!ids.length) pane.appendChild(el("p", "", "Учеников пока нет."));
      ids.forEach(function (id) { pane.appendChild(button((list[id] && list[id].name) || "Ученик", function () { student(id); }, "btn row")); });
    } else if (cfg.code && cfg.mode !== "solo") {
      pane.appendChild(button("Открыть чат с тренером", function () { go("chat"); }, "btn primary row"));
    } else {
      pane.appendChild(el("p", "", "Тренер пока не подключён."));
      if (cfg.mode !== "solo") pane.appendChild(button("Найти тренера", function () { go("findcoach"); }, "btn row"));
    }
  }
  function open() {
    close(); box = el("div"); box.id = "fdChats";
    var head = el("header"); head.appendChild(el("h1", "", "Чаты")); head.appendChild(button("Закрыть", close));
    var nav = el("nav");
    [["friends", "Личные"], ["coach", window.FD77.cfg.role === "coach" ? "Ученики" : "Тренер"], ["groups", "Группы"]].forEach(function (t) {
      var b = button(t[1], function () { show(t[0]); }); b.dataset.k = t[0]; nav.appendChild(b);
    });
    pane = el("section"); box.appendChild(head); box.appendChild(nav); box.appendChild(pane); document.body.appendChild(box); show(current);
  }
  function sync() {
    var tabs = document.getElementById("tabs"), A = window.FD77; if (!tabs || !A) return;
    if (!fab) { fab = button("💬", open, "fd-media-shortcut"); fab.id = "fdChatFab"; fab.setAttribute("aria-label", "Чаты"); }
    if (!fab.isConnected) document.body.appendChild(fab);
    var hide = tabs.hidden || !A.cfg.role; if (fab.hidden !== hide) fab.hidden = hide;
    var below = (document.getElementById("fdMediaShortcut") ? 1 : 0) + (document.getElementById("fdCoachFab") ? 1 : 0);
    fab.style.setProperty("--fdchat", 86 + 54 * below + "px");
  }
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  sync();
})();
