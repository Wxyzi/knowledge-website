import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LayoutGrid, X } from "lucide-react";

export default function HandbookDock({ language, primary, paths, groups, active, pathname }) {
  const sheet = useRef(null);
  const gesture = useRef(null);
  const [open, setOpen] = useState(false);
  const isZh = language === "zh";
  const label = isZh ? "全部栏目" : "All sections";
  const selected = primary.findIndex(([path]) => active(path));
  const [resources, ...other] = groups;
  const sections = [[resources[0], [...primary, paths, ...resources[1]]], ...other];
  const modalProps = {
    type: "button", "aria-haspopup": "dialog", "aria-expanded": open,
    "aria-controls": "handbook-menu", "aria-label": label, onClick: show
  };

  useEffect(() => {
    const panel = sheet.current;
    const wide = window.matchMedia("(min-width: 761px)");
    const close = () => panel.close();
    close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [pathname, language]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const root = document.documentElement;
    let fullHeight = window.innerHeight;
    const measure = () => {
      const editing = document.activeElement?.matches("textarea,input[type=search],input[type=text],input:not([type])");
      if (!editing) fullHeight = window.innerHeight;
      const available = Math.min(window.innerHeight, viewport?.height ?? window.innerHeight);
      const typing = editing && window.innerWidth <= 760 && fullHeight - available > 120 && (viewport?.scale ?? 1) <= 1.05;
      root.toggleAttribute("data-handbook-typing", Boolean(typing));
    };
    const listeners = [[window, "resize"], [viewport, "resize"], [document, "focusin"], [document, "focusout"]];
    for (const [target, event] of listeners) target?.addEventListener(event, measure);
    return () => {
      for (const [target, event] of listeners) target?.removeEventListener(event, measure);
      root.removeAttribute("data-handbook-typing");
    };
  }, []);

  function show() {
    const panel = sheet.current;
    if (panel.open) return;
    panel.showModal();
    panel.querySelector("nav").scrollTop = 0;
    setOpen(true);
  }

  // Handle gestures only on the fixed dock and dialog title. Lists scroll natively.
  function start(event, down) {
    if (!event.isPrimary || event.button !== 0 || (down && event.target.closest("button"))) return;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, down, distance: 0
    };
  }
  function move(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    const distance = Math.max(0, (event.clientY - drag.y) * (drag.down ? 1 : -1));
    if (!drag.tracking) {
      if (distance < 6 || distance < Math.abs(event.clientX - drag.x)) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.tracking = true;
    }
    const surface = drag.down ? sheet.current : event.currentTarget;
    surface.dataset.dragging = "";
    drag.distance = distance;
    const offset = drag.down ? distance : -Math.min(distance / 4, 16);
    surface.style.setProperty("--pull", offset + "px");
  }
  function finish(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    gesture.current = null;
    if (!drag.tracking) return;
    const surface = drag.down ? sheet.current : event.currentTarget;
    delete surface.dataset.dragging;
    surface.style.removeProperty("--pull");
    if (event.type !== "pointerup") return;
    const speed = drag.distance / Math.max(1, event.timeStamp - drag.time);
    if (drag.distance > (drag.down ? 84 : 36) || (drag.distance > 26 && speed > .48)) {
      if (drag.down) sheet.current.close();
      else show();
    }
  }
  const tracking = { onPointerMove: move, onPointerUp: finish, onPointerCancel: finish };
  function tapTab(event, path) {
    if (pathname !== path || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <>
    <button className="handbook-open" {...modalProps}><LayoutGrid size={21} aria-hidden="true" /></button>
    <nav className="handbook-dock" aria-label={isZh ? "快捷导航" : "Quick navigation"}
      onPointerDown={event => start(event, false)} {...tracking}>
      <span className="handbook-marker" aria-hidden="true" style={{ "--slot": selected === -1 || open ? 4 : selected }} />
      {primary.map(([path, Icon, zh, en, short = zh]) =>
        <Link key={path} href={path + "?lang=" + language} draggable={false}
          aria-current={active(path) ? "page" : undefined} onClick={event => tapTab(event, path)}>
          <Icon size={21} aria-hidden="true" />{isZh ? short : en}
        </Link>
      )}
      <button {...modalProps} data-current={selected === -1}>
        <LayoutGrid size={20} aria-hidden="true" />{isZh ? "更多" : "More"}
      </button>
    </nav>
    <dialog id="handbook-menu" className="handbook-sheet" aria-labelledby="handbook-menu-label"
      ref={sheet} onClose={() => setOpen(false)} onClick={event => {
        if (event.target === event.currentTarget) sheet.current.close();
      }}>
      <div className="handbook-handle" onPointerDown={event => start(event, true)} {...tracking}>
        <h2 id="handbook-menu-label">{label}</h2>
        <button type="button" aria-label={isZh ? "关闭栏目" : "Close menu"} onClick={() => sheet.current.close()}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label={label}>
        {sections.map(([title, items], index) => <div key={title}>
          {index > 0 && <h3>{title}</h3>}
          <div className="handbook-tiles">
            {items.map(([path, Icon, zh, en]) =>
              <Link key={path} href={path + "?lang=" + language} prefetch={false}
                aria-current={active(path) ? "page" : undefined} onClick={() => sheet.current.close()}>
                <span><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>{isZh ? zh : en}
              </Link>
            )}
          </div>
        </div>)}
      </nav>
    </dialog>
  </>;
}
