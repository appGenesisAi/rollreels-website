/* Google Analytics only after the visitor says yes. Nothing loads or is stored by Google before that.
   Same as claritymindapp.com, with Roll Reels' own Analytics id. Firebase web app "Roll Reels website" in project roll-reels. */
(function () {
  var ID = 'G-X7GNDNVLP0', KEY = 'rr-consent', loaded = false, bar = null;
  if (!ID) return;
  document.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.hidden = false; });
  var css = document.createElement('style');
  css.textContent =
    '.consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:640px;margin:0 auto;padding:16px;border-radius:18px;background:#1c1c1e;border:1px solid #2c2c2e;color:#f5f5f7;box-shadow:0 12px 40px #000a;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;font:15px/1.45 -apple-system,BlinkMacSystemFont,"Inter","Helvetica Neue",Arial,sans-serif}' +
    '.consent p{margin:0;flex:1 1 280px;color:#f5f5f7}' +
    '.consent a{color:#64d2ff}' +
    '.consent-buttons{display:flex;gap:8px;flex:0 0 auto}' +
    '.consent button{min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid #3a3a3c;background:transparent;color:#f5f5f7;font:inherit;font-weight:600;cursor:pointer}' +
    '.consent button[data-v="yes"]{background:#f5f5f7;border-color:#f5f5f7;color:#000}' +
    '.linkish{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}';
  document.head.appendChild(css);
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        ['', '; domain=.rollreels.com', '; domain=rollreels.com'].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }
  function hide() { if (bar) { bar.remove(); bar = null; } }
  function show() {
    if (bar) return;
    bar = document.createElement('div');
    bar.className = 'consent';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookies');
    bar.innerHTML = '<p>Can we count your visit with Google Analytics? It tells us which pages are useful. Nothing is counted unless you say yes. <a href="privacy.html#website">More</a></p>' +
      '<div class="consent-buttons"><button type="button" data-v="no">No thanks</button><button type="button" data-v="yes">Yes, that\'s fine</button></div>';
    bar.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      set(v); hide();
      if (v === 'yes') load(); else { clearCookies(); if (loaded) location.reload(); }
    });
    document.body.appendChild(bar);
  }
  var c = get();
  if (c === 'yes') load(); else if (c !== 'no') show();
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('a, button') : null;
    if (!t) return;
    if (t.hasAttribute('data-cookie-settings')) { e.preventDefault(); show(); return; }
    if (loaded && t.href && t.href.indexOf('apps.apple.com') >= 0) {
      var m = t.href.match(/[?&]ct=([^&]+)/);
      gtag('event', 'store_click', { link_ct: m ? decodeURIComponent(m[1]) : 'none', transport_type: 'beacon' });
    }
  });
})();
