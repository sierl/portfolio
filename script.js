// Clock update function
function updateClock(){
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const h = String(ist.getHours()).padStart(2,'0');
  const m = String(ist.getMinutes()).padStart(2,'0');
  const s = String(ist.getSeconds()).padStart(2,'0');
  const str = `${h}:${m}:${s} IST`;
  const a = document.getElementById('ist-clock');
  const b = document.getElementById('ist-clock-2');
  if(a) a.textContent = str;
  if(b) b.textContent = str;
}
updateClock();
setInterval(updateClock, 1000);

// Update copyright year dynamically
const yearEl = document.getElementById('current-year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Draw an accurate world map (real land shapes) with a marker on Ghaziabad
(async function(){
  const svgEl = document.getElementById('world-map');
  const loadingEl = document.getElementById('map-loading');
  if(!svgEl || typeof d3 === 'undefined' || typeof topojson === 'undefined') return;

  const width = 600, height = 320;
  const svg = d3.select(svgEl);
  const projection = d3.geoEquirectangular().fitSize([width, height], { type: 'Sphere' });
  const path = d3.geoPath(projection);

  try {
    const world = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json').then(r => r.json());
    const land = topojson.feature(world, world.objects.land);

    svg.append('path')
      .datum(land)
      .attr('class', 'land-shape')
      .attr('d', path);

    // Ghaziabad, India — 28.6692° N, 77.4538° E
    const coords = projection([77.4538, 28.6692]);
    if (coords) {
      const marker = svg.append('g');
      marker.append('circle')
        .attr('class', 'map-marker-pulse')
        .attr('cx', coords[0]).attr('cy', coords[1]).attr('r', 4);
      marker.append('circle')
        .attr('class', 'map-marker-core')
        .attr('cx', coords[0]).attr('cy', coords[1]).attr('r', 4.5);
    }

    if (loadingEl) loadingEl.remove();
  } catch (err) {
    if (loadingEl) loadingEl.textContent = 'Map unavailable offline';
  }
})();
