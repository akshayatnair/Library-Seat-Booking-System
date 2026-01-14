import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function seatBook() {
    navigate("/bookseat");
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "90vh",
        textAlign: "center",
        background:"linear-gradient(to right, #00c6ff, #0072ff)",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        WELCOME TO LIBRARY SEAT BOOKING SYSTEM
      </h2>

      <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
        📚 Reserve your seat quickly and manage your study time efficiently.
      </p>

      <button className="button button-primary"
        onClick={seatBook}
      >
        Book Your Seat
      </button>
    </div>
  );
}