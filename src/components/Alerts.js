const Alerts = ({ alerts }) => {
  return (
    <div>
      <h2>🚨 Alert History</h2>

      {alerts.length === 0 ? (
        <p>No alerts yet. System is stable.</p>
      ) : (
        <table style={{ width: "100%", marginTop: "15px" }}>
          <thead>
            <tr>
              <th>Time</th>
              <th>Zone</th>
              <th>Message</th>
              <th>Level</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert, index) => (
              <tr key={index}>
                <td>{alert.time}</td>
                <td>{alert.zone}</td>
                <td>{alert.message}</td>
                <td style={{ fontWeight: "bold", color: alert.level === "CRITICAL" ? "red" : "orange" }}>
                  {alert.level}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Alerts;
