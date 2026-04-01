import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={{ color: "white" }}>AgriConnect</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/farmer" style={styles.link}>Farmer</Link>
        <Link to="/expert" style={styles.link}>Expert</Link>
        <Link to="/public" style={styles.link}>Public</Link>
        <Link to="/admin" style={styles.link}>Admin</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "linear-gradient(to right, #2e7d32, #66bb6a)",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  link: {
    color: "white",
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Navbar;
