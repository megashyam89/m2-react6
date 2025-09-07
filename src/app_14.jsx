import React, { useState } from "react";

const ErrorExample = () => {
  const [error, setError] = useState(false);

  const triggerError = () => setError(true);
  const clearError = () => setError(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Error Message Example</h2>

      <button onClick={triggerError} style={{ marginRight: "10px" }}>
        Trigger Error
      </button>
      <button onClick={clearError}>Clear Error</button>

      {error && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid red",
            backgroundColor: "#ffe5e5",
            color: "red",
            borderRadius: "5px",
          }}
        >
          ❌ An error has occurred!
        </div>
      )}
    </div>
  );
};

export default ErrorExample;
