import React, { useState, useEffect } from "react";

const LoadingExample = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  
  useEffect(() => {
    setTimeout(() => {
      setData(["Apple", "Banana", "Mango"]);
      setLoading(false);
    }, 2000); 
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Loading Spinner Example</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {data.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LoadingExample;
