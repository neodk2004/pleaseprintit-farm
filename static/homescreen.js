// Hinweis „App auf den Startbildschirm“: nur auf Handy/Tablet, nicht in der installierten App, wegklickbar je Gerät.
(() => {
  const box = document.getElementById('homescreen');
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);   // neuere iPads melden sich als Mac
  const os = ios ? 'ios' : /Android/.test(ua) ? 'android' : '';
  const installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!box || !os || installed || localStorage.ppHomescreen) return;

  const done = () => { localStorage.ppHomescreen = '1'; box.hidden = true; };
  box.querySelector(`[data-os=${os}]`).hidden = false;
  box.hidden = false;
  box.querySelector('[data-dismiss]').addEventListener('click', done);
  addEventListener('appinstalled', done);

  // Chromium bietet (nur über HTTPS) die Installation direkt an: dann Knopf statt Anleitung
  const button = box.querySelector('[data-install]');
  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    button.hidden = false;
    box.querySelector('[data-os=android]').hidden = true;
    button.onclick = async () => {
      button.hidden = true;   // der Browser erlaubt prompt() nur einmal
      event.prompt();
      if ((await event.userChoice).outcome === 'accepted') done();
      else box.querySelector(`[data-os=${os}]`).hidden = false;
    };
  });
})();
