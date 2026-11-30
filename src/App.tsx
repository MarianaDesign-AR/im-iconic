import { useState } from 'react';
import type { View } from '@/types';
import { useStore } from '@/store';
import { Welcome } from '@/components/Welcome';
import { Nav } from '@/components/Nav';
import { Home } from '@/components/Home';
import { Esencia } from '@/components/Esencia';
import { Organizate } from '@/components/Organizate';
import { Rincon } from '@/components/Rincon';
import { Asistente } from '@/components/Asistente';
import { Perfil } from '@/components/Perfil';
import { Config } from '@/components/Config';
import { todayISO } from '@/utils';

export default function App() {
  const store = useStore();
  const [view, setView] = useState<View>('inicio');

  if (!store.data.profile) {
    return <Welcome onEnter={store.setProfile} />;
  }

  const pendingTasks = store.data.tasks.filter(
    (t) => !t.done && (t.dueDate === todayISO() || !t.dueDate),
  ).length;

  return (
    <div className="min-h-screen">
      <Nav
        view={view}
        setView={setView}
        nickname={store.data.profile.nickname}
        avatarSeed={store.data.profile.avatarSeed}
      />
      <main>
        {view === 'inicio' && (
          <Home
            nickname={store.data.profile.nickname}
            hasResult={!!store.data.essenceResult}
            pendingTasks={pendingTasks}
            setView={setView}
          />
        )}
        {view === 'esencia' && (
          <Esencia
            savedAnswers={store.data.essenceAnswers}
            savedResult={store.data.essenceResult}
            onComplete={store.setEssenceResult}
            onReset={store.resetEssence}
          />
        )}
        {view === 'organizate' && <Organizate store={store} />}
        {view === 'rincon' && (
          <Rincon
            threads={store.data.threads}
            nickname={store.data.profile.nickname}
            avatarSeed={store.data.profile.avatarSeed}
            moderatedWords={store.data.moderatedWords}
            onSend={store.sendMessage}
            onReport={store.reportMessage}
            onHide={store.hideMessage}
            onDismiss={store.dismissReport}
          />
        )}
        {view === 'asistente' && <Asistente data={store.data} />}
        {view === 'perfil' && <Perfil store={store} setView={setView} />}
        {view === 'config' && <Config store={store} />}
      </main>
    </div>
  );
}
