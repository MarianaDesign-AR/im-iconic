import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { QUIZ } from '@/quiz-data';
import { STYLES } from '@/styles-catalog';
import { scoreAnswers, reasonFor } from '@/scoring';
import type { EssenceAnswer, EssenceResult } from '@/types';
import { StyleCard } from '@/components/StyleCard';

interface EsenciaProps {
  savedAnswers: EssenceAnswer[];
  savedResult: EssenceResult | null;
  onComplete: (answers: EssenceAnswer[], result: EssenceResult) => void;
  onReset: () => void;
}

export function Esencia({ savedAnswers, savedResult, onComplete, onReset }: EsenciaProps) {
  const [mode, setMode] = useState<'result' | 'quiz'>(savedResult ? 'result' : 'quiz');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<EssenceAnswer[]>(savedAnswers);

  const total = QUIZ.length;
  const question = QUIZ[step];
  const selected = answers.find((a) => a.questionId === question?.id);

  const progress = useMemo(
    () => Math.round((answers.length / total) * 100),
    [answers.length, total],
  );

  const pick = (optionId: string, styleTags: string[]) => {
    const next = answers.filter((a) => a.questionId !== question.id);
    next.push({ questionId: question.id, optionId, styleTags });
    setAnswers(next);
  };

  const next = () => {
    if (step < total - 1) {
      setStep((s) => s + 1);
    } else {
      const result = scoreAnswers(answers);
      onComplete(answers, result);
      setMode('result');
    }
  };

  const back = () => step > 0 && setStep((s) => s - 1);

  const restart = () => {
    setAnswers([]);
    setStep(0);
    setMode('quiz');
    onReset();
  };

  if (mode === 'result' && savedResult) {
    return <ResultView result={savedResult} answers={savedAnswers} onRestart={restart} />;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6 animate-fadeUp">
        <div className="inline-flex items-center gap-2 chip bg-blush-100 text-blush-600 mb-3">
          <Sparkles size={14} /> Mi Esencia
        </div>
        <h1 className="section-title">Descubre tu estilo</h1>
        <p className="text-mauve-500 mt-2 text-sm">
          Responde con el corazón. No hay respuestas correctas, solo tu esencia.
        </p>
      </div>

      <div className="card p-6 sm:p-8 animate-fadeUp">
        <div className="flex items-center justify-between mb-4 text-sm">
          <span className="text-mauve-400 font-medium">
            Pregunta {step + 1} de {total}
          </span>
          <span className="text-mauve-400">{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-mauve-100 overflow-hidden mb-7">
          <div
            className="h-full bg-gradient-to-r from-blush-400 to-mauve-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xs uppercase tracking-widest text-blush-400 mb-2">
          {question.category}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-mauve-700 mb-6">
          {question.prompt}
        </h2>

        <div
          className={
            question.layout === 'cards'
              ? 'grid sm:grid-cols-2 gap-3'
              : question.layout === 'swatches'
                ? 'grid sm:grid-cols-2 gap-3'
                : 'grid sm:grid-cols-2 gap-3'
          }
        >
          {question.options.map((opt) => {
            const isSel = selected?.optionId === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => pick(opt.id, opt.styleTags)}
                className={`group relative rounded-2xl p-4 text-left border-2 transition-all flex items-center gap-3 ${
                  isSel
                    ? 'border-blush-400 bg-blush-50 shadow-soft'
                    : 'border-mauve-100 bg-white/60 hover:border-mauve-200 hover:bg-white'
                }`}
              >
                {opt.emoji && (
                  <span className="text-2xl shrink-0" aria-hidden>
                    {opt.emoji}
                  </span>
                )}
                <span className="font-medium text-mauve-700 text-sm leading-snug">
                  {opt.label}
                </span>
                {isSel && (
                  <span className="absolute top-2 right-2 h-6 w-6 rounded-full bg-blush-400 text-white flex items-center justify-center">
                    <Check size={14} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-8">
          <button
            onClick={back}
            disabled={step === 0}
            className="btn-ghost disabled:opacity-40"
          >
            <ArrowLeft size={16} /> Anterior
          </button>
          <button
            onClick={next}
            disabled={!selected}
            className="btn-primary disabled:opacity-40"
          >
            {step === total - 1 ? 'Ver mi resultado' : 'Siguiente'}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultView({
  result,
  answers,
  onRestart,
}: {
  result: EssenceResult;
  answers: EssenceAnswer[];
  onRestart: () => void;
}) {
  const primary = STYLES.find((s) => s.id === result.primary)!;
  const secondary = result.secondary
    .map((id) => STYLES.find((s) => s.id === id)!)
    .filter(Boolean);
  const reasons = reasonFor(primary.id, answers);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-8 animate-fadeUp">
        <div className="inline-flex items-center gap-2 chip bg-blush-100 text-blush-600 mb-3">
          <Sparkles size={14} /> Tu resultado
        </div>
        <h1 className="section-title">Tu esencia es</h1>
      </div>

      <div className="card p-6 sm:p-10 mb-6 relative overflow-hidden animate-fadeUp">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${primary.palette[0]}, transparent 60%)`,
          }}
        />
        <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div
            className="h-24 w-24 rounded-4xl flex items-center justify-center text-5xl shrink-0 shadow-soft"
            style={{ background: primary.palette[0] }}
          >
            {primary.emoji}
          </div>
          <div className="flex-1">
            <span className="chip bg-blush-100 text-blush-600 mb-2">Estilo principal</span>
            <h2 className="font-display text-4xl text-mauve-700">{primary.name}</h2>
            <p className="text-mauve-500 italic mb-3">{primary.tagline}</p>
            <p className="text-mauve-600 leading-relaxed">{primary.description}</p>
            {reasons.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
                {reasons.map((r) => (
                  <span key={r} className="chip bg-white text-mauve-500 border border-mauve-100">
                    {r}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-4 flex gap-2 justify-center sm:justify-start">
              {primary.palette.map((c) => (
                <span
                  key={c}
                  className="h-6 w-6 rounded-full border-2 border-white shadow-soft"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {secondary.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-2xl text-mauve-700 mb-4 text-center">
            Estilos que también vibran contigo
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {secondary.map((s, i) => (
              <StyleCard key={s.id} style={s} index={i} reasons={reasonFor(s.id, answers)} />
            ))}
          </div>
        </div>
      )}

      <div className="text-center">
        <button onClick={onRestart} className="btn-ghost">
          <RotateCcw size={16} /> Volver a responder
        </button>
      </div>

      <p className="text-center text-mauve-400 text-xs mt-6 max-w-md mx-auto">
        Tu esencia puede cambiar cuando tú cambias. Vuelve a responder cuando quieras descubrir nuevas facetas.
      </p>
    </div>
  );
}
