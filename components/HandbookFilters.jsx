"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal, X } from "lucide-react";

export default function HandbookFilters({ filters, zh }) {
  const dialog = useRef(null);
  const grip = useRef(null);
  const [draft, setDraft] = useState({});
  const id = useId();
  const title = zh ? "筛选" : "Filters";
  const active = filters.filter(item => item.value !== item.options[0][0]).length;

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  // The desktop selects are the source of truth for both GET submissions.
  function open(event) {
    const { elements } = event.currentTarget.form;
    setDraft(Object.fromEntries(filters.map(({ name }) => [name, elements.namedItem(name).value])));
    dialog.current.showModal();
    dialog.current.querySelector(".hb-options").scrollTop = 0;
  }

  function apply(event) {
    const form = event.currentTarget.form;
    for (const { name } of filters) form.elements.namedItem(name).value = draft[name];
    dialog.current.close();
    form.requestSubmit();
  }

  function begin(event) {
    if (event.button !== 0 || !event.isPrimary || event.target.closest("button")) return;
    grip.current = { id: event.pointerId, y: event.clientY, time: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    dialog.current.dataset.dragging = "";
  }
  function move(event) {
    if (grip.current?.id !== event.pointerId) return;
    dialog.current.style.setProperty("--pull", Math.max(0, event.clientY - grip.current.y) + "px");
  }
  function finish(event) {
    const start = grip.current;
    if (!start || start.id !== event.pointerId) return;
    grip.current = null;
    const distance = event.clientY - start.y;
    const speed = distance / Math.max(1, event.timeStamp - start.time);
    delete dialog.current.dataset.dragging;
    dialog.current.style.removeProperty("--pull");
    if (event.type === "pointerup" && (distance > 82 || (distance > 28 && speed > .48))) dialog.current.close();
  }

  return <>
    {filters.map(({ name, value, label, options }) =>
      <label className="hb-select" key={name}>
        <select name={name} defaultValue={value} aria-label={label}>
          {options.map(([id, text]) => <option value={id} key={id}>{text}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </label>
    )}
    <button type="submit" className="hb-apply">{zh ? "搜索" : "Search"}</button>
    <button type="button" className="hb-trigger" onClick={open} aria-haspopup="dialog" aria-controls={id}>
      <SlidersHorizontal size={16} />{title}{active > 0 && <b>{active}</b>}
    </button>
    <dialog ref={dialog} className="hb-sheet" id={id} aria-labelledby={id + "-heading"}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <header onPointerDown={begin} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
        <h2 id={id + "-heading"}>{title}</h2>
        <button type="button" onClick={() => dialog.current.close()} aria-label={zh ? "关闭筛选" : "Close filters"}><X size={19} /></button>
      </header>
      <div className="hb-options">
        {filters.map(({ name, label, options }) => (
          <fieldset key={name}>
            <legend>{label}</legend>
            <div>{options.map(([id, text]) =>
              <button key={id} type="button" aria-pressed={draft[name] === id}
                onClick={() => setDraft({ ...draft, [name]: id })}>{text}</button>)}</div>
          </fieldset>
        ))}
      </div>
      <footer>
        <button type="button" onClick={() => setDraft(Object.fromEntries(filters.map(item => [item.name, item.options[0][0]])))}>
          <RotateCcw size={15} />{zh ? "重置" : "Reset"}
        </button>
        <button type="button" className="hb-apply" onClick={apply}>{zh ? "应用筛选" : "Apply filters"}</button>
      </footer>
    </dialog>
  </>;
}
