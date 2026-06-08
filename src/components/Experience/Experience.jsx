import React from "react";
import { motion } from "framer-motion";
import "./Experience.scss";

const experiences = [
  {
    title: "UI/UX Designer — Freelance",
    company: "Self-employed",
    year: "2024 - Present",
    description: "Designing mobile apps, web platforms, and landing pages for clients across e-commerce, fitness, and food delivery sectors. Delivering end-to-end design — from wireframes and user flows to polished high-fidelity Figma prototypes.",
    type: "work",
  },
  {
    title: "B.Sc. Computer Science",
    company: "Khushal Khan Khattak University Karak",
    year: "2022 - Present",
    description: "Pursuing a Bachelor's degree in Computer Science with a focus on human-computer interaction, UI principles, and software design. Applying academic knowledge to real-world design projects.",
    type: "edu",
  },
  {
    title: "Cloud Computing",
    company: "NAVTTC",
    year: "2025",
    description: "Completed professional training in Cloud Computing, covering cloud fundamentals and platform experience — broadening technical context for designing cloud-based product interfaces.",
    type: "edu",
  },
  {
    title: "Intermediate — Science",
    company: "BISE Kohat",
    year: "2020 - 2022",
    description: "Completed Intermediate education in Science, developing strong analytical and problem-solving skills that underpin structured UX thinking and design decision-making.",
    type: "edu",
  },
];

const Experience = () => {
  return (
    <section className="experience-container" id="experience">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Experience & Education
      </motion.h2>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div
            className={`timeline-item ${exp.type}`}
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-header">
                <h3>{exp.title}</h3>
                <span className="year">{exp.year}</span>
              </div>
              <p className="company">{exp.company}</p>
              <p className="desc">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
