/* MAYVE storefront script (Cafe24 ScriptTags API) — v1.1 2026-12-08 (API deploy)
 * 스킨 파일 밖에서 브랜드 표기를 정리하는 스크립트.
 * 법적 상호("주식회사 투데이라잇나우")는 그대로 둔다.
 */
(function () {
  var OLD = '투데이라잇나우', NEW = 'MAYVE';

  function fixText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) {
      var v = n.nodeValue;
      if (v.indexOf(OLD) < 0) continue;
      if (v.indexOf('주식회사') >= 0 || v.indexOf('(주)') >= 0) continue; // 법적 상호 유지
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') continue;
      list.push(n);
    }
    list.forEach(function (t) { t.nodeValue = t.nodeValue.split(OLD).join(NEW); });
  }

  function fixAttrs(root) {
    var els = root.querySelectorAll('img[alt*="' + OLD + '"], [title*="' + OLD + '"]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.alt) e.alt = e.alt.split(OLD).join(NEW);
      if (e.title) e.title = e.title.split(OLD).join(NEW);
    }
  }

  function run() {
    if (!document.body) return;
    fixText(document.body);
    fixAttrs(document.body);
    if (document.title.indexOf(OLD) >= 0) document.title = document.title.split(OLD).join(NEW);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', run);
})();
