import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { FaHome, FaUser, FaPen, FaPhone, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/images/MangoLogo2.png";

function Header({ links }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const passed = (id) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 2;
      setSection(passed("myProjects") ? "projects" : passed("aboutMe") ? "about" : "home");
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  const goTo = (id) => {
    setOpen(false);
    const scroll = () =>
      id ? document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) : window.scrollTo({ top: 0, behavior: "smooth" });
    if (pathname === "/") scroll();
    else {
      navigate("/");
      setTimeout(scroll, 100);
    }
  };

  const active = pathname === "/contact" ? "contact" : section;
  const items = [["home", FaHome, ""], ["about", FaUser, "aboutMe"], ["projects", FaPen, "myProjects"]];

  return (
    <header className="dock">
      <button type="button" className="dock-brand" onClick={() => goTo("")}>
        <img src={logo} alt="" />
        <span>MangoDev</span>
      </button>
      <button type="button" className="dock-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
        {open ? <FaTimes /> : <FaBars />}
      </button>
      <nav className={open ? "dock-nav open" : "dock-nav"}>
        {items.map(([key, Icon, id]) => (
          <button type="button" key={key} className={active === key ? "dock-link active" : "dock-link"} onClick={() => goTo(id)}>
            <Icon /> {links[key]}
          </button>
        ))}
        <Link to="/contact" className={active === "contact" ? "dock-link cta active" : "dock-link cta"} onClick={() => setOpen(false)}>
          <FaPhone /> {links.contact}
        </Link>
      </nav>
    </header>
  );
}

Header.propTypes = { links: PropTypes.object.isRequired };

export default Header;
