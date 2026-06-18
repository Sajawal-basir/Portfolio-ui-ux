import React from "react";
import { motion } from "framer-motion";
import "./Projects.scss";

const projects = [
  {
    name: "Carma",
    description: "Designed Carma, a ride management application focused on smooth booking, real-time ride tracking, and an intuitive user experience with clean and modern UI in Figma..",
    tech: "UI/UX Design · High-Fidelity Prototyping · Ride Management App",
    emoji: "🚗",
    link: "https://www.figma.com/design/AOYSDg7gX95iahhnaIMO6O/-CARMA--Final-Year-Project-Design?node-id=1-3&t=HQiOoaiejVhVRout-1",
  },
  {
    name: "Furniro",
    description: "A minimalist furniture e-commerce platform designed in Figma featuring clean grids, modern layouts, and a seamless shopping experience.",
    tech: "UI/UX Design · High-Fidelity Prototyping",
    emoji: "🛋️",
    link: "https://www.figma.com/design/nIxo4sxBELUE6zsX0yu1ea/eCommerce-Website-%7C-Web-Page-Design-%7C-UI-KIT-%7C-Interior-Landing-Page--Community-?node-id=0-1&t=rBCuJp3G2YerU9tv-1",
  },
  {
    name: "Loom & Luxe Collection",
    description: "A minimalist fashion e-commerce platform designed in Figma with soft UI aesthetics, clean grids, and modern mobile layouts.",
    tech: "Mobile UI Design · Soft UI Aesthetics",
    emoji: "👗",
    link: "https://www.figma.com/design/TpbmAYMGtx0AGNF3NRQ8V0/free-ecommerce-minimal-template--Community-?node-id=0-1&t=hZEA0bHwPqdaOXkM-1",
  },
  {
    name: "AuraFit",
    description: "A premium gym training and habit-building app designed in Figma. Features motivating dashboards, clean user flows, and a bold dark theme.",
    tech: "UI/UX Design · Wireframing · User Flows",
    emoji: "💪",
    link: "https://www.figma.com/design/8lU9DU6CeucE4MbQMjl8zm/Fitness-App?node-id=0-1&t=hZEA0bHwPqdaOXkM-1",
  },
  {
    name: "NetDrop",
    description: "A minimalist tennis apparel and equipment storefront designed in Figma with sharp product layouts and intuitive navigation.",
    tech: "UI/UX Design · High-Fidelity Prototyping",
    emoji: "🎾",
    link: "https://www.figma.com/design/ls85tSLvRULF1ZKBY1DVTV/Dashboard-Tennis--Community-?node-id=1-4&t=hZEA0bHwPqdaOXkM-1",
  },
  {
    name: "FreshDaily",
    description: "A minimalist food delivery and restaurant discovery app designed in Figma with clean card layouts and smooth user journeys.",
    tech: "UI/UX Design · Wireframing · User Flows",
    emoji: "🍱",
    link: "https://www.figma.com/design/yfAxsvwPCplfVczx1toPT3/Fooder-UI-Kit?node-id=37-82&t=hZEA0bHwPqdaOXkM-1",
  },
];

const Projects = () => {
  return (
    <section className="projects-container" id="projects">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Projects</h2>
        <p className="section-sub">
          Selected UI/UX work — click any project to view the full Figma design
        </p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            key={project.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className="card-emoji">{project.emoji}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="tech-tag">{project.tech}</span>
            <div className="view-link">
              View on Figma →
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
