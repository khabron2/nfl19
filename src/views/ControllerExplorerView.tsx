import React, { useMemo, useState } from 'react';
import { CONTROLS_DATA } from '../data/controls';
import { ControlEntry, ControlGroup } from '../types/guide';
import {
  CONTROLLER_INPUT_LABELS,
  ControllerInputId,
  InteractiveController,
  matchesControllerInput,
} from '../components/InteractiveController';
import { ControlCard } from '../components/ControlCard';

const BUTTON_CHIPS: { id: ControllerInputId; label: string; colorClass?: string }[] = [
  { id: 'A', label: 'A', colorClass: 'border-[#22C55E]/50 text-[#4ADE80]' },
  { id: 'B', label: 'B', colorClass: 'border-red-500/50 text-red-400' },
  { id: 'X', label: 'X', colorClass: 'border-blue-500/50 text-blue-400' },
  { id: 'Y', label: 'Y', colorClass: 'border-yellow-500/50 text-yellow-300' },
  { id: 'LB', label: 'LB' },
  { id: 'RB', label: 'RB' },
  { id: 'LT', label: 'LT' },
  { id: 'RT', label: 'RT' },
  { id: 'LS', label: 'LS' },
  { id: 'RS', label: 'RS' },
  { id: 'L_STICK', label: 'Stick IZQ' },
  { id: 'R_STICK', label: 'Stick DER' },
  { id: 'DPAD', label: 'D-Pad' },
];

interface ControllerExplorerViewProps {
  selectedInput: ControllerInputId;
  onSelectInput: (input: ControllerInputId) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onInspectControl: (control: ControlEntry) => void;
}

export const ControllerExplorerView: React.FC<ControllerExplorerViewProps> = ({
  selectedInput,
  onSelectInput,
  favorites,
  onToggleFavorite,
  onInspectControl,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | ControlGroup>('all');

  const meta = CONTROLLER_INPUT_LABELS[selectedInput];

  const matchingControls = useMemo(() => {
    return CONTROLS_DATA.filter((c) => {
      if (!matchesControllerInput(c.buttons, selectedInput)) return false;
      if (groupFilter !== 'all' && c.group !== groupFilter) return false;
      return true;
    });
  }, [selectedInput, groupFilter]);

  return (
    <div className="space-y-6 tab-fade-in">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Explorador visual por botón</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Mando Interactivo Xbox
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Toca cualquier botón del mando o el selector inferior para ver al instante todas sus acciones en Madden NFL 19.
        </p>
      </div>

      {/* Interactive controller showcase */}
      <section className="rounded-3xl turf-pattern border border-white/[0.08] p-4 sm:p-6">
        <InteractiveController
          selectedInput={selectedInput}
          onSelectInput={onSelectInput}
        />

        {/* Quick thumb selector bar */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 justify-start sm:justify-center">
          {BUTTON_CHIPS.map((chip) => {
            const active = selectedInput === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onSelectInput(chip.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl font-mono text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#107C10] border-[#4ADE80] text-white'
                    : `bg-[#14181E] hover:bg-[#1E242D] ${chip.colorClass || 'border-white/15 text-neutral-200'}`
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active button summary & group filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-white/[0.08]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
            {meta.title}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'ataque', label: 'Ataque' },
            { id: 'defensa', label: 'Defensa' },
            { id: 'equipos_especiales', label: 'Eq. esp.' },
            { id: 'mecanicas', label: 'Mecánicas' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroupFilter(tab.id as 'all' | ControlGroup)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                groupFilter === tab.id
                  ? 'bg-white text-[#0A0C0E]'
                  : 'bg-[#191F27] text-neutral-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs font-mono tabular-nums text-neutral-400">
        {matchingControls.length} acciones asignadas a {meta.title}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {matchingControls.map((control) => (
          <ControlCard
            key={control.id}
            control={control}
            isFavorite={favorites.includes(control.id)}
            onToggleFavorite={onToggleFavorite}
            onInspectControl={onInspectControl}
            highlightButton={selectedInput === 'DPAD' ? null : selectedInput}
            showCategory
          />
        ))}
      </div>
    </div>
  );
};
