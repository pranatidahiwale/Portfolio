import React from "react";
import { FaLinkedin, FaGithub, FaHandPaper, FaChevronDown } from "react-icons/fa";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const Hero = ({ theme, linkedinUrl, githubUrl }) => {
  const [text] = useTypewriter({
    words: [
      "Passionate Web Developer",
      "React & Frontend Enthusiast",
      "UI/UX Lover",
      "Coding with Passion"
    ],
    loop: 0, // Infinite loop
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });

  const heroStyle = {
    padding: "6rem 2rem",
    textAlign: "center",
    background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
    color: "#fff",
    minHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "1.5rem",
    position: "relative",
    overflow: "hidden",
  };

  const headingStyle = {
    fontSize: "48px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  };

  const subheadingStyle = {
    fontSize: "22px",
    color: "rgba(255, 255, 255, 0.9)",
    maxWidth: "600px",
    lineHeight: "1.5",
  };

  const iconContainerStyle = {
    fontSize: "28px",
    display: "flex",
    gap: "2rem",
    marginTop: "1rem",
  };

  const iconStyle = {
    color: theme.accentColor,
    transition: "transform 0.3s, color 0.3s",
    cursor: "pointer",
  };

  const buttonStyle = {
    marginTop: "2rem",
    padding: "0.8rem 2rem",
    borderRadius: "30px",
    backgroundColor: theme.buttonColor,
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    transition: "all 0.3s",
    textDecoration: "none",
  };

  const scrollIndicatorStyle = {
    position: "absolute",
    bottom: "20px",
    fontSize: "24px",
    animation: "bounce 2s infinite",
  };

  return (
    <section id="hero" style={heroStyle}>
      <h1 style={headingStyle}>
        Hello, I'm Pranati! <FaHandPaper />
      </h1>

      <p style={subheadingStyle}>
        <span>{text}</span>
        <Cursor cursorStyle="|" />
      </p>

      <a
        href="/resume.pdf"
        download
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = theme.buttonHover;
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = theme.buttonColor;
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Download Resume
      </a>

      <div style={iconContainerStyle}>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          style={iconStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.2)";
            e.currentTarget.style.color = "#0A66C2";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.color = theme.accentColor;
          }}
        >
          <FaLinkedin />
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          style={iconStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.2)";
            e.currentTarget.style.color = "#333";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.color = theme.accentColor;
          }}
        >
          <FaGithub />
        </a>
      </div>

      <div style={scrollIndicatorStyle}>
        <FaChevronDown />
      </div>

      {/* CSS for bounce animation */}
      <style>
        {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;