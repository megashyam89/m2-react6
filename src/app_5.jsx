import React, { useState } from "react";

// Checkbox Child Component
const CheckboxChild = ({ isChecked, setIsChecked }) => {
  return (
    <div style={{ margin: "10px" }}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Enable Button
      </label>
    </div>
  );
};

// Button Child Component
const ButtonChild = ({ isEnabled }) => {
  return (
    <div style={{ margin: "10px" }}>
      <button disabled={!isEnabled}>Click Me!</button>
    </div>
  );
};

const CheckboxControlParent = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ padding: "20px", border: "1px solid gray" }}>
      <h2>Checkbox Control Example</h2>
      <CheckboxChild isChecked={isChecked} setIsChecked={setIsChecked} />
      <ButtonChild isEnabled={isChecked} />
    </div>
  );
};

export default CheckboxControlParent;
