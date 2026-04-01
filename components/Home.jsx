import React from "react";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to AgriConnect</h1>
      <p style={styles.subtitle}>
        Empowering Farmers. Connecting Experts. Inspiring Society.
      </p>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Farmers</h3>
          <p>Access schemes, market prices and expert guidance.</p>
        </div>

        <div style={styles.card}>
          <h3>Experts</h3>
          <p>Provide knowledge and support to farmers.</p>
        </div>

        <div style={styles.card}>
          <h3>Public</h3>
          <p>Learn about farming and support agriculture.</p>
        </div>

        <div style={styles.card}>
          <h3>Admin</h3>
          <p>Manage content and monitor platform activities.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center"
  },
  title: {
    fontSize: "36px",
    color: "green"
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "40px"
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    background: "#f0f8f0",
    padding: "20px",
    width: "220px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default Home;
