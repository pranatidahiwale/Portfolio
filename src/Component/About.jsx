import React from "react";

const About = ({ theme }) => {
  const styles = {
    section: {
      padding: "80px 20px",
      textAlign: "center",
      backgroundColor: "#f9f9f9", // soft light background
      color: "#333", // readable dark text
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    heading: {
      fontSize: "36px",
      color: theme.primaryColor, // subtle accent
      marginBottom: "30px",
      fontWeight: "bold",
    },
    paragraph: {
      maxWidth: "700px",
      margin: "0 auto 20px auto",
      fontSize: "18px",
      lineHeight: 1.8,
    },
  };

  return (
    <section id="about" style={styles.section}>
      <h2 style={styles.heading}>About Me</h2>
      <p style={styles.paragraph}>
        Hello! I’m <strong>Pranati Dahiwale</strong>, a passionate web developer from Nagpur. I love creating clean and responsive web applications with <strong>HTML, CSS, JavaScript, React, Bootstrap</strong> and I have a basic understanding of <strong>SQL</strong>.
      </p>
      <p style={styles.paragraph}>
        I recently graduated with a B.Tech in Computer Science from Anjuman College of Engineering and Technology, Nagpur. I enjoy learning new technologies, solving challenging problems, and continuously improving my skills.
      </p>
      <p style={{ ...styles.paragraph, fontStyle: "italic", color: theme.secondaryColor }}>
        I believe in coding with passion and making the web a more engaging and interactive place for everyone!
      </p>
    </section>
  );
};

export default About;