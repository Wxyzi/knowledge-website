"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, ListChecks, Minus, Plus } from "lucide-react";

export default function NoteReaderTools({ headings, isZh, children }) {
  const tools = useRef(null);
  const outline = useRef(null);
  const [size, setSize] = useState(17);

  useEffect(() => {
    const panel = outline.current;
    if (!panel) return;
    function dismiss(event) {
      if (!panel.open) return;
      if (event.key === "Escape") {
        panel.open = false;
        panel.querySelector("summary").focus();
      } else if (event.type !== "keydown" && !panel.contains(event.target)) {
        panel.open = false;
      }
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  function resize(value) {
    setSize(value);
    const content = document.getElementById("article-content");
    if (!content) return;
    const marker = tools.current.getBoundingClientRect().bottom;
    const paragraph = Array.from(content.children).find(item => item.getBoundingClientRect().bottom > marker);
    const top = paragraph?.getBoundingClientRect().top;
    content.style.setProperty("--note-size", value + "px");
    if (paragraph && top < marker) {
      window.scrollBy({ top: paragraph.getBoundingClientRect().top - top, behavior: "instant" });
    }
  }

  return (
    <div className="note-tools" ref={tools}>
      {headings.length > 0 && (
        <details className="note-outline" ref={outline}>
          <summary><ListChecks size={16} />{isZh ? "目录" : "Outline"}<ChevronDown size={14} /></summary>
          <nav className="article-toc-list" aria-label={isZh ? "文章目录" : "Contents"}>
            {headings.map(heading => (
              <a key={heading.id} href={"#" + heading.id} className={"toc-depth-" + heading.depth}
                onClick={() => { outline.current.open = false; }}>{heading.text}</a>
            ))}
          </nav>
        </details>
      )}
      {children}
      <div className="note-size" role="group" aria-label={isZh ? "正文字号" : "Text size"}>
        <button type="button" disabled={size <= 15} aria-label={isZh ? "缩小字号" : "Decrease text size"}
          onClick={() => resize(size - 2)}><Minus size={15} /></button>
        <output>{size}</output>
        <button type="button" disabled={size >= 21} aria-label={isZh ? "放大字号" : "Increase text size"}
          onClick={() => resize(size + 2)}><Plus size={15} /></button>
      </div>
      <a href="#note-top" className="note-up" aria-label={isZh ? "回到顶部" : "Back to top"}><ArrowUp size={17} /></a>
    </div>
  );
}
