import { useState, useContext } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import WorkingProcess from "./components/WorkingProcess";
import CCTV from "./components/CCTV";
import Alerts from "./components/Alerts";
import GISMap from "./components/GISMap";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";




import "./index.css";

function App() {
  const { user, logout } = useContext(AuthContext);
  const [page, setPage] = useState("dashboard");
  const [systemStatus, setSystemStatus] = useState("NORMAL");
  const [alerts, setAlerts] = useState([]);

  // If user is not logged in, show Login page
  if (!user) return <Login />;

  return (
    <div className="app">
      <Sidebar setPage={setPage} />

      <div className="content">
        {/* Logout button */}
        <div style={{ textAlign: "right", padding: "10px" }}>
          <button onClick={logout}>Logout</button>
        </div>

        {/* Status Bar */}
        <div
          style={{
            padding: "10px",
            marginBottom: "15px",
            textAlign: "center",
            fontWeight: "bold",
            color: "#fff",
            background:
              systemStatus === "CRITICAL"
                ? "#d32f2f"
                : systemStatus === "WARNING"
                ? "#f9a825"
                : "#2e7d32"
          }}
        >
          CONSTRUCTION STATUS: {systemStatus}
        </div>

        {page === "dashboard" && (
          <Dashboard
            setSystemStatus={setSystemStatus}
            alerts={alerts}
            setAlerts={setAlerts}
          />
        )}

        {page === "working" && <WorkingProcess />}
        {page === "cctv" && <CCTV />}
        {page === "alerts" && <Alerts alerts={alerts} />}
        {page === "gis" && <GISMap />}
      </div>
    </div>
  );
}

export default App;
