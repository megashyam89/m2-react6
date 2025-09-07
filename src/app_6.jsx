import React, { useState } from "react";

const MessageInput = ({ message, setMessage }) => {
  return (
    <div style={{ margin: "10px" }}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />
    </div>
  );
};

const MessageDisplay = ({ message }) => {
  return (
    <div style={{ margin: "10px", fontWeight: "bold" }}>
      <p>Message: {message}</p>
    </div>
  );
};

const SiblingCommunication = () => {
  const [message, setMessage] = useState("");

  return (
    <div style={{ padding: "20px", border: "1px solid gray" }}>
      <h2>Sibling Communication Example</h2>
      <MessageInput message={message} setMessage={setMessage} />
      <MessageDisplay message={message} />
    </div>
  );
};

export default SiblingCommunication;
