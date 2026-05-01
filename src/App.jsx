import React from "react";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import About from "./Component/About";
import Skills from "./Component/Skills";
import Footer from "./Component/Footer";

const App = () => {
  const theme = {
    fontFamily: "'Poppins', sans-serif",
    primaryColor: "#6a11cb",
    secondaryColor: "#2575fc",
    accentColor: "#ff6b6b",
    backgroundColor: "#f5f7fa",
    textColor: "#333",
    buttonColor: "#2575fc",
    buttonHover: "#6a11cb",
    skillColors: ["#6a11cb", "#2575fc", "#ff6b6b", "#1abc9c", "#f39c12", "#34495e"],
  };

  return (
    <div
      style={{
        fontFamily: theme.fontFamily,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        minHeight: "100vh",
      }}
    >
      <Navbar theme={theme} />
      <Hero
        theme={theme}
        linkedinUrl="https://www.linkedin.com/in/pranati-dahiwale-8013ba368"
        githubUrl="https://github.com/pranatidahiwale"
      />
      <About theme={theme} />
      <Skills theme={theme} />
      <Footer theme={theme} />
    </div>
  );
};

export default App;