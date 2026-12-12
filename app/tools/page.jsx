import { isDemoRequestAllowed } from "@/lib/demoAccess";
import { HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { getAllArticles } from "@/lib/markdown";
import { toolGuides } from "@/data/toolGuides";
import CommentSection from "@/components/CommentSection";

export const metadata = {
  title: "工具教程库 | 译研知识库",
  description: "可复现的语料库、统计、Python、AI 和翻译技术工具流程。"
};

function withLanguage(href, language) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}lang=${language}`;
}

export default async function ToolsPage({ searchParams }) {
  const sp = await searchParams;
  const demo = isDemoRequestAllowed("/tools", "GET");
  const lang = String(sp?.lang || "zh");
  const isZh = lang !== "en";
  const groups = Array.from(new Set(toolGuides.map((tool) => (isZh ? tool.typeZh : tool.typeEn))));

  const articles = new Map(getAllArticles().map(article => [article.slug, isZh ? article.titleZh : article.titleEn]));
  return (
    <section className="hb-catalog" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="tools" lang={lang} intro={isZh
        ? "按步骤试用研究工具，对照相关笔记检查自己的记录。"
        : "Follow each workflow and check your work against the linked notes."} />
      {groups.map(group => (
        <section className="hb-tool-section" key={group}>
          <h2><ClipboardList size={17} />{group}</h2>

          <div className="tool-grid">
            {toolGuides
              .filter((tool) => (isZh ? tool.typeZh : tool.typeEn) === group)
              .map((tool) => (
                <article className="card tool-card" id={`tool-${tool.id}`} key={tool.id}>
                  <h3>{isZh ? tool.titleZh : tool.titleEn}</h3>
                  <p>{isZh ? tool.purposeZh : tool.purposeEn}</p>
                  <ol className="flow-list">
                    {(isZh ? tool.stepsZh : tool.stepsEn).map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  <div className="hb-related">
                    {tool.relatedSlugs.map((slug) => (
                      <Link href={withLanguage(`/articles/${slug}`, lang)} key={slug}>
                        {articles.get(slug) || slug} <ArrowRight size={14} />
                      </Link>
                    ))}
                  </div>
                  {!demo && <CommentSection
                    targetType="tool"
                    targetId={tool.id}
                    title={isZh ? "工具讨论" : "Tool Discussion"}
                    lang={lang}
                    collapsed
                    embedded
                  />}
                </article>
              ))}
          </div>
        </section>
      ))}
    </section>
  );
}
