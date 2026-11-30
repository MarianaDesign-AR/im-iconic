import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, Trash2 } from 'lucide-react';
import type { CalendarEvent } from '@/types';
import { WEEKDAYS, MONTHS, ymd, formatTime } from '@/utils';
import { EVENT_COLORS } from '@/utils';

interface CalendarProps {
  events: CalendarEvent[];
  onAdd: (event: Omit<CalendarEvent, 'id'>) => void;
  onDelete: (id: string) => void;
}

export function Calendar({ events, onAdd, onDelete }: CalendarProps) {
  const [cursor, setCursor] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string>(ymd(new Date()));
  const [view, setView] = useState<'month' | 'week'>('month');
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [color, setColor] = useState(EVENT_COLORS[0].value);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const grid = useMemo(() => {
    const first = new Date(year, month, 1);
    const startDay = (first.getDay() + 6) % 7; // lunes=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [year, month]);

  const weekDays = useMemo(() => {
    const selected = new Date(selectedDate + 'T00:00:00');
    const start = new Date(selected);
    start.setDate(selected.getDate() - ((selected.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [selectedDate]);

  const eventsFor = (dateStr: string) => events.filter((e) => e.date === dateStr);

  const shiftMonth = (delta: number) => {
    setCursor(new Date(year, month + delta, 1));
  };

  const submit = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), date: selectedDate, time: time || undefined, color });
    setTitle('');
    setTime('');
    setAdding(false);
  };

  const todayStr = ymd(new Date());

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <button onClick={() => shiftMonth(-1)} className="btn-ghost !p-2" aria-label="Anterior">
            <ChevronLeft size={18} />
          </button>
          <h3 className="font-display text-2xl text-mauve-700 min-w-[180px] text-center">
            {MONTHS[month]} {year}
          </h3>
          <button onClick={() => shiftMonth(1)} className="btn-ghost !p-2" aria-label="Siguiente">
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full bg-mauve-100 p-1">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1 rounded-full text-sm transition ${
                view === 'month' ? 'bg-white shadow-card text-mauve-700' : 'text-mauve-400'
              }`}
            >
              Mes
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1 rounded-full text-sm transition ${
                view === 'week' ? 'bg-white shadow-card text-mauve-700' : 'text-mauve-400'
              }`}
            >
              Semana
            </button>
          </div>
          <button onClick={() => setAdding(true)} className="btn-primary !py-2 !px-4 text-sm">
            <Plus size={16} /> Evento
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-mauve-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {view === 'month' ? (
        <div className="grid grid-cols-7 gap-1">
          {grid.map((date, i) => {
            if (!date) return <div key={i} className="aspect-square" />;
            const ds = ymd(date);
            const dayEvents = eventsFor(ds);
            const isToday = ds === todayStr;
            const isSel = ds === selectedDate;
            return (
              <button
                key={i}
                onClick={() => setSelectedDate(ds)}
                className={`aspect-square rounded-xl p-1.5 text-left transition border ${
                  isSel
                    ? 'border-blush-400 bg-blush-50 shadow-soft'
                    : 'border-transparent hover:bg-white/70'
                } ${isToday ? 'ring-2 ring-blush-300' : ''}`}
              >
                <span
                  className={`text-xs ${isToday ? 'font-bold text-blush-500' : 'text-mauve-500'}`}
                >
                  {date.getDate()}
                </span>
                <div className="flex flex-col gap-0.5 mt-1">
                  {dayEvents.slice(0, 2).map((e) => (
                    <span
                      key={e.id}
                      className="h-1.5 rounded-full"
                      style={{ background: e.color }}
                    />
                  ))}
                  {dayEvents.length > 2 && (
                    <span className="text-[9px] text-mauve-400">+{dayEvents.length - 2}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((date) => {
            const ds = ymd(date);
            const dayEvents = eventsFor(ds);
            const isToday = ds === todayStr;
            const isSel = ds === selectedDate;
            return (
              <button
                key={ds}
                onClick={() => setSelectedDate(ds)}
                className={`min-h-[120px] rounded-xl p-2 text-left transition border ${
                  isSel
                    ? 'border-blush-400 bg-blush-50 shadow-soft'
                    : 'border-mauve-100 hover:bg-white/70'
                } ${isToday ? 'ring-2 ring-blush-300' : ''}`}
              >
                <span className={`text-xs block mb-1 ${isToday ? 'font-bold text-blush-500' : 'text-mauve-500'}`}>
                  {date.getDate()}
                </span>
                <div className="flex flex-col gap-1">
                  {dayEvents.map((e) => (
                    <span
                      key={e.id}
                      className="text-[10px] rounded-md px-1 py-0.5 text-white truncate"
                      style={{ background: e.color }}
                      title={e.title}
                    >
                      {e.time ? `${e.time} ` : ''}{e.title}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-6 border-t border-mauve-100 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display text-xl text-mauve-700">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('es-MX', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </h4>
          <span className="text-xs text-mauve-400">
            {eventsFor(selectedDate).length} evento(s)
          </span>
        </div>
        <div className="space-y-2">
          {eventsFor(selectedDate).length === 0 ? (
            <p className="text-mauve-400 text-sm py-3 text-center">
              Día despejado, bonita. ¿Le agregamos algo?
            </p>
          ) : (
            eventsFor(selectedDate).map((e) => (
              <div
                key={e.id}
                className="flex items-center gap-3 rounded-2xl bg-white/70 p-3 group"
              >
                <span className="h-8 w-1.5 rounded-full" style={{ background: e.color }} />
                <div className="flex-1">
                  <p className="font-medium text-mauve-700">{e.title}</p>
                  {e.time && (
                    <p className="text-xs text-mauve-400 flex items-center gap-1">
                      <Clock size={12} /> {formatTime(e.time)}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onDelete(e.id)}
                  className="text-mauve-300 opacity-0 group-hover:opacity-100 hover:text-rose-400 transition"
                  aria-label="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {adding && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-mauve-700/30 backdrop-blur-sm" onClick={() => setAdding(false)} />
          <div className="relative card w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl animate-fadeUp">
            <h3 className="font-display text-2xl text-mauve-700 mb-4">Nuevo evento</h3>
            <div className="space-y-3">
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="¿Qué vas a hacer?"
                className="input-field"
              />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input-field"
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="input-field"
              />
              <div>
                <p className="text-xs text-mauve-400 mb-2">Color</p>
                <div className="flex gap-2">
                  {EVENT_COLORS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setColor(c.value)}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        color === c.value ? 'border-mauve-400 scale-110' : 'border-white'
                      }`}
                      style={{ background: c.value }}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-5">
              <button className="btn-ghost" onClick={() => setAdding(false)}>Cancelar</button>
              <button className="btn-primary" onClick={submit} disabled={!title.trim()}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
