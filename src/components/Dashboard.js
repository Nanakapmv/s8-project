import { useEffect, useState } from "react";
import BuildingZones from "./BuildingZones";

const Dashboard = ({ setSystemStatus, alerts, setAlerts }) => {
  const [activeZone, setActiveZone] = useState("Basement");
  const [sensorData, setSensorData] = useState({ load: 0, tilt: 0 });

  useEffect(() => {
    const load = Math.random() * 120;
    const tilt = Math.random() * 6;

    setSensorData({ load, tilt });

    if (load > 90 || tilt > 4) {
      setSystemStatus("CRITICAL");

      setAlerts((prev) => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          zone: activeZone,
          message: "High structural risk detected",
          level: "CRITICAL"
        }
      ]);
    } else if (load > 70) {
      setSystemStatus("WARNING");

      setAlerts((prev) => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          zone: activeZone,
          message: "Load approaching limit",
          level: "WARNING"
        }
      ]);
    } else {
      setSystemStatus("NORMAL");
    }
  }, [activeZone, setSystemStatus, setAlerts]);

  return (
    <div>
      <h2>🏗️ Construction Dashboard</h2>

      <BuildingZones
        activeZone={activeZone}
        setActiveZone={setActiveZone}
      />

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          width: "320px",
          marginTop: "15px"
        }}
      >
        <h4>📍 Zone: {activeZone}</h4>
        <p>Load: {sensorData.load.toFixed(2)} kN</p>
        <p>Tilt: {sensorData.tilt.toFixed(2)} °</p>
      </div>
    </div>
  );
};

export default Dashboard;
