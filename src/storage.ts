import type { AppData } from '@/types';

const KEY = 'im-iconic-data-v1';

export const defaultData: AppData = {
  profile: null,
  essenceAnswers: [],
  essenceResult: null,
  tasks: [],
  events: [],
  habits: [],
  goals: [],
  threads: [
    {
      id: 'general',
      title: 'Rincón General',
      messages: [
        {
          id: 'seed-1',
          author: 'Mariana',
          avatarSeed: 'mariana',
          text: '¡Hola! Soy Mariana y te doy la más cálida bienvenida a Nuestro Rincón. Aquí podrás conversar, compartir y sentirte en casa. Este espacio es de muestra local: los mensajes se guardan solo en tu navegador.',
          time: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        },
        {
          id: 'seed-2',
          author: 'Mariana',
          avatarSeed: 'mariana',
          text: 'Explora cada rincón de la plataforma con calma y disfruta el camino. ¡Me alegra mucho tenerte por aquí!',
          time: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        },
      ],
    },
  ],
  moderatedWords: ['tonta', 'feo', 'odio', 'mala'],
};

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaultData };
    const parsed = JSON.parse(raw) as Partial<AppData>;
    const threads = parsed.threads?.length ? parsed.threads : defaultData.threads;
    return {
      ...defaultData,
      ...parsed,
      threads: threads.map((t) =>
        t.id === 'general'
          ? {
              ...t,
              messages: [
                ...defaultData.threads[0].messages,
                ...t.messages.filter(
                  (m) => m.id !== 'seed-1' && m.id !== 'seed-2',
                ),
              ],
            }
          : t,
      ),
    };
  } catch {
    return { ...defaultData };
  }
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
}

export function clearData(): void {
  localStorage.removeItem(KEY);
}
