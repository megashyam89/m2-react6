import React from "react";

const Greeting = () => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Greeting Based on Time</h2>
      <p>{getGreeting()}!</p>
    </div>
  );
};

export default Greeting;
