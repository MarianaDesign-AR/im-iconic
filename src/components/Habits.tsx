import { useState } from 'react';
import { Plus, Trash2, Flame } from 'lucide-react';
import type { Habit } from '@/types';
import { WEEKDAYS, ymd } from '@/utils';
import { Modal } from '@/components/Modal';
import { EmptyState } from '@/components/EmptyState';
import { Repeat } from 'lucide-react';

interface HabitsProps {
  habits: Habit[];
  onAdd: (habit: Omit<Habit, 'id' | 'createdAt' | 'history'>) => void;
  onToggle: (id: string, day: string) => void;
  onDelete: (id: string) => void;
}

const ICONS = ['💧', '🧴', '🧘‍♀️', '📖', '🌙', '☀️', '🥗', '🏃‍♀️', '✍️', '🌿', '💆', '🎧'];
const COLORS = ['#ff85b3', '#bf97ff', '#af6dba', '#7fc8a9', '#e3b778', '#7eb0d5'];

export function Habits({ habits, onAdd, onToggle, onDelete }: HabitsProps) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(ICONS[0]);
  const [color, setColor] = useState(COLORS[0]);

  const submit = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), icon, color });
    setName('');
    setIcon(ICONS[0]);
    setColor(COLORS[0]);
    setAdding(false);
  };

  const last7 = () => {
    const out: { date: string; label: string; weekday: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({
        date: ymd(d),
        label: String(d.getDate()),
        weekday: WEEKDAYS[(d.getDay() + 6) % 7],
      });
    }
    return out;
  };

  const days = last7();

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display text-2xl text-mauve-700">Seguimiento de hábitos</h3>
          <p className="text-xs text-mauve-400">Marca cada día que cumplas tu hábito</p>
        </div>
        <button onClick={() => setAdding(true)} className="btn-primary !py-2 !px-4 text-sm">
          <Plus size={16} /> Hábito
        </button>
      </div>

      {habits.length === 0 ? (
        <EmptyState
          icon={<Repeat size={28} />}
          title="Crea tu primer hábito"
          message="Pequeños rituales diarios que te ayudan a brillar."
          action={
            <button onClick={() => setAdding(true)} className="btn-primary mt-2">
              <Plus size={16} /> Nuevo hábito
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          <div className="hidden sm:grid grid-cols-[1fr_repeat(7,2.2rem)_2.5rem] gap-2 items-center text-xs text-mauve-400 px-2">
            <span>Hábito</span>
            {days.map((d) => (
              <span key={d.date} className="text-center">
                {d.weekday}
                <span className="block text-[10px]">{d.label}</span>
              </span>
            ))}
            <span className="text-center">Racha</span>
          </div>

          {habits.map((h) => {
            const streak = computeStreak(h.history);
            return (
              <div
                key={h.id}
                className="group grid grid-cols-[1fr_repeat(7,1fr)_2.5rem] sm:grid-cols-[1fr_repeat(7,2.2rem)_2.5rem] gap-2 items-center rounded-2xl bg-white/70 p-3"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-9 w-9 rounded-xl flex items-center justify-center text-lg shrink-0"
                    style={{ background: h.color + '33' }}
                  >
                    {h.icon}
                  </span>
                  <span className="font-medium text-mauve-700 truncate text-sm">{h.name}</span>
                </div>
                {days.map((d) => {
                  const done = h.history.includes(d.date);
                  const isToday = d.date === ymd(new Date());
                  return (
                    <button
                      key={d.date}
                      onClick={() => onToggle(h.id, d.date)}
                      className={`h-8 w-8 mx-auto rounded-full flex items-center justify-center transition text-xs ${
                        done ? 'text-white' : 'bg-mauve-100 text-mauve-300 hover:bg-mauve-200'
                      } ${isToday ? 'ring-2 ring-blush-300' : ''}`}
                      style={done ? { background: h.color } : undefined}
                      aria-label={`Marcar ${d.weekday}`}
                    >
                      {done ? <Flame size={14} /> : ''}
                    </button>
                  );
                })}
                <div className="flex items-center justify-center gap-1">
                  <span className="text-sm font-medium text-blush-500">{streak}</span>
                  <button
                    onClick={() => onDelete(h.id)}
                    className="text-mauve-300 opacity-0 group-hover:opacity-100 hover:text-rose-400 transition"
                    aria-label="Eliminar"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={adding} onClose={() => setAdding(false)} title="Nuevo hábito">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-mauve-400 mb-1 block">Nombre</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Rutina de skincare"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs text-mauve-400 mb-2 block">Ícono</label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map((ic) => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`h-10 w-10 rounded-xl text-lg flex items-center justify-center transition ${
                    icon === ic ? 'bg-blush-100 ring-2 ring-blush-300' : 'bg-mauve-50 hover:bg-mauve-100'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-mauve-400 mb-2 block">Color</label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 rounded-full border-2 transition ${
                    color === c ? 'border-mauve-400 scale-110' : 'border-white'
                  }`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-5">
          <button className="btn-ghost" onClick={() => setAdding(false)}>Cancelar</button>
          <button className="btn-primary" onClick={submit} disabled={!name.trim()}>
            Crear hábito
          </button>
        </div>
      </Modal>
    </div>
  );
}

function computeStreak(history: string[]): number {
  if (history.length === 0) return 0;
  const set = new Set(history);
  let streak = 0;
  const d = new Date();
  // si hoy no está marcado, empezamos desde ayer (racha conservada)
  if (!set.has(ymd(d))) d.setDate(d.getDate() - 1);
  while (set.has(ymd(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
