import { isDemoRequestAllowed } from "@/lib/demoAccess";
import { areaFilter, HandbookBrowser, HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, getCategoryById } from "@/lib/categories";
import { terms } from "@/data/terms";
import CommentSection from "@/components/CommentSection";
import ResourcePagination from "@/components/ResourcePagination";
import TermExplanation from "@/components/TermExplanation";
import { matchesTermSearch } from "@/lib/termSearch";

export const metadata = {
  title: "术语表 | 译研知识库",
  description: "固定、统一、可复习的中英双语术语表。"
};

const PAGE_SIZE = 24;

function withLanguage(href, language) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}lang=${language}`;
}

export default async function TermsPage({ searchParams }) {
  const sp = await searchParams;
  const demo = isDemoRequestAllowed("/terms", "GET");
  const lang = String(sp?.lang || "zh");
  const q = String(sp?.q || "").trim();
  const category = String(sp?.category || "all");
  const requestedPage = Math.max(1, Number.parseInt(String(sp?.page || "1"), 10) || 1);
  const isZh = lang !== "en";
  const termCategories = categories.filter((item) => item.id === "all" || terms.some((term) => term.category === item.id));
  const filteredTerms = terms
    .filter((term) => matchesTermSearch(term, q, category))
    .sort((a, b) => {
      const left = isZh ? a.termZh : a.termEn;
      const right = isZh ? b.termZh : b.termEn;
      return left.localeCompare(right, isZh ? "zh-Hans-CN" : "en");
    });
  const totalPages = Math.max(1, Math.ceil(filteredTerms.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const visibleTerms = filteredTerms.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const counts = { all: terms.length };
  for (const item of terms) counts[item.category] = (counts[item.category] || 0) + 1;

  return (
    <section className="hb-catalog" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="terms" lang={lang} intro={isZh
        ? `${termCategories.length - 1} 个领域，${terms.length} 个术语。先看白话解释和例子，再展开专业定义。`
        : `${terms.length} terms across ${termCategories.length - 1} subjects. Read the example, then expand the formal definition.`} />
      <HandbookBrowser action="/terms" lang={lang} query={q}
        placeholder={isZh ? "搜索术语、解释或例子" : "Search terms or examples"}
        filters={[areaFilter(termCategories, category, isZh, counts)]}
        count={filteredTerms.length} unit={isZh ? "个术语" : "terms"} currentPage={currentPage} totalPages={totalPages} />

      {visibleTerms.length > 0 ? (
        <div className="term-grid">
          {visibleTerms.map((term) => {
            const termCategory = getCategoryById(term.category);
            const TermIcon = termCategory.icon;
            return (
              <article className="card term-card" key={term.id}>
                <div className="term-pair">
                  <div className="term-name">
                    <span className="mini-icon" aria-hidden="true"><TermIcon size={16} /></span>
                    <h2>{isZh ? term.termZh : term.termEn}</h2>
                  </div>
                  <strong>{isZh ? term.termEn : term.termZh}</strong>
                </div>
                <TermExplanation term={term} isZh={isZh} />
                <div className="meta-row">
                  <span className="pill">{isZh ? termCategory.zh : termCategory.en}</span>
                  {term.related.map((item) => <span className="pill" key={item}>{item}</span>)}
                </div>
                <div className="term-note">
                  <strong>{isZh ? "常见误区" : "Common Mistake"}</strong>
                  <p>{isZh ? term.mistakesZh.join("；") : term.mistakesEn.join("; ")}</p>
                </div>
                <Link className="text-link" href={withLanguage(`/articles/${term.articleSlug}`, lang)}>
                  {isZh ? "阅读相关知识点" : "Read related article"} <ArrowRight size={16} />
                </Link>
                {!demo && <CommentSection
                  targetType="term"
                  targetId={term.id}
                  title={isZh ? "术语讨论" : "Term Discussion"}
                  lang={lang}
                  collapsed
                  embedded
                />}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="search-empty-state">{isZh ? "没有找到符合条件的术语。" : "No terminology entry matches these filters."}</div>
      )}

      <ResourcePagination
        basePath="/terms"
        currentPage={currentPage}
        totalPages={totalPages}
        params={{ lang, category, q }}
        isZh={isZh}
      />
    </section>
  );
}
