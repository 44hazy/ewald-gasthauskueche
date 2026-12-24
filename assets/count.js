// Besucherzähler: keine Cookies, nichts wird auf dem Gerät des Besuchers gespeichert (siehe Datenschutz).
(function () {
  try {
    var q = new URLSearchParams(location.search), page = document.currentScript.getAttribute('data-page'), off = false;
    // ?nc=1 (link in the owner's app): this device is not counted. Only the owner opens that link.
    try { if (q.has('nc')) localStorage.setItem('nc', '1'); off = localStorage.getItem('nc') === '1'; } catch (e) { off = q.has('nc'); }
    if (off || navigator.webdriver || location.hostname !== 'ewald.brianyta.cfd') { window.ebCount = function () {}; return; }
    var send = window.ebCount = function (p) {
      var b = JSON.stringify({ p: p, r: document.referrer.slice(0, 300), v: (q.get('von') || '').slice(0, 30) }), u = 'https://kanal-cockpit.ytastats.workers.dev/api/e';
      try { if (navigator.sendBeacon && navigator.sendBeacon(u, b)) return; } catch (e) {}
      try { fetch(u, { method: 'POST', body: b, mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(function () {}); } catch (e) {}
    };
    // the thank-you page only counts as a purchase when Whop says so (people bookmark it)
    if (page === 'thanks') { if (q.get('status') === 'succeeded') send('buy'); return; }
    // pages loaded ahead by the browser count once they are really seen
    if (document.visibilityState === 'visible') send(page);
    else document.addEventListener('visibilitychange', function f() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', f); send(page); } });
  } catch (e) { window.ebCount = window.ebCount || function () {}; }
})();
