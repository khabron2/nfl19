import React from 'react';
import {
  ChevronRight,
  Clock,
  Gamepad2,
  Search,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Zap,
  Building2,
  BookOpen,
} from 'lucide-react';
import { AppView, ControlEntry, HistoryItem } from '../types/guide';
import { CONTROLS_DATA } from '../data/controls';
import {
  ControllerInputId,
  InteractiveController,
} from '../components/InteractiveController';
import { ControlCard } from '../components/ControlCard';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onSelectControllerButton: (input: ControllerInputId) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  history: HistoryItem[];
  onInspectControl: (control: ControlEntry) => void;
  onRepeatSearch: (query: string) => void;
}

const SHORTCUTS: {
  view: AppView;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accent?: boolean;
}[] = [
  { view: 'controles', title: 'Controles', subtitle: 'Guía completa pp. 5–12', icon: Gamepad2, accent: true },
  { view: 'ataque', title: 'Ataque', subtitle: 'Previo, pases y balón', icon: Swords },
  { view: 'defensa', title: 'Defensa', subtitle: 'Marcaje, aire y placajes', icon: Shield },
  { view: 'especiales', title: 'Mov. Especiales', subtitle: 'Quiebro, duda y fintas', icon: Zap },
  { view: 'modos', title: 'Modos de Juego', subtitle: 'Longshot, Live y H2H', icon: Trophy },
  { view: 'franchise', title: 'Franchise', subtitle: 'Coach, Owner y Draft', icon: Building2 },
  { view: 'novedades', title: 'Novedades', subtitle: 'Real Player Motion', icon: Sparkles },
  { view: 'buscador', title: 'Buscador', subtitle: 'Consulta rápida Xbox', icon: Search },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectControllerButton,
  favorites,
  onToggleFavorite,
  history,
  onInspectControl,
  onRepeatSearch,
}) => {
  const favoriteControls = CONTROLS_DATA.filter((c) => favorites.includes(c.id));
  const recentItems = history.slice(0, 6);

  return (
    <div className="space-y-8 tab-fade-in">
      {/* Hero Banner: American Football Field + Interactive Xbox Controller */}
      <section className="rounded-3xl turf-pattern border border-white/[0.08] overflow-hidden p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-medium text-[#4ADE80] tracking-wide">
              Manual Xbox One · Xbox Series X|S · 100% en español
            </div>
            <div>
              <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-white leading-[0.95] uppercase">
                Madden NFL 19
              </h1>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#FACC15] tracking-wide mt-1 uppercase">
                Xbox Ultimate Guide
              </p>
              <p className="text-sm sm:text-base text-neutral-300 mt-3 max-w-xl leading-relaxed">
                La guía completa de controles, jugadas y modos de juego. Todos los comandos del
                manual original adaptados fielmente al mando de Xbox.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('mando')}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                Abrir mando interactivo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('buscador')}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#1B212A] hover:bg-[#242C38] border border-white/15 text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#4ADE80]" />
                Buscar jugada o botón
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400 pt-1">
              <span className="font-mono tabular-nums text-neutral-200">
                {CONTROLS_DATA.length} controles documentados
              </span>
              <span aria-hidden="true">·</span>
              <span>5 receptores mapeados</span>
              <span aria-hidden="true">·</span>
              <span>Franchise y MUT</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#0D1116]/75 border border-white/[0.08] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-neutral-300">
                  Toca cualquier botón del mando para consultar sus acciones
                </span>
                <span className="text-xs font-mono text-[#4ADE80] whitespace-nowrap">Xbox</span>
              </div>
              <InteractiveController
                compact
                onSelectInput={(input) => onSelectControllerButton(input)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              Accesos directos
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400">
              Consulta instantánea pensada para usar con una sola mano durante el partido
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mut')}
            className="text-xs font-semibold text-[#4ADE80] hover:text-white flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver MUT
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`group rounded-2xl p-4 text-left border transition-colors duration-150 min-h-[104px] flex flex-col justify-between cursor-pointer ${
                  item.accent
                    ? 'bg-[#107C10]/15 border-[#22C55E]/40 hover:bg-[#107C10]/25'
                    : 'bg-[#14181E] border-white/[0.08] hover:border-[#22C55E]/40 hover:bg-[#181E26]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className={`w-5 h-5 ${item.accent ? 'text-[#4ADE80]' : 'text-neutral-300 group-hover:text-[#4ADE80]'}`}
                  />
                  <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                </div>
                <div className="mt-3">
                  <div className="font-display text-xl font-bold text-white uppercase leading-none">
                    {item.title}
                  </div>
                  <div className="text-xs text-neutral-400 mt-1 truncate">{item.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Favorites & Recent Queries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide flex items-center gap-2">
              <Star className="w-5 h-5 text-[#FACC15]" fill="currentColor" />
              Favoritos
            </h2>
            <span className="text-xs font-mono tabular-nums text-neutral-400">
              {favoriteControls.length} guardados
            </span>
          </div>

          {favoriteControls.length > 0 ? (
            <div className="space-y-3">
              {favoriteControls.slice(0, 4).map((control) => (
                <ControlCard
                  key={control.id}
                  control={control}
                  isFavorite
                  onToggleFavorite={onToggleFavorite}
                  onInspectControl={onInspectControl}
                  showCategory
                />
              ))}
              {favoriteControls.length > 4 && (
                <button
                  type="button"
                  onClick={() => onNavigate('controles')}
                  className="text-sm font-medium text-[#4ADE80] hover:text-white cursor-pointer"
                >
                  Ver todos los favoritos en Controles ({favoriteControls.length})
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-6 text-center space-y-2">
              <Star className="w-6 h-6 text-neutral-500 mx-auto" />
              <p className="text-sm font-semibold text-white">Aún no tienes controles favoritos</p>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Pulsa la estrella en cualquier jugada o combinación para tenerla siempre a mano durante tus partidos.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('controles')}
                className="mt-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#1F2630] hover:bg-[#27303C] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Explorar controles
              </button>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#4ADE80]" />
              Últimas consultas
            </h2>
            <span className="text-xs font-mono tabular-nums text-neutral-400">
              {recentItems.length} recientes
            </span>
          </div>

          {recentItems.length > 0 ? (
            <div className="rounded-2xl bg-[#14181E] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden">
              {recentItems.map((item) => {
                const matchedControl = item.controlId
                  ? CONTROLS_DATA.find((c) => c.id === item.controlId)
                  : null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (matchedControl) {
                        onInspectControl(matchedControl);
                      } else if (item.query) {
                        onRepeatSearch(item.query);
                      }
                    }}
                    className="w-full min-h-[54px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">{item.label}</div>
                      <div className="text-xs text-neutral-400">
                        {item.type === 'search' ? 'Búsqueda' : matchedControl?.comboText || 'Control'}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-6 text-center space-y-2">
              <Clock className="w-6 h-6 text-neutral-500 mx-auto" />
              <p className="text-sm font-semibold text-white">Sin consultas recientes</p>
              <p className="text-xs text-neutral-400">
                Aquí aparecerán los últimos botones, movimientos y búsquedas que realices.
              </p>
            </div>
          )}

          {/* Extra reference cards */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('mut')}
              className="rounded-2xl bg-[#14181E] border border-white/[0.08] hover:border-[#22C55E]/40 p-4 text-left transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-[#FACC15] mb-2" />
              <div className="text-sm font-semibold text-white">Ultimate Team</div>
              <div className="text-xs text-neutral-400">MUT pp. 22–28</div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('glosario')}
              className="rounded-2xl bg-[#14181E] border border-white/[0.08] hover:border-[#22C55E]/40 p-4 text-left transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#4ADE80] mb-2" />
              <div className="text-sm font-semibold text-white">Glosario EN–ES</div>
              <div className="text-xs text-neutral-400">Términos de Madden</div>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
