import React from "react";

function Expert() {
  const services = [
    {
      id: 1,
      title: "Crop Advisory",
      description: "Provide guidance on crop selection and seasonal planning.",
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
    },
    {
      id: 2,
      title: "Soil Testing Support",
      description: "Help farmers analyze soil and improve productivity.",
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
    },
    {
      id: 3,
      title: "Organic Farming Training",
      description: "Educate farmers about sustainable farming methods.",
      image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf"
    }
  ];

  return (
    <div style={styles.container}>
      <h2>Expert Dashboard - Services</h2>

      <div style={styles.cardContainer}>
        {services.map((service) => (
          <div key={service.id} style={styles.card}>
            <img src={service.image} alt={service.title} style={styles.image} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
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
    background: "#f0f8ff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  }
};

export default Expert;
