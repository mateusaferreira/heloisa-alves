(() => {
  const host = document.querySelector('#location-map'), panel = document.querySelector('#map-panel');
  if (!host || !panel || !window.PropertyMapLibrary) return;
  const id = document.body.dataset.propertyId;
  const point = (window.PROPERTY_MAP_LOCATIONS || []).find(p => p.id === id);
  const property = (window.PROPERTY_CATALOG || []).find(p => p.id === id);
  const status = panel.querySelector('.location-map-status'), retry = status.querySelector('button');
  let map, loading = false;
  async function showMap() {
    if (panel.hidden || loading) return;
    if (map) { map.invalidateSize({pan:false}); return; }
    loading = true; status.hidden = false; retry.hidden = true;
    status.querySelector('span').textContent = 'Carregando mapa…';
    try {
      if (!point || !property) throw new Error('Localização indisponível');
      const L = await window.PropertyMapLibrary.load();
      map = L.map(host, {scrollWheelZoom:true, touchZoom:true, zoomControl:false, attributionControl:true}).setView([point.lat, point.lng], 17);
      L.control.zoom({position:'topright'}).addTo(map);
      L.tileLayer(window.PROPERTY_MAP_TILES || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
      }).addTo(map);
      const icon = L.divIcon({className:'location-property-marker', iconSize:[42,48], iconAnchor:[21,44], html:'<span class="location-property-pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8M5 9v12h14V9M9 21v-7h6v7"/></svg></span>'});
      const marker = L.marker([point.lat, point.lng], {icon, title:property.title, keyboard:true}).addTo(map);
      const label = document.createElement('span'); label.textContent = property.title;
      marker.bindTooltip(label, {direction:'top', offset:[0,-40]});
      status.hidden = true;
      requestAnimationFrame(() => map.invalidateSize({pan:false}));
    } catch {
      status.querySelector('span').textContent = 'Não foi possível carregar o mapa.';
      retry.hidden = false;
    } finally { loading = false; }
  }
  retry.addEventListener('click', showMap);
  new MutationObserver(() => { if (!panel.hidden) showMap(); }).observe(panel, {attributes:true, attributeFilter:['hidden']});
  new ResizeObserver(() => { if (map && !panel.hidden) map.invalidateSize({pan:false}); }).observe(host);
  if (!panel.hidden) showMap();
})();
