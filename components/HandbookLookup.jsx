"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

const scopes = [
  ["/search", "知识笔记", "Notes"],
  ["/terms", "术语表", "Terms"],
  ["/methods", "研究方法", "Methods"],
  ["/paths", "学习路径", "Paths"]
];

export default function HandbookLookup({ lang, initialQuery }) {
  const zh = lang === "zh";
  const [scope, setScope] = useState("/search");
  const examples = zh ? ["音位", "语料库", "研究问题", "机器翻译"] : ["Phoneme", "Corpus", "Research question", "Translation"];
  return (
    <div className="handbook-lookup">
      <form role="search" action={scope} method="get">
        <input type="hidden" name="lang" value={lang} />
        {scope === "/paths" && <input type="hidden" name="type" value="all" />}
        <label>
          <select value={scope} onChange={e => setScope(e.target.value)} aria-label={zh ? "检索范围" : "Search in"}>
            {scopes.map(([value, cn, en]) => <option key={value} value={value}>{zh ? cn : en}</option>)}
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </label>
        <input type="search" name="q" maxLength={600} defaultValue={initialQuery} enterKeyHint="search"
          aria-label={zh ? "输入关键词" : "Enter keywords"} placeholder={zh ? "输入关键词或研究问题" : "Search by keyword"} />
        <button type="submit" aria-label={zh ? "检索" : "Search"}>
          <Search size={20} aria-hidden="true" /><span>{zh ? "检索" : "Search"}</span>
        </button>
      </form>
      <nav aria-label={zh ? "检索示例" : "Try a search"}>
        {examples.map(q => <Link key={q} href={{ pathname: "/search", query: { q, lang } }}>{q}</Link>)}
      </nav>
    </div>
  );
}
