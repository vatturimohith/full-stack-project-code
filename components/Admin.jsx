import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  const adminFeatures = [
    {
      id: 1,
      title: "Manage Users",
      description: "Add, remove and monitor farmers, experts and public users.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
    },
    {
      id: 2,
      title: "Approve Content",
      description: "Verify and approve educational content posted by experts.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
    },
    {
      id: 3,
      title: "Monitor Discussions",
      description: "Ensure healthy discussions and remove inappropriate content.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    },
    {
      id: 4,
      title: "Data and Reports",
      description: "View analytics and generate reports about platform usage.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    }
  ];

  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>

      <div style={styles.cardContainer}>
        {adminFeatures.map((feature) => (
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
    background: "#fdf4ff",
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

export default Admin;
