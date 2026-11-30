import { useCallback, useEffect, useState } from 'react';
import type {
  AppData,
  Task,
  CalendarEvent,
  Habit,
  Goal,
  ChatMessage,
  EssenceAnswer,
  EssenceResult,
  UserProfile,
} from '@/types';
import { loadData, saveData, clearData as clearStorage } from '@/storage';

const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function useStore() {
  const [data, setData] = useState<AppData>(() => loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const setProfile = useCallback((nickname: string) => {
    setData((d) => ({
      ...d,
      profile: d.profile
        ? { ...d.profile, nickname }
        : {
            nickname,
            createdAt: new Date().toISOString(),
            avatarSeed: nickname.toLowerCase().replace(/\s+/g, '-'),
          },
    }));
  }, []);

  const updateAvatar = useCallback((avatarSeed: string) => {
    setData((d) => (d.profile ? { ...d, profile: { ...d.profile, avatarSeed } } : d));
  }, []);

  const setEssenceResult = useCallback(
    (answers: EssenceAnswer[], result: EssenceResult) => {
      setData((d) => ({ ...d, essenceAnswers: answers, essenceResult: result }));
    },
    [],
  );

  const resetEssence = useCallback(() => {
    setData((d) => ({ ...d, essenceAnswers: [], essenceResult: null }));
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'done'>) => {
    setData((d) => ({
      ...d,
      tasks: [
        { ...task, id: uid(), createdAt: new Date().toISOString(), done: false },
        ...d.tasks,
      ],
    }));
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const removeTask = useCallback((id: string) => {
    setData((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }));
  }, []);

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>) => {
    setData((d) => ({ ...d, events: [...d.events, { ...event, id: uid() }] }));
  }, []);

  const updateEvent = useCallback((id: string, patch: Partial<CalendarEvent>) => {
    setData((d) => ({
      ...d,
      events: d.events.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  }, []);

  const removeEvent = useCallback((id: string) => {
    setData((d) => ({ ...d, events: d.events.filter((e) => e.id !== id) }));
  }, []);

  const addHabit = useCallback((habit: Omit<Habit, 'id' | 'createdAt' | 'history'>) => {
    setData((d) => ({
      ...d,
      habits: [
        ...d.habits,
        { ...habit, id: uid(), history: [], createdAt: new Date().toISOString() },
      ],
    }));
  }, []);

  const toggleHabitDay = useCallback((id: string, day: string) => {
    setData((d) => ({
      ...d,
      habits: d.habits.map((h) =>
        h.id === id
          ? {
              ...h,
              history: h.history.includes(day)
                ? h.history.filter((x) => x !== day)
                : [...h.history, day],
            }
          : h,
      ),
    }));
  }, []);

  const removeHabit = useCallback((id: string) => {
    setData((d) => ({ ...d, habits: d.habits.filter((h) => h.id !== id) }));
  }, []);

  const addGoal = useCallback((goal: Omit<Goal, 'id' | 'createdAt' | 'current'>) => {
    setData((d) => ({
      ...d,
      goals: [
        ...d.goals,
        { ...goal, id: uid(), current: 0, createdAt: new Date().toISOString() },
      ],
    }));
  }, []);

  const updateGoalProgress = useCallback((id: string, delta: number) => {
    setData((d) => ({
      ...d,
      goals: d.goals.map((g) =>
        g.id === id
          ? { ...g, current: Math.max(0, Math.min(g.target, g.current + delta)) }
          : g,
      ),
    }));
  }, []);

  const removeGoal = useCallback((id: string) => {
    setData((d) => ({ ...d, goals: d.goals.filter((g) => g.id !== id) }));
  }, []);

  const sendMessage = useCallback((threadId: string, text: string) => {
    setData((d) => ({
      ...d,
      threads: d.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: uid(),
                  author: d.profile?.nickname ?? 'Tú',
                  avatarSeed: d.profile?.avatarSeed ?? 'me',
                  text,
                  time: new Date().toISOString(),
                },
              ],
            }
          : t,
      ),
    }));
  }, []);

  const reportMessage = useCallback((threadId: string, messageId: string) => {
    setData((d) => ({
      ...d,
      threads: d.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === messageId ? { ...m, reported: true } : m,
              ),
            }
          : t,
      ),
    }));
  }, []);

  const hideMessage = useCallback((threadId: string, messageId: string) => {
    setData((d) => ({
      ...d,
      threads: d.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === messageId ? { ...m, hidden: true, reported: false } : m,
              ),
            }
          : t,
      ),
    }));
  }, []);

  const dismissReport = useCallback((threadId: string, messageId: string) => {
    setData((d) => ({
      ...d,
      threads: d.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === messageId ? { ...m, reported: false } : m,
              ),
            }
          : t,
      ),
    }));
  }, []);

  const setModeratedWords = useCallback((words: string[]) => {
    setData((d) => ({ ...d, moderatedWords: words }));
  }, []);

  const clearEverything = useCallback(() => {
    clearStorage();
    setData(loadData());
  }, []);

  const logout = useCallback(() => {
    setData((d) => ({ ...d, profile: null }));
  }, []);

  const patchProfile = useCallback((patch: Partial<UserProfile>) => {
    setData((d) => (d.profile ? { ...d, profile: { ...d.profile, ...patch } } : d));
  }, []);

  return {
    data,
    setProfile,
    updateAvatar,
    patchProfile,
    setEssenceResult,
    resetEssence,
    addTask,
    updateTask,
    removeTask,
    addEvent,
    updateEvent,
    removeEvent,
    addHabit,
    toggleHabitDay,
    removeHabit,
    addGoal,
    updateGoalProgress,
    removeGoal,
    sendMessage,
    reportMessage,
    hideMessage,
    dismissReport,
    setModeratedWords,
    clearEverything,
    logout,
  };
}

export type Store = ReturnType<typeof useStore>;
