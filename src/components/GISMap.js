import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const GISMap = () => {
  const sitePosition = [13.0827, 80.2707]; // Example: Chennai

  return (
    <div>
      <h1>🗺️ Construction Site Map</h1>

      <MapContainer
        center={sitePosition}
        zoom={16}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={sitePosition}>
          <Popup>
            🏗️ Main Construction Site <br />
            Status: Active
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default GISMap;
