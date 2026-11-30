import { useState } from 'react';
import { Menu, X, Sparkles, CalendarDays, MessageCircleHeart, Home, User, Settings, Rabbit } from 'lucide-react';
import type { View } from '@/types';
import { Logo } from '@/components/Logo';
import { Avatar } from '@/components/Avatar';

interface NavProps {
  view: View;
  setView: (v: View) => void;
  nickname: string;
  avatarSeed: string;
}

const ITEMS: { id: View; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'esencia', label: 'Mi Esencia', icon: Sparkles },
  { id: 'organizate', label: 'Organízate Bonita', icon: CalendarDays },
  { id: 'rincon', label: 'Nuestro Rincón', icon: MessageCircleHeart },
  { id: 'asistente', label: 'Mi Asistente', icon: Rabbit },
];

export function Nav({ view, setView, nickname, avatarSeed }: NavProps) {
  const [open, setOpen] = useState(false);

  const go = (v: View) => {
    setView(v);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-cream/70 border-b border-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button onClick={() => go('inicio')} className="shrink-0">
          <Logo size="sm" />
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blush-400 to-mauve-400 text-white shadow-soft'
                    : 'text-mauve-500 hover:bg-white/70 hover:text-mauve-700'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go('perfil')}
            className={`hidden sm:flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1.5 transition ${
              view === 'perfil' ? 'bg-white shadow-card' : 'hover:bg-white/70'
            }`}
          >
            <Avatar seed={avatarSeed} size={28} />
            <span className="text-sm font-medium text-mauve-600 max-w-[120px] truncate">
              {nickname}
            </span>
          </button>
          <button
            onClick={() => go('config')}
            className={`rounded-full p-2 transition ${
              view === 'config' ? 'bg-white shadow-card text-mauve-600' : 'text-mauve-400 hover:bg-white/70'
            }`}
            aria-label="Configuración"
          >
            <Settings size={20} />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden rounded-full p-2 text-mauve-500 hover:bg-white/70"
            aria-label="Menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/60 bg-cream/95 backdrop-blur-xl animate-fadeUp">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? 'bg-gradient-to-r from-blush-400 to-mauve-400 text-white'
                      : 'text-mauve-600 hover:bg-white/70'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => go('perfil')}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                view === 'perfil'
                  ? 'bg-gradient-to-r from-blush-400 to-mauve-400 text-white'
                  : 'text-mauve-600 hover:bg-white/70'
              }`}
            >
              <User size={18} />
              {nickname}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
