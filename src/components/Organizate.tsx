import { useState } from 'react';
import { CalendarDays, CheckSquare, Repeat, Target } from 'lucide-react';
import { Calendar } from '@/components/Calendar';
import { Tasks } from '@/components/Tasks';
import { Habits } from '@/components/Habits';
import { Goals } from '@/components/Goals';
import type { Store } from '@/store';

interface OrganizateProps {
  store: Store;
}

type Tab = 'agenda' | 'tareas' | 'habitos' | 'objetivos';

const TABS: { id: Tab; label: string; icon: typeof CalendarDays }[] = [
  { id: 'agenda', label: 'Agenda', icon: CalendarDays },
  { id: 'tareas', label: 'Tareas', icon: CheckSquare },
  { id: 'habitos', label: 'Hábitos', icon: Repeat },
  { id: 'objetivos', label: 'Objetivos', icon: Target },
];

export function Organizate({ store }: OrganizateProps) {
  const [tab, setTab] = useState<Tab>('agenda');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6 animate-fadeUp">
        <h1 className="section-title">Organízate Bonita</h1>
        <p className="text-mauve-500 mt-2 text-sm">
          Tu agenda, tus tareas y tus sueños en un solo lugar tranquilo.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-gradient-to-r from-blush-400 to-mauve-400 text-white shadow-soft'
                  : 'bg-white/70 text-mauve-500 hover:bg-white border border-mauve-100'
              }`}
            >
              <Icon size={16} />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="animate-fadeUp">
        {tab === 'agenda' && (
          <Calendar
            events={store.data.events}
            onAdd={store.addEvent}
            onDelete={store.removeEvent}
          />
        )}
        {tab === 'tareas' && (
          <Tasks
            tasks={store.data.tasks}
            onAdd={store.addTask}
            onUpdate={store.updateTask}
            onDelete={store.removeTask}
          />
        )}
        {tab === 'habitos' && (
          <Habits
            habits={store.data.habits}
            onAdd={store.addHabit}
            onToggle={store.toggleHabitDay}
            onDelete={store.removeHabit}
          />
        )}
        {tab === 'objetivos' && (
          <Goals
            goals={store.data.goals}
            onAdd={store.addGoal}
            onProgress={store.updateGoalProgress}
            onDelete={store.removeGoal}
          />
        )}
      </div>
    </div>
  );
}
