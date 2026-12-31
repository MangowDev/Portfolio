import { useLocation, useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import logo from "../assets/images/MangoLogo2.png";

const socials = [
  ["Github", "MangowDev", FaGithub, "https://github.com/MangowDev"],
  ["Linkedin", "Ángel Robles", FaLinkedin, "https://www.linkedin.com/in/ángel-robles-76784a313"],
];

const pages = [["Home", ""], ["About me", "aboutMe"], ["Projects", "myProjects"]];

function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goTo = (id) => {
    const scroll = () =>
      id ? document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) : window.scrollTo({ top: 0, behavior: "smooth" });
    if (pathname === "/") scroll();
    else {
      navigate("/");
      setTimeout(scroll, 100);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <div className="footer-id">
            <img src={logo} alt="MangoDev logo" />
            <div>
              <strong>Ángel Robles</strong>
              <span>Full-Stack Developer</span>
            </div>
          </div>
          <p>I’m currently open to new opportunities. Feel free to reach out, I’d love to connect.</p>
          <a className="footer-email" href="mailto:mangodev03@gmail.com">mangodev03@gmail.com</a>
        </div>

        <nav aria-label="Pages">
          <h2>Pages</h2>
          {pages.map(([name, id]) => (
            <button type="button" key={name} onClick={() => goTo(id)}>{name}</button>
          ))}
          <button type="button" onClick={() => navigate("/contact")}>Contact</button>
        </nav>

        <nav aria-label="Social media">
          <h2>Find me on</h2>
          {socials.map(([name, user, Icon, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="footer-social">
              <Icon />
              <span>
                <b>{name}</b>
                <small>{user}</small>
              </span>
            </a>
          ))}
        </nav>
      </div>
      <p className="container footer-copy">© MangoDev - 2026</p>
    </footer>
  );
}

export default Footer;