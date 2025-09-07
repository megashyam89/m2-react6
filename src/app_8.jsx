import React, { useState } from "react";

const ShowHideExample = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Show/Hide Element Example</h2>
      <button onClick={toggleVisibility}>
        {isVisible ? "Hide Paragraph" : "Show Paragraph"}
      </button>
      {isVisible && (
        <p style={{ marginTop: "10px" }}>
          This is a paragraph that can be shown or hidden by clicking the button.
        </p>
      )}
    </div>
  );
};

export default ShowHideExample;
