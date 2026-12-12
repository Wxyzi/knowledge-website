import Link from "next/link";
import Form from "next/form";
import { ArrowLeft, ArrowRight, BookOpenText, ChartNoAxesColumn, Route, Search, LifeBuoy, Tags, Wrench, X } from "lucide-react";
import HandbookFilters from "@/components/HandbookFilters";

const sections = {
  search: [Search, "智能检索", "Research search"],
  help: [LifeBuoy, "使用帮助", "Help center"],
  articles: [BookOpenText, "知识文章", "Research articles"],
  paths: [Route, "学习路径", "Learning paths"],
  methods: [ChartNoAxesColumn, "研究方法库", "Research methods"],
  terms: [Tags, "中英术语表", "Bilingual glossary"],
  tools: [Wrench, "工具教程库", "Tool guides"]
};

export function HandbookHeading({ section, lang, intro, children }) {
  const [Icon, zh, en] = sections[section];
  const isZh = lang !== "en";
  return (
    <header className="hb-heading">
      <div>
        <span lang={isZh ? "en" : "zh-CN"}>{isZh ? en : zh}</span>
        <h1>{isZh ? zh : en}</h1>
      </div>
      <span className="hb-emblem" aria-hidden="true"><Icon strokeWidth={1.35} /></span>
      <p>{intro}</p>
      {children}
    </header>
  );
}

export function areaFilter(categories, value, isZh, counts) {
  return {
    name: "category", value, label: isZh ? "知识领域" : "Subject",
    options: categories.map(item => {
      const text = item.id === "all" ? (isZh ? "全部领域" : "All subjects") : (isZh ? item.zh : item.en);
      return [item.id, counts ? `${text} (${counts[item.id]})` : text];
    })
  };
}

export function HandbookBrowser({ action, lang, query, placeholder, filters, hidden = {}, count,
  unit, currentPage, totalPages, children }) {
  const zh = lang !== "en";
  const params = { lang, ...hidden, q: query, ...Object.fromEntries(filters.map(item => [item.name, item.value])) };
  const pageHref = page => action + "?" + new URLSearchParams({ ...params, page });
  const changed = query || hidden.tag || (hidden.type && hidden.type !== "all") || (hidden.view && hidden.view !== "all") || filters.some(item => item.value !== item.options[0][0]);
  const clear = action + "?" + new URLSearchParams({ lang });
  return (
    <div className="hb-browser">
      {children}
      <Form action={action} key={JSON.stringify(params)} className="hb-search" role="search" aria-label={placeholder}>
        {Object.entries({ lang, ...hidden }).map(([name, value]) =>
          <input key={name} type="hidden" name={name} value={value} />)}
        <div className="hb-query">
          <button type="submit" aria-label={zh ? "搜索" : "Search"}><Search size={18} aria-hidden="true" /></button>
          <input type="search" enterKeyHint="search" name="q" defaultValue={query} placeholder={placeholder} aria-label={placeholder} />
        </div>
        <HandbookFilters filters={filters} zh={zh} />
      </Form>
      <div className="hb-results">
        <span><b>{count}</b> {unit}</span>
        {changed && <Link href={clear}><X size={14} />{zh ? "清除" : "Clear"}</Link>}
        {totalPages > 1 && <nav aria-label={zh ? "快速翻页" : "Quick pagination"}>
          {currentPage > 1 ? <Link href={pageHref(currentPage - 1)} aria-label={zh ? "上一页" : "Previous page"}><ArrowLeft size={16} /></Link> : <span><ArrowLeft size={16} /></span>}
          <span>{currentPage} / {totalPages}</span>
          {currentPage < totalPages ? <Link href={pageHref(currentPage + 1)} aria-label={zh ? "下一页" : "Next page"}><ArrowRight size={16} /></Link> : <span><ArrowRight size={16} /></span>}
        </nav>}
      </div>
    </div>
  );
}
