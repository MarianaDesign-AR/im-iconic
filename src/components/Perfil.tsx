import { useState } from 'react';
import { Pencil, Sparkles, CalendarDays, MessageCircleHeart, Check, RotateCcw } from 'lucide-react';
import type { Store } from '@/store';
import type { View } from '@/types';
import { Avatar } from '@/components/Avatar';
import { getStyle } from '@/styles-catalog';
import { reasonFor } from '@/scoring';
import { formatDateLong } from '@/utils';

interface PerfilProps {
  store: Store;
  setView: (v: View) => void;
}

export function Perfil({ store, setView }: PerfilProps) {
  const { profile, essenceResult, essenceAnswers, tasks, habits, goals } = store.data;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.nickname ?? '');

  if (!profile) return null;

  const save = () => {
    if (name.trim().length >= 2) {
      store.setProfile(name.trim());
      setEditing(false);
    }
  };

  const primary = essenceResult ? getStyle(essenceResult.primary) : null;
  const reasons = primary ? reasonFor(primary.id, essenceAnswers) : [];
  const completedTasks = tasks.filter((t) => t.done).length;
  const totalHabitChecks = habits.reduce((acc, h) => acc + h.history.length, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="card p-6 sm:p-8 mb-6 relative overflow-hidden animate-fadeUp">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-blush-200/40 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-center gap-5">
          <Avatar seed={profile.avatarSeed} size={96} />
          <div className="text-center sm:text-left flex-1">
            <h1 className="font-display text-3xl text-mauve-700">{profile.nickname}</h1>
            <p className="text-mauve-400 text-sm">
              En I'M ICONIC desde {formatDateLong(profile.createdAt.slice(0, 10))}
            </p>
          </div>
          <button
            onClick={() => { setName(profile.nickname); setEditing(true); }}
            className="btn-ghost"
          >
            <Pencil size={16} /> Editar nombre
          </button>
        </div>

        {editing && (
          <div className="mt-5 flex flex-col sm:flex-row gap-2 animate-fadeUp">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              maxLength={24}
            />
            <button onClick={save} className="btn-primary">
              <Check size={16} /> Guardar
            </button>
            <button onClick={() => setEditing(false)} className="btn-ghost">Cancelar</button>
          </div>
        )}
      </div>

      {primary && essenceResult ? (
        <div className="card p-6 mb-6 animate-fadeUp">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-blush-500" />
            <h2 className="font-display text-2xl text-mauve-700">Tu Esencia</h2>
          </div>
          <div className="flex items-start gap-4 mb-4">
            <div
              className="h-16 w-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
              style={{ background: primary.palette[0] }}
            >
              {primary.emoji}
            </div>
            <div>
              <span className="chip bg-blush-100 text-blush-600">Estilo principal</span>
              <h3 className="font-display text-2xl text-mauve-700">{primary.name}</h3>
              <p className="text-mauve-500 text-sm italic">{primary.tagline}</p>
            </div>
          </div>
          {essenceResult.secondary.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs text-mauve-400 self-center">También vibras con:</span>
              {essenceResult.secondary.map((id) => {
                const s = getStyle(id);
                return s ? (
                  <span key={id} className="chip bg-mauve-100 text-mauve-600">
                    {s.emoji} {s.name}
                  </span>
                ) : null;
              })}
            </div>
          )}
          {reasons.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {reasons.map((r) => (
                <span key={r} className="chip bg-blush-50 text-blush-500">{r}</span>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={() => setView('esencia')} className="btn-ghost">
              <RotateCcw size={14} /> Volver a responder
            </button>
          </div>
        </div>
      ) : (
        <div className="card p-6 mb-6 text-center animate-fadeUp">
          <Sparkles size={24} className="text-blush-400 mx-auto mb-2" />
          <p className="text-mauve-500 mb-3">Aún no descubre tu esencia.</p>
          <button onClick={() => setView('esencia')} className="btn-primary">
            Descubrir mi esencia
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard
          icon={<CalendarDays size={18} />}
          label="Tareas completadas"
          value={`${completedTasks}/${tasks.length}`}
        />
        <StatCard
          icon={<Check size={18} />}
          label="Hábitos registrados"
          value={`${totalHabitChecks}`}
        />
        <StatCard
          icon={<MessageCircleHeart size={18} />}
          label="Objetivos activos"
          value={`${goals.length}`}
        />
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="card p-5 text-center animate-fadeUp">
      <div className="h-10 w-10 rounded-full bg-blush-100 text-blush-500 flex items-center justify-center mx-auto mb-2">
        {icon}
      </div>
      <p className="font-display text-2xl text-mauve-700">{value}</p>
      <p className="text-xs text-mauve-400">{label}</p>
    </div>
  );
}
