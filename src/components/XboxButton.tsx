import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  MoveHorizontal,
  RotateCw,
} from 'lucide-react';
import { ControlStep, XboxButtonCode } from '../types/guide';

export const XBOX_BUTTON_META: Record<
  XboxButtonCode,
  { short: string; name: string; colorDesc: string }
> = {
  A: { short: 'A', name: 'Botón A', colorDesc: 'Verde' },
  B: { short: 'B', name: 'Botón B', colorDesc: 'Rojo' },
  X: { short: 'X', name: 'Botón X', colorDesc: 'Azul' },
  Y: { short: 'Y', name: 'Botón Y', colorDesc: 'Amarillo' },
  LB: { short: 'LB', name: 'Bumper izquierdo', colorDesc: 'Izq.' },
  RB: { short: 'RB', name: 'Bumper derecho', colorDesc: 'Der.' },
  LT: { short: 'LT', name: 'Gatillo izquierdo', colorDesc: 'Izq.' },
  RT: { short: 'RT', name: 'Gatillo derecho', colorDesc: 'Der.' },
  LS: { short: 'LS', name: 'Presionar stick izquierdo', colorDesc: 'Clic' },
  RS: { short: 'RS', name: 'Presionar stick derecho', colorDesc: 'Clic' },
  L_STICK: { short: 'L', name: 'Stick izquierdo', colorDesc: 'Dirección' },
  R_STICK: { short: 'R', name: 'Stick derecho', colorDesc: 'Dirección' },
  DPAD_UP: { short: '↑', name: 'D-Pad arriba', colorDesc: 'Cruceta' },
  DPAD_DOWN: { short: '↓', name: 'D-Pad abajo', colorDesc: 'Cruceta' },
  DPAD_LEFT: { short: '←', name: 'D-Pad izquierda', colorDesc: 'Cruceta' },
  DPAD_RIGHT: { short: '→', name: 'D-Pad derecha', colorDesc: 'Cruceta' },
};

interface XboxButtonBadgeProps {
  code: XboxButtonCode;
  size?: 'sm' | 'md' | 'lg';
  highlighted?: boolean;
  direction?: ControlStep['direction'];
}

export const XboxButtonIcon: React.FC<XboxButtonBadgeProps> = ({
  code,
  size = 'md',
  highlighted = false,
  direction,
}) => {
  const ringClass = highlighted
    ? 'ring-2 ring-[#22C55E] ring-offset-2 ring-offset-[#111418] scale-105'
    : '';

  const circleSize =
    size === 'sm' ? 'w-7 h-7 text-xs' : size === 'lg' ? 'w-10 h-10 text-base' : 'w-8 h-8 text-sm';

  const bumperSize =
    size === 'sm'
      ? 'h-6 px-2 text-[11px]'
      : size === 'lg'
        ? 'h-9 px-3.5 text-sm'
        : 'h-7 px-2.5 text-xs';

  const renderDirectionIcon = () => {
    const iconCls = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';
    switch (direction) {
      case 'up':
        return <ArrowUp className={iconCls} strokeWidth={2.5} />;
      case 'down':
        return <ArrowDown className={iconCls} strokeWidth={2.5} />;
      case 'left':
        return <ArrowLeft className={iconCls} strokeWidth={2.5} />;
      case 'right':
        return <ArrowRight className={iconCls} strokeWidth={2.5} />;
      case 'left_right':
      case 'right_left':
        return <MoveHorizontal className={iconCls} strokeWidth={2.5} />;
      case 'semi':
        return <RotateCw className={iconCls} strokeWidth={2.5} />;
      default:
        return null;
    }
  };

  if (code === 'A') {
    return (
      <span
        title="Xbox A"
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#22C55E] to-[#107C10] text-white font-display font-bold leading-none shadow-sm border border-[#4ADE80]/60 shrink-0 transition-transform ${circleSize} ${ringClass}`}
      >
        A
      </span>
    );
  }
  if (code === 'B') {
    return (
      <span
        title="Xbox B"
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-display font-bold leading-none shadow-sm border border-[#FCA5A5]/50 shrink-0 transition-transform ${circleSize} ${ringClass}`}
      >
        B
      </span>
    );
  }
  if (code === 'X') {
    return (
      <span
        title="Xbox X"
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] text-white font-display font-bold leading-none shadow-sm border border-[#93C5FD]/50 shrink-0 transition-transform ${circleSize} ${ringClass}`}
      >
        X
      </span>
    );
  }
  if (code === 'Y') {
    return (
      <span
        title="Xbox Y"
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#FACC15] to-[#CA8A04] text-[#0A0C0E] font-display font-bold leading-none shadow-sm border border-[#FEF08A]/70 shrink-0 transition-transform ${circleSize} ${ringClass}`}
      >
        Y
      </span>
    );
  }

  if (code === 'LB' || code === 'RB') {
    return (
      <span
        title={`Xbox ${code}`}
        className={`inline-flex items-center justify-center rounded-md bg-gradient-to-b from-[#323A46] to-[#1F252E] text-white font-mono font-semibold tracking-tight border border-white/20 shrink-0 transition-transform ${bumperSize} ${ringClass}`}
      >
        {code}
      </span>
    );
  }

  if (code === 'LT' || code === 'RT') {
    return (
      <span
        title={`Xbox ${code}`}
        className={`inline-flex items-center justify-center rounded-t-sm rounded-b-lg bg-gradient-to-b from-[#2A313C] to-[#151A21] text-[#E2E8F0] font-mono font-semibold tracking-tight border border-white/25 shrink-0 transition-transform ${bumperSize} ${ringClass}`}
      >
        {code}
      </span>
    );
  }

  if (code === 'LS' || code === 'RS') {
    return (
      <span
        title={XBOX_BUTTON_META[code].name}
        className={`inline-flex items-center justify-center rounded-full bg-[#1C222B] text-white font-mono font-semibold border-2 border-[#64748B] shrink-0 transition-transform ${circleSize} ${ringClass}`}
      >
        <span className={size === 'sm' ? 'text-[10px]' : 'text-[11px]'}>{code}</span>
      </span>
    );
  }

  if (code === 'L_STICK' || code === 'R_STICK') {
    const label = code === 'L_STICK' ? 'Stick IZQ' : 'Stick DER';
    return (
      <span
        title={XBOX_BUTTON_META[code].name}
        className={`inline-flex items-center gap-1 rounded-md bg-[#1B212A] text-[#F1F5F9] font-medium border border-white/20 shrink-0 transition-transform ${
          size === 'sm' ? 'h-6 px-1.5 text-[11px]' : 'h-7 px-2 text-xs'
        } ${ringClass}`}
      >
        <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0F1318] border border-[#94A3B8] text-[9px] font-mono font-bold text-[#4ADE80]">
          {code === 'L_STICK' ? 'L' : 'R'}
        </span>
        <span className="whitespace-nowrap">{label}</span>
        {direction && <span className="text-[#FACC15]">{renderDirectionIcon()}</span>}
      </span>
    );
  }

  // D-Pad buttons
  const dpadArrow =
    code === 'DPAD_UP'
      ? ArrowUp
      : code === 'DPAD_DOWN'
        ? ArrowDown
        : code === 'DPAD_LEFT'
          ? ArrowLeft
          : ArrowRight;
  const Icon = dpadArrow;

  return (
    <span
      title={XBOX_BUTTON_META[code].name}
      className={`inline-flex items-center gap-1 rounded-md bg-[#1D232C] text-white font-mono font-medium border border-white/20 shrink-0 transition-transform ${
        size === 'sm' ? 'h-6 px-1.5 text-[11px]' : 'h-7 px-2 text-xs'
      } ${ringClass}`}
    >
      <span className="text-[10px] text-neutral-400">D</span>
      <Icon className="w-3.5 h-3.5 text-[#4ADE80]" strokeWidth={2.5} />
    </span>
  );
};

interface ComboSequenceProps {
  steps: ControlStep[];
  size?: 'sm' | 'md';
  highlightButton?: XboxButtonCode | null;
}

export const ComboSequence: React.FC<ComboSequenceProps> = ({
  steps,
  size = 'md',
  highlightButton = null,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <span className="inline-flex items-center gap-1">
            {step.button && (
              <XboxButtonIcon
                code={step.button}
                size={size}
                direction={step.direction}
                highlighted={highlightButton === step.button}
              />
            )}
            {step.label && !step.button && (
              <span className="text-xs font-medium text-neutral-200 bg-[#1F252E] px-2 py-1 rounded border border-white/10 whitespace-nowrap">
                {step.label}
              </span>
            )}
            {step.action && (
              <span className="text-[11px] font-medium text-neutral-300 whitespace-nowrap">
                ({step.action})
              </span>
            )}
          </span>
          {step.connector && (
            <span className="text-xs font-mono font-semibold text-neutral-400 px-0.5">
              {step.connector === 'then' ? '→' : step.connector}
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
