import React, { useState } from 'react';
import { BallScrewNut } from '../types';
import { getNutFlangeSpecs } from '../utils/flangeGeometry';
import { Sparkles, Shield, Wrench, CheckCircle2, Eye, Layers, Compass, HelpCircle } from 'lucide-react';

interface NutRealisticViewerProps {
  nut: BallScrewNut;
}

export const NutRealisticViewer: React.FC<NutRealisticViewerProps> = ({ nut }) => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [showAnnotations, setShowAnnotations] = useState<boolean>(true);
  const [finishType, setFinishType] = useState<'ground' | 'cad-wireframe'>('ground');

  const specs = getNutFlangeSpecs(nut);
  const D = parseFloat(nut.D) || 50;
  const L = parseFloat(nut.L) || 60;
  const F = parseFloat(nut.F) || (specs.isFlanged ? 76 : D);
  const T = parseFloat(nut.T) || (specs.isFlanged ? 12 : 0);
  const Nom = parseFloat(nut.Nominal) || 32;
  const BCD = parseFloat(nut.BCD_E) || (specs.isFlanged ? 63 : 0);
  const X = parseFloat(nut.X || '6.6') || 6.6;
  const Y = parseFloat(nut.Y || '11') || 11;

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-750 rounded-2xl overflow-hidden shadow-2xl">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-xs font-mono gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-bold text-slate-100">
            FOTO TÉCNICA DO FABRICANTE — HIWIN {nut.Series || 'FSV'} {nut.Modelo}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950/80 text-cyan-300 border border-blue-800/60 font-semibold">
            {specs.shapeCode} • {specs.numHoles > 0 ? `${specs.numHoles} Furos Allen` : 'Sem Flange'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAnnotations(!showAnnotations)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-sans transition-all cursor-pointer flex items-center gap-1.5 ${
              showAnnotations
                ? 'bg-slate-800 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showAnnotations ? 'Ocultar Anotações' : 'Exibir Anotações'}</span>
          </button>
        </div>
      </div>

      {/* Realistic 3D SVG Canvas */}
      <div className="relative flex-1 min-h-[380px] sm:min-h-[420px] bg-radial from-slate-800/90 via-slate-900 to-slate-950 flex items-center justify-center p-4 overflow-hidden select-none">
        {/* Subtle grid pattern in the background */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />

        <svg
          viewBox="0 0 800 480"
          className="w-full h-full max-h-[460px] drop-shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Realistic Precision Ground Steel Gradient (Corpo Retificado Ra 0.2) */}
            <linearGradient id="groundSteelBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="12%" stopColor="#cbd5e1" />
              <stop offset="28%" stopColor="#f8fafc" />
              <stop offset="42%" stopColor="#94a3b8" />
              <stop offset="68%" stopColor="#475569" />
              <stop offset="85%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            {/* Realistic Flange Face Metallic Shading */}
            <linearGradient id="flangeFaceSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="35%" stopColor="#cbd5e1" />
              <stop offset="70%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            {/* Flange Edge Radial Shadow */}
            <linearGradient id="flangeEdge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="20%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="85%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            {/* Stainless Steel Tube Gradient */}
            <linearGradient id="tubeStainless" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="30%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            {/* Brass / Steel Grease Nipple Gradient */}
            <linearGradient id="brassGrease" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="35%" stopColor="#fde047" />
              <stop offset="70%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            {/* Internal Ball Screw Bore & Gothic Arch Helical Grooves */}
            <radialGradient id="boreShadow" cx="50%" cy="50%" r="50%">
              <stop offset="60%" stopColor="#090d16" />
              <stop offset="90%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#475569" />
            </radialGradient>

            {/* Soft Shadow on Floor */}
            <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.65)" />
              <stop offset="60%" stopColor="rgba(0,0,0,0.3)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          {/* Cast Shadow under the nut */}
          <ellipse cx="400" cy="405" rx="310" ry="28" fill="url(#floorShadow)" />

          {/* =========================================================================
              3D ISOMETRIC/PERSPECTIVE REALISTIC BALL SCREW NUT
              Origin centered at (400, 230)
              ========================================================================= */}
          <g transform="translate(130, 70)">

            {/* 1. CYLINDRICAL BODY (Extending backwards to the right) */}
            <g id="realistic-body" className="cursor-pointer" onClick={() => setActiveFeature('body')}>
              {/* Rear end face */}
              <ellipse 
                cx="390" 
                cy="170" 
                rx="45" 
                ry="105" 
                fill="#334155" 
                stroke="#64748b" 
                strokeWidth="1.5" 
              />

              {/* Cylindrical Main Shell */}
              <path
                d="M 170 65 L 390 65 A 45 105 0 0 1 390 275 L 170 275 Z"
                fill="url(#groundSteelBody)"
                stroke="#475569"
                strokeWidth="1"
              />

              {/* Cylindrical Highlights / Polish Sheen */}
              <line x1="170" y1="95" x2="390" y2="95" stroke="#ffffff" strokeWidth="2.5" opacity="0.65" />
              <line x1="170" y1="110" x2="390" y2="110" stroke="#f1f5f9" strokeWidth="6" opacity="0.25" />

              {/* Precision Ground Lines (Grinding texture Ra 0.2) */}
              {[120, 150, 180, 210, 240].map((y, idx) => (
                <line 
                  key={idx} 
                  x1="170" 
                  y1={y} 
                  x2="390" 
                  y2={y} 
                  stroke="#1e293b" 
                  strokeWidth="0.5" 
                  opacity="0.3" 
                  strokeDasharray="18 12" 
                />
              ))}

              {/* Laser Etched HIWIN Mark & Model Specification */}
              <g transform="translate(230, 140) rotate(-2)">
                <rect x="0" y="-8" width="115" height="42" fill="rgba(15, 23, 42, 0.4)" rx="4" />
                <text x="6" y="8" fill="#e2e8f0" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  HIWIN {nut.Series || 'FSV'}
                </text>
                <text x="6" y="24" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                  {nut.Modelo} (Ø{nut.Nominal}×{nut.Passo})
                </text>
              </g>

              {/* Rear Black Polyurethane Wiper Seal Ring */}
              <ellipse 
                cx="390" 
                cy="170" 
                rx="35" 
                ry="80" 
                fill="#0f172a" 
                stroke="#020617" 
                strokeWidth="2" 
              />
              <ellipse 
                cx="390" 
                cy="170" 
                rx="25" 
                ry="55" 
                fill="#020617" 
              />
            </g>

            {/* 2. RECIRCULATION SYSTEM MOUNTED ON BODY */}
            {specs.isExternalTube ? (
              /* SÉRIES COM TUBO EXTERNO (FSV, FDV, DFSV) */
              <g 
                id="realistic-tube" 
                className="cursor-pointer"
                onClick={() => setActiveFeature('recirc')}
              >
                {/* Tube 1: Return Tube Arch */}
                <path
                  d="M 195 65 C 195 28, 260 28, 260 65"
                  fill="none"
                  stroke="url(#tubeStainless)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 195 65 C 195 28, 260 28, 260 65"
                  fill="none"
                  stroke="#f8fafc"
                  strokeWidth="3"
                  opacity="0.75"
                  strokeLinecap="round"
                />

                {/* Tube 2 (if longer/double circuit) */}
                <path
                  d="M 290 65 C 290 28, 355 28, 355 65"
                  fill="none"
                  stroke="url(#tubeStainless)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 290 65 C 290 28, 355 28, 355 65"
                  fill="none"
                  stroke="#f8fafc"
                  strokeWidth="3"
                  opacity="0.75"
                  strokeLinecap="round"
                />

                {/* Retaining Metal Clamp Plate with Hex Socket Screws */}
                <rect 
                  x="215" 
                  y="48" 
                  width="120" 
                  height="22" 
                  rx="4" 
                  fill="#1e293b" 
                  stroke="#475569" 
                  strokeWidth="1.5" 
                />
                {/* Hex socket screws on clamp */}
                <circle cx="230" cy="59" r="4.5" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
                <rect x="228" y="57" width="4" height="4" fill="#0f172a" />
                <circle cx="320" cy="59" r="4.5" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
                <rect x="318" y="57" width="4" height="4" fill="#0f172a" />

                <text x="275" y="62" fill="#94a3b8" fontSize="8" fontWeight="bold" textAnchor="middle">
                  HIWIN CLAMP
                </text>
              </g>
            ) : specs.recircType === 'internal-deflector' ? (
              /* SÉRIES COM DEFLETORES INTERNOS (FSI, FDI, RSI) */
              <g 
                id="realistic-deflector" 
                className="cursor-pointer"
                onClick={() => setActiveFeature('recirc')}
              >
                {/* Embedded deflector indicators on body surface */}
                <rect x="210" y="59" width="35" height="12" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1" />
                <circle cx="227" cy="65" r="2.5" fill="#94a3b8" />
                <rect x="310" y="59" width="35" height="12" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1" />
                <circle cx="327" cy="65" r="2.5" fill="#94a3b8" />
              </g>
            ) : null}

            {/* 3. FLANGE THICKNESS CYLINDRICAL EDGE (Between Face at X=140 and Body at X=170) */}
            {specs.isFlanged && (
              <g id="flange-thickness-edge">
                {specs.shape === 'double-flat' ? (
                  /* Double flat flange side thickness */
                  <path
                    d="M 140 25 L 170 35 L 170 305 L 140 315 Z"
                    fill="url(#flangeEdge)"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                ) : (
                  /* Circular flange side thickness */
                  <path
                    d="M 140 10 L 170 20 L 170 320 L 140 330 Z"
                    fill="url(#flangeEdge)"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                )}
              </g>
            )}

            {/* 4. FLANGE FRONT FACE (At X=140) WITH EXACT HOLE PATTERN */}
            <g 
              id="flange-front-face" 
              className="cursor-pointer"
              onClick={() => setActiveFeature('flange')}
            >
              {specs.shape === 'double-flat' ? (
                /* =========================================================
                   DIN 69051 FORMA B: FLANGE COM 2 CHANFROS PLANOS (DOUBLE FLAT)
                   Most common standard for ball screws <= 40mm
                   ========================================================= */
                <g>
                  {/* Flange face contour with two parallel flats */}
                  <path
                    d="
                      M 140 45 
                      L 140 45 
                      C 195 65, 195 275, 140 295 
                      L 140 295 
                      C 85 275, 85 65, 140 45
                      Z
                    "
                    fill="url(#flangeFaceSteel)"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  {/* Flat cuts indicators at top & bottom */}
                  <path
                    d="M 110 52 L 170 52 M 110 288 L 170 288"
                    stroke="#334155"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* 4 Counterbored Allen Screw Holes on the 4 lobes (30°, 150°, 210°, 330°) */}
                  {/* Hole 1: Top Right (30°) */}
                  <g>
                    <ellipse cx="168" cy="100" rx="13" ry="17" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                    <ellipse cx="168" cy="100" rx="7" ry="9" fill="#020617" />
                  </g>
                  {/* Hole 2: Top Left (150°) */}
                  <g>
                    <ellipse cx="112" cy="100" rx="13" ry="17" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                    <ellipse cx="112" cy="100" rx="7" ry="9" fill="#020617" />
                  </g>
                  {/* Hole 3: Bottom Left (210°) */}
                  <g>
                    <ellipse cx="112" cy="240" rx="13" ry="17" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                    <ellipse cx="112" cy="240" rx="7" ry="9" fill="#020617" />
                  </g>
                  {/* Hole 4: Bottom Right (330°) */}
                  <g>
                    <ellipse cx="168" cy="240" rx="13" ry="17" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                    <ellipse cx="168" cy="240" rx="7" ry="9" fill="#020617" />
                  </g>
                </g>
              ) : specs.shape === 'round-6' ? (
                /* =========================================================
                   FORMA A: FLANGE CIRCULAR COMPLETO COM 6 FUROS (60°)
                   Standard for heavy models (e.g. 50-10B3, 63-20B3)
                   ========================================================= */
                <g>
                  {/* Full circular flange face */}
                  <ellipse 
                    cx="140" 
                    cy="170" 
                    rx="65" 
                    ry="155" 
                    fill="url(#flangeFaceSteel)" 
                    stroke="#475569" 
                    strokeWidth="2.5" 
                  />

                  {/* 6 Counterbored Allen Screw Holes at 60 deg intervals */}
                  {[
                    { x: 175, y: 80 },   // ~60°
                    { x: 192, y: 170 },  // ~0° (Direita)
                    { x: 175, y: 260 },  // ~300°
                    { x: 105, y: 260 },  // ~240°
                    { x: 88, y: 170 },   // ~180° (Esquerda)
                    { x: 105, y: 80 },   // ~120°
                  ].map((pos, i) => (
                    <g key={i}>
                      <ellipse cx={pos.x} cy={pos.y} rx="12" ry="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                      <ellipse cx={pos.x} cy={pos.y} rx="6.5" ry="8.5" fill="#020617" />
                    </g>
                  ))}
                </g>
              ) : specs.shape === 'round-8' ? (
                /* =========================================================
                   FLANGE CIRCULAR COMPLETO COM 8 FUROS (45°)
                   Large industrial diameters (80mm, 100mm)
                   ========================================================= */
                <g>
                  <ellipse 
                    cx="140" 
                    cy="170" 
                    rx="72" 
                    ry="165" 
                    fill="url(#flangeFaceSteel)" 
                    stroke="#475569" 
                    strokeWidth="2.5" 
                  />
                  {/* 8 holes around circumference */}
                  {[
                    { x: 185, y: 95 },
                    { x: 200, y: 170 },
                    { x: 185, y: 245 },
                    { x: 140, y: 295 },
                    { x: 95, y: 245 },
                    { x: 80, y: 170 },
                    { x: 95, y: 95 },
                    { x: 140, y: 45 },
                  ].map((pos, i) => (
                    <g key={i}>
                      <ellipse cx={pos.x} cy={pos.y} rx="11" ry="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                      <ellipse cx={pos.x} cy={pos.y} rx="6" ry="8" fill="#020617" />
                    </g>
                  ))}
                </g>
              ) : (
                /* =========================================================
                   SÉRIE CILÍNDRICA SEM FLANGE (RSI, RSV, RSB, RDI)
                   ========================================================= */
                <g>
                  <ellipse 
                    cx="170" 
                    cy="170" 
                    rx="45" 
                    ry="105" 
                    fill="url(#flangeFaceSteel)" 
                    stroke="#475569" 
                    strokeWidth="2" 
                  />
                </g>
              )}

              {/* 5. LUBRICATION GREASE NIPPLE (Bico de Graxa no topo do Flange ou Corpo) */}
              <g 
                id="realistic-grease-fitting"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveFeature('grease');
                }}
              >
                {specs.isFlanged ? (
                  <>
                    <path
                      d="M 134 40 L 146 40 L 144 20 L 136 20 Z"
                      fill="url(#brassGrease)"
                      stroke="#78350f"
                      strokeWidth="0.8"
                    />
                    <circle cx="140" cy="18" r="4.5" fill="url(#brassGrease)" stroke="#b45309" strokeWidth="1" />
                    <circle cx="140" cy="17" r="1.5" fill="#451a03" />
                  </>
                ) : (
                  <>
                    <path
                      d="M 276 65 L 284 65 L 282 45 L 278 45 Z"
                      fill="url(#brassGrease)"
                      stroke="#78350f"
                      strokeWidth="0.8"
                    />
                    <circle cx="280" cy="43" r="4" fill="url(#brassGrease)" stroke="#b45309" strokeWidth="1" />
                    <circle cx="280" cy="42" r="1.2" fill="#451a03" />
                  </>
                )}
              </g>

              {/* 6. FRONT WIPER SEAL & INTERNAL SCREW BORE WITH BALL TRACKS */}
              <g id="realistic-bore">
                {/* Front Black Wiper Seal Ring */}
                <ellipse 
                  cx={specs.isFlanged ? 140 : 170} 
                  cy="170" 
                  rx="38" 
                  ry="88" 
                  fill="#0f172a" 
                  stroke="#020617" 
                  strokeWidth="2.5" 
                />
                
                {/* Inner Ball Bore Hollow Opening */}
                <ellipse 
                  cx={specs.isFlanged ? 140 : 170} 
                  cy="170" 
                  rx="26" 
                  ry="60" 
                  fill="url(#boreShadow)" 
                  stroke="#38bdf8" 
                  strokeWidth="1.2" 
                />

                {/* Internal Gothic-Arch Ball Grooves (Espiras Internas) */}
                {[
                  { cy: 135, rx: 24, ry: 10 },
                  { cy: 155, rx: 25, ry: 10 },
                  { cy: 175, rx: 25, ry: 10 },
                  { cy: 195, rx: 24, ry: 10 },
                ].map((spiral, idx) => (
                  <ellipse
                    key={idx}
                    cx={specs.isFlanged ? 140 : 170}
                    cy={spiral.cy}
                    rx={spiral.rx}
                    ry={spiral.ry}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.8"
                    opacity="0.65"
                    strokeDasharray="6 3"
                  />
                ))}
              </g>
            </g>
          </g>

          {/* =========================================================================
              CALLOUT ANNOTATIONS & TECHNICAL SPECIFICATIONS
              ========================================================================= */}
          {showAnnotations && (
            <g id="annotations" className="text-xs font-mono select-none">
              {/* Callout 1: Flange & Hole Pattern */}
              <g 
                className="cursor-pointer"
                onClick={() => setActiveFeature('flange')}
              >
                <line x1="200" y1="120" x2="90" y2="60" stroke="#06b6d4" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx="200" cy="120" r="3" fill="#06b6d4" />
                <rect x="10" y="30" width="165" height="46" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#0891b2" strokeWidth="1" />
                <text x="20" y="47" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
                  {specs.isFlanged ? `FLANGE ${specs.shapeCode.toUpperCase()}` : 'CORPO CILÍNDRICO (RSI)'}
                </text>
                <text x="20" y="65" fill="#e2e8f0" fontSize="9.5">
                  {specs.numHoles > 0 
                    ? `${specs.numHoles}× Furos Allen ${specs.boltSize} (BCD Ø${BCD}mm)`
                    : 'Montagem H7 / Porca Trava DIN'
                  }
                </text>
              </g>

              {/* Callout 2: Recirculation System */}
              <g 
                className="cursor-pointer"
                onClick={() => setActiveFeature('recirc')}
              >
                <line x1="390" y1="110" x2="480" y2="40" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx="390" cy="110" r="3" fill="#10b981" />
                <rect x="440" y="15" width="230" height="46" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#059669" strokeWidth="1" />
                <text x="450" y="32" fill="#34d399" fontSize="10.5" fontWeight="bold">
                  RECIRCULAÇÃO DE ESFERAS
                </text>
                <text x="450" y="49" fill="#e2e8f0" fontSize="9">
                  {specs.recircLabel}
                </text>
              </g>

              {/* Callout 3: Grease Fitting */}
              <g 
                className="cursor-pointer"
                onClick={() => setActiveFeature('grease')}
              >
                <line 
                  x1={specs.isFlanged ? 270 : 410} 
                  y1={specs.isFlanged ? 85 : 110} 
                  x2="280" 
                  y2="30" 
                  stroke="#f59e0b" 
                  strokeWidth="1.2" 
                  strokeDasharray="3 2" 
                />
                <circle cx={specs.isFlanged ? 270 : 410} cy={specs.isFlanged ? 85 : 110} r="3" fill="#f59e0b" />
                <rect x="230" y="10" width="160" height="34" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#d97706" strokeWidth="1" />
                <text x="240" y="25" fill="#fbbf24" fontSize="10" fontWeight="bold">
                  BICO GRAXEIRO HIWIN
                </text>
                <text x="240" y="38" fill="#cbd5e1" fontSize="9">
                  {specs.greaseThread}
                </text>
              </g>

              {/* Callout 4: Precision Ground Cylindrical Body */}
              <g 
                className="cursor-pointer"
                onClick={() => setActiveFeature('body')}
              >
                <line x1="450" y1="280" x2="520" y2="350" stroke="#a855f7" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx="450" cy="280" r="3" fill="#a855f7" />
                <rect x="470" y="340" width="200" height="46" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#9333ea" strokeWidth="1" />
                <text x="480" y="357" fill="#c084fc" fontSize="10.5" fontWeight="bold">
                  AÇO CROMO RETIFICADO
                </text>
                <text x="480" y="374" fill="#e2e8f0" fontSize="9.5">
                  ØD={D}mm g6 • Comp. L={L}mm
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Feature Insight Footer Bar */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className="flex items-center gap-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
          <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-800/50 text-cyan-400 shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-slate-400 text-[10px] block">Tipo de Flange:</span>
            <span className="text-cyan-300 font-bold text-[11px] truncate block">
              {specs.shapeLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
          <div className="p-1.5 rounded-lg bg-emerald-950 border border-emerald-800/50 text-emerald-400 shrink-0">
            <Wrench className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-slate-400 text-[10px] block">Furações de Fixação:</span>
            <span className="text-emerald-300 font-bold text-[11px] truncate block">
              {specs.numHoles > 0 
                ? `${specs.numHoles} Furos Allen (${specs.boltSize} - BCD Ø${BCD}mm)`
                : 'Alojamento Liso Cilíndrico H7'
              }
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
          <div className="p-1.5 rounded-lg bg-purple-950 border border-purple-800/50 text-purple-400 shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-slate-400 text-[10px] block">Recirculação & Vedações:</span>
            <span className="text-purple-300 font-bold text-[11px] truncate block">
              {specs.recircType === 'external-tube' ? 'Tubo Saliente + Raspador Frontal' : specs.recircLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
