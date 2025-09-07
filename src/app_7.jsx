import React, { useState } from "react";


const ToggleButton = ({ isVisible, setIsVisible }) => {
  return (
    <div style={{ margin: "10px" }}>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide Content" : "Show Content"}
      </button>
    </div>
  );
};


const Content = ({ isVisible }) => {
  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid gray" }}>
      {isVisible && <p>This is the content that can be toggled!</p>}
    </div>
  );
};

const SharedToggleParent = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div style={{ padding: "20px", border: "1px solid black" }}>
      <h2>Shared Toggle Example</h2>
      <ToggleButton isVisible={isVisible} setIsVisible={setIsVisible} />
      <Content isVisible={isVisible} />
    </div>
  );
};

export default SharedToggleParent;
