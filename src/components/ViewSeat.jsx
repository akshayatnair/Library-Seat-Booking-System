import { useNavigate, useLocation } from "react-router-dom";

export default function ViewSeat() {
  const navigate = useNavigate();
  const location = useLocation();

  const seats = location.state?.seats || [];
  const currentUserId = location.state?.currentUserId;

  const bookedSeats = seats.filter(seat => seat.booked);

  function backBtn() {
    navigate("/bookseat");
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
        minHeight: "70vh",
        color: "white",
        background: "linear-gradient(to right, #00c6ff, #0072ff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2>View Seats</h2>

      {/* Seat Status */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <div style={{ width: "20px", height: "20px", backgroundColor: "green" }}></div>
          Available
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <div style={{ width: "20px", height: "20px", backgroundColor: "red" }}></div>
          Booked
        </div>

        {currentUserId && (
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "20px", height: "20px", backgroundColor: "orange" }}></div>
            Your Seat
          </div>
        )}
      </div>

      {/* Seat Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))",
          gap: "15px",
          justifyContent: "center",
          margin: "20px 0",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        {seats.map(seat => {
          let bgColor = seat.booked ? "red" : "green";
          if (seat.userId === currentUserId) bgColor = "orange";

          return (
            <div
              key={seat.id}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "5px",
                backgroundColor: bgColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "1rem",
              }}
              title={
                seat.booked
                  ? `${seat.name} (${seat.userId})`
                  : "Available"
              }
            >
              {seat.id}
            </div>
          );
        })}
      </div>

      {/* Booking History */}
      {bookedSeats.length > 0 && (
        <div
          style={{
            marginTop: "30px",
            textAlign: "left",
            width: "100%",
            maxWidth: "400px",
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
            Booking History
          </h3>

          <table style={{ width: "100%", borderCollapse: "collapse", color: "white" }}>
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid white", padding: "5px" }}>Seat</th>
                <th style={{ borderBottom: "1px solid white", padding: "5px" }}>Name</th>
                <th style={{ borderBottom: "1px solid white", padding: "5px" }}>ID</th>
              </tr>
            </thead>
            <tbody>
              {bookedSeats.map(seat => (
                <tr key={seat.id}>
                  <td style={{ padding: "5px", textAlign: "center" }}>{seat.id}</td>
                  <td style={{ padding: "5px", textAlign: "center" }}>{seat.name}</td>
                  <td style={{ padding: "5px", textAlign: "center" }}>{seat.userId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        className="button button-secondary"
        onClick={backBtn}
        style={{ padding: "10px 20px", marginTop: "20px" }}
      >
        Back
      </button>
    </div>
  );
}
