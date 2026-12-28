import React from 'react';
import { XboxButtonCode } from '../types/guide';

export type ControllerInputId =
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
  | 'DPAD';

export const CONTROLLER_INPUT_LABELS: Record<ControllerInputId, { title: string; subtitle: string }> = {
  A: { title: 'Botón A', subtitle: 'Verde · Saque, brazo firme, recepción de posesión, placaje moderado' },
  B: { title: 'Botón B', subtitle: 'Rojo · Cambiar jugador, giro estándar, motion' },
  X: { title: 'Botón X', subtitle: 'Azul · Palomita, deslizamiento QB, RAC, placaje agresivo, palmear' },
  Y: { title: 'Botón Y', subtitle: 'Amarillo · Ruta caliente, salto, recepción agresiva, interceptar' },
  LB: { title: 'LB', subtitle: 'Bumper izq. · Protección del pase, pase alto, línea def., lateral' },
  RB: { title: 'RB', subtitle: 'Bumper der. · Fingir saque, proteger balón, arrebatar balón, receptor 5' },
  LT: { title: 'LT', subtitle: 'Gatillo izq. · Precisión, la duda, pase bajo, target passing, strafe' },
  RT: { title: 'RT', subtitle: 'Gatillo der. · Esprint, acelerar, esquemas, cancelar/escapar con QB' },
  LS: { title: 'LS (clic izq.)', subtitle: 'Bloqueo de jugador, amago de tiro, seleccionar defensor' },
  RS: { title: 'RS (clic der.)', subtitle: 'Menú previo a la jugada, lanzar balón fuera, escapar presión' },
  L_STICK: { title: 'Stick izquierdo', subtitle: 'Movimiento, control total del pase, apuntar Target Passing' },
  R_STICK: { title: 'Stick derecho', subtitle: 'Fintas, giros, embestidas, derribos (Hit/Cut Stick), playmaker' },
  DPAD: { title: 'D-Pad (Cruceta)', subtitle: 'Cámara, mover jugador seleccionado, cámara defensiva' },
};

export function matchesControllerInput(buttons: XboxButtonCode[], input: ControllerInputId): boolean {
  if (input === 'DPAD') {
    return buttons.some((b) => b.startsWith('DPAD_'));
  }
  return buttons.includes(input);
}

interface InteractiveControllerProps {
  selectedInput?: ControllerInputId | null;
  highlightedInputs?: ControllerInputId[];
  onSelectInput?: (input: ControllerInputId) => void;
  compact?: boolean;
}

export const InteractiveController: React.FC<InteractiveControllerProps> = ({
  selectedInput = null,
  highlightedInputs = [],
  onSelectInput,
  compact = false,
}) => {
  const isActive = (id: ControllerInputId) =>
    selectedInput === id || highlightedInputs.includes(id);

  const clickable = Boolean(onSelectInput);
  const handlePress = (id: ControllerInputId) => {
    if (onSelectInput) onSelectInput(id);
  };

  const activeStroke = '#4ADE80';
  const idleStroke = 'rgba(255,255,255,0.16)';

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 640 385"
        className={`w-full h-auto mx-auto block ${compact ? 'max-w-[460px]' : 'max-w-[580px]'}`}
        role="img"
        aria-label="Mando interactivo de Xbox para Madden NFL 19"
      >
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#262D36" />
            <stop offset="45%" stopColor="#161B22" />
            <stop offset="100%" stopColor="#0E1217" />
          </linearGradient>
          <linearGradient id="gripGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E242D" />
            <stop offset="100%" stopColor="#0F1318" />
          </linearGradient>
          <filter id="greenGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Subtle field yard arc decoration */}
        <ellipse
          cx="320"
          cy="225"
          rx="275"
          ry="135"
          fill="none"
          stroke="rgba(34,197,94,0.12)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* Triggers LT & RT */}
        <g
          onClick={() => handlePress('LT')}
          className={clickable ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
          filter={isActive('LT') ? 'url(#greenGlow)' : undefined}
        >
          <path
            d="M150 24 L230 24 Q244 24 242 40 L236 62 L134 62 L140 36 Q142 24 150 24 Z"
            fill={isActive('LT') ? '#107C10' : '#1E242C'}
            stroke={isActive('LT') ? activeStroke : idleStroke}
            strokeWidth={isActive('LT') ? '2.5' : '1.5'}
          />
          <text
            x="188"
            y="49"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            LT
          </text>
        </g>

        <g
          onClick={() => handlePress('RT')}
          className={clickable ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
          filter={isActive('RT') ? 'url(#greenGlow)' : undefined}
        >
          <path
            d="M410 24 L490 24 Q498 24 500 36 L506 62 L404 62 L398 40 Q396 24 410 24 Z"
            fill={isActive('RT') ? '#107C10' : '#1E242C'}
            stroke={isActive('RT') ? activeStroke : idleStroke}
            strokeWidth={isActive('RT') ? '2.5' : '1.5'}
          />
          <text
            x="452"
            y="49"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            RT
          </text>
        </g>

        {/* Bumpers LB & RB */}
        <g
          onClick={() => handlePress('LB')}
          className={clickable ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
          filter={isActive('LB') ? 'url(#greenGlow)' : undefined}
        >
          <path
            d="M112 96 Q135 66 218 68 L246 72 L240 100 L112 108 Z"
            fill={isActive('LB') ? '#107C10' : '#262E39'}
            stroke={isActive('LB') ? activeStroke : idleStroke}
            strokeWidth={isActive('LB') ? '2.5' : '1.5'}
          />
          <text
            x="178"
            y="92"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            LB
          </text>
        </g>

        <g
          onClick={() => handlePress('RB')}
          className={clickable ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
          filter={isActive('RB') ? 'url(#greenGlow)' : undefined}
        >
          <path
            d="M528 96 Q505 66 422 68 L394 72 L400 100 L528 108 Z"
            fill={isActive('RB') ? '#107C10' : '#262E39'}
            stroke={isActive('RB') ? activeStroke : idleStroke}
            strokeWidth={isActive('RB') ? '2.5' : '1.5'}
          />
          <text
            x="462"
            y="92"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            RB
          </text>
        </g>

        {/* Main controller shell */}
        <path
          d="M118 104
             Q170 84 242 94
             L398 94
             Q470 84 522 104
             Q556 118 574 176
             L602 288
             Q608 326 574 342
             Q542 356 516 322
             L464 252
             Q446 232 418 232
             L222 232
             Q194 232 176 252
             L124 322
             Q98 356 66 342
             Q32 326 38 288
             L66 176
             Q84 118 118 104 Z"
          fill="url(#bodyGrad)"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
          filter="url(#softShadow)"
        />

        {/* Grip contours */}
        <path
          d="M94 188 Q74 230 62 292"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M546 188 Q566 230 578 292"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Center Xbox emblem */}
        <g opacity="0.9">
          <circle cx="320" cy="126" r="21" fill="#13171D" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <path
            d="M308 114 Q320 123 332 114 M306 135 Q320 120 334 135 M312 112 Q324 128 328 139 M328 112 Q316 128 312 139"
            fill="none"
            stroke="#4ADE80"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* View / Menu small buttons */}
        <circle cx="272" cy="156" r="9" fill="#1E242D" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <rect x="267" y="153" width="6" height="5" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        <circle cx="368" cy="156" r="9" fill="#1E242D" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <path d="M364 153 H372 M364 156 H372 M364 159 H372" stroke="#9CA3AF" strokeWidth="1.2" />

        {/* Left Stick (L_STICK) */}
        <g
          onClick={() => handlePress('L_STICK')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('L_STICK') || isActive('LS') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="178"
            cy="158"
            r="38"
            fill="#101419"
            stroke={isActive('L_STICK') || isActive('LS') ? activeStroke : 'rgba(255,255,255,0.18)'}
            strokeWidth={isActive('L_STICK') || isActive('LS') ? '3' : '1.5'}
          />
          <circle
            cx="178"
            cy="158"
            r="26"
            fill={isActive('L_STICK') ? '#107C10' : '#252C36'}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          <text
            x="178"
            y="164"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            L
          </text>
        </g>

        {/* LS press tag under left stick */}
        <g
          onClick={() => handlePress('LS')}
          className={clickable ? 'cursor-pointer' : ''}
        >
          <rect
            x="156"
            y="200"
            width="44"
            height="19"
            rx="9"
            fill={isActive('LS') ? '#107C10' : '#1E252E'}
            stroke={isActive('LS') ? activeStroke : 'rgba(255,255,255,0.2)'}
            strokeWidth="1.2"
          />
          <text
            x="178"
            y="213"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            LS
          </text>
        </g>

        {/* D-Pad */}
        <g
          onClick={() => handlePress('DPAD')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('DPAD') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="248"
            cy="218"
            r="35"
            fill="#101419"
            stroke={isActive('DPAD') ? activeStroke : 'rgba(255,255,255,0.12)'}
            strokeWidth={isActive('DPAD') ? '2.5' : '1.5'}
          />
          <path
            d="M238 192 H258 V208 H274 V228 H258 V244 H238 V228 H222 V208 H238 Z"
            fill={isActive('DPAD') ? '#107C10' : '#262E39'}
            stroke={isActive('DPAD') ? activeStroke : 'rgba(255,255,255,0.2)'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="248" cy="218" r="5" fill="#11151B" />
        </g>

        {/* Right Stick (R_STICK) */}
        <g
          onClick={() => handlePress('R_STICK')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('R_STICK') || isActive('RS') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="392"
            cy="218"
            r="38"
            fill="#101419"
            stroke={isActive('R_STICK') || isActive('RS') ? activeStroke : 'rgba(255,255,255,0.18)'}
            strokeWidth={isActive('R_STICK') || isActive('RS') ? '3' : '1.5'}
          />
          <circle
            cx="392"
            cy="218"
            r="26"
            fill={isActive('R_STICK') ? '#107C10' : '#252C36'}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          <text
            x="392"
            y="224"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            R
          </text>
        </g>

        {/* RS press tag under right stick */}
        <g
          onClick={() => handlePress('RS')}
          className={clickable ? 'cursor-pointer' : ''}
        >
          <rect
            x="370"
            y="260"
            width="44"
            height="19"
            rx="9"
            fill={isActive('RS') ? '#107C10' : '#1E252E'}
            stroke={isActive('RS') ? activeStroke : 'rgba(255,255,255,0.2)'}
            strokeWidth="1.2"
          />
          <text
            x="392"
            y="273"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            RS
          </text>
        </g>

        {/* ABXY Buttons */}
        {/* Y (Yellow) */}
        <g
          onClick={() => handlePress('Y')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('Y') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="464"
            cy="126"
            r="21"
            fill="#EAB308"
            stroke={isActive('Y') ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
            strokeWidth={isActive('Y') ? '3.5' : '1.5'}
          />
          <text x="464" y="133" textAnchor="middle" fill="#0A0C0E" fontSize="20" fontWeight="700" fontFamily="Barlow Condensed, sans-serif">
            Y
          </text>
        </g>

        {/* X (Blue) */}
        <g
          onClick={() => handlePress('X')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('X') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="430"
            cy="160"
            r="21"
            fill="#2563EB"
            stroke={isActive('X') ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
            strokeWidth={isActive('X') ? '3.5' : '1.5'}
          />
          <text x="430" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="Barlow Condensed, sans-serif">
            X
          </text>
        </g>

        {/* B (Red) */}
        <g
          onClick={() => handlePress('B')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('B') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="498"
            cy="160"
            r="21"
            fill="#DC2626"
            stroke={isActive('B') ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
            strokeWidth={isActive('B') ? '3.5' : '1.5'}
          />
          <text x="498" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="Barlow Condensed, sans-serif">
            B
          </text>
        </g>

        {/* A (Green) */}
        <g
          onClick={() => handlePress('A')}
          className={clickable ? 'cursor-pointer' : ''}
          filter={isActive('A') ? 'url(#greenGlow)' : undefined}
        >
          <circle
            cx="464"
            cy="194"
            r="21"
            fill="#16A34A"
            stroke={isActive('A') ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
            strokeWidth={isActive('A') ? '3.5' : '1.5'}
          />
          <text x="464" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="Barlow Condensed, sans-serif">
            A
          </text>
        </g>
      </svg>
    </div>
  );
};
