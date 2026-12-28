import React, { useMemo, useState } from 'react';
import { Clock, Search, X } from 'lucide-react';
import { CONTROLS_DATA, CONTROL_SUBCATEGORIES } from '../data/controls';
import { ControlEntry, XboxButtonCode } from '../types/guide';
import { ControlCard } from '../components/ControlCard';
import {
  ControllerInputId,
  InteractiveController,
} from '../components/InteractiveController';

const SUGGESTED_QUERIES = [
  'Cómo hacer un pase bala',
  'Cómo interceptar',
  'Cómo correr con el QB',
  'Cómo hacer una finta',
  'Cómo proteger el balón',
  'Cómo cambiar de jugador',
  'Cómo realizar un placaje',
  'Cómo hacer un touchdown',
];

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const STOP_WORDS = new Set([
  'como',
  'hacer',
  'un',
  'una',
  'el',
  'la',
  'los',
  'las',
  'de',
  'del',
  'en',
  'con',
  'para',
  'realizar',
  'se',
  'al',
  'a',
  'y',
  'o',
]);

function mapButtonsToInputs(buttons: XboxButtonCode[]): ControllerInputId[] {
  const out = new Set<ControllerInputId>();
  for (const b of buttons) {
    if (b.startsWith('DPAD_')) out.add('DPAD');
    else out.add(b as ControllerInputId);
  }
  return Array.from(out);
}

interface SearchViewProps {
  query: string;
  onChangeQuery: (q: string) => void;
  searchHistory: string[];
  onCommitSearch: (q: string) => void;
  onClearHistory: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onInspectControl: (control: ControlEntry) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  query,
  onChangeQuery,
  searchHistory,
  onCommitSearch,
  onClearHistory,
  favorites,
  onToggleFavorite,
  onInspectControl,
}) => {
  const [groupScope, setGroupScope] = useState<'all' | 'ataque' | 'defensa'>('all');
  const [focusedControl, setFocusedControl] = useState<ControlEntry | null>(null);

  const results = useMemo(() => {
    const normQuery = normalizeText(query);
    if (!normQuery) return [];

    const rawTokens = normQuery.split(/\s+/).filter(Boolean);
    const meaningful = rawTokens.filter((t) => !STOP_WORDS.has(t));
    const tokens = meaningful.length > 0 ? meaningful : rawTokens;

    return CONTROLS_DATA.map((c) => {
      if (groupScope !== 'all' && c.group !== groupScope) return { control: c, score: 0 };

      const subMeta = CONTROL_SUBCATEGORIES.find((s) => s.id === c.subcategory);
      const haystack = normalizeText(
        [
          c.name,
          c.description,
          c.comboText,
          c.pressTypeLabel,
          c.group,
          subMeta?.title || '',
          c.buttons.join(' '),
          (c.keywords || []).join(' '),
        ].join(' ')
      );

      let score = 0;
      const normName = normalizeText(c.name);
      if (normName.includes(normQuery)) score += 30;
      if (haystack.includes(meaningful.join(' ')) && meaningful.length > 1) score += 20;

      for (const token of tokens) {
        if (c.buttons.some((b) => normalizeText(b) === token)) score += 18;
        if (normName.includes(token)) score += 10;
        if ((c.keywords || []).some((k) => normalizeText(k).includes(token))) score += 12;
        if (haystack.includes(token)) score += 5;
      }

      return { control: c, score };
    })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.control);
  }, [query, groupScope]);

  const highlightedControl = focusedControl && results.some((r) => r.id === focusedControl.id)
    ? focusedControl
    : results[0] || null;

  const highlightedInputs = highlightedControl
    ? mapButtonsToInputs(highlightedControl.buttons)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onCommitSearch(query.trim());
  };

  const handlePickSuggestion = (s: string) => {
    onChangeQuery(s);
    onCommitSearch(s);
    setFocusedControl(null);
  };

  return (
    <div className="space-y-6 tab-fade-in">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Búsqueda por acción, botón o categoría</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Buscador Inteligente
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Escribe cómo juegas (ej. “pase bala”, “interceptar”, “RB”) y destacaremos los botones exactos en el mando de Xbox.
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-neutral-400 absolute left-4 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              onChangeQuery(e.target.value);
              setFocusedControl(null);
            }}
            placeholder="Ej.: Cómo hacer un pase bala, interceptar, LT..."
            className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl bg-[#14181E] border border-white/15 focus:border-[#22C55E] focus:outline-none text-white placeholder-neutral-500 text-sm sm:text-base transition-colors"
            aria-label="Buscar controles de Madden NFL 19"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                onChangeQuery('');
                setFocusedControl(null);
              }}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'Todo' },
            { id: 'ataque', label: 'Ataque' },
            { id: 'defensa', label: 'Defensa' },
          ].map((scope) => (
            <button
              key={scope.id}
              type="button"
              onClick={() => setGroupScope(scope.id as 'all' | 'ataque' | 'defensa')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                groupScope === scope.id
                  ? 'bg-[#107C10] text-white'
                  : 'bg-[#191F27] text-neutral-300 hover:text-white'
              }`}
            >
              {scope.label}
            </button>
          ))}
        </div>
      </form>

      {/* Suggestions & History when empty */}
      {!query.trim() && (
        <div className="space-y-6">
          <section className="space-y-2.5">
            <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              Consultas frecuentes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SUGGESTED_QUERIES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handlePickSuggestion(s)}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#14181E] hover:bg-[#1C222B] border border-white/[0.08] text-left text-sm text-neutral-200 hover:text-white transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </section>

          {searchHistory.length > 0 && (
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Historial de búsquedas
                </h2>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="text-xs text-neutral-400 hover:text-white cursor-pointer"
                >
                  Borrar
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {searchHistory.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => handlePickSuggestion(h)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#191F27] hover:bg-[#222A35] border border-white/10 text-xs font-medium text-neutral-200 cursor-pointer"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Results with live highlighted Xbox Controller */}
      {query.trim() && (
        <div className="space-y-5">
          {highlightedControl && (
            <section className="rounded-2xl turf-pattern border border-[#22C55E]/30 p-4 sm:p-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 space-y-2">
                  <div className="text-xs font-medium text-[#4ADE80]">
                    Botones destacados · p. {highlightedControl.pageRef}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase leading-tight">
                    {highlightedControl.name}
                  </h2>
                  <p className="text-sm font-mono text-[#FACC15]">{highlightedControl.comboText}</p>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {highlightedControl.description}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <InteractiveController
                    compact
                    highlightedInputs={highlightedInputs}
                  />
                </div>
              </div>
            </section>
          )}

          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono tabular-nums">
              {results.length} resultado{results.length === 1 ? '' : 's'} para “{query.trim()}”
            </span>
            {results.length > 0 && <span>Pulsa una tarjeta para iluminar sus botones arriba</span>}
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {results.map((control) => (
                <ControlCard
                  key={control.id}
                  control={control}
                  isFavorite={favorites.includes(control.id)}
                  onToggleFavorite={onToggleFavorite}
                  onInspectControl={(c) => {
                    setFocusedControl(c);
                    onInspectControl(c);
                  }}
                  showCategory
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-8 text-center">
              <p className="text-base font-semibold text-white">No encontramos coincidencias exactas</p>
              <p className="text-sm text-neutral-400 mt-1">
                Prueba con palabras clave como “finta”, “placaje”, “pase”, “saque”, “RT” o “Y”.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
