import React from "react";
import { Link } from "react-router-dom";

function Navbar({ isAuthenticated }) {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ margin: "10px" }}>Home</Link>
      {!isAuthenticated && <Link to="/login" style={{ margin: "10px" }}>Login</Link>}
      {isAuthenticated && <Link to="/logout" style={{ margin: "10px" }}>Logout</Link>}
    </nav>
  );
}

export default Navbar;
