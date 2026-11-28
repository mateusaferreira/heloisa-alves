(() => {
  let pending;
  window.PropertyMapLibrary = Object.freeze({load() {
    if (window.L) return Promise.resolve(window.L);
    if (pending) return pending;
    pending = new Promise((resolve, reject) => {
      let script = document.querySelector('script[src="/vendor/leaflet/leaflet.js"]');
      const fresh = !script;
      if (fresh) { script = document.createElement('script'); script.src = '/vendor/leaflet/leaflet.js'; }
      script.addEventListener('load', () => window.L ? resolve(window.L) : reject(new Error('Mapa indisponível')), {once:true});
      script.addEventListener('error', () => { script.remove(); reject(new Error('Mapa indisponível')); }, {once:true});
      if (fresh) document.head.append(script);
    }).catch(error => { pending = undefined; throw error; });
    return pending;
  }});
})();
