"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck, Lightbulb, RotateCcw } from "lucide-react";

function motion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export default function PracticeWorkbench({ questions, lang, start = 0 }) {
  const isZh = lang !== "en";
  const [current, setCurrent] = useState(start);
  const [answers, setAnswers] = useState({});
  const topics = useRef(null);
  const card = useRef(null);
  const feedback = useRef(null);
  const nextFocus = useRef(null);
  const question = questions[current];
  const answer = answers[question.id] || {};
  const completed = Object.values(answers).filter(item => item.reviewed).length;
  const isCorrect = answer.selected === question.correct;
  const firstRemaining = questions.findIndex(item => !answers[item.id]?.reviewed);
  const next = current + 1 < questions.length ? current + 1 : firstRemaining;

  function change(index) {
    if (current === index || index < 0) return;
    nextFocus.current = "question";
    setCurrent(index);
  }

  function updateAnswer(value) {
    setAnswers(previous => ({ ...previous, [question.id]: { ...previous[question.id], ...value } }));
  }

  useEffect(() => {
    const rail = topics.current;
    const choice = rail.querySelector('[aria-current="step"]');
    if (rail.scrollWidth > rail.clientWidth) {
      const dx = choice.getBoundingClientRect().left - rail.getBoundingClientRect().left;
      rail.scrollTo({ left: rail.scrollLeft + dx - (rail.clientWidth - choice.offsetWidth) / 2, behavior: motion() });
    }
  }, [current]);

  useEffect(() => {
    if (!nextFocus.current) return;
    const target = nextFocus.current === "feedback" ? feedback.current : card.current;
    nextFocus.current = null;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest", behavior: motion() });
    if (target === card.current && target.getBoundingClientRect().top < 110) {
      target.scrollIntoView({ block: "start", behavior: motion() });
    }
  }, [current, answer.reviewed]);

  return (
    <div className="practice-workbench">
      <nav className="practice-topics" ref={topics} aria-label={isZh ? "选择练习" : "Choose an exercise"}>
        {questions.map((item, index) => (
          <button type="button" key={item.id} aria-current={index === current ? "step" : undefined}
            onClick={() => change(index)}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {isZh ? item.titleZh : item.titleEn}
            {answers[item.id]?.reviewed && (
              <span className="exercise-done" role="img" aria-label={isZh ? "已查看解析" : "Reviewed"}>
                <Check size={15} aria-hidden="true" />
              </span>
            )}
          </button>
        ))}
      </nav>
      <section className="card practice-card" aria-labelledby="exercise-title" ref={card} tabIndex={-1}>
        <div className="practice-count">
          <span>{isZh ? `第 ${current + 1} / ${questions.length} 题` : `Exercise ${current + 1} of ${questions.length}`}</span>
          <span>{isZh ? `已查看 ${completed} 题解析` : `${completed} of ${questions.length} reviewed`}</span>
        </div>
        <div className="exercise-track" aria-hidden="true">
          {questions.map((item, index) => <i key={item.id} data-done={Boolean(answers[item.id]?.reviewed)} data-current={index === current} />)}
        </div>
        <div key={question.id} className="exercise-body">
          <h2 id="exercise-title">{isZh ? question.titleZh : question.titleEn}</h2>
          <form onSubmit={event => {
            event.preventDefault();
            if (!answer.selected || answer.reviewed) return;
            nextFocus.current = "feedback";
            updateAnswer({ reviewed: true });
          }}>
            <fieldset disabled={Boolean(answer.reviewed)}>
              <legend>{isZh ? question.promptZh : question.promptEn}</legend>
              <div className="practice-options">
                {question.options.map(option => {
                  const selected = answer.selected === option.id;
                  const correct = answer.reviewed && option.id === question.correct;
                  return (
                    <label key={option.id} className={selected ? "is-selected" : ""}
                      data-state={correct ? "correct" : answer.reviewed && selected ? "retry" : undefined}>
                      <input type="radio" name={question.id} value={option.id} checked={selected}
                        onChange={() => updateAnswer({ selected: option.id, reviewed: false })} />
                      <span className="option-sign" aria-hidden="true">{correct ? <Check size={16} /> : option.id.toUpperCase()}</span>
                      <span>{isZh ? option.zh : option.en}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {!answer.reviewed && <button className="primary-button" type="submit" disabled={!answer.selected}>
              {isZh ? "查看解析" : "Check answer"}<ArrowRight size={16} aria-hidden="true" />
            </button>}
          </form>
          {answer.reviewed && (
            <section className={`practice-feedback ${isCorrect ? "is-correct" : "try-again"}`} tabIndex={-1}
              aria-labelledby="exercise-reason" ref={feedback}>
              <h3 id="exercise-reason">
                {isCorrect ? <CircleCheck size={20} aria-hidden="true" /> : <Lightbulb size={20} aria-hidden="true" />}
                {isCorrect ? (isZh ? "这个判断有依据" : "This answer is supported") : (isZh ? "再看看这里的区别" : "Look at this distinction")}
              </h3>
              <p>{isZh ? question.explanationZh : question.explanationEn}</p>
              <p><strong>{isZh ? "参考答案 " : "Suggested answer "}{question.correct.toUpperCase()} · </strong>
                {question.options.find(item => item.id === question.correct)[isZh ? "zh" : "en"]}
              </p>
              <div className="practice-followup">
                <Link className="text-link" href={`/articles/${question.articleSlug}?lang=${lang}`}>
                  <BookOpen size={16} aria-hidden="true" />{isZh ? "阅读对应笔记" : "Read the note"}
                </Link>
                <button type="button" className="text-link" onClick={() => {
                  nextFocus.current = "question";
                  updateAnswer({ selected: "", reviewed: false });
                }}><RotateCcw size={15} aria-hidden="true" />{isZh ? "再试一次" : "Try again"}</button>
              </div>
            </section>
          )}
        </div>
        <div className="practice-navigation">
          <button type="button" className="secondary-button" disabled={current === 0} onClick={() => change(current - 1)}>
            <ArrowLeft size={16} />{isZh ? "上一题" : "Previous"}
          </button>
          {next < 0 ? (
            <span className="exercise-complete"><CircleCheck size={16} />{isZh ? "全部完成" : "All done"}</span>
          ) : (
            <button type="button" className="secondary-button" disabled={next === current} onClick={() => change(next)}>
              {next < current ? (isZh ? "继续未完成题目" : "Resume") : (isZh ? "下一题" : "Next")}<ArrowRight size={16} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
