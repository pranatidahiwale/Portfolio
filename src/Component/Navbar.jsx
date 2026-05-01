import React from "react";

const Navbar = ({ theme }) => {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      backgroundColor: theme.accentColor, // changed background color
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    },
    navLinks: {
      margin: "0 15px",
      textDecoration: "none",
      color: "white",
      fontWeight: 500,
      transition: "color 0.3s",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={{ fontSize: "24px", fontWeight: "bold" }}>Pranati Dahiwale</div>
      <div>
        <a
          href="#hero"
          style={styles.navLinks}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.primaryColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
        >
          Home
        </a>
        <a
          href="#about"
          style={styles.navLinks}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.primaryColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
        >
          About
        </a>
        <a
          href="#skills"
          style={styles.navLinks}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.primaryColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
        >
          Skills
        </a>
       
      
      </div>
    </nav>
  );
};

export default Navbar;