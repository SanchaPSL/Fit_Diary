/* Этап 4: касания не меньше 48 px, прокрутка наверх при смене вкладки. */
(function () {
  var st = document.createElement("style");
  st.textContent = "#tabs:has(#fd90tab.on) .tb.on:not(#fd90tab){color:var(--muted,#b8a98c)!important;background:transparent!important}#tabs:has(#fd90tab.on) .tb.on:not(#fd90tab)::before{display:none!important}" +
    ".g91b{width:auto!important;height:44px!important;padding:0 16px!important;border-radius:999px!important;white-space:nowrap;flex:none}" +
    ".fdft{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 12px}.fdft button{min-height:48px;border-radius:999px;border:1px solid var(--line,#8884);background:transparent;color:inherit;font-weight:700}.fdft button[aria-pressed=true]{background:#efc478;color:#1c1512}" +
    "#secFood.nutri>:not(#fd83n):not(.fdft){display:none!important}#secFood:not(.nutri)>#fd83n{display:none!important}" +
    "#tabs button,#secnav button,button.chip,button.btn{min-height:48px}" +
    "button:focus-visible{outline:2px solid var(--accent,#d8ab55);outline-offset:2px}";
  document.head.appendChild(st);
  function food() {
    var sec = document.getElementById("secFood"); if (!sec) return;
    if (!sec.querySelector(".fdft")) {
      var bar = document.createElement("div"); bar.className = "fdft";
      ["Питание", "Нутрициология"].forEach(function (name, n) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = name; b.setAttribute("aria-pressed", String(!n));
        b.onclick = function () { sec.classList.toggle("nutri", !!n); [].forEach.call(bar.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); }); };
        bar.appendChild(b);
      });
      sec.insertBefore(bar, sec.firstChild);
    }
    var card = document.getElementById("fd83n"); if (card && card.parentNode !== sec) sec.appendChild(card);
  }
  new MutationObserver(food).observe(document.body, { childList: true, subtree: true }); food();
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#tabs button")) setTimeout(function () { window.scrollTo(0, 0); }, 0);
  }, true);
})();
