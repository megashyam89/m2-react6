import React, { useState } from "react";

// Name Input Child
const NameInput = ({ name, setName }) => {
  return (
    <div style={{ margin: "10px" }}>
      <label>Name: </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
};

// Email Input Child
const EmailInput = ({ email, setEmail }) => {
  return (
    <div style={{ margin: "10px" }}>
      <label>Email: </label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
    </div>
  );
};

// Parent Form Component
const ParentForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });

  const setName = (name) => setFormData((prev) => ({ ...prev, name }));
  const setEmail = (email) => setFormData((prev) => ({ ...prev, email }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", border: "1px solid gray" }}>
      <h2>Split Form Example</h2>
      <NameInput name={formData.name} setName={setName} />
      <EmailInput email={formData.email} setEmail={setEmail} />
      <button type="submit" style={{ marginTop: "10px" }}>Submit</button>
    </form>
  );
};

export default ParentForm;
