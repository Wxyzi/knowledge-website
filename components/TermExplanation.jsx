export default function TermExplanation({ term, isZh }) {
  return <>
    <div className="term-explanation"><h3>{isZh ? "白话解释" : "In plain language"}</h3><p>{isZh ? term.plainZh : term.plainEn}</p></div>
    <div className="term-example"><h3>{isZh ? "举个例子" : "An example"}</h3><p>{isZh ? term.exampleZh : term.exampleEn}</p></div>
    <details className="term-definition"><summary>{isZh ? "专业定义" : "Formal definition"}</summary><p>{isZh ? term.definitionZh : term.definitionEn}</p></details>
  </>;
}
