import { useState } from 'react';
import { Plus, Check, Trash2, Pencil, Flag, CalendarClock } from 'lucide-react';
import type { Task, TaskCategory } from '@/types';
import { CAT_LABELS, relativeDay, daysUntil, todayISO } from '@/utils';
import { Modal } from '@/components/Modal';
import { EmptyState } from '@/components/EmptyState';
import { CheckSquare } from 'lucide-react';

interface TasksProps {
  tasks: Task[];
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'done'>) => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_KEYS = Object.keys(CAT_LABELS) as TaskCategory[];

const CAT_STYLES: Record<TaskCategory, string> = {
  moda: 'bg-blush-100 text-blush-600',
  belleza: 'bg-lilac-100 text-lilac-400',
  hogar: 'bg-mauve-100 text-mauve-500',
  salud: 'bg-emerald-100 text-emerald-500',
  trabajo: 'bg-amber-100 text-amber-600',
  social: 'bg-sky-100 text-sky-500',
  otros: 'bg-stone-100 text-stone-500',
};

export function Tasks({ tasks, onAdd, onUpdate, onDelete }: TasksProps) {
  const [filter, setFilter] = useState<'todas' | 'pendientes' | 'completadas'>('todas');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<TaskCategory>('moda');
  const [dueDate, setDueDate] = useState('');

  const reset = () => {
    setTitle('');
    setNotes('');
    setCategory('moda');
    setDueDate('');
  };

  const openAdd = () => {
    reset();
    setEditing(null);
    setAdding(true);
  };

  const openEdit = (t: Task) => {
    setTitle(t.title);
    setNotes(t.notes ?? '');
    setCategory(t.category);
    setDueDate(t.dueDate ?? '');
    setEditing(t);
    setAdding(true);
  };

  const submit = () => {
    if (!title.trim()) return;
    const payload = {
      title: title.trim(),
      notes: notes.trim() || undefined,
      category,
      dueDate: dueDate || undefined,
    };
    if (editing) {
      onUpdate(editing.id, payload);
    } else {
      onAdd(payload);
    }
    setAdding(false);
    reset();
  };

  const filtered = tasks.filter((t) => {
    if (filter === 'pendientes') return !t.done;
    if (filter === 'completadas') return t.done;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return b.createdAt.localeCompare(a.createdAt);
  });

  const pendingCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="font-display text-2xl text-mauve-700">Mis tareas</h3>
          <p className="text-xs text-mauve-400">{pendingCount} pendiente(s)</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full bg-mauve-100 p-1">
            {(['todas', 'pendientes', 'completadas'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-xs capitalize transition ${
                  filter === f ? 'bg-white shadow-card text-mauve-700' : 'text-mauve-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button onClick={openAdd} className="btn-primary !py-2 !px-4 text-sm">
            <Plus size={16} /> Tarea
          </button>
        </div>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={<CheckSquare size={28} />}
          title="Todo tranquilo por aquí"
          message="Crea tu primera tarea y organiza tu día con calma."
          action={
            <button onClick={openAdd} className="btn-primary mt-2">
              <Plus size={16} /> Crear tarea
            </button>
          }
        />
      ) : (
        <div className="space-y-2">
          {sorted.map((t) => {
            const dleft = daysUntil(t.dueDate);
            const overdue = !t.done && dleft !== null && dleft < 0;
            const soon = !t.done && dleft !== null && dleft >= 0 && dleft <= 2;
            return (
              <div
                key={t.id}
                className={`group flex items-start gap-3 rounded-2xl p-3 border transition ${
                  t.done
                    ? 'bg-mauve-50/50 border-transparent opacity-70'
                    : 'bg-white/70 border-mauve-100 hover:border-mauve-200'
                }`}
              >
                <button
                  onClick={() => onUpdate(t.id, { done: !t.done })}
                  className={`mt-0.5 h-6 w-6 rounded-full border-2 flex items-center justify-center transition shrink-0 ${
                    t.done
                      ? 'bg-gradient-to-br from-blush-400 to-mauve-400 border-transparent text-white'
                      : 'border-mauve-200 hover:border-blush-300'
                  }`}
                  aria-label="Marcar como completada"
                >
                  {t.done && <Check size={14} />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p
                      className={`font-medium text-mauve-700 ${
                        t.done ? 'line-through text-mauve-400' : ''
                      }`}
                    >
                      {t.title}
                    </p>
                    <span className={`chip ${CAT_STYLES[t.category]}`}>
                      {CAT_LABELS[t.category]}
                    </span>
                    {t.dueDate && !t.done && (
                      <span
                        className={`chip ${
                          overdue
                            ? 'bg-rose-100 text-rose-500'
                            : soon
                              ? 'bg-amber-100 text-amber-600'
                              : 'bg-mauve-100 text-mauve-400'
                        }`}
                      >
                        <CalendarClock size={11} /> {relativeDay(t.dueDate)}
                      </span>
                    )}
                    {t.dueDate && t.done && (
                      <span className="chip bg-mauve-100 text-mauve-400">
                        <Flag size={11} /> {relativeDay(t.dueDate)}
                      </span>
                    )}
                  </div>
                  {t.notes && <p className="text-sm text-mauve-400 mt-1">{t.notes}</p>}
                </div>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => openEdit(t)}
                    className="p-2 rounded-lg text-mauve-300 hover:bg-mauve-100 hover:text-mauve-600"
                    aria-label="Editar"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => onDelete(t.id)}
                    className="p-2 rounded-lg text-mauve-300 hover:bg-rose-100 hover:text-rose-500"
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

      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title={editing ? 'Editar tarea' : 'Nueva tarea'}
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs text-mauve-400 mb-1 block">Título</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="¿Qué tienes que hacer?"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs text-mauve-400 mb-1 block">Notas (opcional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Detalles, ideas, recordatorios..."
              rows={2}
              className="input-field resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-mauve-400 mb-1 block">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="input-field"
              >
                {CATEGORY_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {CAT_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-mauve-400 mb-1 block">Fecha límite</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={todayISO()}
                className="input-field"
              />
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-5">
          <button className="btn-ghost" onClick={() => setAdding(false)}>Cancelar</button>
          <button className="btn-primary" onClick={submit} disabled={!title.trim()}>
            {editing ? 'Guardar cambios' : 'Agregar tarea'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
