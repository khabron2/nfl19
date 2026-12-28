import React, { useState } from 'react';
import { Check, Copy, Star } from 'lucide-react';
import { ControlEntry, XboxButtonCode } from '../types/guide';
import { ComboSequence } from './XboxButton';
import { CONTROL_SUBCATEGORIES } from '../data/controls';

interface ControlCardProps {
  control: ControlEntry;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onInspectControl?: (control: ControlEntry) => void;
  highlightButton?: XboxButtonCode | null;
  showCategory?: boolean;
}

export const ControlCard: React.FC<ControlCardProps> = ({
  control,
  isFavorite,
  onToggleFavorite,
  onInspectControl,
  highlightButton = null,
  showCategory = false,
}) => {
  const [copied, setCopied] = useState(false);

  const subMeta = CONTROL_SUBCATEGORIES.find((s) => s.id === control.subcategory);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${control.name}: ${control.comboText} (Madden NFL 19 Xbox, p. ${control.pageRef})`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback omitted intentionally for iframe security
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(control.id);
  };

  return (
    <article
      onClick={() => onInspectControl?.(control)}
      className={`group rounded-2xl bg-[#14181E] border border-white/[0.08] p-4 transition-colors duration-150 ${
        onInspectControl ? 'cursor-pointer hover:border-[#22C55E]/40 hover:bg-[#171C23]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-400 mb-1">
            {showCategory && subMeta && (
              <>
                <span className="text-[#4ADE80] font-medium">{subMeta.title}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{control.pressTypeLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-neutral-500">p. {control.pageRef}</span>
          </div>
          <h3 className="text-[15px] font-semibold text-white leading-snug">
            {control.name}
          </h3>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            title="Copiar combinación"
            aria-label={`Copiar combinación de ${control.name}`}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#4ADE80]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={handleFavorite}
            title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            aria-label={isFavorite ? `Quitar ${control.name} de favoritos` : `Guardar ${control.name} en favoritos`}
            className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
              isFavorite
                ? 'text-[#FACC15] bg-[#EAB308]/10'
                : 'text-neutral-400 hover:text-[#FACC15] hover:bg-white/[0.06]'
            }`}
          >
            <Star className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-white/[0.06]">
        <ComboSequence
          steps={control.comboSteps}
          size="md"
          highlightButton={highlightButton}
        />
      </div>

      <p className="mt-2.5 text-[13.5px] leading-relaxed text-neutral-300">
        {control.description}
      </p>

      {copied && (
        <p className="mt-2 text-xs font-medium text-[#4ADE80]">
          Combinación copiada: {control.comboText}
        </p>
      )}
    </article>
  );
};
