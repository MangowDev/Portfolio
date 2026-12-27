import ComputerPhoto from "../assets/images/computer.webp";

const jobs = [
  ["Developer at ECOPE - 2025-2026 (Full-Stack Developer)", "Starting as an intern before transitioning into a full-time role, I gained hands-on experience managing project timelines and delivery dates. Additionally, I managed client communication and took on the responsibility of teaching and onboarding new interns."],
  ["Intern at Beebit - 2024 (Full-Stack Developer)", "Learned the use of React, NestJS, Cypress and Directus, I learn about hexagonal architecture as well, building a project in the process. (STAFKO)"],
  ["Intern at Guadalinfo Padul - 2021 (Web Development)", "I get a lot of knowledge about the use of HTML and CSS, certificated from Google."],
];

function AboutMe() {
  return (
    <section className="container bento" id="aboutMe">
      <div className="window wide" data-title="About Me">
        <p>Passionate about computing since I was a child, eager to continue developing in my programming skills and learning what I am capable of. I consider myself creative and disciplined, motivated to create something new and willing to work as a team.</p>
        <p>I am driven by the challenge of solving complex problems and turning ideas into reality through technology. My goal is to grow both professionally and personally by contributing to innovative projects, where I can enhance my technical expertise while collaborating with others to achieve impactful results. With a commitment to continuous learning, I am always exploring the latest advancements in the tech industry, ensuring I stay at the forefront of innovation.</p>
        <p>Furthermore, I closely follow the revolution of Artificial Intelligence and its role in driving digital innovation. I actively integrate AI-driven tools and methodologies into my development workflow, constantly adapting to new paradigms to build smarter, more efficient, and future-proof solutions.</p>
      </div>
      <img className="side-photo" src={ComputerPhoto} alt="Code on a computer screen" />
      <div className="window wide" data-title="Experience">
        <ol className="timeline">
          {jobs.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="window" data-title="Formation">
        <h3>Qualifications</h3>
        <ul>
          <li>Multiplatform Application Developer</li>
          <li>Web Application Developer</li>
          <li>Technician in Microsystems and Networks</li>
        </ul>
        <h3>Languages</h3>
        <ul className="languages">
          <li>
            <span className="flag" aria-hidden="true">
              <svg viewBox="0 0 36 24" preserveAspectRatio="none">
                <path fill="#c60b1e" d="M0 0h36v24H0z" />
                <path fill="#ffc400" d="M0 6h36v12H0z" />
              </svg>
            </span>
            Spanish (Native)
          </li>
          <li>
            <span className="flag" aria-hidden="true">
              <svg viewBox="0 0 60 40" preserveAspectRatio="none">
                <path fill="#012169" d="M0 0h60v40H0z" />
                <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
                <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
                <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
                <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
              </svg>
            </span>
            English (Level B2 | Cambridge Certificate)
          </li>
        </ul>
      </div>
    </section>
  );
}

export default AboutMe;
