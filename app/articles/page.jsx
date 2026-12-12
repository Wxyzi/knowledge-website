import { isDemoRequestAllowed } from "@/lib/demoAccess";
import { areaFilter, HandbookBrowser, HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { Sparkles, Tags, X } from "lucide-react";
import { getAllArticles, getArticlesByCategory, searchArticles } from "@/lib/markdown";
import { categories } from "@/lib/categories";
import KnowledgeNoteCard from "@/components/KnowledgeNoteCard";
import KnowledgeNoteGrid from "@/components/KnowledgeNoteGrid";
import ResourcePagination from "@/components/ResourcePagination";

export const metadata = {
  title: "知识文章 | 译研知识库",
  description: "浏览译研知识库的双语研究文章、系统知识与 2026 研究前沿。"
};

const PAGE_SIZE = 24;
const FRONTIER_TAG = "2026前沿";

function createHref(state, updates = {}) {
  const nextState = { ...state, ...updates };
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(nextState)) {
    if (key === "page" && Number(value) <= 1) continue;
    if (value !== undefined && value !== null && String(value) !== "") {
      params.set(key, String(value));
    }
  }

  return `/articles?${params.toString()}`;
}

export default async function ArticlesPage({ searchParams }) {
  const sp = await searchParams;
  const demo = isDemoRequestAllowed("/articles", "GET");
  const lang = String(sp?.lang || "zh");
  const q = String(sp?.q || "").trim();
  const requestedCategory = String(sp?.category || "all");
  const category = categories.some((item) => item.id === requestedCategory) ? requestedCategory : "all";
  const tag = String(sp?.tag || "");
  const view = String(sp?.view) === "frontier" ? "frontier" : "all";
  const sort = String(sp?.sort) === "title" ? "title" : "recent";
  const requestedPage = Math.max(1, Number.parseInt(String(sp?.page || "1"), 10) || 1);
  const isZh = lang !== "en";
  const allArticles = getAllArticles();
  const frontierArticles = allArticles.filter((article) => article.tags.includes(FRONTIER_TAG));
  const articleCategories = categories.filter(
    (item) => item.id === "all" || allArticles.some((article) => article.category === item.id)
  );
  const filteredArticles = searchArticles(q, getArticlesByCategory(category))
    .filter((article) => view !== "frontier" || article.tags.includes(FRONTIER_TAG))
    .filter((article) => !tag || article.tags.includes(tag))
    .sort((left, right) => {
      if (sort === "title") {
        const leftTitle = isZh ? left.titleZh : left.titleEn;
        const rightTitle = isZh ? right.titleZh : right.titleEn;
        return leftTitle.localeCompare(rightTitle, isZh ? "zh-Hans-CN" : "en");
      }
      return String(right.date).localeCompare(String(left.date));
    });
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const visibleArticles = filteredArticles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const state = { lang, view, category, sort, q, tag };

  return (
    <section className="hb-catalog" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="articles" lang={lang} intro={isZh
        ? `按研究领域浏览 ${allArticles.length} 篇双语笔记，也可以直接搜索标题、标签或正文。`
        : `Browse ${allArticles.length} bilingual notes by subject or search titles, tags and text.`} />
      <HandbookBrowser action="/articles" lang={lang} query={q} hidden={{ view, tag }}
        placeholder={isZh ? "搜索概念、问题或标签" : "Search topics or tags"}
        filters={[areaFilter(articleCategories, category, isZh), {
          name: "sort", label: isZh ? "排序方式" : "Sort order", value: sort,
          options: [["recent", isZh ? "最近更新" : "Recently updated"], ["title", isZh ? "按标题排序" : "Title"]]
        }]}
        count={filteredArticles.length} unit={isZh ? "篇文章" : "articles"} currentPage={currentPage} totalPages={totalPages}>
        {(frontierArticles.length > 0 || view === "frontier") && (
          <nav className="hb-tabs" aria-label={isZh ? "文章视图" : "Article view"}>
            <Link aria-current={view === "all" ? "page" : undefined} href={createHref(state, { view: "all" })}>
              {isZh ? "全部知识" : "All articles"}
            </Link>
            <Link aria-current={view === "frontier" ? "page" : undefined} href={createHref(state, { view: "frontier" })}>
              <Sparkles size={14} />{isZh ? "2026 研究前沿" : "2026 Frontiers"}
            </Link>
          </nav>
        )}
        {tag && <Link className="hb-tag" href={createHref(state, { tag: "" })}>
          <Tags size={15} />{tag}<X size={14} aria-label={isZh ? "清除标签" : "Clear tag"} />
        </Link>}
      </HandbookBrowser>

      {visibleArticles.length > 0 ? (
        <KnowledgeNoteGrid className="article-browser-grid">
          {visibleArticles.map((article) => <KnowledgeNoteCard key={article.slug} article={article} lang={lang} readOnlyDemo={demo} />)}
        </KnowledgeNoteGrid>
      ) : (
        <div className="search-empty-state">
          {isZh ? "没有找到符合条件的文章，请尝试缩短关键词或清除筛选。" : "No article matches these filters. Try a shorter query or clear a filter."}
        </div>
      )}

      <ResourcePagination
        basePath="/articles"
        currentPage={currentPage}
        totalPages={totalPages}
        params={{ lang, view, category, sort, q, tag }}
        isZh={isZh}
      />
    </section>
  );
}
