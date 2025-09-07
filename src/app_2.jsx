import React, { useState } from "react";

// Input Child Component
const InputChild = ({ text, setText }) => {
  return (
    <div style={{ margin: "10px" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  );
};

// Display Child Component
const DisplayChild = ({ text }) => {
  return (
    <div style={{ margin: "10px", fontWeight: "bold" }}>
      <p>Mirror: {text}</p>
    </div>
  );
};

// Parent Component
const MirrorParent = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h1>Input Mirroring Example</h1>
      <InputChild text={text} setText={setText} />
      <DisplayChild text={text} />
    </div>
  );
};

export default MirrorParent;
