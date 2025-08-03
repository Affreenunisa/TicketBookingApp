import React, { useState } from "react";

const UserPage = () => {
  const [bookingInfo, setBookingInfo] = useState({
    flight: "",
    name: "",
    seats: 1,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bookingInfo.flight || !bookingInfo.name) {
      setMessage("Please fill in all fields.");
      return;
    }

    setMessage(`Successfully booked ${bookingInfo.seats} seat(s) on ${bookingInfo.flight} for ${bookingInfo.name}.`);
    setBookingInfo({ flight: "", name: "", seats: 1 });
  };

  return (
    <div>
      <h1>Book Your Ticket</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <label>
          Flight:
          <select name="flight" value={bookingInfo.flight} onChange={handleChange} required style={inputStyle}>
            <option value="">--Select Flight--</option>
            <option value="Air India (Delhi to Mumbai)">Air India (Delhi to Mumbai)</option>
            <option value="IndiGo (Bangalore to Chennai)">IndiGo (Bangalore to Chennai)</option>
            <option value="SpiceJet (Hyderabad to Goa)">SpiceJet (Hyderabad to Goa)</option>
          </select>
        </label>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={bookingInfo.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            style={inputStyle}
          />
        </label>
        <label>
          Number of Seats:
          <input
            type="number"
            name="seats"
            min="1"
            value={bookingInfo.seats}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </label>
        <button type="submit" style={buttonStyle}>Book Ticket</button>
      </form>
      {message && <p style={{ marginTop: 10, color: "green" }}>{message}</p>}
    </div>
  );
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  maxWidth: 400,
  gap: "12px",
};

const inputStyle = {
  padding: "8px",
  fontSize: "1rem",
  marginTop: "4px",
};

const buttonStyle = {
  padding: "10px",
  backgroundColor: "#007bff",
  border: "none",
  color: "white",
  fontSize: "1rem",
  cursor: "pointer",
  borderRadius: "4px",
};

export default UserPage;
