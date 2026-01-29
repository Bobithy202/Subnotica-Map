// Load JSON
fetch("Locations/JSON.json")
  .then(res => res.json())
  .then(data => initMap(data));

function initMap(data) {
  const mapImg = document.getElementById("map-image");
  const markersDiv = document.getElementById("markers");

  // Set map size from JSON
  mapImg.style.width = data.mapSize.width + "px";
  mapImg.style.height = data.mapSize.height + "px";

  // Create markers
  data.points.forEach(point => {
    const marker = document.createElement("img");
    marker.src = "marker.png"; // or assets/marker.png if you use a folder
    marker.className = "marker";

    marker.style.left = point.x + "px";
    marker.style.top = point.y + "px";

    marker.onclick = () => {
      alert(point.label);
    };

    markersDiv.appendChild(marker);
  });
}
