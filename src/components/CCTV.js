import "./CCTV.css";

const CCTV = () => {
  const cameras = [
    { id: 1, name: "Gate Entrance" },
    { id: 2, name: "Basement Area" },
    { id: 3, name: "Floor 1" },
    { id: 4, name: "Floor 2" },
  ];

  return (
    <div className="cctv-container">
      <h2>🏗️ Construction Site CCTV Monitoring</h2>

      <div className="camera-grid">
        {cameras.map((cam) => (
          <div key={cam.id} className="camera-card">
            <div className="camera-screen">
              📷 Live Feed
            </div>
            <p>{cam.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CCTV;
