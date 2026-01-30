const zones = [
  "Basement",
  "Foundation",
  "Columns",
  "Slab",
  "Scaffolding"
];

const BuildingZones = ({ activeZone, setActiveZone }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>🏗️ Building Zones</h3>

      {zones.map((zone) => (
        <button
          key={zone}
          onClick={() => setActiveZone(zone)}
          style={{
            margin: "8px",
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: activeZone === zone ? "#1976d2" : "#e0e0e0",
            color: activeZone === zone ? "#fff" : "#000",
            fontWeight: "bold"
          }}
        >
          {zone}
        </button>
      ))}
    </div>
  );
};

export default BuildingZones;
