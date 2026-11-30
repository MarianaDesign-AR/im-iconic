export const CAT_LABELS: Record<string, string> = {
  moda: 'Moda',
  belleza: 'Belleza',
  hogar: 'Hogar',
  salud: 'Salud y Bienestar',
  trabajo: 'Trabajo',
  social: 'Social',
  otros: 'Otros',
};

export const EVENT_COLORS = [
  { name: 'rosa', value: '#ff85b3' },
  { name: 'lila', value: '#bf97ff' },
  { name: 'malva', value: '#af6dba' },
  { name: 'mentol', value: '#7fc8a9' },
  { name: 'dorado', value: '#e3b778' },
  { name: 'azul', value: '#7eb0d5' },
];

export const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
export const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export function todayISO(): string {
  return ymd(new Date());
}

export function ymd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateLong(iso: string): string {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return d.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
}

export function relativeDay(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + 'T00:00:00' : iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  const diff = Math.round((target.getTime() - today.getTime()) / 86400000);
  if (diff === 0) return 'Hoy';
  if (diff === 1) return 'Mañana';
  if (diff === -1) return 'Ayer';
  if (diff > 1 && diff <= 7) return `En ${diff} días`;
  if (diff < -1 && diff >= -7) return `Hace ${Math.abs(diff)} días`;
  return formatDateLong(iso.slice(0, 10));
}

export function daysUntil(iso?: string): number | null {
  if (!iso) return null;
  const target = new Date(iso.length === 10 ? iso + 'T00:00:00' : iso);
  target.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}
