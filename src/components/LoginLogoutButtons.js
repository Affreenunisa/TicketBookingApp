import React from "react";

const LoginLogoutButtons = ({ loggedIn, onLogin, onLogout }) => (
  <div style={{ marginBottom: 20 }}>
    {loggedIn ? (
      <button onClick={onLogout} style={btnStyle}>
        Logout
      </button>
    ) : (
      <button onClick={onLogin} style={btnStyle}>
        Login
      </button>
    )}
  </div>
);

const btnStyle = {
  padding: "10px 20px",
  fontSize: "1.1rem",
  cursor: "pointer",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#28a745",
  color: "white",
};

export default LoginLogoutButtons;
