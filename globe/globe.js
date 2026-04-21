import Globe from 'globe.gl';
import { geoCentroid } from 'd3-geo';
import './style.css';

import countries from './countries.json';

let globe;

// Accept image URLs from the extension entry point
export function setupGlobe(earthNightUrl, earthTopologyUrl) {
  globe = Globe()(document.getElementById('globe'))
    .globeImageUrl(earthNightUrl)
    .bumpImageUrl(earthTopologyUrl)
    .atmosphereAltitude(0)
    .polygonAltitude(0.01)
    .polygonCapColor(() => 'rgba(255, 255, 255, 0.15)')
    .polygonSideColor(() => 'rgba(0, 100, 255, 0.05)');

  loadCountries();
}

function loadCountries() {
  globe
    .polygonsData(countries.features)
    .onPolygonHover(onPolygonHover)
    .onPolygonClick(onPolygonClick);
}

function onPolygonHover(polygon) {
  const label = document.getElementById('label');
  if (polygon) {
    document.body.style.cursor = 'pointer';
    label.textContent = polygon.properties.name;
    label.style.opacity = 1;

    const [lon, lat] = geoCentroid(polygon);
    const coords = globe.getScreenCoords(lat, lon);
    const globeElement = document.getElementById('globe');
    const bounds = globeElement.getBoundingClientRect();
    if (bounds.width > 0 && bounds.height > 0) {
      label.style.left = (coords.x / bounds.width) * 100 + '%';
      label.style.top = (coords.y / bounds.height) * 100 + '%';
    }
  } else {
    document.body.style.cursor = 'auto';
    label.style.opacity = 0;
  }

}

function onPolygonClick(polygon) {
  if (!polygon) return;
  if (window.applyLocale) {
    window.applyLocale(polygon);
  }
}


