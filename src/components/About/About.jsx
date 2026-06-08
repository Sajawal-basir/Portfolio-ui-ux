import { motion } from "framer-motion";
import "./About.scss";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-wrapper">

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Me</h2>
          <p>
            Hi, I'm <span>Sajawal</span> — I design digital experiences that make sense.
          </p>
          <p>
            I am a UI/UX Designer dedicated to turning complex problems into simple,
            beautiful, and intuitive interfaces. I believe that great design isn't
            just about how it looks — it's about how it works.
          </p>
          <p>
            From deep-dive user research and wireframing to pixel-perfect high-fidelity
            mockups, I handle the entire design lifecycle to ensure every tap, click,
            and swipe is intentional.
          </p>
        </motion.div>

        <motion.div
          className="about-cards"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="card">
            <div className="card-icon">🎯</div>
            <h3>User-Centered</h3>
            <p>Every design decision starts with the user. I conduct research to understand real needs before touching Figma.</p>
          </div>

          <div className="card">
            <div className="card-icon">🔬</div>
            <h3>Research-Driven</h3>
            <p>Wireframes, user flows, and prototypes tested and validated before moving to high-fidelity designs.</p>
          </div>

          <div className="card">
            <div className="card-icon">✨</div>
            <h3>Visual Precision</h3>
            <p>Pixel-perfect layouts with consistent spacing, typography, and color systems that scale across platforms.</p>
          </div>

          <div className="card">
            <div className="card-icon">📱</div>
            <h3>Mobile-First</h3>
            <p>Designs built for mobile from the ground up, then adapted to web — the right way to think about responsive UI.</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
