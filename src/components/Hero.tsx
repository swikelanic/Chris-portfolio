import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <h2>Hi, I'm</h2>

      <h1>Chris Junior Swikelani</h1>

      {/* TYPING ANIMATION */}
      <h3 style={{ color: "#38bdf8", marginTop: "10px" }}>
        <Typewriter
          words={[
            "IT Graduate",
            "Software Developer",
            "IT Support Technician",
            "Problem Solver",
            "Tech Enthusiast",
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={80}
          deleteSpeed={50}
          delaySpeed={1200}
        />
      </h3>

      <p style={{ marginTop: "15px", color: "#94a3b8", maxWidth: "600px" }}>
        I build software solutions and support IT systems, focusing on clean
        design, efficient code, and real-world problem solving.
      </p>

      <div className="buttons">
        <a href="#projects">View Projects</a>

        <a
          href="/cv.pdf"
          download="Chris-Junior-Swikelani-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}