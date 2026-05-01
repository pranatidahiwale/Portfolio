import React from "react";

const Skills = ({ theme }) => {
  const mySkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Bootstrap",
    "Basic SQL",
  ];

  return (
    <section id="skills" style={{ padding: "4rem 2rem", textAlign: "center", backgroundColor: "#f0f4f8" }}>
      <h2 style={{ color: theme.primaryColor, marginBottom: "2rem", fontSize: "36px" }}>My Skills</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
        {mySkills.map((skill, index) => (
          <span
            key={index}
            style={{
              backgroundColor: theme.skillColors[index % theme.skillColors.length],
              color: "white",
              padding: "0.7rem 1.2rem",
              borderRadius: "10px",
              fontWeight: 600,
              fontSize: "16px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;