const map = new maplibregl.Map({
  container: 'map',
  style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  center: [153.03, -27.47],
  zoom: 10
});

map.addControl(new maplibregl.NavigationControl());
