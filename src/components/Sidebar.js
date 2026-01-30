const Sidebar = ({ setPage }) => {
  return (
    <div className="sidebar">
      <button onClick={() => setPage("dashboard")}>📊 Dashboard</button>
      <button onClick={() => setPage("working")}>🏗️ Working Process</button>
      <button onClick={() => setPage("cctv")}>📷 CCTV</button>

      {/* ADD THIS LINE */}
      <button onClick={() => setPage("alerts")}>🚨 Alerts</button>
      <button onClick={() => setPage("gis")}>🗺️ GIS Map</button>

    </div>
  );
};

export default Sidebar;
