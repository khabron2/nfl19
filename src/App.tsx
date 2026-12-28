import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Gamepad2,
  Home,
  Menu,
  Search,
  Shield,
  Star,
  Swords,
  X,
} from 'lucide-react';
import { AppView, ControlEntry, HistoryItem, XboxButtonCode } from './types/guide';
import { CONTROL_SUBCATEGORIES } from './data/controls';
import { HomeView } from './views/HomeView';
import { ControlsView } from './views/ControlsView';
import { ControllerExplorerView } from './views/ControllerExplorerView';
import { SearchView } from './views/SearchView';
import { SpecialMovesView } from './views/SpecialMovesView';
import {
  FranchiseView,
  GlossaryView,
  ModesView,
  MoreMenuView,
  MutView,
  NovedadesView,
} from './views/SectionsView';
import {
  ControllerInputId,
  InteractiveController,
} from './components/InteractiveController';
import { ComboSequence } from './components/XboxButton';

const STORAGE_FAV_KEY = 'madden19_xbox_favorites_v1';
const STORAGE_HIST_KEY = 'madden19_xbox_history_v1';
const STORAGE_SEARCH_KEY = 'madden19_xbox_searches_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function mapButtonsToInputs(buttons: XboxButtonCode[]): ControllerInputId[] {
  const set = new Set<ControllerInputId>();
  for (const b of buttons) {
    if (b.startsWith('DPAD_')) set.add('DPAD');
    else set.add(b as ControllerInputId);
  }
  return Array.from(set);
}

export default function App() {
  const [view, setView] = useState<AppView>('inicio');
  const [selectedInput, setSelectedInput] = useState<ControllerInputId>('A');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailControl, setDetailControl] = useState<ControlEntry | null>(null);
  const [detailCopied, setDetailCopied] = useState(false);

  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_FAV_KEY, [
      'pass-r2-bullet',
      'bc-protect-ball',
      'def-air-pick',
    ])
  );
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    readJson<HistoryItem[]>(STORAGE_HIST_KEY, [])
  );
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_SEARCH_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_HIST_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SEARCH_KEY, JSON.stringify(searchHistory));
    } catch {
      // ignore
    }
  }, [searchHistory]);

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const logHistoryControl = (control: ControlEntry) => {
    setDetailControl(control);
    setDetailCopied(false);
    setHistory((prev) => {
      const next: HistoryItem[] = [
        {
          id: `ctrl-${control.id}-${Date.now()}`,
          type: 'control',
          label: control.name,
          controlId: control.id,
          timestamp: Date.now(),
        },
        ...prev.filter((item) => item.controlId !== control.id),
      ];
      return next.slice(0, 14);
    });
  };

  const commitSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchHistory((prev) =>
      [trimmed, ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 8)
    );
    setHistory((prev) => {
      const next: HistoryItem[] = [
        {
          id: `search-${Date.now()}`,
          type: 'search',
          label: trimmed,
          query: trimmed,
          timestamp: Date.now(),
        },
        ...prev.filter((item) => item.query?.toLowerCase() !== trimmed.toLowerCase()),
      ];
      return next.slice(0, 14);
    });
  };

  const handleSelectControllerButton = (input: ControllerInputId) => {
    setSelectedInput(input);
    navigate('mando');
  };

  const handleRepeatSearch = (q: string) => {
    setSearchQuery(q);
    navigate('buscador');
  };

  const handleCopyDetail = async (control: ControlEntry) => {
    const text = `${control.name}: ${control.comboText} (Madden NFL 19 Xbox, p. ${control.pageRef})`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // clipboard blocked in some sandboxes
    }
    setDetailCopied(true);
    window.setTimeout(() => setDetailCopied(false), 1600);
  };

  const desktopNav: { view: AppView; label: string }[] = [
    { view: 'inicio', label: 'Inicio' },
    { view: 'controles', label: 'Controles' },
    { view: 'ataque', label: 'Ataque' },
    { view: 'defensa', label: 'Defensa' },
    { view: 'mando', label: 'Mando' },
  ];

  const isMoreActive = ['especiales', 'modos', 'franchise', 'mut', 'novedades', 'glosario', 'buscador', 'mas', 'mando'].includes(view);

  const mobileTabs: { id: AppView; label: string; icon: React.ElementType; active: boolean }[] = [
    { id: 'inicio', label: 'Inicio', icon: Home, active: view === 'inicio' },
    { id: 'controles', label: 'Controles', icon: Gamepad2, active: view === 'controles' },
    { id: 'ataque', label: 'Ataque', icon: Swords, active: view === 'ataque' },
    { id: 'defensa', label: 'Defensa', icon: Shield, active: view === 'defensa' },
    { id: 'mas', label: 'Más', icon: Menu, active: isMoreActive },
  ];

  const detailSub = detailControl
    ? CONTROL_SUBCATEGORIES.find((s) => s.id === detailControl.subcategory)
    : null;

  return (
    <div className="min-h-screen bg-[#0A0C0E] text-[#F1F5F9] flex flex-col">
      {/* Compact Sticky Top Bar (1-row, 3-zone contract) */}
      <header className="sticky top-0 z-30 h-14 bg-[#0A0C0E]/92 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('inicio')}
            className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white uppercase whitespace-nowrap shrink-0 hover:text-[#4ADE80] transition-colors cursor-pointer"
          >
            Madden NFL 19
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {desktopNav.map((item) => {
              const active = view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate(item.view)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-white border-[#22C55E]'
                      : 'text-neutral-400 border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigate('mas')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                ['especiales', 'modos', 'franchise', 'mut', 'novedades', 'glosario', 'mas'].includes(view)
                  ? 'text-white border-[#22C55E]'
                  : 'text-neutral-400 border-transparent hover:text-white'
              }`}
            >
              Más
            </button>
          </nav>

          <button
            type="button"
            onClick={() => navigate('buscador')}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Buscar</span>
          </button>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-12">
        {view === 'inicio' && (
          <HomeView
            onNavigate={navigate}
            onSelectControllerButton={handleSelectControllerButton}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            history={history}
            onInspectControl={logHistoryControl}
            onRepeatSearch={handleRepeatSearch}
          />
        )}

        {view === 'controles' && (
          <ControlsView
            key="controls-all"
            mode="all"
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onInspectControl={logHistoryControl}
            onOpenController={() => navigate('mando')}
          />
        )}

        {view === 'ataque' && (
          <ControlsView
            key="controls-ataque"
            mode="ataque"
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onInspectControl={logHistoryControl}
            onOpenController={() => navigate('mando')}
          />
        )}

        {view === 'defensa' && (
          <ControlsView
            key="controls-defensa"
            mode="defensa"
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onInspectControl={logHistoryControl}
            onOpenController={() => navigate('mando')}
          />
        )}

        {view === 'mando' && (
          <ControllerExplorerView
            selectedInput={selectedInput}
            onSelectInput={setSelectedInput}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onInspectControl={logHistoryControl}
          />
        )}

        {view === 'buscador' && (
          <SearchView
            query={searchQuery}
            onChangeQuery={setSearchQuery}
            searchHistory={searchHistory}
            onCommitSearch={commitSearch}
            onClearHistory={() => setSearchHistory([])}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onInspectControl={logHistoryControl}
          />
        )}

        {view === 'especiales' && (
          <SpecialMovesView
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onOpenController={() => navigate('mando')}
          />
        )}

        {view === 'modos' && <ModesView onNavigate={navigate} />}
        {view === 'franchise' && <FranchiseView />}
        {view === 'mut' && <MutView />}
        {view === 'novedades' && <NovedadesView onNavigate={navigate} />}
        {view === 'glosario' && <GlossaryView />}
        {view === 'mas' && <MoreMenuView onNavigate={navigate} />}
      </main>

      {/* Subtle Desktop Footer */}
      <footer className="hidden lg:block border-t border-white/[0.06] py-5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 text-xs text-neutral-500">
          <span>MADDEN NFL 19 – XBOX GUIDE · Basado en el manual oficial en español (pp. 1–31)</span>
          <button
            type="button"
            onClick={() => navigate('inicio')}
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            Volver al inicio
          </button>
        </div>
      </footer>

      {/* Fixed Mobile Bottom Tab Bar (5 tabs) */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D1014]/95 backdrop-blur-md border-t border-white/[0.08] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigate(tab.id)}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  tab.active ? 'text-[#4ADE80]' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={tab.active ? 2.4 : 1.9} />
                <span className="text-[11px] font-medium leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Control Detail Bottom Sheet / Modal */}
      {detailControl && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setDetailControl(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-control-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#14181E] border border-white/15 p-5 sm:p-6 space-y-5"
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-neutral-400">
                  {detailSub && <span className="text-[#4ADE80] font-medium">{detailSub.title}</span>}
                  <span aria-hidden="true">·</span>
                  <span>{detailControl.pressTypeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">p. {detailControl.pageRef}</span>
                </div>
                <h2
                  id="detail-control-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white uppercase mt-1 leading-tight"
                >
                  {detailControl.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailControl(null)}
                aria-label="Cerrar detalle"
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-neutral-300 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#0D1116] border border-white/[0.08] p-4 space-y-2">
              <div className="text-xs text-neutral-400">Combinación en Xbox</div>
              <ComboSequence steps={detailControl.comboSteps} size="md" />
              <p className="text-xs font-mono text-[#FACC15] pt-1">{detailControl.comboText}</p>
            </div>

            <p className="text-sm text-neutral-200 leading-relaxed">
              {detailControl.description}
            </p>

            <div className="rounded-2xl bg-[#0D1116] border border-white/[0.08] p-3">
              <InteractiveController
                compact
                highlightedInputs={mapButtonsToInputs(detailControl.buttons)}
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleCopyDetail(detailControl)}
                className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {detailCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {detailCopied ? 'Combinación copiada' : 'Copiar combinación'}
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(detailControl.id)}
                className={`min-h-[46px] px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  favorites.includes(detailControl.id)
                    ? 'bg-[#EAB308]/15 border-[#FACC15]/50 text-[#FACC15]'
                    : 'bg-[#1B212A] border-white/15 text-white hover:bg-[#242C38]'
                }`}
              >
                <Star
                  className="w-4 h-4"
                  fill={favorites.includes(detailControl.id) ? 'currentColor' : 'none'}
                />
                {favorites.includes(detailControl.id) ? 'Favorito' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
