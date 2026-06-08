import React from "react";
import { motion } from "framer-motion";
import "./Skills.scss";

const skills = [
  { name: "User Interface (UI) Design", level: 95, icon: "🎨" },
  { name: "User Experience (UX) Design", level: 90, icon: "🧠" },
  { name: "Wireframing & Prototyping", level: 95, icon: "📐" },
  { name: "Mobile App UI/UX Design", level: 95, icon: "📱" },
  { name: "Web & Landing Page Design", level: 90, icon: "🌐" },
  { name: "Visual Design Aesthetics", level: 90, icon: "✨" },
];

const tools = [
  { name: "Figma", icon: "🖼️" },
  { name: "Adobe XD", icon: "📋" },
  { name: "Photoshop", icon: "🖌️" },
  { name: "Illustrator", icon: "✏️" },
  { name: "Prototyping", icon: "🔄" },
  { name: "Design Systems", icon: "📦" },
];

const Skills = () => {
  return (
    <section className="skills-container" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.name}</h3>
            </div>
            <div className="skill-bar">
              <motion.div
                className="skill-level"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                viewport={{ once: true }}
              />
            </div>
            <span>{skill.level}%</span>
          </motion.div>
        ))}
      </div>

      {/* Tools section */}
      <motion.div
        className="tools-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h3 className="tools-title">Tools & Software</h3>
        <div className="tools-grid">
          {tools.map((tool) => (
            <div className="tool-badge" key={tool.name}>
              <span>{tool.icon}</span>
              {tool.name}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
