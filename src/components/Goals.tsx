import { useState } from 'react';
import { Plus, Trash2, Target, Minus } from 'lucide-react';
import type { Goal } from '@/types';
import { Modal } from '@/components/Modal';
import { EmptyState } from '@/components/EmptyState';

interface GoalsProps {
  goals: Goal[];
  onAdd: (goal: Omit<Goal, 'id' | 'createdAt' | 'current'>) => void;
  onProgress: (id: string, delta: number) => void;
  onDelete: (id: string) => void;
}

const UNITS = ['libros', 'sesiones', 'días', 'horas', 'veces', 'objetivos'];

export function Goals({ goals, onAdd, onProgress, onDelete }: GoalsProps) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState(10);
  const [unit, setUnit] = useState(UNITS[0]);

  const submit = () => {
    if (!title.trim() || target <= 0) return;
    onAdd({ title: title.trim(), target, unit });
    setTitle('');
    setTarget(10);
    setUnit(UNITS[0]);
    setAdding(false);
  };

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display text-2xl text-mauve-700">Objetivos personales</h3>
          <p className="text-xs text-mauve-400">Visualiza tu progreso</p>
        </div>
        <button onClick={() => setAdding(true)} className="btn-primary !py-2 !px-4 text-sm">
          <Plus size={16} /> Objetivo
        </button>
      </div>

      {goals.length === 0 ? (
        <EmptyState
          icon={<Target size={28} />}
          title="Define una meta"
          message="Pequeños pasos te llevan a grandes logros. ¿Qué quieres lograr?"
          action={
            <button onClick={() => setAdding(true)} className="btn-primary mt-2">
              <Plus size={16} /> Crear objetivo
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {goals.map((g) => {
            const pct = Math.round((g.current / g.target) * 100);
            const done = g.current >= g.target;
            return (
              <div key={g.id} className="rounded-2xl bg-white/70 p-4 group">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="min-w-0">
                    <p className="font-medium text-mauve-700 truncate">{g.title}</p>
                    <p className="text-xs text-mauve-400">
                      {g.current} / {g.target} {g.unit}
                      {done && ' · ¡Lo lograste! 🎉'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onProgress(g.id, -1)}
                      disabled={g.current <= 0}
                      className="h-8 w-8 rounded-full bg-mauve-100 text-mauve-500 flex items-center justify-center hover:bg-mauve-200 disabled:opacity-40 transition"
                      aria-label="Restar"
                    >
                      <Minus size={16} />
                    </button>
                    <button
                      onClick={() => onProgress(g.id, 1)}
                      disabled={done}
                      className="h-8 w-8 rounded-full bg-gradient-to-br from-blush-400 to-mauve-400 text-white flex items-center justify-center hover:shadow-soft disabled:opacity-40 transition"
                      aria-label="Sumar"
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(g.id)}
                      className="h-8 w-8 rounded-full text-mauve-300 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                      aria-label="Eliminar"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="h-3 rounded-full bg-mauve-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blush-400 to-mauve-400 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-right text-xs text-mauve-400 mt-1">{pct}%</p>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={adding} onClose={() => setAdding(false)} title="Nuevo objetivo">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-mauve-400 mb-1 block">¿Qué quieres lograr?</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Leer 12 libros este año"
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-mauve-400 mb-1 block">Meta numérica</label>
              <input
                type="number"
                min={1}
                value={target}
                onChange={(e) => setTarget(Math.max(1, Number(e.target.value)))}
                className="input-field"
              />
            </div>
            <div>
              <label className="text-xs text-mauve-400 mb-1 block">Unidad</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="input-field"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-5">
          <button className="btn-ghost" onClick={() => setAdding(false)}>Cancelar</button>
          <button className="btn-primary" onClick={submit} disabled={!title.trim()}>
            Crear objetivo
          </button>
        </div>
      </Modal>
    </div>
  );
}
