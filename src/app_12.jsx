import React from "react";

const ItemList = ({ items }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Item List</h2>
      {items.length === 0 ? (
        <p>No items</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};


const App = () => {
  const items = []; 
  return <ItemList items={items} />;
};

export default App;
