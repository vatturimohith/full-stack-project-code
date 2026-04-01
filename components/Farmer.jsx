import React from "react";

function Farmer() {
  const schemes = [
    {
      id: 1,
      title: "PM-KISAN Scheme",
      description: "Provides INR 6000 per year income support to farmers.",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/PM-Kisan_Samman_Nidhi_Logo.png"
    },
    {
      id: 2,
      title: "Pradhan Mantri Fasal Bima Yojana",
      description: "Crop insurance scheme to protect farmers from losses.",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/25/PMFBY_Logo.png"
    },
    {
      id: 3,
      title: "Soil Health Card Scheme",
      description: "Provides soil testing reports to improve productivity.",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/09/Soil_Health_Card_Scheme.png"
    }
  ];

  return (
    <div style={styles.container}>
      <h2>Farmer Dashboard - Government Schemes</h2>

      <div style={styles.cardContainer}>
        {schemes.map((scheme) => (
          <div key={scheme.id} style={styles.card}>
            <img src={scheme.image} alt={scheme.title} style={styles.image} />
            <h3>{scheme.title}</h3>
            <p>{scheme.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center"
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "30px"
  },
  card: {
    width: "280px",
    background: "#f4fff4",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "contain"
  }
};

export default Farmer;
