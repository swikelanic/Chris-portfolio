import profileImg from "../assets/profile.jpeg";

export default function About() {
  return (
    <section className="section" id="about">
      <h2>About Me</h2>

      <div className="about-container">
        {/* IMAGE */}
        <div className="about-image">
          <img src={profileImg} alt="Chris Swikelani" />
        </div>

        {/* TEXT */}
        <div className="about-text">
          <h3>IT Graduate | Software Developer</h3>

          <p>
            I am a recent IT graduate with strong skills in software
            development, IT support, networking, and systems analysis.
            I enjoy building real-world applications and solving technical
            problems using modern technologies.
          </p>

          <p>
            I have experience working with Java, C++, JavaScript, TypeScript,
            React, and database systems through academic and personal projects.
          </p>

          <p>
            I am passionate about growing as a full-stack developer and IT
            support specialist.
          </p>

          {/* QUICK HIGHLIGHTS */}
          <div className="about-badges">
            <span>💻 Developer</span>
            <span>🛠 IT Support</span>
            <span>📚 Problem Solver</span>
          </div>
        </div>
      </div>
    </section>
  );
}