"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";

// The newest entry comes first. Each date is fixed on the server for the whole page.
export default function HandbookWord({ entries, lang }) {
  const zh = lang === "zh";
  const rail = useRef(null);
  const [index, setIndex] = useState(0);
  if (!entries.length) return null;

  function go(next) {
    const track = rail.current;
    track.scrollTo({
      left: track.children[next].offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }
  function sync(event) {
    const track = event.currentTarget;
    if (!track.clientWidth) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    setIndex(Math.min(entries.length - 1, Math.max(0, next)));
  }

  return (
    <section className="edition-word" aria-labelledby="handbook-daily">
      <header className="edition-heading">
        <h2 id="handbook-daily"><Bookmark size={18} fill="currentColor" />{zh ? "每日一词" : "Daily term"}</h2>
        <div className="edition-steps">
          <button type="button" aria-label={zh ? "后一天" : "Newer term"} disabled={!index} onClick={() => go(index - 1)}><ChevronLeft size={18} /></button>
          <time aria-live="polite" dateTime={entries[index].date}>{entries[index].label}</time>
          <button type="button" aria-label={zh ? "前一天" : "Older term"} disabled={index === entries.length - 1} onClick={() => go(index + 1)}><ChevronRight size={18} /></button>
        </div>
      </header>
      <div className="edition-frame">
        <div className="edition-rail" ref={rail} onScroll={sync}>
          {entries.map(({date, title, other, plain, example, slug}, i) => (
            <article key={date} inert={index !== i} aria-current={index === i}>
              <h3>{title} <span lang={zh ? "en" : "zh-CN"}>{other}</span></h3>
              <p>{plain}</p>
              <p className="edition-example"><strong>{zh ? "教学示例" : "Example"}</strong>{example}</p>
              <div className="edition-links">
                <Link href={{ pathname: "/terms", query: { lang, q: title } }}>{zh ? "完整释义" : "Full definition"} <ArrowUpRight size={15} /></Link>
                <Link href={`/articles/${slug}?lang=${lang}`}>{zh ? "读相关笔记" : "Read the note"} <ArrowUpRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="edition-progress" aria-hidden="true">
          {entries.map(({date}, i) => <i key={date} data-active={i===index} />)}
        </div>
      </div>
    </section>
  );
}
