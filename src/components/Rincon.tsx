import { useEffect, useRef, useState } from 'react';
import { Send, Flag, EyeOff, Check, ShieldAlert, Info } from 'lucide-react';
import type { ChatMessage, ChatThread } from '@/types';
import { formatTime } from '@/utils';
import { Avatar } from '@/components/Avatar';

interface RinconProps {
  threads: ChatThread[];
  nickname: string;
  avatarSeed: string;
  moderatedWords: string[];
  onSend: (threadId: string, text: string) => void;
  onReport: (threadId: string, messageId: string) => void;
  onHide: (threadId: string, messageId: string) => void;
  onDismiss: (threadId: string, messageId: string) => void;
}

export function Rincon({
  threads,
  nickname,
  avatarSeed,
  moderatedWords,
  onSend,
  onReport,
  onHide,
  onDismiss,
}: RinconProps) {
  const [threadId, setThreadId] = useState(threads[0]?.id ?? 'general');
  const [text, setText] = useState('');
  const [showPanel, setShowPanel] = useState(false);
  const [warning, setWarning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const thread = threads.find((t) => t.id === threadId) ?? threads[0];
  const reportedCount = thread?.messages.filter((m) => m.reported).length ?? 0;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [thread?.messages.length, threadId]);

  if (!thread) return null;

  const detectBad = (raw: string): boolean =>
    moderatedWords.some((w) => raw.toLowerCase().includes(w.toLowerCase()));

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    if (detectBad(trimmed)) {
      setWarning(true);
      return;
    }
    setWarning(false);
    onSend(thread.id, trimmed);
    setText('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6 animate-fadeUp">
        <h1 className="section-title">Nuestro Rincón</h1>
        <p className="text-mauve-500 mt-2 text-sm">
          Un espacio de comunidad para conversar y compartir.
        </p>
      </div>

      <div className="card overflow-hidden flex flex-col h-[70vh] animate-fadeUp">
        <div className="flex items-center justify-between border-b border-mauve-100 px-4 py-3 bg-white/60">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blush-300 to-mauve-300 flex items-center justify-center text-white shrink-0">
              <Send size={16} />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-lg text-mauve-700 truncate">{thread.title}</h3>
              <p className="text-[11px] text-mauve-400">
                Demostración local · solo en tu navegador
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowPanel((s) => !s)}
            className={`relative rounded-full p-2 transition ${
              showPanel ? 'bg-blush-100 text-blush-600' : 'text-mauve-400 hover:bg-mauve-100'
            }`}
            aria-label="Moderación"
          >
            <ShieldAlert size={18} />
            {reportedCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-rose-400 text-white text-[10px] flex items-center justify-center">
                {reportedCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            <div className="flex items-start gap-2 text-xs text-mauve-400 bg-mauve-50/60 rounded-xl p-3 mb-2">
              <Info size={14} className="mt-0.5 shrink-0" />
              <p>
                Este es un chat de demostración local. Los mensajes se guardan únicamente en este
                navegador y no se envían a otras personas o dispositivos.
              </p>
            </div>

            {thread.messages.map((m) => (
              <MessageRow
                key={m.id}
                message={m}
                mine={m.author === nickname}
                onReport={() => onReport(thread.id, m.id)}
              />
            ))}
          </div>

          {showPanel && (
            <div className="w-64 border-l border-mauve-100 bg-white/70 p-3 overflow-y-auto hidden sm:block">
              <h4 className="font-display text-lg text-mauve-700 mb-2">Moderación</h4>
              <p className="text-xs text-mauve-400 mb-3">
                Mensajes reportados por la comunidad.
              </p>
              {thread.messages.filter((m) => m.reported).length === 0 ? (
                <p className="text-xs text-mauve-400">Sin reportes, todo tranquilo.</p>
              ) : (
                <div className="space-y-2">
                  {thread.messages
                    .filter((m) => m.reported)
                    .map((m) => (
                      <div key={m.id} className="rounded-xl bg-rose-50 p-2 text-xs">
                        <p className="font-medium text-rose-600">{m.author}</p>
                        <p className="text-mauve-600 line-clamp-2 mt-0.5">"{m.text}"</p>
                        <div className="flex gap-1 mt-2">
                          <button
                            onClick={() => onHide(thread.id, m.id)}
                            className="flex items-center gap-1 rounded-full bg-rose-400 text-white px-2 py-1 text-[11px]"
                          >
                            <EyeOff size={11} /> Ocultar
                          </button>
                          <button
                            onClick={() => onDismiss(thread.id, m.id)}
                            className="flex items-center gap-1 rounded-full bg-white border border-mauve-200 text-mauve-500 px-2 py-1 text-[11px]"
                          >
                            <Check size={11} /> Ignorar
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>

        {warning && (
          <div className="px-4 py-2 bg-amber-50 border-t border-amber-200 text-amber-700 text-xs flex items-center gap-2 animate-fadeUp">
            <ShieldAlert size={14} />
            Tu mensaje contiene palabras que podrían ser inapropiadas. Revísalo, por favor.
          </div>
        )}

        <form onSubmit={send} className="border-t border-mauve-100 p-3 flex items-center gap-2 bg-white/60">
          <Avatar seed={avatarSeed} size={36} className="hidden sm:flex" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Escribe como ${nickname}...`}
            className="input-field !py-2.5"
            maxLength={400}
          />
          <button type="submit" disabled={!text.trim()} className="btn-primary !p-3 !rounded-2xl disabled:opacity-40">
            <Send size={18} />
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-mauve-300 mt-4">
        Puedes reportar cualquier mensaje con la bandera. Sé amable y respeta a tu comunidad.
      </p>
    </div>
  );
}

function MessageRow({
  message,
  mine,
  onReport,
}: {
  message: ChatMessage;
  mine: boolean;
  onReport: () => void;
}) {
  if (message.hidden) {
    return (
      <div className="flex justify-center">
        <span className="text-xs text-mauve-300 italic bg-mauve-50 rounded-full px-3 py-1">
          Mensaje ocultado por moderación
        </span>
      </div>
    );
  }

  return (
    <div className={`group flex gap-2.5 ${mine ? 'flex-row-reverse' : ''}`}>
      <Avatar seed={message.avatarSeed} size={34} />
      <div className={`max-w-[78%] ${mine ? 'items-end' : 'items-start'} flex flex-col`}>
        <div className={`flex items-baseline gap-2 ${mine ? 'flex-row-reverse' : ''}`}>
          <span className="text-xs font-medium text-mauve-600">
            {mine ? 'Tú' : message.author}
          </span>
          <span className="text-[10px] text-mauve-300">{formatTime(message.time)}</span>
        </div>
        <div
          className={`mt-1 rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
            mine
              ? 'bg-gradient-to-br from-blush-400 to-mauve-400 text-white rounded-tr-md'
              : 'bg-white text-mauve-700 border border-mauve-100 rounded-tl-md'
          }`}
        >
          {message.text}
        </div>
        {!mine && (
          <button
            onClick={onReport}
            className="text-mauve-300 hover:text-rose-400 text-[10px] mt-0.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition"
          >
            <Flag size={10} /> Reportar
          </button>
        )}
      </div>
    </div>
  );
}
