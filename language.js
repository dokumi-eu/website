// The language of the root (PLAT-SITE-02, maintainer request 2026-11-25): the home page at the root opens in the
// visitor's language. A language chosen with the switch or the footer's language links is kept in the browser's own
// storage (never sent anywhere) and wins; otherwise the first of the browser's languages the site has. English stays
// at the root, so without JavaScript, or for a language the site does not have, the root shows English and the switch.
// A file of the site (script-src 'self', PLAT-SITE-10), loaded in the head of every page (docusaurus.config.js).
(function () {
  var script = document.currentScript;
  var base = script.getAttribute('data-base-url');
  var locales = script.getAttribute('data-locales').split(' ');
  var key = 'dokumi.site.language';
  document.addEventListener(
    'click',
    function (event) {
      var link = event.target.closest && event.target.closest('a[hreflang]');
      var locale = link && link.getAttribute('hreflang');
      if (locales.indexOf(locale) < 0) return;
      try {
        localStorage.setItem(key, locale);
      } catch (e) {}
    },
    true,
  );
  if (location.pathname !== base) return;
  var choice = null;
  try {
    choice = localStorage.getItem(key);
  } catch (e) {}
  if (locales.indexOf(choice) < 0) {
    choice = null;
    var preferred = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < preferred.length && !choice; i += 1) {
      var language = String(preferred[i]).toLowerCase().split('-')[0];
      if (locales.indexOf(language) >= 0) choice = language;
    }
  }
  if (choice && choice !== locales[0]) location.replace(base + choice + '/' + location.search + location.hash);
})();
