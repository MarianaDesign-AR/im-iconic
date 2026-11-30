import { STYLES } from '@/styles-catalog';
import type { EssenceAnswer, EssenceResult } from '@/types';
import type { QuizOption } from '@/quiz-data';

export function scoreAnswers(answers: EssenceAnswer[]): EssenceResult {
  const tagScores: Record<string, number> = {};

  for (const answer of answers) {
    for (const tag of answer.styleTags) {
      tagScores[tag] = (tagScores[tag] ?? 0) + 1;
    }
  }

  const styleScores: Record<string, number> = {};
  for (const style of STYLES) {
    let score = 0;
    for (const trait of style.traits) {
      if (tagScores[trait]) score += tagScores[trait];
    }
    // id matches (e.g. "coquette") and synonyms map to style too
    if (tagScores[style.id]) score += tagScores[style.id];
    styleScores[style.id] = score;
  }

  const sorted = STYLES.map((s) => ({
    id: s.id,
    score: styleScores[s.id] ?? 0,
  })).sort((a, b) => b.score - a.score);

  const max = sorted[0]?.score ?? 0;
  const primary = max > 0 ? sorted[0].id : STYLES[0].id;

  // secondary: any style scoring at least 55% of primary (and > 0), excluding primary
  const secondary = sorted
    .filter((s) => s.id !== primary && s.score > 0 && s.score >= max * 0.55)
    .slice(0, 3)
    .map((s) => s.id);

  return {
    completedAt: new Date().toISOString(),
    scores: styleScores,
    primary,
    secondary,
  };
}

export function reasonFor(styleId: string, answers: EssenceAnswer[]): string[] {
  const style = STYLES.find((s) => s.id === styleId);
  if (!style) return [];
  const hits = new Set<string>();
  for (const trait of style.traits) {
    for (const answer of answers) {
      if (answer.styleTags.includes(trait)) {
        hits.add(trait);
      }
    }
  }
  return Array.from(hits).slice(0, 4);
}

export function optionTagsFor(
  answers: EssenceAnswer[],
  options: QuizOption[],
): string[] {
  const selected = answers.map((a) => a.optionId);
  const tags = new Set<string>();
  for (const opt of options) {
    if (selected.includes(opt.id)) {
      for (const t of opt.styleTags) tags.add(t);
    }
  }
  return Array.from(tags);
}
