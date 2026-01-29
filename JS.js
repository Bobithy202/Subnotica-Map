// Load all JSON files from Locations/
Promise.all([
  fetch("Locations/Player.json").then(r => r.json()),
  fetch("Locations/Vehicle.json").then(r => r.json()),
  fetch("Locations/Beacon.json").then(r => r.json()),
  fetch("Locations/Marker.json").then(r => r.json()),
  fetch("JSON.json").then(r => r.json()) // map size + base points
])
.then(([player, vehicle, beacon, markerData, baseData]) => {

  const points = [];

  // --- Player.json ---
  if (player.position) {
    points.push({
      x: player.position.x,
      y: player.position.y,
      label: "Player"
    });
  }

  // --- Vehicle.json ---
  if (vehicle.position) {
    points.push({
      x: vehicle.position.x,
      y: vehicle.position.y,
      label: vehicle.vehicleClass || "Vehicle"
    });
  }

  // --- Beacon.json ---
  if (beacon.position) {
    points.push({
      x: beacon.position.x,
      y: beacon.position.y,
      label: beacon.label || beacon.id
    });
  }

  // --- Marker.json (entities array) ---
  if (markerData.entities) {
    markerData.entities.forEach(ent => {
      points.push({
        x: ent.pos[0],   // X
        y: ent.pos[1],   // Y
        label: ent.id || ent.type
      });
    });
  }

  // --- Base JSON.json points ---
  baseData.points.forEach(p => {
    points.push({
      x: p.x,
      y: p.y,
      label: p.label
    });
  });

  // Build final merged object
  const merged = {
    mapSize: baseData.mapSize,
    points: points
  };

  initMap(merged);
});

// Render map + markers
function initMap(data) {
  const mapImg = document.getElementById("map-image");
  const markersDiv = document.getElementById("markers");

  // Set map size
  mapImg.style.width = data.mapSize.width + "px";
  mapImg.style.height = data.mapSize.height + "px";

  // Create markers
  data.points.forEach(point => {
    const marker = document.createElement("img");
    marker.src = "marker.png";
    marker.className = "marker";

    marker.style.left = point.x + "px";
    marker.style.top = point.y + "px";

    marker.onclick = () => {
      alert(point.label);
    };

    markersDiv.appendChild(marker);
  });
}
