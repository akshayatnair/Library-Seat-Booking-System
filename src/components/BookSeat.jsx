import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function BookSeat() {
  const navigate = useNavigate();

  const [user, setUser] = useState({ name: "", id: "", seat: "" });
  const [booked, setBooked] = useState(false);

  // Seats state with user info when booked
  const [seats, setSeats] = useState([
    { id: 1, booked: false },
    { id: 2, booked: false },
    { id: 3, booked: true, name: "Alice", userId: "A101" },
    { id: 4, booked: false },
    { id: 5, booked: true, name: "Bob", userId: "B102" },
    { id: 6, booked: false },
    { id: 7, booked: false },
    { id: 8, booked: false },
  ]);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function selectSeat(seatId) {
    if (seats.find(s => s.id === seatId).booked) return; // can't select booked
    setUser({ ...user, seat: seatId });
  }

  function handleBook() {
    if (!user.name || !user.id || !user.seat) {
      alert("Please fill all fields and select a seat!");
      return;
    }

    // Mark selected seat as booked with user info
    setSeats(
      seats.map(s =>
        s.id === Number(user.seat)
          ? { ...s, booked: true, name: user.name, userId: user.id }
          : s
      )
    );
    setBooked(true);
  }

  function backBtn() {
    navigate("/");
  }

  function viewBtn() {
    navigate("/viewseat", {
      state: { seats, currentUserId: user.id } // pass seats + current user
    });
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
        minHeight: "80vh",
        color: "white",
        background: "linear-gradient(to right, #00c6ff, #0072ff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2>Book Your Seat</h2>

      {/* Seat Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          margin: "20px 0",
        }}
      >
        {seats.map(seat => (
          <button
            key={seat.id}
            onClick={() => selectSeat(seat.id)}
            className="button"
            style={{
              backgroundColor: seat.booked
                ? seat.userId === user.id
                  ? "orange"
                  : "red"
                : user.seat == seat.id
                ? "orange"
                : "green",
              width: "50px",
              height: "50px",
              borderRadius: "5px",
              fontWeight: "bold",
            }}
            title={seat.booked ? `${seat.name} (${seat.userId})` : "Available"}
          >
            {seat.id}
          </button>
        ))}
      </div>

      {/* User info */}
      <div style={{ margin: "10px 0" }}>
        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={user.name}
          onChange={handleChange}
          style={{ padding: "10px", margin: "5px", borderRadius: "5px", border: "none" }}
        />
        <input
          type="text"
          name="id"
          placeholder="Enter Your ID"
          value={user.id}
          onChange={handleChange}
          style={{ padding: "10px", margin: "5px", borderRadius: "5px", border: "none" }}
        />
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "15px", justifyContent: "center", marginTop: "20px" }}>
        <button className="button button-secondary" onClick={backBtn}>Back</button>
        <button className="button button-primary" onClick={viewBtn}>View Seats</button>
        {!booked && (
          <button className="button button-primary" onClick={handleBook}>Book Seat</button>
        )}
      </div>

      {/* Booking confirmation */}
      {booked && (
        <div style={{ marginTop: "20px" }}>
          <h3>Booking Confirmed!</h3>
        </div>
      )}
    </div>
  );
}
