export type XboxButtonCode =
  | 'A'
  | 'B'
  | 'X'
  | 'Y'
  | 'LB'
  | 'RB'
  | 'LT'
  | 'RT'
  | 'LS'
  | 'RS'
  | 'L_STICK'
  | 'R_STICK'
  | 'DPAD_UP'
  | 'DPAD_DOWN'
  | 'DPAD_LEFT'
  | 'DPAD_RIGHT';

export type ControlGroup = 'ataque' | 'defensa' | 'equipos_especiales' | 'mecanicas';

export type ControlSubcategory =
  | 'ataque_previo'
  | 'pases'
  | 'jugador_balon'
  | 'ataque_aire'
  | 'equipo_especial_ataque'
  | 'defensa_previa'
  | 'defensivo_marcaje'
  | 'defensivo_persecucion'
  | 'defensa_aire'
  | 'equipo_especial_defensa'
  | 'receptor_bloqueado'
  | 'cobertura_defensiva'
  | 'mecanicas_bloqueo';

export type PressType =
  | 'pulsar'
  | 'mantener'
  | 'pulsar_dos_veces'
  | 'toque'
  | 'semicirculo'
  | 'direccion'
  | 'combinacion';

export interface ControlStep {
  button?: XboxButtonCode;
  label?: string;
  action?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'left_right' | 'right_left' | 'semi';
  connector?: '+' | ',' | 'o' | 'then';
}

export interface ControlEntry {
  id: string;
  group: ControlGroup;
  subcategory: ControlSubcategory;
  name: string;
  buttons: XboxButtonCode[];
  comboText: string;
  comboSteps: ControlStep[];
  pressType: PressType;
  pressTypeLabel: string;
  description: string;
  pageRef: number;
  receiverNumber?: 1 | 2 | 3 | 4 | 5;
  keywords?: string[];
}

export interface SubcategoryMeta {
  id: ControlSubcategory;
  group: ControlGroup;
  title: string;
  shortTitle: string;
  description: string;
  pageRef: string;
}

export interface SpecialMove {
  id: string;
  title: string;
  subtitle: string;
  buttons: XboxButtonCode[];
  comboText: string;
  comboSteps: ControlStep[];
  pressTypeLabel: string;
  description: string;
  tip: string;
  pageRef: string;
  relatedControlId?: string;
}

export interface GuideSectionCard {
  id: string;
  title: string;
  subtitle?: string;
  summary: string;
  details: string[];
  pageRef: string;
  tag?: string;
  highlights?: { label: string; value: string }[];
}

export interface GlossaryEntry {
  term: string;
  spanish: string;
  category: 'Jugabilidad' | 'Ataque y Defensa' | 'Franchise' | 'MUT' | 'Modos';
  definition: string;
  pageRef?: number;
}

export type AppView =
  | 'inicio'
  | 'controles'
  | 'mando'
  | 'ataque'
  | 'defensa'
  | 'especiales'
  | 'modos'
  | 'franchise'
  | 'mut'
  | 'novedades'
  | 'buscador'
  | 'glosario'
  | 'mas';

export interface HistoryItem {
  id: string;
  type: 'control' | 'search';
  label: string;
  controlId?: string;
  query?: string;
  timestamp: number;
}
