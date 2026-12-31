import { FaJava, FaJs } from "react-icons/fa";
import { FaFlutter, FaPhp, FaPython, FaReact, FaWordpress } from "react-icons/fa6";
import { GrMysql } from "react-icons/gr";
import { SiSpring, SiClaude, SiContentful } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { Link } from "react-router-dom";
import PersonalPhoto from "../assets/images/PersonalPhoto.webp";

const tools = [
  ["Java", FaJava, "https://www.java.com/"],
  ["JavaScript", FaJs, "https://developer.mozilla.org/es/docs/Web/JavaScript"],
  ["Flutter", FaFlutter, "https://flutter.dev/"],
  ["PHP", FaPhp, "https://www.php.net/"],
  ["React", FaReact, "https://es.react.dev/"],
  ["Python", FaPython, "https://www.python.org/"],
  ["Wordpress", FaWordpress, "https://wordpress.com"],
  ["MySQL", GrMysql, "https://www.mysql.com/"],
  ["Springboot", SiSpring, "https://spring.io/"],
  ["React Native", TbBrandReactNative, "https://reactnative.dev/"],
  ["Claude", SiClaude, "https://www.anthropic.com/claude"],
  ["Contentful", SiContentful, "https://www.contentful.com/"],
];

function Main() {
  const goToProjects = () =>
    document.getElementById("myProjects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="brand">MangoDev</p>
          <h1>Ángel Robles</h1>
          <h2>Full-Stack Developer</h2>
          <p>Building elegant and interactive web applications with passion, crafted to meet your every need.</p>
          <div className="actions">
            <button type="button" className="see-more-button" onClick={goToProjects}>Projects</button>
            <Link className="ghost-button" to="/contact">Contact me</Link>
          </div>
        </div>
        <figure className="portrait">
          <img src={PersonalPhoto} alt="Ángel Robles" />
          <figcaption>Personal graduation photo</figcaption>
        </figure>
      </section>

      <section className="window tools" data-title="Tools and Technologies">
        {tools.map(([name, Icon, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="tool">
            <Icon />
            <span>{name}</span>
          </a>
        ))}
      </section>
    </main>
  );
}

export default Main;