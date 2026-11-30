import type { StyleDef } from '@/styles-catalog';

interface StyleCardProps {
  style: StyleDef;
  index: number;
  reasons?: string[];
}

export function StyleCard({ style, index, reasons = [] }: StyleCardProps) {
  return (
    <div
      className="card p-5 group hover:shadow-glow hover:-translate-y-1 transition-all animate-fadeUp"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-soft"
          style={{ background: style.palette[0] }}
        >
          {style.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display text-xl text-mauve-700">{style.name}</h4>
          <p className="text-mauve-400 text-xs italic">{style.tagline}</p>
        </div>
      </div>
      <p className="text-mauve-600 text-sm mt-3 leading-relaxed">{style.description}</p>
      {reasons.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {reasons.slice(0, 3).map((r) => (
            <span key={r} className="chip bg-blush-50 text-blush-500">
              {r}
            </span>
          ))}
        </div>
      )}
      <div className="mt-3 flex gap-1.5">
        {style.palette.map((c) => (
          <span
            key={c}
            className="h-4 w-4 rounded-full border border-white shadow-sm"
            style={{ background: c }}
          />
        ))}
      </div>
    </div>
  );
}
