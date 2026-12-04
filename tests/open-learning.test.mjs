import assert from "node:assert/strict";
import test from "node:test";
import { getAllArticles } from "../lib/markdown.js";
import { openLearningTracks, publicArticleSlugs } from "../data/openLearning/catalog.js";
import { terms } from "../data/terms.js";
import { learningPaths, learnerEntrances } from "../data/learningPaths.js";
import { practiceQuestions } from "../data/practiceQuestions.js";
import { matchesTermSearch } from "../lib/termSearch.js";

test("every new public note has a learning path, linked terminology, and bilingual source links", () => {
  const articles = getAllArticles();
  const newSlugs = openLearningTracks.flatMap(track => track.articles.map(([slug]) => slug));
  assert.equal(new Set(newSlugs).size, newSlugs.length);
  assert.deepEqual(articles.map(article => article.slug).sort(), [...publicArticleSlugs].sort());
  for (const track of openLearningTracks) {
    const path = learningPaths.find(item => item.category === track.category && item.id.startsWith("open-"));
    assert.ok(path, track.category);
    assert.ok(learnerEntrances.some(entrance => entrance.pathId === path.id), path.id);
    for (const [slug] of track.articles) {
      const article = articles.find(item => item.slug === slug);
      assert.equal(article.category, track.category, slug);
      assert.ok(path.steps.some(step => step.articleSlug === slug), slug);
      assert.ok(terms.filter(term => term.articleSlug === slug).length >= 2, `${slug}: linked terms`);
      for (const language of ["Zh", "En"]) {
        assert.match(article[`content${language}`], /\]\(https:\/\//, `${slug}: ${language} sources`);
      }
    }
  }
});

test("all terms have distinct explanations and examples in both languages, searchable by content", () => {
  assert.equal(new Set(terms.map(term => term.id)).size, terms.length);
  for (const term of terms) {
    for (const language of ["Zh", "En"]) {
      for (const field of ["definition", "plain", "example"]) {
        const text = term[`${field}${language}`];
        assert.equal(typeof text, "string", `${term.id}: ${field}${language}`);
        assert.ok(text.trim(), `${term.id}: empty ${field}${language}`);
        assert.ok(matchesTermSearch(term, text, term.category), `${term.id}: searchable ${field}${language}`);
      }
      assert.notEqual(term[`plain${language}`], term[`definition${language}`], term.id);
      assert.notEqual(term[`plain${language}`], term[`example${language}`], term.id);
      assert.equal(matchesTermSearch(term, term[`example${language}`], "unmatched-category"), false);
    }
    assert.ok(matchesTermSearch(term, `  ${term.termEn.toUpperCase()}  `));
  }
});

test("practice questions cover each learning area with unambiguous choices and valid reading links", () => {
  assert.equal(new Set(practiceQuestions.map(item => item.id)).size, practiceQuestions.length);
  assert.deepEqual(practiceQuestions.map(item => item.category).sort(), openLearningTracks.map(item => item.category).sort());
  for (const question of practiceQuestions) {
    assert.ok(publicArticleSlugs.includes(question.articleSlug), question.id);
    assert.equal(new Set(question.options.map(option => option.id)).size, question.options.length, question.id);
    assert.equal(question.options.filter(option => option.id === question.correct).length, 1, question.id);
    for (const language of ["Zh", "En"]) {
      for (const field of ["title", "prompt", "explanation"]) assert.ok(question[`${field}${language}`]?.trim(), `${question.id}: ${field}${language}`);
      for (const option of question.options) assert.ok(option[language.toLowerCase()]?.trim(), `${question.id}: ${option.id}`);
    }
  }
});
