// v01D Games: phone notifications for plays, through the free ntfy app (ntfy.sh). Same file for all three game repos.
// Put it next to index.html. When someone clicks "I understand", it counts the play as before and pushes a notification.
(function () {
  const TOPIC = 'v01d-plays-7b80b291';
  const KEYS = { 'Going Down': 'going-down-plays-7q4m', 'Open Casket': 'open-casket-plays-k82x', "Don't Get Up": 'dont-get-up-plays-q7m3' };
  const HOOK = 'https://v01d.invalid';
  window.COUNTER_URL = HOOK;
  const real = window.fetch.bind(window);
  window.fetch = function (u, o) {
    if (typeof u === 'string' && u.startsWith(HOOK)) {
      const name = document.title, key = KEYS[name];
      (async () => {
        let n = '';
        try { if (key) n = (await (await real('https://abacus.jasoncameron.dev/hit/v01d-games/' + key, { cache: 'no-store' })).json()).value; } catch (e) {}
        try { await real('https://ntfy.sh/' + TOPIC, { method: 'POST', keepalive: true, body: (name || 'A game') + ' was just started' + (n ? ' (' + n + ' plays)' : '') }); } catch (e) {}
      })();
      return Promise.resolve(new Response(''));
    }
    return real(u, o);
  };
})();
