import { openLearningTracks } from "./openLearning/catalog.js";

const openRelations = Object.fromEntries(openLearningTracks.flatMap(track => track.articles.map(([slug], index) => [slug, {
  prerequisites: index > 0 ? [track.articles[index - 1][0]] : [],
  next: index + 1 < track.articles.length ? [track.articles[index + 1][0]] : [],
  related: [],
  bridge: ["sample-evidence-note"]
}])));

export const articleRelations = {
  ...openRelations,
  "sample-research-question": { prerequisites: [], next: ["sample-evidence-note"], related: [], bridge: [] },
  "sample-evidence-note": { prerequisites: ["sample-research-question"], next: [], related: [], bridge: [] }
};

export function getArticleRelations(slug) {
  return articleRelations[slug] || { prerequisites: [], next: [], related: [], bridge: [] };
}
