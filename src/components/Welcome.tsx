import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/Logo';

interface WelcomeProps {
  onEnter: (nickname: string) => void;
}

export function Welcome({ onEnter }: WelcomeProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Cuéntanos un nombre con al menos dos letras.');
      return;
    }
    if (trimmed.length > 24) {
      setError('Mantengamos el nombre cortito, máximo 24 letras.');
      return;
    }
    setError('');
    onEnter(trimmed);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blush-200/50 blur-3xl animate-floaty" />
      <div
        className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-lilac-200/40 blur-3xl animate-floaty"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="relative card w-full max-w-md p-8 sm:p-10 text-center animate-fadeUp">
        <Logo size="xl" className="mb-8" />

        <div className="inline-flex items-center gap-2 chip bg-blush-100 text-blush-600 mb-6">
          <Sparkles size={14} />
          Espacio personal de estilo y organización
        </div>

        <h1 className="font-display text-2xl sm:text-3xl text-mauve-700 mb-2">
          ¡Hola! ¡Bienvenid@ a I'M ICONIC!
        </h1>
        <p className="text-mauve-500 mb-7">
          ¿Cómo te gustaría que te llamáramos?
        </p>

        <form onSubmit={submit} className="space-y-4 text-left">
          <div>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Escribe tu nombre o apodo"
              className="input-field text-center"
              maxLength={24}
            />
            {error && (
              <p className="text-rose-500 text-sm mt-2 text-center animate-fadeUp">{error}</p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full">
            Entrar a I'M ICONIC
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-xs text-mauve-300 mt-6 leading-relaxed">
          No guardamos correos ni contraseñas. Tu nombre se guarda solo en este navegador.
        </p>
      </div>
    </div>
  );
}
