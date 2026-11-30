import type { ReactNode } from 'react';

interface EmptyProps {
  icon: ReactNode;
  title: string;
  message: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, message, action }: EmptyProps) {
  return (
    <div className="card p-10 text-center flex flex-col items-center gap-3 animate-fadeUp">
      <div className="h-16 w-16 rounded-full bg-blush-100 flex items-center justify-center text-blush-400">
        {icon}
      </div>
      <h3 className="font-display text-2xl text-mauve-700">{title}</h3>
      <p className="text-mauve-500 max-w-sm">{message}</p>
      {action}
    </div>
  );
}
