import React, { useState } from "react";

const LoginLogoutButton = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleClick = () => setIsLoggedIn(!isLoggedIn);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login/Logout Example</h2>
      <button onClick={handleClick}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
      <p style={{ marginTop: "10px" }}>
        {isLoggedIn ? "You are logged in." : "You are logged out."}
      </p>
    </div>
  );
};

export default LoginLogoutButton;
