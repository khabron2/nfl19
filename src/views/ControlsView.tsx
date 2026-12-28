import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Gamepad2, Star } from 'lucide-react';
import {
  CONTROLS_DATA,
  CONTROL_SUBCATEGORIES,
  PLAY_CALL_STYLES,
  PS_TO_XBOX_MAP,
  TEMPO_OPTIONS,
} from '../data/controls';
import { ControlEntry, ControlGroup, ControlSubcategory } from '../types/guide';
import { ControlCard } from '../components/ControlCard';
import { ReceiverFieldDiagram } from '../components/ReceiverFieldDiagram';

interface ControlsViewProps {
  mode: 'all' | 'ataque' | 'defensa';
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onInspectControl: (control: ControlEntry) => void;
  onOpenController: () => void;
}

export const ControlsView: React.FC<ControlsViewProps> = ({
  mode,
  favorites,
  onToggleFavorite,
  onInspectControl,
  onOpenController,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | ControlGroup | 'favoritos'>(
    mode === 'all' ? 'all' : mode
  );
  const [subFilter, setSubFilter] = useState<ControlSubcategory | 'all'>('all');
  const [selectedReceiver, setSelectedReceiver] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [showConversion, setShowConversion] = useState(false);

  const effectiveGroup: 'all' | ControlGroup | 'favoritos' =
    mode === 'ataque' ? 'ataque' : mode === 'defensa' ? 'defensa' : groupFilter;

  const availableSubcategories = useMemo(() => {
    if (effectiveGroup === 'all' || effectiveGroup === 'favoritos') {
      return CONTROL_SUBCATEGORIES;
    }
    return CONTROL_SUBCATEGORIES.filter((s) => s.group === effectiveGroup);
  }, [effectiveGroup]);

  const passingControls = useMemo(
    () => CONTROLS_DATA.filter((c) => c.subcategory === 'pases'),
    []
  );

  const filteredControls = useMemo(() => {
    return CONTROLS_DATA.filter((c) => {
      if (effectiveGroup === 'favoritos') {
        if (!favorites.includes(c.id)) return false;
      } else if (effectiveGroup !== 'all') {
        if (c.group !== effectiveGroup) return false;
      }
      if (subFilter !== 'all' && c.subcategory !== subFilter) {
        return false;
      }
      if (selectedReceiver && c.subcategory === 'pases' && c.receiverNumber) {
        return c.receiverNumber === selectedReceiver;
      }
      return true;
    });
  }, [effectiveGroup, subFilter, favorites, selectedReceiver]);

  const groupedToRender = useMemo(() => {
    const map = new Map<ControlSubcategory, ControlEntry[]>();
    for (const c of filteredControls) {
      const list = map.get(c.subcategory) ?? [];
      list.push(c);
      map.set(c.subcategory, list);
    }
    return CONTROL_SUBCATEGORIES.filter((s) => map.has(s.id)).map((s) => ({
      meta: s,
      items: map.get(s.id)!,
    }));
  }, [filteredControls]);

  const pageTitle =
    mode === 'ataque'
      ? 'Controles de Ataque'
      : mode === 'defensa'
        ? 'Controles de Defensa'
        : 'Controles Completos';

  const pageDesc =
    mode === 'ataque'
      ? 'Previo a la jugada, pases con los 5 receptores, jugador con el balón y ataque en el aire (pp. 6–9).'
      : mode === 'defensa'
        ? 'Defensa previa, con marcaje, persecución y balón en el aire (pp. 10–11).'
        : 'Todos los controles de Madden NFL 19 convertidos íntegramente a Xbox One / Series X|S (pp. 5–12).';

  const handleGroupChange = (g: 'all' | ControlGroup | 'favoritos') => {
    setGroupFilter(g);
    setSubFilter('all');
    setSelectedReceiver(null);
  };

  return (
    <div className="space-y-6 tab-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#4ADE80]">Manual de controles · Xbox</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
            {pageTitle}
          </h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">{pageDesc}</p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowConversion((v) => !v)}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              showConversion
                ? 'bg-[#EAB308]/15 border-[#FACC15]/50 text-[#FACC15]'
                : 'bg-[#14181E] border-white/10 text-neutral-200 hover:bg-[#1C222B]'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Tabla PS → Xbox
          </button>
          <button
            type="button"
            onClick={onOpenController}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            Mando interactivo
          </button>
        </div>
      </div>

      {/* Collapsible PS -> Xbox Equivalence Reference */}
      {showConversion && (
        <section className="rounded-2xl bg-[#14181E] border border-[#FACC15]/30 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-xl font-bold text-[#FACC15] uppercase">
              Equivalencia de controles aplicados
            </h2>
            <span className="text-xs text-neutral-400">PDF → Xbox</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
            {PS_TO_XBOX_MAP.map((row) => (
              <div
                key={row.ps}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#1B212A] border border-white/[0.06] px-3 py-2"
              >
                <span className="text-neutral-400 truncate">{row.ps}</span>
                <span className="font-mono font-bold text-[#4ADE80] shrink-0">{row.xbox}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Group filter tabs (only on full Controls tab) */}
      {mode === 'all' && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'ataque', label: 'Ataque' },
            { id: 'defensa', label: 'Defensa' },
            { id: 'equipos_especiales', label: 'Equipos esp.' },
            { id: 'mecanicas', label: 'Mecánicas esp.' },
            { id: 'favoritos', label: `Favoritos (${favorites.length})`, icon: true },
          ].map((tab) => {
            const active = groupFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleGroupChange(tab.id as 'all' | ControlGroup | 'favoritos')}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#107C10] text-white'
                    : 'bg-[#14181E] text-neutral-300 border border-white/[0.08] hover:bg-[#1B212A]'
                }`}
              >
                {tab.icon && <Star className="w-3.5 h-3.5 text-[#FACC15]" fill={active ? 'currentColor' : 'none'} />}
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Subcategory segmented scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => {
            setSubFilter('all');
            setSelectedReceiver(null);
          }}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            subFilter === 'all'
              ? 'bg-white text-[#0A0C0E] font-semibold'
              : 'bg-[#191F27] text-neutral-300 hover:text-white'
          }`}
        >
          Todas las secciones
        </button>
        {availableSubcategories.map((sub) => {
          const active = subFilter === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => {
                setSubFilter(sub.id);
                if (sub.id !== 'pases') setSelectedReceiver(null);
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#0A0C0E] font-semibold'
                  : 'bg-[#191F27] text-neutral-300 hover:text-white'
              }`}
            >
              {sub.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Receiver Interactive Field Diagram (shown in Ataque / Pases) */}
      {(effectiveGroup === 'ataque' || effectiveGroup === 'all') &&
        (subFilter === 'pases' || (mode === 'ataque' && subFilter === 'all')) && (
          <ReceiverFieldDiagram
            selectedReceiver={selectedReceiver}
            onSelectReceiver={setSelectedReceiver}
            passingControls={passingControls}
          />
        )}

      {/* Grouped control cards */}
      {groupedToRender.length > 0 ? (
        <div className="space-y-8">
          {groupedToRender.map(({ meta, items }) => (
            <section key={meta.id} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-white/[0.08]">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                    {meta.title}
                  </h2>
                  <p className="text-xs text-neutral-400 mt-0.5">{meta.description}</p>
                </div>
                <div className="text-xs font-mono tabular-nums text-neutral-400 whitespace-nowrap">
                  {items.length} acciones · {meta.pageRef}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {items.map((control) => (
                  <ControlCard
                    key={control.id}
                    control={control}
                    isFavorite={favorites.includes(control.id)}
                    onToggleFavorite={onToggleFavorite}
                    onInspectControl={onInspectControl}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-8 text-center">
          <p className="text-base font-semibold text-white">No hay controles en este filtro</p>
          <p className="text-sm text-neutral-400 mt-1">
            {effectiveGroup === 'favoritos'
              ? 'Marca la estrella en cualquier control para verlo aquí.'
              : 'Prueba otra subcategoría o restablece el filtro.'}
          </p>
        </div>
      )}

      {/* Marcar Jugada & Tempo (PDF p. 5) shown in full Controls mode */}
      {mode === 'all' && effectiveGroup === 'all' && subFilter === 'all' && (
        <section className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-5 space-y-5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Marcar jugada y tempo
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Settings &gt; Visual Feedback &gt; Play Call Style (PDF p. 5)
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400">p. 5</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PLAY_CALL_STYLES.map((style) => (
              <div
                key={style.id}
                className="rounded-xl bg-[#1A2028] border border-white/[0.06] p-4"
              >
                <div className="font-display text-xl font-bold text-[#4ADE80] uppercase">
                  {style.name}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed mt-1.5">
                  {style.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white mb-3">
              Ajuste de Tempo (reloj de jugada)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {TEMPO_OPTIONS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl bg-[#1A2028] border border-white/[0.06] p-4"
                >
                  <div className="font-semibold text-sm text-[#FACC15]">{t.name}</div>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-1">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
