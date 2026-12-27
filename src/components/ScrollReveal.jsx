import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          target.animate(
            [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
            { duration: 1000, delay: i * 80, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
          );
        });
    });
    document
      .querySelectorAll(".tool, .bento > *, .section-title, .card, .main-contact-container, .footer-grid > *")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export default ScrollReveal;
