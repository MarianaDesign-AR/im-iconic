import { useState } from 'react';
import { Trash2, Info, Save, LogOut } from 'lucide-react';
import type { Store } from '@/store';
import { ConfirmDialog } from '@/components/ConfirmDialog';

interface ConfigProps {
  store: Store;
}

export function Config({ store }: ConfigProps) {
  const [words, setWords] = useState(store.data.moderatedWords.join(', '));
  const [confirming, setConfirming] = useState(false);
  const [confirmingLogout, setConfirmingLogout] = useState(false);

  const saveWords = () => {
    const list = words
      .split(',')
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);
    store.setModeratedWords(list);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6 animate-fadeUp">
        <h1 className="section-title">Configuración</h1>
        <p className="text-mauve-500 mt-2 text-sm">Personaliza tu experiencia</p>
      </div>

      <div className="card p-6 mb-5 animate-fadeUp">
        <h3 className="font-display text-xl text-mauve-700 mb-2">Palabras moderadas</h3>
        <p className="text-xs text-mauve-400 mb-3">
          Palabras que se bloquearán en Nuestro Rincón. Sepáralas con comas.
        </p>
        <textarea
          value={words}
          onChange={(e) => setWords(e.target.value)}
          rows={3}
          className="input-field resize-none"
          placeholder="tonta, feo, odio..."
        />
        <button onClick={saveWords} className="btn-primary mt-3">
          <Save size={16} /> Guardar palabras
        </button>
      </div>

      <div className="card p-6 mb-5 animate-fadeUp">
        <div className="flex items-start gap-3">
          <Info size={18} className="text-mauve-400 mt-0.5 shrink-0" />
          <div className="text-sm text-mauve-500 space-y-2">
            <p>
              Toda tu información se guarda localmente en este navegador usando
              almacenamiento del navegador. No se envía a ningún servidor.
            </p>
            <p>
              Los datos no se sincronizan entre dispositivos y pueden borrarse si limpias
              los datos del navegador. No hay privacidad garantizada entre personas que
              usen el mismo navegador.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-6 mb-5 border-blush-100 animate-fadeUp">
        <h3 className="font-display text-xl text-mauve-700 mb-2">Cerrar sesión</h3>
        <p className="text-xs text-mauve-400 mb-4">
          Sal de tu sesión y regresa a la pantalla de bienvenida. Tu información no se
          borra: podrás volver a entrar con tu nombre cuando quieras.
        </p>
        <button onClick={() => setConfirmingLogout(true)} className="btn-ghost !border !border-mauve-200">
          <LogOut size={16} /> Cerrar sesión
        </button>
      </div>

      <div className="card p-6 border-rose-100 animate-fadeUp">
        <h3 className="font-display text-xl text-rose-500 mb-2">Zona de cuidado</h3>
        <p className="text-xs text-mauve-400 mb-4">
          Borra absolutamente todo: tu nombre, esencia, tareas, eventos, hábitos, objetivos y chat.
          Esta acción no se puede deshacer.
        </p>
        <button onClick={() => setConfirming(true)} className="btn-primary !from-rose-400 !to-rose-500">
          <Trash2 size={16} /> Borrar toda mi información
        </button>
      </div>

      <ConfirmDialog
        open={confirming}
        title="¿Borrar todo?"
        message="Se eliminará toda tu información de este navegador. No podrás recuperarla."
        confirmLabel="Sí, borrar todo"
        danger
        onConfirm={() => {
          store.clearEverything();
          setConfirming(false);
        }}
        onCancel={() => setConfirming(false)}
      />

      <ConfirmDialog
        open={confirmingLogout}
        title="¿Cerrar sesión?"
        message="Volverás a la pantalla de bienvenida. Tus datos se quedan guardados en este navegador."
        confirmLabel="Sí, cerrar sesión"
        onConfirm={() => {
          store.logout();
          setConfirmingLogout(false);
        }}
        onCancel={() => setConfirmingLogout(false)}
      />
    </div>
  );
}
