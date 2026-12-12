import { isDemoRequestAllowed } from "@/lib/demoAccess";
import { areaFilter, HandbookBrowser, HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { BarChart3, Database, FileQuestion, Route, Tags, Wrench } from "lucide-react";
import { categories, getCategoryById } from "@/lib/categories";
import { getAllArticles } from "@/lib/markdown";
import { researchMethods } from "@/data/researchMethods";
import CommentSection from "@/components/CommentSection";
import ResourcePagination from "@/components/ResourcePagination";

export const metadata = {
  title: "研究方法库 | 译研知识库",
  description: "面向研究实践的研究方法卡片，说明研究问题、数据、工具和局限。"
};

const PAGE_SIZE = 18;

function withLanguage(href, language) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}lang=${language}`;
}

function difficultyGroup(method) {
  const value = String(method.difficultyEn || "").toLowerCase();
  if (value.includes("beginner")) return "beginner";
  if (value.includes("intermediate")) return "intermediate";
  if (value.includes("research") || value.includes("doctoral")) return "research";
  return "advanced";
}

export default async function MethodsPage({ searchParams }) {
  const sp = await searchParams;
  const demo = isDemoRequestAllowed("/methods", "GET");
  const lang = String(sp?.lang || "zh");
  const q = String(sp?.q || "").trim();
  const category = String(sp?.category || "all");
  const difficulty = ["all", "beginner", "intermediate", "advanced", "research"].includes(String(sp?.difficulty))
    ? String(sp.difficulty)
    : "all";
  const requestedPage = Math.max(1, Number.parseInt(String(sp?.page || "1"), 10) || 1);
  const isZh = lang !== "en";
  const articles = getAllArticles();
  const articlesBySlug = new Map(articles.map((article) => [article.slug, article]));
  const enrichedMethods = researchMethods.map((method) => ({
    ...method,
    methodCategory: method.category || articlesBySlug.get(method.articleSlug)?.category || "methods",
    difficultyGroup: difficultyGroup(method)
  }));
  const methodCategories = categories.filter(
    (item) => item.id === "all" || enrichedMethods.some((method) => method.methodCategory === item.id)
  );
  const filteredMethods = enrichedMethods
    .filter((method) => category === "all" || method.methodCategory === category)
    .filter((method) => difficulty === "all" || method.difficultyGroup === difficulty)
    .filter((method) => {
      if (!q) return true;
      return [
        method.titleZh,
        method.titleEn,
        method.questionZh,
        method.questionEn,
        method.dataZh,
        method.dataEn,
        method.useContextZh,
        method.useContextEn,
        method.limitationZh,
        method.limitationEn,
        ...method.tools
      ].join(" ").toLowerCase().includes(q.toLowerCase());
    })
    .sort((a, b) => {
      if (a.methodCategory !== b.methodCategory) return a.methodCategory.localeCompare(b.methodCategory);
      return (isZh ? a.titleZh : a.titleEn).localeCompare(isZh ? b.titleZh : b.titleEn, isZh ? "zh-Hans-CN" : "en");
    });
  const totalPages = Math.max(1, Math.ceil(filteredMethods.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const visibleMethods = filteredMethods.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <section className="hb-catalog" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="methods" lang={lang} intro={isZh
        ? "按问题选方法，查看所需数据、操作工具、适用场景和局限。"
        : "Choose a method by question and check its data, tools, uses and limits."}>
        <nav className="hb-related" aria-label={isZh ? "相关资源" : "Related resources"}>
          <Link href={withLanguage("/paths?type=system&category=methods", lang)}><Route size={16} />{isZh ? "方法学习路径" : "Method path"}</Link>
          <Link href={withLanguage("/terms?category=methods", lang)}><Tags size={16} />{isZh ? "方法术语" : "Method terms"}</Link>
        </nav>
      </HandbookHeading>
      <HandbookBrowser action="/methods" lang={lang} query={q}
        placeholder={isZh ? "搜索问题、工具或方法" : "Search tools or methods"}
        filters={[areaFilter(methodCategories, category, isZh), {
          name: "difficulty", value: difficulty, label: isZh ? "难度" : "Difficulty",
          options: [
            ["all", isZh ? "全部难度" : "All levels"],
            ["beginner", isZh ? "入门" : "Beginner"],
            ["intermediate", isZh ? "中级" : "Intermediate"],
            ["advanced", isZh ? "高级" : "Advanced"],
            ["research", isZh ? "研究进阶" : "Research level"]
          ]
        }]}
        count={filteredMethods.length} unit={isZh ? "张方法卡" : "methods"} currentPage={currentPage} totalPages={totalPages} />

      {visibleMethods.length > 0 ? (
        <div className="method-grid">
          {visibleMethods.map((method) => {
            const methodCategory = getCategoryById(method.methodCategory);
            return (
              <article className="card method-card" key={method.id}>
                <div className="method-card-head">
                  <div>
                    <div className="meta-row">
                      <span className="pill">{isZh ? method.difficultyZh : method.difficultyEn}</span>
                      <span className="pill">{isZh ? methodCategory.zh : methodCategory.en}</span>
                    </div>
                    <h2>{isZh ? method.titleZh : method.titleEn}</h2>
                  </div>
                  <BarChart3 size={24} />
                </div>
                <div className="method-facts">
                  <div>
                    <FileQuestion size={17} />
                    <p><strong>{isZh ? "适合问题" : "Question"}</strong>{isZh ? method.questionZh : method.questionEn}</p>
                  </div>
                  <div>
                    <Database size={17} />
                    <p><strong>{isZh ? "所需数据" : "Data"}</strong>{isZh ? method.dataZh : method.dataEn}</p>
                  </div>
                  <div>
                    <Wrench size={17} />
                    <p><strong>{isZh ? "推荐工具" : "Tools"}</strong>{method.tools.join(" / ")}</p>
                  </div>
                </div>
                <div className="term-note">
                  <strong>{isZh ? "适用场景" : "Use Contexts"}</strong>
                  <p>{isZh ? method.useContextZh : method.useContextEn}</p>
                </div>
                <div className="term-note">
                  <strong>{isZh ? "局限提醒" : "Limitation"}</strong>
                  <p>{isZh ? method.limitationZh : method.limitationEn}</p>
                </div>
                <Link className="text-link" href={withLanguage(`/articles/${method.articleSlug}`, lang)}>
                  {isZh ? "阅读方法知识点" : "Read method article"} <span aria-hidden="true">›</span>
                </Link>
                {!demo && <CommentSection
                  targetType="method"
                  targetId={method.id}
                  title={isZh ? "方法讨论" : "Method Discussion"}
                  lang={lang}
                  collapsed
                  embedded
                />}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="search-empty-state">{isZh ? "没有找到符合条件的方法卡。" : "No method card matches these filters."}</div>
      )}

      <ResourcePagination
        basePath="/methods"
        currentPage={currentPage}
        totalPages={totalPages}
        params={{ lang, category, difficulty, q }}
        isZh={isZh}
      />
    </section>
  );
}
