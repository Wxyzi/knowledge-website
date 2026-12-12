import { isDemoRequestAllowed } from "@/lib/demoAccess";
import { areaFilter, HandbookBrowser, HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { ArrowRight, ChevronDown, UserRound } from "lucide-react";
import { categories, getCategoryById } from "@/lib/categories";
import { getAllArticles } from "@/lib/markdown";
import { learnerEntrances, learningPaths } from "@/data/learningPaths";
import CommentSection from "@/components/CommentSection";
import ResourcePagination from "@/components/ResourcePagination";

export const metadata = {
  title: "学习路径 | 译研知识库",
  description: "按身份和研究方向进入译研知识库的系统学习路径。"
};

const PAGE_SIZE = 10;

function withLanguage(href, language) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}lang=${language}`;
}

function getPathType(path) {
  return path.kind === "system" || path.steps.length >= 6 ? "system" : "topic";
}

function getPathCategory(path, articlesBySlug) {
  if (path.category) return path.category;

  const counts = new Map();
  for (const step of path.steps) {
    const category = articlesBySlug.get(step.articleSlug)?.category;
    if (category) counts.set(category, (counts.get(category) || 0) + 1);
  }

  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "methods";
}

function filterHref({ lang, q, category, nextType }) {
  const params = new URLSearchParams();
  params.set("lang", lang);
  params.set("type", nextType);
  if (q) params.set("q", q);
  if (category !== "all") params.set("category", category);
  return `/paths?${params.toString()}`;
}

export default async function PathsPage({ searchParams }) {
  const sp = await searchParams;
  const demo = isDemoRequestAllowed("/paths", "GET");
  const lang = String(sp?.lang || "zh");
  const identity = String(sp?.identity || "");
  const q = String(sp?.q || "").trim();
  const category = String(sp?.category || "all");
  const type = ["system", "topic", "all"].includes(String(sp?.type)) ? String(sp.type) : "all";
  const requestedPage = Math.max(1, Number.parseInt(String(sp?.page || "1"), 10) || 1);
  const isZh = lang !== "en";
  const articles = getAllArticles();
  const articlesBySlug = new Map(articles.map((article) => [article.slug, article]));
  const enrichedPaths = learningPaths.map((path) => ({
    ...path,
    pathType: getPathType(path),
    pathCategory: getPathCategory(path, articlesBySlug)
  }));
  const activeEntrance = learnerEntrances.find((item) => item.id === identity);
  const activePath = activeEntrance ? enrichedPaths.find((path) => path.id === activeEntrance.pathId) : null;
  const systemCount = enrichedPaths.filter((path) => path.pathType === "system").length;
  const topicCount = enrichedPaths.filter((path) => path.pathType === "topic").length;
  const pathCategories = categories.filter(
    (item) => item.id === "all" || enrichedPaths.some((path) => path.pathCategory === item.id)
  );
  const filteredPaths = enrichedPaths
    .filter((path) => type === "all" || path.pathType === type)
    .filter((path) => category === "all" || path.pathCategory === category)
    .filter((path) => {
      if (!q) return true;
      const text = [
        path.titleZh,
        path.titleEn,
        path.descriptionZh,
        path.descriptionEn,
        path.audienceZh,
        path.audienceEn,
        ...path.steps.flatMap((step) => [step.titleZh, step.titleEn])
      ].join(" ").toLowerCase();
      return text.includes(q.toLowerCase());
    })
    .sort((a, b) => {
      if (a.id === activePath?.id) return -1;
      if (b.id === activePath?.id) return 1;
      if (a.kind === "system" && b.kind !== "system") return -1;
      if (b.kind === "system" && a.kind !== "system") return 1;
      return b.steps.length - a.steps.length || a.titleZh.localeCompare(b.titleZh, "zh-Hans-CN");
    });
  const totalPages = Math.max(1, Math.ceil(filteredPaths.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const visiblePaths = filteredPaths.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <section className="hb-catalog" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="paths" lang={lang} intro={isZh
        ? "从一个学习目标开始，按顺序阅读笔记、看例子、动手练习。"
        : "Pick a goal and follow the notes, examples and exercises in order."}>
        <details className="hb-goals" key={identity}>
          <summary><UserRound size={16} />{isZh ? "按学习目标推荐" : "Find a path by goal"}<ChevronDown size={15} /></summary>
          <div>
            {learnerEntrances.map(item => (
              <Link key={item.id} href={withLanguage(`/paths?identity=${item.id}&type=all`, lang)}
                aria-current={item.id === identity ? "page" : undefined}>
                <strong>{isZh ? item.labelZh : item.labelEn}</strong>
                <span>{isZh ? item.noteZh : item.noteEn}</span>
              </Link>
            ))}
          </div>
        </details>
        {activeEntrance && activePath && <div className="hb-pick">
          <span>{isZh ? "推荐路径" : "Suggested path"}</span>
          <strong>{isZh ? activePath.titleZh : activePath.titleEn}</strong>
          <Link href={withLanguage(`/articles/${activePath.steps[0].articleSlug}`, lang)}>
            {isZh ? "从第 1 步开始" : "Start step 1"} <ArrowRight size={16} />
          </Link>
        </div>}
      </HandbookHeading>
      <HandbookBrowser action="/paths" lang={lang} query={q} hidden={{ type }}
        placeholder={isZh ? "搜索路径、知识点或方向" : "Search paths or topics"}
        filters={[areaFilter(pathCategories, category, isZh)]}
        count={filteredPaths.length} unit={isZh ? "条路径" : "paths"} currentPage={currentPage} totalPages={totalPages}>
        <nav className="hb-tabs" aria-label={isZh ? "路径类型" : "Path type"}>
          {[
            ["all", isZh ? "全部" : "All", learningPaths.length],
            ["system", isZh ? "系统主路径" : "System", systemCount],
            ["topic", isZh ? "专题微路径" : "Focused", topicCount]
          ].map(([value, label, count]) => (
            <Link key={value} aria-current={type === value ? "page" : undefined}
              href={filterHref({ lang, q, category, nextType: value })}>
              {label} <small>{count}</small>
            </Link>
          ))}
        </nav>
      </HandbookBrowser>

      {visiblePaths.length > 0 ? (
        <section className="path-stack">
          {visiblePaths.map((path) => {
            const pathCategory = getCategoryById(path.pathCategory);
            return (
              <article className={`card path-detail-card ${path.kind === "system" ? "curated-system-path" : ""}`} id={path.id} key={path.id}>
                <div className="path-detail-header">
                  <div>
                    <div className="meta-row">
                      <span className="pill">{isZh ? path.advantage : path.pathType === "system" ? "System" : "Focused"}</span>
                      <span className="pill">{isZh ? pathCategory.zh : pathCategory.en}</span>
                    </div>
                    <h2>{isZh ? path.titleZh : path.titleEn}</h2>
                    <p>{isZh ? path.descriptionZh : path.descriptionEn}</p>
                    <p className="notice">{isZh ? path.audienceZh : path.audienceEn}</p>
                  </div>
                  <strong>{path.steps.length} {isZh ? "步" : "steps"}</strong>
                </div>
                <div className="path-steps">
                  {path.steps.map((step) => {
                    const article = articlesBySlug.get(step.articleSlug);
                    const title = article ? (isZh ? article.titleZh : article.titleEn) : (isZh ? step.titleZh : step.titleEn);

                    return (
                      <Link
                        className="path-step"
                        href={withLanguage(`/articles/${step.articleSlug}`, lang)}
                        key={`${path.id}-${step.articleSlug}`}
                      >
                        <span className="step-number">{step.order}</span>
                        <div>
                          <strong>{isZh ? step.titleZh : step.titleEn}</strong>
                          {title !== (isZh ? step.titleZh : step.titleEn) && <p>{title}</p>}
                        </div>
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
                {!demo && <CommentSection
                  targetType="path"
                  targetId={path.id}
                  title={isZh ? "路径讨论" : "Path Discussion"}
                  lang={lang}
                  collapsed
                  embedded
                />}
              </article>
            );
          })}
        </section>
      ) : (
        <div className="search-empty-state">{isZh ? "没有找到符合条件的学习路径。" : "No learning path matches these filters."}</div>
      )}

      <ResourcePagination
        basePath="/paths"
        currentPage={currentPage}
        totalPages={totalPages}
        params={{ lang, type, category, q }}
        isZh={isZh}
      />
    </section>
  );
}
