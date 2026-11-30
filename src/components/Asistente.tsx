import { useEffect, useMemo, useRef, useState } from 'react';
import { Send, Carrot } from 'lucide-react';
import type { AppData } from '@/types';
import { ymd, relativeDay } from '@/utils';
import { STYLES } from '@/styles-catalog';

interface AsistenteProps {
  data: AppData;
}

interface Msg {
  id: number;
  from: 'bony' | 'me';
  text: string;
}

const SUGGESTIONS = [
  '¿Qué tengo hoy?',
  '¿Cómo van mis metas?',
  '¿Cuáles son mis hábitos?',
  'Tip de belleza',
  '¿Qué estilo soy?',
  'Dame un tip de organización',
];

let nextId = 1;

export function Asistente({ data }: AsistenteProps) {
  const nickname = data.profile?.nickname ?? 'bonita';
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: nextId++,
      from: 'bony',
      text: `¡Hola, ${nickname}! Soy Bony, tu asistente personal 🐰 Pregúntame por tus tareas, eventos, hábitos, metas o tu estilo, o pídeme un tip de chicas. ¡Estoy para servirte!`,
    },
  ]);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, thinking]);

  const summary = useMemo(() => buildSummary(data), [data]);

  const reply = (q: string): string => {
    const t = q.toLowerCase();

    if (/esencia|estilo/.test(t)) return styleAnswer(data, nickname);

    if (/evento|calendario|agenda/.test(t)) {
      const upcoming = data.events
        .filter((e) => e.date >= ymd(new Date()))
        .sort((a, b) => (a.date + (a.time ?? '')).localeCompare(b.date + (b.time ?? '')))
        .slice(0, 5);
      if (!upcoming.length) return 'No tienes eventos próximos en tu calendario. ¿Agregamos uno en Organízate Bonita?';
      return `Tienes ${upcoming.length} evento(s) próximos:\n${upcoming
        .map((e) => `• ${e.title} — ${relativeDay(e.date)}${e.time ? ` a las ${e.time}` : ''}`)
        .join('\n')}`;
    }

    if (/tarea|pendiente|por hacer|to-?do/.test(t)) {
      const pending = data.tasks.filter((x) => !x.done);
      if (!pending.length) return '¡No tienes tareas pendientes! Todo en orden, buena chica.';
      const today = pending.filter((x) => !x.dueDate || x.dueDate <= ymd(new Date()));
      let out = `Tienes ${pending.length} tarea(s) pendientes:\n${pending
        .slice(0, 6)
        .map((x) => `• ${x.title}${x.dueDate ? ` (${relativeDay(x.dueDate)})` : ''}`)
        .join('\n')}`;
      if (pending.length > 6) out += `\n…y ${pending.length - 6} más.`;
      if (today.length) out += `\n\nDe ellas, ${today.length} son para hoy o antes. ¡Tú puedes!`;
      return out;
    }

    if (/hábito|habito|habit|rutina/.test(t)) {
      if (!data.habits.length) return 'Aún no registras hábitos. Crea uno en Organízate Bonita y te acompaño a cumplirlo.';
      const todayStr = ymd(new Date());
      return `Tus hábitos:\n${data.habits
        .map((h) => `• ${h.icon} ${h.name} — ${h.history.includes(todayStr) ? 'ya lo hiciste hoy ✓' : 'te falta hoy'}`)
        .join('\n')}`;
    }

    if (/meta|objetivo|progreso/.test(t)) {
      if (!data.goals.length) return 'No tienes metas todavía. ¡Una meta pequeña al día lo cambia todo!';
      return `Así van tus metas:\n${data.goals
        .map((g) => {
          const pct = g.target ? Math.round((g.current / g.target) * 100) : 0;
          return `• ${g.title}: ${g.current}/${g.target} ${g.unit} (${pct}%)`;
        })
        .join('\n')}`;
    }

    if (/tip|consejo|belleza|skincare|maquilla/.test(t)) return beautyTip();
    if (/organiz|planif|productiv/.test(t)) return organizeTip();
    if (/moda|outfit|ropa|vestir/.test(t)) return fashionTip(nickname);
    if (/ánimo|animo|triste|mal|motiva|ánimame/.test(t)) return cheerUp(nickname);
    if (/hola|buenas|hey|qué tal|que tal/.test(t)) return `¡Hola, ${nickname}! ¿En qué te ayudo hoy?`;
    if (/gracias/.test(t)) return '¡Con muchísimo gusto! Aquí estaré cuando me necesites.';

    return `Mmm, esa no me la sé muy bien todavía. ${summary}\nPuedo contarte de tus tareas, eventos, hábitos, metas, tu estilo de Mi Esencia, o darte tips de chicas. ¿Qué te gustaría saber?`;
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { id: nextId++, from: 'me', text: trimmed }]);
    setText('');
    setThinking(true);
    const answer = reply(trimmed);
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId++, from: 'bony', text: answer }]);
      setThinking(false);
    }, 700);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6 animate-fadeUp">
        <h1 className="section-title">Mi Asistente</h1>
        <p className="text-mauve-500 mt-2 text-sm">
          Bony, tu conejita personal, conoce todo lo que guardas en la app.
        </p>
      </div>

      <div className="card overflow-hidden flex flex-col h-[70vh] animate-fadeUp">
        <div className="flex items-center gap-3 border-b border-mauve-100 px-4 py-3 bg-white/60">
          <BunnyFace size={44} />
          <div>
            <h3 className="font-display text-lg text-mauve-700">Bony</h3>
            <p className="text-[11px] text-mauve-400 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> En línea y lista para ayudarte
            </p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-mauve-50/40">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-2.5 ${m.from === 'me' ? 'flex-row-reverse' : ''}`}>
              {m.from === 'bony' && <BunnyFace size={34} />}
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                  m.from === 'me'
                    ? 'bg-gradient-to-br from-blush-400 to-mauve-400 text-white rounded-tr-md'
                    : 'bg-white text-mauve-700 border border-mauve-100 rounded-tl-md'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex gap-2.5">
              <BunnyFace size={34} />
              <div className="bg-white border border-mauve-100 rounded-2xl rounded-tl-md px-4 py-3 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 rounded-full bg-mauve-300 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
          </div>
          )}
        </div>

        <div className="px-4 pt-3 bg-white/60 border-t border-mauve-100">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setText(s)}
                className="shrink-0 rounded-full border border-mauve-200 bg-white px-3 py-1.5 text-xs text-mauve-500 hover:border-blush-300 hover:text-blush-500 transition"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={send} className="border-t border-mauve-100 p-3 flex items-center gap-2 bg-white/60">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Pregúntale algo a Bony...`}
            className="input-field !py-2.5"
            maxLength={300}
          />
          <button type="submit" disabled={!text.trim()} className="btn-primary !p-3 !rounded-2xl disabled:opacity-40">
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

function BunnyFace({ size }: { size: number }) {
  return (
    <div
      className="shrink-0 rounded-full bg-gradient-to-br from-blush-200 to-mauve-200 flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <Carrot size={size * 0.45} className="text-white" />
      <span className="sr-only">Bony</span>
    </div>
    );
}

function buildSummary(data: AppData): string {
  const pending = data.tasks.filter((t) => !t.done).length;
  const events = data.events.filter((e) => e.date >= ymd(new Date())).length;
  const bits: string[] = [];
  if (pending) bits.push(`${pending} tarea(s) pendientes`);
  if (events) bits.push(`${events} evento(s) próximos`);
  if (data.goals.length) bits.push(`${data.goals.length} meta(s)`);
  if (!bits.length) return '';
  return `Por cierto, ahora mismo tienes ${bits.join(', ')}.`;
}

function styleAnswer(data: AppData, nickname: string): string {
  const r = data.essenceResult;
  if (!r) {
    return 'Todavía no has hecho el test de Mi Esencia. Resuélvelo y te cuento todo sobre tu estilo, ¡estoy segura de que te va a encantar!';
  }
  const primary = STYLES.find((s) => s.id === r.primary);
  const secondary = r.secondary.map((id) => STYLES.find((s) => s.id === id)?.name).filter(Boolean);
  const parts = [
    `Tu estilo principal es ${primary?.name ?? r.primary}.`,
    secondary.length ? `También tienes toques de: ${secondary.join(', ')}.` : '',
    'Puedes ver la guía completa con paleta y prendas clave en la sección Mi Esencia.',
  ];
  return `¡Bella pregunta, ${nickname}! ${parts.filter(Boolean).join(' ')}`;
}

function beautyTip(): string {
  const tips = [
    'Nunca te acuestes sin lavarte la cara: la piel de noche se regenera y lo agradece muchísimo.',
    'Usa protector solar todos los días, incluso si estás en casa. Es el mejor antiedad que existe.',
    'Bebe agua: la hidratación se nota primero en tu rostro y en tu energía.',
    'Un bálsamo labial antes de dormir = labios suaves al despertar.',
    'Dedica un día a la semana a una mascarilla. Es tu momento, disfrútalo.',
  ];
  return tips[Math.floor(Math.random() * tips.length)];
}

function organizeTip(): string {
  const tips = [
    'Empieza tu día con la tarea que menos ganas te dan: el resto se siente pan comido.',
    'Prepara tu outfit la noche anterior. Tu mañana de ti te lo agradecerá.',
    'Escribe tus 3 prioridades del día antes de abrir el celular.',
    'Limpia un cajón a la semana. El orden también se construye despacito.',
    'Pon temporizador de 15 minutos para ordenar: verás cómo rinde.',
  ];
  return tips[Math.floor(Math.random() * tips.length)];
}

function fashionTip(nickname: string): string {
  const tips = [
    'Los accesorios cambian todo: el mismo vestido puede ser formal o divertido según ellos.',
    'Los básicos bien cortados valen más que diez prendas de moda.',
    'Viste para ti primero: cuando te sientes cómoda, se nota.',
    'Un blazer encima de cualquier outfit lo hace ver más pulido al instante.',
  ];
  return `Para ti, ${nickname}: ${tips[Math.floor(Math.random() * tips.length)]}`;
}

function cheerUp(nickname: string): string {
  const msgs = [
    'Los días difíciles también pasan. Respira, toma agua y haz una sola cosa pequeña. Aquí estaré.',
    'No tienes que ser productiva para valer. Descansar también es avanzar.',
    `Estoy muy orgullosa de ti, ${nickname}. ¡Sigue adelante!`,
  ];
  return msgs[Math.floor(Math.random() * msgs.length)];
}
