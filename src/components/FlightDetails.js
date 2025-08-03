import React from "react";

const flights = [
  { id: 1, airline: "Air India", from: "Delhi", to: "Mumbai", time: "09:00 AM" },
  { id: 2, airline: "IndiGo", from: "Bangalore", to: "Chennai", time: "01:30 PM" },
  { id: 3, airline: "SpiceJet", from: "Hyderabad", to: "Goa", time: "06:45 PM" },
];

const FlightDetails = () => (
  <div>
    <h2>Available Flights</h2>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={thStyle}>Airline</th>
          <th style={thStyle}>From</th>
          <th style={thStyle}>To</th>
          <th style={thStyle}>Time</th>
        </tr>
      </thead>
      <tbody>
        {flights.map(({ id, airline, from, to, time }) => (
          <tr key={id}>
            <td style={tdStyle}>{airline}</td>
            <td style={tdStyle}>{from}</td>
            <td style={tdStyle}>{to}</td>
            <td style={tdStyle}>{time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const thStyle = {
  borderBottom: "2px solid #ccc",
  padding: "8px",
  textAlign: "left",
  backgroundColor: "#f5f5f5",
};

const tdStyle = {
  borderBottom: "1px solid #ddd",
  padding: "8px",
};

export default FlightDetails;
