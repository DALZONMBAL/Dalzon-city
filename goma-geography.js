// GOMA — real OpenStreetMap geometry loader for the 3D pilot district.
// OSM data is © OpenStreetMap contributors, ODbL 1.0.
const CENTER = { lat: -1.6792, lon: 29.2228 };
const BBOX = { south: -1.6832, west: 29.2180, north: -1.6752, east: 29.2276 };
const SCALE = 0.52;

function project(lat, lon) {
  const metersPerLat = 111320;
  const metersPerLon = 111320 * Math.cos(CENTER.lat * Math.PI / 180);
  return {
    x: (lon - CENTER.lon) * metersPerLon * SCALE,
    z: -(lat - CENTER.lat) * metersPerLat * SCALE
  };
}
function makeMaterial(THREE, color, roughness = 0.92) {
  return new THREE.MeshStandardMaterial({ color, roughness, side: THREE.DoubleSide });
}
function addRoad(group, THREE, points, width, material) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const dx = b.x - a.x, dz = b.z - a.z;
    const length = Math.hypot(dx, dz);
    if (length < 0.2) continue;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, length), material);
    mesh.position.set((a.x + b.x) / 2, 0.11, (a.z + b.z) / 2);
    mesh.rotation.y = Math.atan2(dx, dz);
    group.add(mesh);
  }
}
function addBuilding(group, THREE, points, tags, index, materials) {
  if (points.length < 4) return;
  const shape = new THREE.Shape();
  points.forEach((p, i) => i ? shape.lineTo(p.x, -p.z) : shape.moveTo(p.x, -p.z));
  shape.closePath();
  const height = Math.max(3.2, Math.min(22, Number(tags['height']) || (Number(tags['building:levels']) ? Number(tags['building:levels']) * 3.1 : 4 + (index % 4) * 1.3)));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
  geometry.rotateX(-Math.PI / 2);
  const material = materials[index % materials.length];
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = 0.12;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
}
async function fetchOSM() {
  const box = [BBOX.south, BBOX.west, BBOX.north, BBOX.east].join(',');
  const query = '[out:json][timeout:20];(way["highway"](' + box + ');way["building"](' + box + '););out body geom;';
  const endpoints = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter'
  ];
  let lastError;
  for (const endpoint of endpoints) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 18000);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: 'data=' + encodeURIComponent(query),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!response.ok) throw new Error('Overpass HTTP ' + response.status);
      const data = await response.json();
      if (!Array.isArray(data.elements)) throw new Error('Réponse cartographique invalide');
      return data.elements;
    } catch (error) { lastError = error; }
  }
  throw lastError || new Error('Données OpenStreetMap indisponibles');
}
export async function loadGomaGeography(scene, THREE, placeholderGroup) {
  const layer = new THREE.Group();
  layer.name = 'GOMA_OSM_PILOT_DISTRICT';
  const roadMaterial = makeMaterial(THREE, 0x454c52);
  const footMaterial = makeMaterial(THREE, 0xbdb8a9);
  const buildingMaterials = [0xd7b48f,0xe1c6a2,0xc98a68,0xc3c9bb,0xb5c4c0,0xd4c3ad,0xb77d65,0xe0b66f].map(c => makeMaterial(THREE,c));
  try {
    const elements = await fetchOSM();
    let roadCount = 0, buildingCount = 0;
    for (const el of elements) {
      if (el.type !== 'way' || !Array.isArray(el.geometry) || el.geometry.length < 2) continue;
      const points = el.geometry.map(p => project(p.lat, p.lon));
      if (el.tags?.building) {
        addBuilding(layer, THREE, points, el.tags, buildingCount++, buildingMaterials);
      } else if (el.tags?.highway) {
        const kind = el.tags.highway;
        const width = kind === 'motorway' || kind === 'trunk' || kind === 'primary' ? 5.4 :
          kind === 'secondary' || kind === 'tertiary' ? 3.6 :
          kind === 'residential' || kind === 'unclassified' ? 2.7 : 1.5;
        addRoad(layer, THREE, points, width, roadMaterial);
        roadCount++;
        if (width >= 3.6) addRoad(layer, THREE, points, width + 0.75, footMaterial);
      }
    }
    if (!roadCount) throw new Error('Aucune route trouvée dans la zone cartographique');
    scene.add(layer);
    const credit = document.createElement('a'); credit.href = 'https://www.openstreetmap.org/copyright'; credit.target = '_blank'; credit.rel = 'noreferrer'; credit.textContent = '© OpenStreetMap contributors · ODbL'; credit.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:7;padding:5px 8px;border-radius:8px;background:#071827cc;color:#d8efff;font:10px system-ui;text-decoration:none;pointer-events:auto'; document.body.appendChild(credit);
    if (placeholderGroup) placeholderGroup.visible = false;
    return { ok: true, roads: roadCount, buildings: buildingCount, source: 'OpenStreetMap', layer };
  } catch (error) {
    // Keep the existing playable city intact if the map service is offline or blocked.
    layer.clear();
    return { ok: false, roads: 0, buildings: 0, source: 'prototype fallback', error: String(error?.message || error), layer: null };
  }
}
