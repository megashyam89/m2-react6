import React from "react";

const AdminDashboard = () => <h2>Admin Dashboard</h2>;
const UserDashboard = () => <h2>User Dashboard</h2>;

const RoleBasedView = ({ role }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Role-Based Dashboard</h1>
      {role === "admin" ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
};


const App = () => {
  const userRole = "admin"; 
  return <RoleBasedView role={userRole} />;
};

export default App;
