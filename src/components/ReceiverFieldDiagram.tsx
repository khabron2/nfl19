import React from 'react';
import { RECEIVER_SLOTS } from '../data/controls';
import { ControlEntry } from '../types/guide';
import { XboxButtonIcon } from './XboxButton';

interface ReceiverFieldDiagramProps {
  selectedReceiver: 1 | 2 | 3 | 4 | 5 | null;
  onSelectReceiver: (num: 1 | 2 | 3 | 4 | 5 | null) => void;
  passingControls: ControlEntry[];
}

export const ReceiverFieldDiagram: React.FC<ReceiverFieldDiagramProps> = ({
  selectedReceiver,
  onSelectReceiver,
  passingControls,
}) => {
  const activeSlot = RECEIVER_SLOTS.find((r) => r.number === selectedReceiver) || null;
  const activeThrows = activeSlot
    ? passingControls.filter((c) => c.receiverNumber === activeSlot.number)
    : [];

  return (
    <div className="rounded-2xl bg-[#12171D] border border-white/[0.08] overflow-hidden">
      <div className="px-4 pt-4 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">
            Mapa de los 5 receptores
          </h3>
          <p className="text-xs text-neutral-400">
            Toca un botón del campo para ver sus tipos de lanzamiento (p. 7)
          </p>
        </div>
        {selectedReceiver && (
          <button
            type="button"
            onClick={() => onSelectReceiver(null)}
            className="text-xs font-medium text-[#4ADE80] hover:text-white px-3 py-1.5 rounded-lg bg-[#107C10]/20 hover:bg-[#107C10]/40 transition-colors cursor-pointer"
          >
            Ver todos
          </button>
        )}
      </div>

      {/* Football field formation */}
      <div className="relative mx-4 mb-4 h-52 sm:h-60 rounded-xl bg-gradient-to-b from-[#0E2F16] via-[#123B1B] to-[#0D2A13] border border-[#22C55E]/25 overflow-hidden">
        {/* Yard lines */}
        {[20, 40, 60, 80].map((top) => (
          <div
            key={top}
            style={{ top: `${top}%` }}
            className="absolute left-0 right-0 h-px bg-white/15"
          />
        ))}
        {/* Line of scrimmage */}
        <div
          style={{ top: '52%' }}
          className="absolute left-0 right-0 h-[2px] bg-[#3B82F6]/80"
        />
        <span
          style={{ top: '54%' }}
          className="absolute right-2 text-[10px] font-mono text-white/60"
        >
          LOS
        </span>
        {/* Offensive line markers */}
        <div
          style={{ top: '52%', left: '50%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2"
        >
          {[1, 2, 3, 4, 5].map((ol) => (
            <span
              key={ol}
              className="w-3.5 h-3.5 rounded-sm bg-white/25 border border-white/40"
            />
          ))}
        </div>
        {/* Quarterback */}
        <div
          style={{ top: '76%', left: '50%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
        >
          <span className="w-8 h-8 rounded-full bg-[#0A0C0E] border-2 border-white/80 text-[11px] font-mono font-bold text-white flex items-center justify-center">
            QB
          </span>
        </div>

        {/* Receiver routes (subtle SVG dashed lines) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M14 44 L14 14" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
          <path d="M36 36 L44 18" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
          <path d="M64 32 L58 14" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
          <path d="M86 44 L86 14" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
          <path d="M50 72 L72 62" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
        </svg>

        {/* Interactive 5 Receiver buttons */}
        {RECEIVER_SLOTS.map((slot) => {
          const isSelected = selectedReceiver === slot.number;
          return (
            <button
              key={slot.number}
              type="button"
              onClick={() => onSelectReceiver(isSelected ? null : slot.number)}
              style={{ left: `${slot.xPercent}%`, top: `${slot.yPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer transition-transform duration-150 ${
                isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
              }`}
              aria-label={`Receptor ${slot.number} (${slot.button}): ${slot.position}`}
            >
              <span
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full font-display font-bold text-lg flex items-center justify-center border-2 shadow-lg ${slot.colorClass} ${
                  isSelected ? 'ring-4 ring-white/50' : ''
                }`}
              >
                {slot.button}
              </span>
              <span className="text-[10px] font-semibold text-white bg-black/65 px-1.5 py-0.5 rounded whitespace-nowrap">
                ({slot.number}) {slot.position}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected receiver throw types summary */}
      {activeSlot ? (
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <XboxButtonIcon code={activeSlot.button} size="sm" />
            <span className="text-sm font-semibold text-white">
              Receptor ({activeSlot.number}) · {activeSlot.position}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {activeThrows.map((t) => (
              <div
                key={t.id}
                className="rounded-xl bg-[#1A2028] border border-white/[0.08] p-3"
              >
                <div className="text-xs text-[#4ADE80] font-medium">{t.pressTypeLabel}</div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  {t.name.replace(` al receptor (${activeSlot.number})`, '')}
                </div>
                <div className="text-xs font-mono text-neutral-300 mt-1">{t.comboText}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-4 pb-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {RECEIVER_SLOTS.map((slot) => (
            <button
              key={slot.number}
              type="button"
              onClick={() => onSelectReceiver(slot.number)}
              className="flex items-center gap-2 rounded-xl bg-[#1A2028] hover:bg-[#222933] border border-white/[0.08] px-3 py-2.5 text-left transition-colors cursor-pointer"
            >
              <XboxButtonIcon code={slot.button} size="sm" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">Receptor {slot.number}</div>
                <div className="text-[11px] text-neutral-400 truncate">{slot.position}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
