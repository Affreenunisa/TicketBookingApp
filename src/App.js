import React, { useState } from "react";
import GuestPage from "./components/GuestPage";
import UserPage from "./components/UserPage";
import LoginLogoutButtons from "./components/LoginLogoutButtons";

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = () => setLoggedIn(true);
  const handleLogout = () => setLoggedIn(false);

  return (
    <div style={containerStyle}>
      <LoginLogoutButtons loggedIn={loggedIn} onLogin={handleLogin} onLogout={handleLogout} />
      {loggedIn ? <UserPage /> : <GuestPage />}
    </div>
  );
};

const containerStyle = {
  maxWidth: 700,
  margin: "40px auto",
  padding: 24,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  borderRadius: "10px",
  backgroundColor: "#fff",
};

export default App;
