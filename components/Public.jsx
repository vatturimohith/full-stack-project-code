import React from "react";

function Public() {
  const features = [
    {
      id: 1,
      title: "Learn About Farming",
      description: "Explore educational content about modern farming practices.",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854"
    },
    {
      id: 2,
      title: "Support Local Farmers",
      description: "Discover ways to support and connect with local farmers.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d"
    },
    {
      id: 3,
      title: "Food Traceability",
      description: "Trace the origin of your food from farm to table.",
      image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9"
    }
  ];

  return (
    <div style={styles.container}>
      <h2>Public Dashboard</h2>

      <div style={styles.cardContainer}>
        {features.map((feature) => (
          <div key={feature.id} style={styles.card}>
            <img src={feature.image} alt={feature.title} style={styles.image} />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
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
    background: "#fff8e1",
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

export default Public;
