import React from 'react';
import { useGameStore, useSettingsStore, type TableLayout } from '../store';
import { useT, type TKey } from '../i18n';

interface SettingsModalProps {
  onClose: () => void;
}

/** A row of mutually exclusive buttons, in the same amber style as the menu. */
function Choice<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: V;
  options: ReadonlyArray<readonly [V, string, string]>; // value, icon, label
  onChange: (v: V) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold">
        {label}
      </span>
      <div
        className={`grid gap-2 ${options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}
        role="group"
        aria-label={label}
      >
        {options.map(([optionValue, icon, text]) => (
          <button
            key={optionValue}
            onClick={() => onChange(optionValue)}
            aria-pressed={value === optionValue}
            className={`py-2 px-1 rounded-lg border text-sm font-semibold transition flex items-center justify-center gap-1.5 ${
              value === optionValue
                ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                : 'border-stone-700 bg-stone-800/70 text-stone-400 hover:text-stone-200'
            }`}
          >
            {icon && <span aria-hidden="true">{icon}</span>}
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

const LAYOUT_HINT: Record<TableLayout, TKey> = {
  auto: 'settings.layout.auto.hint',
  facing: 'settings.layout.facing.hint',
  side: 'settings.layout.side.hint',
};

/**
 * Game settings opened from the main menu: how dice are rolled and how two
 * players share a device. (Language and computer difficulty stay on the menu
 * itself — they are the things you reach for before starting a game.)
 */
export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const t = useT();
  const diceSource = useGameStore((s) => s.diceSource);
  const setDiceSource = useGameStore((s) => s.setDiceSource);
  const tableLayout = useSettingsStore((s) => s.tableLayout);
  const setTableLayout = useSettingsStore((s) => s.setTableLayout);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label={t('settings.title')}
        className="flex flex-col max-w-md w-full max-h-[85vh] bg-stone-900 border-2 border-stone-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/50">
          <h2 className="text-xl font-bold text-amber-400 uppercase tracking-wider">
            ⚙ {t('settings.title')}
          </h2>
          <button
            onClick={onClose}
            aria-label={t('settings.done')}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <section className="flex flex-col gap-1.5">
            <Choice
              label={t('menu.dice')}
              value={diceSource}
              onChange={setDiceSource}
              options={[
                ['app', '🎲', t('menu.dice.app')],
                ['physical', '✋', t('menu.dice.physical')],
              ]}
            />
            <p className="text-xs text-stone-500 leading-snug">
              {t(diceSource === 'physical' ? 'menu.dice.physical.hint' : 'menu.dice.app.hint')}
            </p>
          </section>

          <section className="flex flex-col gap-1.5">
            <Choice
              label={t('settings.layout')}
              value={tableLayout}
              onChange={setTableLayout}
              options={[
                ['auto', '', t('settings.layout.auto')],
                ['facing', '', t('settings.layout.facing')],
                ['side', '', t('settings.layout.side')],
              ]}
            />
            <p className="text-xs text-stone-500 leading-snug">{t(LAYOUT_HINT[tableLayout])}</p>
          </section>
        </div>

        <div className="px-6 py-4 border-t border-stone-800 bg-stone-950/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl transition"
          >
            {t('settings.done')}
          </button>
        </div>
      </div>
    </div>
  );
};
