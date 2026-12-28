import React from 'react';
import { Gamepad2, Star } from 'lucide-react';
import { SPECIAL_MOVES } from '../data/guideContent';
import { ComboSequence } from '../components/XboxButton';

interface SpecialMovesViewProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenController: () => void;
}

export const SpecialMovesView: React.FC<SpecialMovesViewProps> = ({
  favorites,
  onToggleFavorite,
  onOpenController,
}) => {
  return (
    <div className="space-y-6 tab-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#4ADE80]">Real Player Motion · pp. 3, 8–9, 13</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
            Movimientos Especiales
          </h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Las maniobras clave para romper placajes, acelerar por el hueco y desequilibrar defensas en Xbox.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenController}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Gamepad2 className="w-3.5 h-3.5" />
          Ver en mando
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SPECIAL_MOVES.map((move) => {
          const isFav = move.relatedControlId ? favorites.includes(move.relatedControlId) : false;
          return (
            <article
              key={move.id}
              className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <span className="text-[#FACC15] font-medium">{move.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{move.pageRef}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase mt-0.5 leading-none">
                      {move.title}
                    </h2>
                  </div>
                  {move.relatedControlId && (
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(move.relatedControlId!)}
                      aria-label={isFav ? `Quitar ${move.title} de favoritos` : `Guardar ${move.title} en favoritos`}
                      className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                        isFav
                          ? 'text-[#FACC15] bg-[#EAB308]/10'
                          : 'text-neutral-400 hover:text-[#FACC15] hover:bg-white/[0.06]'
                      }`}
                    >
                      <Star className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  )}
                </div>

                <div className="rounded-xl bg-[#0F1318] border border-white/[0.06] px-3.5 py-3 flex flex-col gap-1.5">
                  <span className="text-[11px] font-medium text-neutral-400">
                    Cómo ejecutar · {move.pressTypeLabel}
                  </span>
                  <ComboSequence steps={move.comboSteps} size="md" />
                </div>

                <p className="text-sm text-neutral-200 leading-relaxed">{move.description}</p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] text-xs text-neutral-400 leading-relaxed">
                <span className="font-semibold text-[#4ADE80]">Consejo del manual: </span>
                {move.tip}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
