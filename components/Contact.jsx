import React from "react";

function Contact() {
  return (
    <div style={styles.container}>
      <h2>Contact Us</h2>
      <p style={styles.text}>Have questions or need support? Reach out to us!</p>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Email</h3>
          <p>support@agriconnect.com</p>
        </div>

        <div style={styles.card}>
          <h3>Phone</h3>
          <p>+91 1800-xxx-xxxx</p>
        </div>

        <div style={styles.card}>
          <h3>Address</h3>
          <p>AgriConnect HQ, New Delhi, India</p>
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
  text: {
    fontSize: "16px",
    marginBottom: "30px"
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

export default Contact;
