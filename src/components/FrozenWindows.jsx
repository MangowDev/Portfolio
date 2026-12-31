import { useEffect } from "react";

// Las ventanas decorativas "no responden" al pulsar sus botones
function FrozenWindows() {
  useEffect(() => {
    const freeze = (e) => {
      const win = e.target.closest?.(".window");
      if (!win || win.classList.contains("frozen")) return;
      const box = win.getBoundingClientRect();
      const onControls = e.clientY <= box.top + 24 && e.clientX >= box.right - 100 && e.clientX <= box.right - 10;
      if (!onControls) return;

      const title = win.dataset.title;
      const veil = document.createElement("span");
      veil.className = "freeze-veil";
      win.prepend(veil);
      win.classList.add("frozen");
      win.dataset.title = `${title} (Not Responding)`;

      // El gris entra en 0,5 s y se va en 0,5 s
      veil.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.167 }, { opacity: 1, offset: 0.833 }, { opacity: 0 }],
        { duration: 3000, easing: "linear" },
      ).onfinish = () => {
        veil.remove();
        win.classList.remove("frozen");
      };
      setTimeout(() => (win.dataset.title = title), 2500);
    };

    document.addEventListener("click", freeze);
    return () => document.removeEventListener("click", freeze);
  }, []);

  return null;
}

export default FrozenWindows;