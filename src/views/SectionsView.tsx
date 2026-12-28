import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Building2,
  ChevronRight,
  Gamepad2,
  HelpCircle,
  Home,
  Search,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  FRANCHISE_SECTIONS,
  GAME_MODES,
  GLOSSARY_ENTRIES,
  HUD_ELEMENTS,
  MAIN_MENU_PANELS,
  MUT_SECTIONS,
  NOVEDADES_DATA,
  SOCIAL_AND_HELP,
} from '../data/guideContent';
import { AppView, GlossaryEntry, GuideSectionCard } from '../types/guide';

const SectionCardGrid: React.FC<{
  items: GuideSectionCard[];
  onNavigate?: (view: AppView) => void;
}> = ({ items, onNavigate }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {items.map((item) => {
      const target = (item as GuideSectionCard & { targetView?: AppView }).targetView;
      return (
        <article
          key={item.id}
          className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-400">
              {item.tag && <span className="text-[#4ADE80] font-medium">{item.tag}</span>}
              {item.tag && item.subtitle && <span aria-hidden="true">·</span>}
              {item.subtitle && <span>{item.subtitle}</span>}
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-neutral-500">{item.pageRef}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide leading-tight">
              {item.title}
            </h2>
            <p className="text-sm text-neutral-200 leading-relaxed">{item.summary}</p>
            {item.details.length > 0 && (
              <ul className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                {item.details.map((d, i) => (
                  <li key={i} className="text-[13.5px] text-neutral-300 leading-relaxed flex gap-2">
                    <span className="text-[#22C55E] shrink-0 font-bold">·</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {target && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(target)}
              className="self-start min-h-[40px] px-4 py-2 rounded-xl bg-[#107C10]/20 hover:bg-[#107C10]/35 border border-[#22C55E]/40 text-xs font-semibold text-[#4ADE80] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Abrir guía completa
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </article>
      );
    })}
  </div>
);

export const ModesView: React.FC<{ onNavigate: (view: AppView) => void }> = ({ onNavigate }) => (
  <div className="space-y-8 tab-fade-in">
    <div>
      <div className="text-xs font-medium text-[#4ADE80]">Menú principal y experiencia · pp. 14–15, 22, 28–31</div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
        Modos de Juego
      </h1>
      <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
        Todos los modos principales documentados en el manual oficial de Madden NFL 19.
      </p>
    </div>

    <SectionCardGrid items={GAME_MODES} onNavigate={onNavigate} />

    {/* Menú Principal */}
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
        Menú principal (p. 15)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {MAIN_MENU_PANELS.map((panel) => (
          <div key={panel.title} className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-4">
            <h3 className="text-sm font-semibold text-white">{panel.title}</h3>
            <p className="text-xs text-neutral-300 leading-relaxed mt-1.5">{panel.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Pantalla de juego (12 elementos HUD, p. 14) */}
    <section className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-5 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
            Cómo jugar: Pantalla de juego
          </h2>
          <p className="text-xs text-neutral-400">
            Los 12 indicadores del marcador y del campo durante el partido
          </p>
        </div>
        <span className="text-xs font-mono text-neutral-400">p. 14</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {HUD_ELEMENTS.map((el) => (
          <div
            key={el.num}
            className="flex items-center gap-2.5 rounded-xl bg-[#1A2028] border border-white/[0.06] px-3 py-2.5"
          >
            <span className="w-6 h-6 rounded-full bg-[#107C10]/25 text-[#4ADE80] font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {el.num}
            </span>
            <span className="text-xs font-medium text-neutral-200">{el.name}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Social & Ayuda */}
    <section className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-[#4ADE80]" />
        <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
          Características sociales y ayuda
        </h2>
        <span className="ml-auto text-xs font-mono text-neutral-400">pp. 30–31</span>
      </div>
      <p className="text-sm text-neutral-300 leading-relaxed">{SOCIAL_AND_HELP.social}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {SOCIAL_AND_HELP.contact.map((c) => (
          <div key={c.label} className="rounded-xl bg-[#1A2028] border border-white/[0.06] px-3.5 py-2.5">
            <div className="text-[11px] text-neutral-400">{c.label}</div>
            <div className="text-xs font-mono font-semibold text-white mt-0.5">{c.value}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const FranchiseView: React.FC = () => {
  const tags = ['Todo', 'Inicio', 'Roles', 'Desarrollo', 'Equipo', 'Semana', 'Offseason', 'Admin'];
  const [selectedTag, setSelectedTag] = useState('Todo');

  const filtered = useMemo(() => {
    if (selectedTag === 'Todo') return FRANCHISE_SECTIONS;
    return FRANCHISE_SECTIONS.filter((s) => s.tag === selectedTag);
  }, [selectedTag]);

  return (
    <div className="space-y-6 tab-fade-in">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Franquicia NFL · pp. 16–22</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Modo Franchise
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Guía completa de creación de franquicia, roles (Entrenador, Jugador, Propietario), desarrollo, ojeadores, agencia libre, Draft y Commissioner Tools.
        </p>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedTag === tag
                ? 'bg-[#107C10] text-white'
                : 'bg-[#14181E] border border-white/[0.08] text-neutral-300 hover:bg-[#1B212A]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <SectionCardGrid items={filtered} />
    </div>
  );
};

export const MutView: React.FC = () => (
  <div className="space-y-6 tab-fade-in">
    <div>
      <div className="text-xs font-medium text-[#FACC15]">Colecciona · Mejora · Domina · pp. 22–28</div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
        Madden Ultimate Team (MUT)
      </h1>
      <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
        Todo lo incluido en el manual oficial sobre construcción de equipo, Solo Battles, Seasons, Head to Head, MUT Draft, Salary Cap, tienda y casa de subastas.
      </p>
    </div>

    <SectionCardGrid items={MUT_SECTIONS} />
  </div>
);

export const NovedadesView: React.FC<{ onNavigate: (view: AppView) => void }> = ({ onNavigate }) => (
  <div className="space-y-6 tab-fade-in">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Edición Madden NFL 19 · pp. 3–4</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Novedades
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Real Player Motion, nuevos conceptos de jugabilidad, presentación y evolución del desarrollo de jugadores.
        </p>
      </div>
      <button
        type="button"
        onClick={() => onNavigate('especiales')}
        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#107C10] hover:bg-[#16A34A] text-white text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
      >
        <Zap className="w-3.5 h-3.5" />
        Ver movimientos especiales
      </button>
    </div>

    <SectionCardGrid items={NOVEDADES_DATA} />
  </div>
);

export const GlossaryView: React.FC = () => {
  const categories: ('Todas' | GlossaryEntry['category'])[] = [
    'Todas',
    'Jugabilidad',
    'Ataque y Defensa',
    'Franchise',
    'MUT',
    'Modos',
  ];
  const [cat, setCat] = useState<'Todas' | GlossaryEntry['category']>('Todas');
  const [filterText, setFilterText] = useState('');

  const items = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (cat !== 'Todas' && entry.category !== cat) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.spanish.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q)
      );
    });
  }, [cat, filterText]);

  return (
    <div className="space-y-6 tab-fade-in">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Referencia bilingüe del manual</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Glosario Inglés–Español
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Términos originales de Madden NFL 19 explicados en español sencillo.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filtrar término (ej. Hot Route, MUT, Juke...)"
          className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#14181E] border border-white/15 focus:border-[#22C55E] focus:outline-none text-sm text-white placeholder-neutral-500"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              cat === c
                ? 'bg-[#107C10] text-white'
                : 'bg-[#191F27] text-neutral-300 hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((g) => (
          <div
            key={g.term}
            className="rounded-2xl bg-[#14181E] border border-white/[0.08] p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400">
              <span className="text-[#4ADE80] font-medium">{g.category}</span>
              {g.pageRef && <span className="font-mono">p. {g.pageRef}</span>}
            </div>
            <h3 className="font-display text-xl font-bold text-white uppercase leading-tight">
              {g.term}
            </h3>
            <div className="text-xs font-semibold text-[#FACC15]">{g.spanish}</div>
            <p className="text-xs text-neutral-300 leading-relaxed pt-1">{g.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MoreMenuView: React.FC<{ onNavigate: (view: AppView) => void }> = ({ onNavigate }) => {
  const links: { view: AppView; title: string; subtitle: string; icon: React.ElementType }[] = [
    { view: 'mando', title: 'Mando Interactivo Xbox', subtitle: 'Toca un botón y mira sus acciones', icon: Gamepad2 },
    { view: 'especiales', title: 'Movimientos Especiales', subtitle: 'Empujón, quiebro, duda, fintas y más', icon: Zap },
    { view: 'modos', title: 'Modos de Juego', subtitle: 'Longshot, Play Now Live, Open Practice y H2H', icon: Trophy },
    { view: 'franchise', title: 'Franchise', subtitle: 'Coach, Jugador, Owner, Scouting y Draft', icon: Building2 },
    { view: 'mut', title: 'Madden Ultimate Team', subtitle: 'Solo Battles, Squads, Draft, Tienda y Subastas', icon: Trophy },
    { view: 'novedades', title: 'Novedades de Madden NFL 19', subtitle: 'Real Player Motion y desarrollo', icon: Sparkles },
    { view: 'buscador', title: 'Buscador Inteligente', subtitle: 'Busca por acción, botón o categoría', icon: Search },
    { view: 'glosario', title: 'Glosario Inglés–Español', subtitle: 'Términos clave del manual', icon: BookOpen },
    { view: 'inicio', title: 'Volver al Inicio', subtitle: 'Portada, favoritos y últimas consultas', icon: Home },
  ];

  return (
    <div className="space-y-6 tab-fade-in">
      <div>
        <div className="text-xs font-medium text-[#4ADE80]">Guía completa · Madden NFL 19</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide mt-0.5">
          Más secciones
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Accede al mando interactivo, modos de juego, Franchise, MUT, novedades, buscador y glosario.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="min-h-[76px] rounded-2xl bg-[#14181E] hover:bg-[#191F27] border border-white/[0.08] hover:border-[#22C55E]/40 p-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-xl bg-[#107C10]/15 text-[#4ADE80] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{item.title}</div>
                  <div className="text-xs text-neutral-400 truncate mt-0.5">{item.subtitle}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
