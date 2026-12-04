"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw } from "lucide-react";

export default function PracticeWorkbench({ questions, lang }) {
  const isZh = lang !== "en";
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const question = questions[current];
  const answer = answers[question.id] || {};
  const completed = Object.values(answers).filter(item => item.reviewed).length;
  const isCorrect = answer.selected === question.correct;
  function updateAnswer(value) { setAnswers(previous => ({ ...previous, [question.id]: { ...previous[question.id], ...value } })); }

  return <div className="practice-workbench">
    <nav className="practice-topics" aria-label={isZh ? "选择练习" : "Choose an exercise"}>
      {questions.map((item, index) => <button key={item.id} type="button" aria-current={index === current ? "step" : undefined} onClick={() => setCurrent(index)}>
        <span>{String(index + 1).padStart(2, "0")}</span>{isZh ? item.titleZh : item.titleEn}
        {answers[item.id]?.reviewed && <small>{isZh ? "已查看解析" : "Reviewed"}</small>}
      </button>)}
    </nav>
    <section className="card practice-card" aria-label={isZh ? "当前练习" : "Current exercise"}>
      <div className="practice-count"><span>{isZh ? `第 ${current + 1} / ${questions.length} 题` : `Exercise ${current + 1} of ${questions.length}`}</span><span>{isZh ? `已查看 ${completed} 题解析` : `${completed} explanations reviewed`}</span></div>
      <h2>{isZh ? question.titleZh : question.titleEn}</h2>
      <form onSubmit={event => { event.preventDefault(); if (answer.selected) updateAnswer({ reviewed: true }); }}>
        <fieldset disabled={Boolean(answer.reviewed)}>
          <legend>{isZh ? question.promptZh : question.promptEn}</legend>
          <div className="practice-options">{question.options.map(option => <label key={option.id} className={answer.selected === option.id ? "is-selected" : ""}>
            <input type="radio" name={question.id} value={option.id} checked={answer.selected === option.id} onChange={() => updateAnswer({ selected: option.id, reviewed: false })} />
            <span>{isZh ? option.zh : option.en}</span>
          </label>)}</div>
        </fieldset>
        {!answer.reviewed && <button className="primary-button" type="submit" disabled={!answer.selected}>{isZh ? "看看我的判断" : "Check my reasoning"}</button>}
      </form>
      <div aria-live="polite" aria-atomic="true">{answer.reviewed && <div className={`practice-feedback ${isCorrect ? "is-correct" : "try-again"}`}>
        <h3>{isCorrect ? (isZh ? "这个判断有依据" : "This conclusion is supported") : (isZh ? "再看看这里的区别" : "Look at this distinction")}</h3>
        <p>{isZh ? question.explanationZh : question.explanationEn}</p>
        <p><strong>{isZh ? "参考答案：" : "Suggested answer: "}</strong>{isZh ? question.options.find(option => option.id === question.correct).zh : question.options.find(option => option.id === question.correct).en}</p>
        <div className="practice-followup"><Link className="text-link" href={`/articles/${question.articleSlug}?lang=${lang}`}><BookOpen size={16} />{isZh ? "阅读对应笔记" : "Read the related note"}</Link><button type="button" className="text-link" onClick={() => updateAnswer({ selected: "", reviewed: false })}><RotateCcw size={15} />{isZh ? "再试一次" : "Try again"}</button></div>
      </div>}</div>
      <div className="practice-navigation"><button type="button" className="secondary-button" disabled={current === 0} onClick={() => setCurrent(index => index - 1)}><ArrowLeft size={16} />{isZh ? "上一题" : "Previous"}</button><button type="button" className="secondary-button" disabled={current === questions.length - 1} onClick={() => setCurrent(index => index + 1)}>{isZh ? "下一题" : "Next"}<ArrowRight size={16} /></button></div>
    </section>
  </div>;
}
