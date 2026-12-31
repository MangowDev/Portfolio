import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaGithub } from "react-icons/fa";

const DURATION = 320;

function Desktop() {
  const [wins, setWins] = useState([]);
  const top = useRef(1100);
  const drag = useRef(null);

  const update = (id, changes) => setWins((list) => list.map((w) => (w.id === id ? { ...w, ...changes } : w)));
  const focus = (id) => update(id, { z: ++top.current, min: false });
  const close = (id) => {
    update(id, { closing: true });
    setTimeout(() => setWins((list) => list.filter((w) => !(w.id === id && w.closing))), DURATION);
  };

  useEffect(() => {
    const open = ({ detail }) => {
      const z = ++top.current;
      setWins((list) => {
        const id = detail.title;
        if (list.some((w) => w.id === id))
          return list.map((w) => (w.id === id ? { ...w, z, min: false, closing: false } : w));
        const offset = (list.length % 4) * 22 - 33;
        return [...list, { id, project: detail, z, x: offset, y: offset }];
      });
    };
    window.addEventListener("open-project", open);
    return () => window.removeEventListener("open-project", open);
  }, []);

  const active = wins.filter((w) => !w.min && !w.closing).sort((a, b) => b.z - a.z)[0]?.id;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && active && close(active);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const startDrag = (e, w) => {
    if (w.max || e.target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: w.id, x: e.clientX - w.x, y: e.clientY - w.y };
  };
  const moveDrag = (e) => {
    const d = drag.current;
    if (d) update(d.id, { x: e.clientX - d.x, y: e.clientY - d.y });
  };
  const endDrag = () => (drag.current = null);

  if (!wins.length) return null;

  return createPortal(
    <>
      {wins.map((w) => (
        <section
          key={w.id}
          role="dialog"
          aria-label={w.project.title}
          className={["win", w.max && "max", w.min && "min", w.closing && "closing", w.id === active && "active"].filter(Boolean).join(" ")}
          style={{ zIndex: w.z, translate: w.max ? "none" : `${w.x}px ${w.y}px` }}
          onPointerDown={(e) => !e.target.closest("button, a") && focus(w.id)}
        >
          <header
            onPointerDown={(e) => startDrag(e, w)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onDoubleClick={() => update(w.id, { max: !w.max })}
          >
            <span>{w.project.title}</span>
            <button type="button" aria-label="Minimize" onClick={() => update(w.id, { min: true })}>—</button>
            <button type="button" aria-label="Maximize" onClick={() => update(w.id, { max: !w.max })}>▢</button>
            <button type="button" aria-label="Close" className="x" onClick={() => close(w.id)}>✕</button>
          </header>
          <div className="win-body">
            <img src={w.project.img} alt={w.project.title} />
            <small>{w.project.caption}</small>
            <p>{w.project.description}</p>
            <a className="see-more-button" href={w.project.url} target="_blank" rel="noopener noreferrer"><FaGithub /> Visit the repository</a>
          </div>
        </section>
      ))}
      <nav className="taskbar" aria-label="Open projects">
        {wins.map((w) => (
          <button
            type="button"
            key={w.id}
            className={w.id === active ? "task active" : "task"}
            onClick={() => (w.id === active ? update(w.id, { min: true }) : focus(w.id))}
          >
            <img src={w.project.img} alt="" />
            <span>{w.project.title}</span>
          </button>
        ))}
      </nav>
    </>,
    document.body,
  );
}

export default Desktop;