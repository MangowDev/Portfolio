import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import avatar from "../assets/images/MangoAvatar.webp";
import "./Login.css";

const PASSWORD = "MangoAero7";

function Login() {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    let id;
    if (phase === "typing") {
      id = typed < PASSWORD.length
        ? setTimeout(() => setTyped(typed + 1), typed ? 120 : 900)
        : setTimeout(() => setPhase("welcome"), 450);
    } else if (phase === "welcome") id = setTimeout(() => setPhase("leaving"), 1600);
    else if (phase === "leaving") id = setTimeout(() => setPhase("done"), 800);
    return () => clearTimeout(id);
  }, [typed, phase]);

  useEffect(() => {
    const skip = (e) => e.key === "Escape" && setPhase("done");
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`login ${phase}`}>
      <div className="login-user">
        <div className="login-avatar">
          <img src={avatar} alt="Mangodev" />
        </div>
        <p className="login-name">Mangodev</p>
        {phase === "typing" ? (
          <div className="login-row">
            <div className="login-password" aria-label="Password">
              {typed ? "●".repeat(typed) : <span>Password</span>}
              <i />
            </div>
            <button type="button" className={typed === PASSWORD.length ? "login-go pressed" : "login-go"} onClick={() => setPhase("welcome")} aria-label="Log in">
              <FaArrowRight />
            </button>
          </div>
        ) : (
          <div className="login-welcome" role="status">
            <b />
            Welcome
          </div>
        )}
      </div>
      <button type="button" className="login-skip" onClick={() => setPhase("done")}>Skip</button>
    </div>
  );
}

export default Login;
