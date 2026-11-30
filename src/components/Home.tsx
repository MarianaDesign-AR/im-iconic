import { Sparkles, CalendarDays, MessageCircleHeart, ArrowRight, Heart } from 'lucide-react';
import type { View } from '@/types';
import { Logo } from '@/components/Logo';

interface HomeProps {
  nickname: string;
  hasResult: boolean;
  pendingTasks: number;
  setView: (v: View) => void;
}

export function Home({ nickname, hasResult, pendingTasks, setView }: HomeProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';

  const cards: {
    view: View;
    title: string;
    desc: string;
    icon: typeof Sparkles;
    accent: string;
  }[] = [
    {
      view: 'esencia',
      title: 'Mi Esencia',
      desc: 'Descubre tus gustos y recibe recomendaciones de estilos personales.',
      icon: Sparkles,
      accent: 'from-blush-400 to-mauve-400',
    },
    {
      view: 'organizate',
      title: 'Organízate Bonita',
      desc: 'Calendario, tareas, hábitos y objetivos en un solo lugar tranquilo.',
      icon: CalendarDays,
      accent: 'from-mauve-400 to-lilac-400',
    },
    {
      view: 'rincon',
      title: 'Nuestro Rincón',
      desc: 'Un espacio de comunidad para conversar y compartir experiencias.',
      icon: MessageCircleHeart,
      accent: 'from-lilac-400 to-blush-400',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="text-center mb-10 animate-fadeUp">
        <p className="uppercase tracking-[0.3em] text-mauve-400 text-xs mb-2">
          {greeting}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-mauve-700 mb-3">
          {nickname}, <span className="gradient-text">bienvenida a tu espacio</span>
        </h1>
        <p className="text-mauve-500 max-w-xl mx-auto">
          Aquí puedes descubrir tu esencia, organizar tu vida bonita y compartir con tu comunidad.
          Tu estilo, tus reglas.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <button
              key={card.view}
              onClick={() => setView(card.view)}
              style={{ animationDelay: `${i * 0.08}s` }}
              className="card p-7 text-left group hover:shadow-glow hover:-translate-y-1 transition-all duration-300 animate-fadeUp"
            >
              <div
                className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center mb-4 shadow-soft group-hover:scale-110 transition-transform`}
              >
                <Icon size={22} />
              </div>
              <h3 className="font-display text-2xl text-mauve-700 mb-1">{card.title}</h3>
              <p className="text-mauve-500 text-sm mb-4">{card.desc}</p>
              <span className="inline-flex items-center gap-1 text-blush-500 font-medium text-sm group-hover:gap-2 transition-all">
                Explorar <ArrowRight size={16} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="card p-6 animate-fadeUp">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-blush-100 text-blush-500 flex items-center justify-center">
              <Sparkles size={18} />
            </div>
            <div>
              <h4 className="font-display text-xl text-mauve-700">Tu Esencia</h4>
              <p className="text-mauve-400 text-xs">
                {hasResult ? 'Ya tienes un resultado guardado' : 'Aún no realizas la encuesta'}
              </p>
            </div>
          </div>
          <button onClick={() => setView('esencia')} className="btn-ghost w-full">
            {hasResult ? 'Ver mi resultado' : 'Descubrir mi esencia'}
          </button>
        </div>

        <div className="card p-6 animate-fadeUp">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-mauve-100 text-mauve-500 flex items-center justify-center">
              <Heart size={18} />
            </div>
            <div>
              <h4 className="font-display text-xl text-mauve-700">Pendientes de hoy</h4>
              <p className="text-mauve-400 text-xs">
                {pendingTasks === 0
                  ? 'Todo al día, bonita'
                  : `${pendingTasks} tarea(s) por hacer`}
              </p>
            </div>
          </div>
          <button onClick={() => setView('organizate')} className="btn-ghost w-full">
            Ir a mi agenda
          </button>
        </div>
      </div>

      <div className="text-center mt-14">
        <Logo size="sm" />
        <p className="text-mauve-300 text-xs mt-3">
          Demostración local · tus datos viven en este navegador
        </p>
      </div>
    </div>
  );
}
