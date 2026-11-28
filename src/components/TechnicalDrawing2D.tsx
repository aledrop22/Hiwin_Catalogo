import React, { useState, useRef } from 'react';
import { BallScrewNut } from '../types';
import {
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Info,
  Move,
  Camera,
  Compass,
  Download,
  SlidersHorizontal,
  X as CloseIcon
} from 'lucide-react';
import { getNutFlangeSpecs } from '../utils/flangeGeometry';
import { NutRealisticViewer } from './NutRealisticViewer';
import { downloadDxfFile } from '../utils/dxfGenerator';

interface TechnicalDrawing2DProps {
  nut: BallScrewNut;
}

export const TechnicalDrawing2D: React.FC<TechnicalDrawing2DProps> = ({ nut }) => {
  const [highlightedDimension, setHighlightedDimension] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [drawingMode, setDrawingMode] = useState<'blueprint' | 'monochrome'>('blueprint');
  const [displayMode, setDisplayMode] = useState<'cad' | 'realistic'>('cad');
  const [showTolerancesModal, setShowTolerancesModal] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const specs = getNutFlangeSpecs(nut);

  const isRoundNut = specs.shape === 'cylindrical';
  const isHeavyLoad = nut.ManufacturingType === 'heavy_load' || (nut.Series && nut.Series.endsWith('-HL'));

  // Exact numerical dimensions from selected nut row
  const D = parseFloat(nut.D) || 50;
  const L = parseFloat(nut.L) || 60;
  const F = parseFloat(nut.F) || (isRoundNut ? D : 76);
  const T = parseFloat(nut.T) || (isRoundNut ? 0 : 12);
  const L1 = parseFloat(nut.L1 || '') || Math.max(L - T, 10);
  const BCD = parseFloat(nut.BCD_E) || (isRoundNut ? 0 : 63);
  const Nom = parseFloat(nut.Nominal) || 32;
  const PCD = parseFloat(nut.PCD) || Nom + 1.4;
  const RD = parseFloat(nut.RD) || Nom * 0.84;
  const X = parseFloat(nut.X || '6.6') || 6.6;
  const Y = parseFloat(nut.Y || '11') || 11;
  const Z = parseFloat(nut.Z || '6.5') || 6.5;
  const W = parseFloat(nut.W || '') || Math.round(D * 0.82);
  const H = parseFloat(nut.H || '') || Math.round(D * 0.68);
  const L8 = parseFloat(nut.L8 || '') || Math.round(D + (F - D) * 0.32);
  const L9 = parseFloat(nut.L9 || '') || Math.round(D + (F - D) * 0.45);
  const flangeAngle = nut.FlangeAngleDeg || (isHeavyLoad || Nom >= 50 ? 22.5 : 30);
  const oilHoleThread = nut.Q || (T < 12 || isRoundNut ? 'M6×1P' : '1/8 PT');

  // Responsive scale factors for 3-view catalog sheet (viewBox 1020 x 460)
  const rFlange = 68;
  const kFront = rFlange / Math.max(F / 2, D / 2, 12);
  const rBody = Math.max(24, Math.min(rFlange * 0.72, (D / 2) * kFront));
  const rBCD = isRoundNut ? 0 : Math.max(rBody + 8, Math.min(rFlange - 8, (BCD / 2) * kFront));
  const rPCD = Math.max(12, Math.min(rBody - 5, (PCD / 2) * kFront));
  const rNom = Math.max(10, Math.min(rPCD - 2, (Nom / 2) * kFront));
  const rRD = Math.max(8, Math.min(rNom - 2, (RD / 2) * kFront));

  // View 1 (2-hole flat L8) & View 2 (4-hole / 8-hole flat L9) geometry
  const flatW1 = Math.min(rFlange * 0.76, Math.max(rBody + 3, (L8 / 2) * kFront));
  const yInt1 = Math.sqrt(Math.max(4, rFlange * rFlange - flatW1 * flatW1));
  // Vertical double-flat path (like catalog page 42 View 1 & View 2 where flats are on left and right sides, width L8 and L9 at bottom)
  const verticalDoubleFlatPath1 = `M ${-flatW1} ${-yInt1} A ${rFlange} ${rFlange} 0 0 1 ${flatW1} ${-yInt1} L ${flatW1} ${yInt1} A ${rFlange} ${rFlange} 0 0 1 ${-flatW1} ${yInt1} Z`;

  const flatW2 = Math.min(rFlange * 0.80, Math.max(rBody + 4, (L9 / 2) * kFront));
  const yInt2 = Math.sqrt(Math.max(4, rFlange * rFlange - flatW2 * flatW2));
  const verticalDoubleFlatPath2 = `M ${-flatW2} ${-yInt2} A ${rFlange} ${rFlange} 0 0 1 ${flatW2} ${-yInt2} L ${flatW2} ${yInt2} A ${rFlange} ${rFlange} 0 0 1 ${-flatW2} ${yInt2} Z`;

  // View 3 (Longitudinal Side View with L, T, L1, ØF, PCD, Ød, RD, ØD(g6), Wiper Both Ends)
  const scF = rFlange * 2;
  const scD = rBody * 2;
  const scPCD = rPCD * 2;
  const scNom = rNom * 2;
  const scRD = rRD * 2;
  const scL = Math.min(220, Math.max(115, (L / Math.max(F, D, 20)) * 135));
  const scT = isRoundNut ? 0 : Math.min(42, Math.max(18, (T / Math.max(L, 15)) * scL));
  const scL1 = Math.max(scL - scT, 40);

  const isBlueprint = drawingMode === 'blueprint';
  const bgClass = isBlueprint ? 'bg-[#0b1528] text-cyan-200' : 'bg-slate-900 text-slate-200';
  const strokeColor = isBlueprint ? '#38bdf8' : '#e2e8f0';
  const centerLineColor = '#ef4444';
  const dimColor = '#f59e0b';
  const highlightColor = '#22c55e';
  const hatchColor = isBlueprint ? 'rgba(56, 189, 248, 0.16)' : 'rgba(226, 232, 240, 0.16)';

  const getDimStroke = (dimName: string) => {
    return highlightedDimension === dimName ? highlightColor : dimColor;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 0 || e.button === 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.88;
    setZoom(prev => Math.min(4.0, Math.max(0.5, Number((prev * factor).toFixed(2)))));
  };

  const handleReset = () => {
    setPan({ x: 0, y: 0 });
    setZoom(1);
  };

  if (displayMode === 'realistic') {
    return (
      <div className="flex flex-col h-full space-y-2">
        <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2 bg-slate-950/90 border border-slate-800 rounded-xl text-xs gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200 tracking-wide">
              FOTO & VISUAL TÉCNICO 3D — HIWIN {nut.Series} {nut.Modelo}
            </span>
            <span className="text-[11px] text-cyan-300 font-mono">
              · {specs.shapeLabel}
            </span>
          </div>

          <div className="flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => setDisplayMode('cad')}
              className="px-2.5 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1.5 text-slate-400 hover:text-white"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Desenho 3 Vistas do Catálogo</span>
            </button>
            <button
              onClick={() => setDisplayMode('realistic')}
              className="px-2.5 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1.5 bg-emerald-600 text-white font-medium shadow"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Foto Realista 3D</span>
            </button>
          </div>
        </div>

        <NutRealisticViewer nut={nut} />
      </div>
    );
  }

  // 4-hole angles at 30° from vertical (60° and 120° from horizontal) as shown in Catalog Page 42
  const fourHoleAnglesDeg = [60, 120, 240, 300];
  // 8-hole angles for Heavy Load Page 181
  const eightHoleAnglesDeg = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
  const activeHoleAngles = isHeavyLoad || Nom >= 63 ? eightHoleAnglesDeg : fourHoleAnglesDeg;

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 text-xs font-mono gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-bold text-white tracking-wide truncate">
            FICHA TÉCNICA & DESENHO 2D (3 VISTAS DO CATÁLOGO) — {nut.Series || 'FSZ'} {nut.Modelo}
          </span>
          <span className="text-cyan-400 text-[11px] hidden sm:inline">
            · {nut.CatalogPage || 'Pág. 42'} · RD = Ø{nut.RD} mm
          </span>
        </div>

        {/* View mode & CAD Zoom buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => setDisplayMode('cad')}
              className="px-2 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1 bg-blue-600 text-white font-medium"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>3 Vistas CAD</span>
            </button>
            <button
              onClick={() => setDisplayMode('realistic')}
              className="px-2 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1 text-slate-400 hover:text-emerald-300"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Foto 3D</span>
            </button>
          </div>

          <div className="flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => setDrawingMode('blueprint')}
              className={`px-2 py-1 rounded text-xs transition-all cursor-pointer ${
                isBlueprint ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Blueprint
            </button>
            <button
              onClick={() => setDrawingMode('monochrome')}
              className={`px-2 py-1 rounded text-xs transition-all cursor-pointer ${
                !isBlueprint ? 'bg-slate-700 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Escuro
            </button>
          </div>

          <button
            onClick={() => setShowTolerancesModal(true)}
            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Tolerâncias</span>
          </button>

          <button
            onClick={() => downloadDxfFile(nut)}
            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1 transition-all shadow cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.DXF</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-0.5 border border-slate-800">
            <button
              onClick={() => setZoom(z => Math.max(0.5, Number((z - 0.2).toFixed(2))))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[11px] text-slate-400 w-10 text-center font-mono tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(z => Math.min(4.0, Number((z + 0.2).toFixed(2))))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleReset}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Synchronized Values Banner (Shows exact values feeding the 3 views) */}
      <div className="px-4 py-2 bg-slate-950 border-b border-slate-800/80 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-2 text-[11px] font-mono tabular-nums">
        <div>
          <span className="text-slate-500 block text-[9px]">MODELO</span>
          <strong className="text-cyan-300">{nut.Modelo}</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">Ød × PASSO</span>
          <strong className="text-white">Ø{nut.Nominal}×{nut.Passo}</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">RAIZ (RD)</span>
          <strong className="text-emerald-400">Ø{nut.RD} mm</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">P.C.D.</span>
          <strong className="text-slate-200">Ø{nut.PCD} mm</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">CASULO ØD(g6)</span>
          <strong className="text-amber-300">Ø{nut.D} mm</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">FLANGE ØF × T</span>
          <strong className="text-white">{isRoundNut ? 'Sem Flange' : `Ø${F} × ${T}`}</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">COMP. L / L1</span>
          <strong className="text-white">{L} / {L1} mm</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">BCD-E / FUROS</span>
          <strong className="text-cyan-300">{isRoundNut ? '—' : `Ø${BCD} (${X}mm)`}</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">CARGA DIN. (C)</span>
          <strong className="text-emerald-300">{parseInt(nut.Carga_Din_C).toLocaleString()} kgf</strong>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">CARGA EST. (Co)</span>
          <strong className="text-indigo-300">{parseInt(nut.Carga_Est_Co).toLocaleString()} kgf</strong>
        </div>
      </div>

      {/* SVG Canvas Area with 3 Catalog Views */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onDoubleClick={handleReset}
        className={`relative flex-1 w-full min-h-[360px] overflow-hidden p-2 sm:p-4 flex items-center justify-center select-none ${bgClass} ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle CAD grid pattern background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: isBlueprint
              ? 'linear-gradient(to right, #0284c7 1px, transparent 1px), linear-gradient(to bottom, #0284c7 1px, transparent 1px)'
              : 'linear-gradient(to right, #475569 1px, transparent 1px), linear-gradient(to bottom, #475569 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            transform: `translate(${pan.x % 24}px, ${pan.y % 24}px)`
          }}
        />

        <div className="absolute top-2.5 left-3 pointer-events-none bg-slate-950/75 border border-slate-800 px-2.5 py-1 rounded text-[10px] text-slate-300 font-mono flex items-center gap-2">
          <Move className="w-3 h-3 text-cyan-400 shrink-0" />
          <span>3 Vistas Oficiais do Catálogo HIWIN (Sincronizadas c/ a Tabela) • Arraste ou use o scroll para zoom</span>
        </div>

        {(pan.x !== 0 || pan.y !== 0 || zoom !== 1) && (
          <button
            onClick={handleReset}
            className="absolute bottom-3 right-3 bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-mono px-2.5 py-1 rounded-lg border border-blue-400/40 shadow-lg flex items-center gap-1.5 cursor-pointer z-10"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Centralizar</span>
          </button>
        )}

        <div
          className="w-full h-full flex items-center justify-center origin-center transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            willChange: 'transform'
          }}
        >
          <svg
            viewBox="0 0 1020 450"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-[450px] select-none font-mono pointer-events-auto"
            style={{ shapeRendering: 'geometricPrecision' }}
          >
            <defs>
              <pattern id="sectionHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke={hatchColor} strokeWidth="1.2" />
              </pattern>
              <marker id="arrowStart" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
                <path d="M6,0 L0,3 L6,6 Z" fill={dimColor} />
              </marker>
              <marker id="arrowEnd" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill={dimColor} />
              </marker>
              <marker id="arrowStartHl" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
                <path d="M6,0 L0,3 L6,6 Z" fill={highlightColor} />
              </marker>
              <marker id="arrowEndHl" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill={highlightColor} />
              </marker>
            </defs>

            {/* =========================================================================
                VISTA 1 (ESQUERDA): FLANGE TIPO I (2-ØX / L8 OU CORPO / RETORNO W×H)
                Idêntico ao 1º desenho da Página 42 (2-ØX, BCD-E, L8)
                Origem: (X: 155, Y: 215)
                ========================================================================= */}
            <g id="catalog-view-1" transform="translate(155, 215)">
              <text x="0" y="-135" fill={strokeColor} fontSize="10.5" fontWeight="bold" textAnchor="middle">
                {isRoundNut ? '1. VISTA FRONTAL (S/ FLANGE)' : '1. FLANGE TIPO I (2-ØX / L8)'}
              </text>

              {/* Linhas de centro */}
              <line x1={-rFlange - 22} y1="0" x2={rFlange + 22} y2="0" stroke={centerLineColor} strokeWidth="1" strokeDasharray="12 3 2 3" />
              <line x1="0" y1={-rFlange - 22} x2="0" y2={rFlange + 22} stroke={centerLineColor} strokeWidth="1" strokeDasharray="12 3 2 3" />

              {!isRoundNut ? (
                <>
                  {/* Contorno Flange com 2 chanfros laterais verticais (L8) igual pág. 42 */}
                  <path
                    d={verticalDoubleFlatPath1}
                    fill={isBlueprint ? 'rgba(15, 29, 56, 0.7)' : 'rgba(15, 23, 42, 0.7)'}
                    stroke={highlightedDimension === 'L8' || highlightedDimension === 'F' ? highlightColor : strokeColor}
                    strokeWidth="2"
                  />

                  {/* Círculo BCD-E */}
                  <circle cx="0" cy="0" r={rBCD} fill="none" stroke={getDimStroke('BCD_E')} strokeWidth="1.1" strokeDasharray="5 3" />

                  {/* 2 Furos de Fixação (Topo e Base: 90° e 270°) */}
                  <circle cx="0" cy={-rBCD} r="6.5" fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1.5" />
                  <circle cx="0" cy={rBCD} r="6.5" fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1.5" />

                  {/* Chamada 2-ØX no furo superior */}
                  <path d={`M 4 ${-rBCD - 4} L 24 ${-rFlange - 18} L 78 ${-rFlange - 18}`} fill="none" stroke={dimColor} strokeWidth="1.2" />
                  <text x="28" y={-rFlange - 22} fill={dimColor} fontSize="10" fontWeight="bold">
                    2-Ø{X}
                  </text>

                  {/* Linha diagonal de chamada BCD-E igual página 42 */}
                  <line
                    x1={-rBCD * Math.cos(Math.PI / 7)}
                    y1={rBCD * Math.sin(Math.PI / 7)}
                    x2={rFlange + 36}
                    y2={-(rFlange * 0.48)}
                    stroke={getDimStroke('BCD_E')}
                    strokeWidth="1.1"
                  />
                  <text
                    x={rFlange + 5}
                    y={-(rFlange * 0.45)}
                    fill={getDimStroke('BCD_E')}
                    fontSize="9.5"
                    fontWeight="bold"
                  >
                    BCD {BCD}
                  </text>

                  {/* Cota inferior L8 (largura entre os chanfros planos) */}
                  <line x1={-flatW1} y1={yInt1 + 4} x2={-flatW1} y2={rFlange + 32} stroke={getDimStroke('L8')} strokeWidth="0.9" />
                  <line x1={flatW1} y1={yInt1 + 4} x2={flatW1} y2={rFlange + 32} stroke={getDimStroke('L8')} strokeWidth="0.9" />
                  <line
                    x1={-flatW1}
                    y1={rFlange + 26}
                    x2={flatW1}
                    y2={rFlange + 26}
                    stroke={getDimStroke('L8')}
                    strokeWidth="1.3"
                    markerStart="url(#arrowStart)"
                    markerEnd="url(#arrowEnd)"
                  />
                  <text x="0" y={rFlange + 22} fill={getDimStroke('L8')} fontSize="10" fontWeight="bold" textAnchor="middle">
                    L8 = {L8}
                  </text>
                </>
              ) : (
                <>
                  {/* Caso Cilíndrico sem flange (RSI/RDI/RSV/RSB) */}
                  <circle cx="0" cy="0" r={rBody} fill={isBlueprint ? 'rgba(15, 29, 56, 0.7)' : 'rgba(15, 23, 42, 0.7)'} stroke={strokeColor} strokeWidth="2.2" />
                  <text x="0" y={rBody + 28} fill={dimColor} fontSize="10" fontWeight="bold" textAnchor="middle">
                    Corpo Cilíndrico ØD = {D}g6
                  </text>
                </>
              )}

              {/* Círculo do Casulo ØD e Furo Interno Ød */}
              <circle cx="0" cy="0" r={rBody} fill="none" stroke={strokeColor} strokeWidth="1.6" />
              {/* Detalhe do chanfro / retorno lateral interno como na pág. 42 */}
              <line x1={rBody * 0.72} y1={-rBody * 0.62} x2={rBody * 0.72} y2={rBody * 0.62} stroke={strokeColor} strokeWidth="1.4" />
              <circle cx="0" cy="0" r={rNom} fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1.5" />
            </g>

            {/* =========================================================================
                VISTA 2 (CENTRO): FLANGE TIPO II (4-ØX ou 8-ØX COM ANGULAÇÃO 30° / 30°, BCD-E, L9)
                Idêntico ao 2º desenho da Página 42 (30° | 30°, 4-ØX, BCD-E, L9) e Pág. 181 (H max / W max)
                Origem: (X: 415, Y: 215)
                ========================================================================= */}
            <g id="catalog-view-2" transform="translate(415, 215)">
              <text x="0" y="-135" fill={strokeColor} fontSize="10.5" fontWeight="bold" textAnchor="middle">
                {isRoundNut
                  ? '2. SEÇÃO DO CANAL & RD DO FUSO'
                  : `2. FLANGE (${activeHoleAngles.length}-Ø${X} • ÂNGULO ${flangeAngle}° / ${flangeAngle}°)`}
              </text>

              {/* Linhas de centro principais */}
              <line x1={-rFlange - 24} y1="0" x2={rFlange + 24} y2="0" stroke={centerLineColor} strokeWidth="1" strokeDasharray="12 3 2 3" />
              <line x1="0" y1={-rFlange - 36} x2="0" y2={rFlange + 24} stroke={centerLineColor} strokeWidth="1" strokeDasharray="12 3 2 3" />

              {!isRoundNut ? (
                <>
                  {/* Linhas de centro radiais anguladas (30° p/ esq e 30° p/ dir a partir do eixo vertical) */}
                  <line
                    x1={-(rFlange + 30) * Math.sin((flangeAngle * Math.PI) / 180)}
                    y1={-(rFlange + 30) * Math.cos((flangeAngle * Math.PI) / 180)}
                    x2={(rFlange + 16) * Math.sin((flangeAngle * Math.PI) / 180)}
                    y2={(rFlange + 16) * Math.cos((flangeAngle * Math.PI) / 180)}
                    stroke={centerLineColor}
                    strokeWidth="0.9"
                    strokeDasharray="8 3 2 3"
                  />
                  <line
                    x1={(rFlange + 30) * Math.sin((flangeAngle * Math.PI) / 180)}
                    y1={-(rFlange + 30) * Math.cos((flangeAngle * Math.PI) / 180)}
                    x2={-(rFlange + 16) * Math.sin((flangeAngle * Math.PI) / 180)}
                    y2={(rFlange + 16) * Math.cos((flangeAngle * Math.PI) / 180)}
                    stroke={centerLineColor}
                    strokeWidth="0.9"
                    strokeDasharray="8 3 2 3"
                  />

                  {/* Arcos de Cota de Angulação 30° | 30° no topo (Exatamente como no print da Página 42!) */}
                  <path
                    d={`M ${-(rFlange + 18) * Math.sin((flangeAngle * Math.PI) / 180)} ${-(rFlange + 18) * Math.cos((flangeAngle * Math.PI) / 180)} A ${rFlange + 18} ${rFlange + 18} 0 0 1 0 ${-(rFlange + 18)}`}
                    fill="none"
                    stroke={dimColor}
                    strokeWidth="1.2"
                  />
                  <path
                    d={`M 0 ${-(rFlange + 18)} A ${rFlange + 18} ${rFlange + 18} 0 0 1 ${(rFlange + 18) * Math.sin((flangeAngle * Math.PI) / 180)} ${-(rFlange + 18) * Math.cos((flangeAngle * Math.PI) / 180)}`}
                    fill="none"
                    stroke={dimColor}
                    strokeWidth="1.2"
                  />
                  <text x="-22" y={-rFlange - 23} fill={dimColor} fontSize="10" fontWeight="bold" textAnchor="middle">
                    {flangeAngle}°
                  </text>
                  <text x="22" y={-rFlange - 23} fill={dimColor} fontSize="10" fontWeight="bold" textAnchor="middle">
                    {flangeAngle}°
                  </text>

                  {/* Contorno da Flange (Duplo chanfro L9 ou Circular completo para Heavy Load) */}
                  {isHeavyLoad || Nom >= 63 ? (
                    <circle
                      cx="0"
                      cy="0"
                      r={rFlange}
                      fill={isBlueprint ? 'rgba(15, 29, 56, 0.7)' : 'rgba(15, 23, 42, 0.7)'}
                      stroke={highlightedDimension === 'F' ? highlightColor : strokeColor}
                      strokeWidth="2"
                    />
                  ) : (
                    <path
                      d={verticalDoubleFlatPath2}
                      fill={isBlueprint ? 'rgba(15, 29, 56, 0.7)' : 'rgba(15, 23, 42, 0.7)'}
                      stroke={highlightedDimension === 'L9' || highlightedDimension === 'F' ? highlightColor : strokeColor}
                      strokeWidth="2"
                    />
                  )}

                  {/* Círculo BCD-E */}
                  <circle
                    cx="0"
                    cy="0"
                    r={rBCD}
                    fill="none"
                    stroke={getDimStroke('BCD_E')}
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                  />

                  {/* Furos de Fixação (4-ØX ou 8-ØX) */}
                  {activeHoleAngles.map((ang, idx) => {
                    const rad = (ang * Math.PI) / 180;
                    const hx = rBCD * Math.cos(rad);
                    const hy = -rBCD * Math.sin(rad);
                    return (
                      <g key={idx}>
                        <circle
                          cx={hx}
                          cy={hy}
                          r="6"
                          fill={isBlueprint ? '#070d19' : '#020617'}
                          stroke={highlightedDimension === 'X' ? highlightColor : strokeColor}
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}

                  {/* Chamada 4-ØX ou 8-ØX THRU */}
                  <path
                    d={`M ${-rBCD * Math.sin((flangeAngle * Math.PI) / 180)} ${-rBCD * Math.cos((flangeAngle * Math.PI) / 180) - 5} L ${-rFlange - 10} ${-rFlange - 36} L ${-rFlange + 48} ${-rFlange - 36}`}
                    fill="none"
                    stroke={dimColor}
                    strokeWidth="1.2"
                  />
                  <text x={-rFlange - 8} y={-rFlange - 40} fill={dimColor} fontSize="10" fontWeight="bold">
                    {activeHoleAngles.length}-Ø{X}
                  </text>

                  {/* Chamada BCD-E */}
                  <line
                    x1={-rBCD * Math.cos(Math.PI / 8)}
                    y1={rBCD * Math.sin(Math.PI / 8)}
                    x2={rFlange + 42}
                    y2={-(rFlange * 0.35)}
                    stroke={getDimStroke('BCD_E')}
                    strokeWidth="1.2"
                  />
                  <text
                    x={rFlange + 6}
                    y={-(rFlange * 0.38)}
                    fill={getDimStroke('BCD_E')}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    BCD-E = {BCD}
                  </text>

                  {/* Cota Inferior L9 (ou H max / W max nas séries com tubo saliente / Heavy Load) */}
                  <line x1={-flatW2} y1={yInt2 + 4} x2={-flatW2} y2={rFlange + 32} stroke={getDimStroke('L9')} strokeWidth="0.9" />
                  <line x1={flatW2} y1={yInt2 + 4} x2={flatW2} y2={rFlange + 32} stroke={getDimStroke('L9')} strokeWidth="0.9" />
                  <line
                    x1={-flatW2}
                    y1={rFlange + 26}
                    x2={flatW2}
                    y2={rFlange + 26}
                    stroke={getDimStroke('L9')}
                    strokeWidth="1.3"
                    markerStart="url(#arrowStart)"
                    markerEnd="url(#arrowEnd)"
                  />
                  <text x="0" y={rFlange + 22} fill={getDimStroke('L9')} fontSize="10" fontWeight="bold" textAnchor="middle">
                    {nut.L9 ? `L9 = ${L9}` : nut.H ? `H=${H} / W=${W}` : `L9 = ${L9}`}
                  </text>
                </>
              ) : (
                <>
                  {/* Para RSI sem flange: Mostra concentricidade ØD, PCD, Ød e RD */}
                  <circle cx="0" cy="0" r={rBody} fill="none" stroke={strokeColor} strokeWidth="2" />
                  <circle cx="0" cy="0" r={rPCD} fill="none" stroke={dimColor} strokeWidth="1.2" strokeDasharray="4 2" />
                  <circle cx="0" cy="0" r={rNom} fill="none" stroke={strokeColor} strokeWidth="1.4" />
                  <circle cx="0" cy="0" r={rRD} fill="none" stroke="#22c55e" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x="0" y={rBody + 26} fill="#22c55e" fontSize="10" fontWeight="bold" textAnchor="middle">
                    PCD={nut.PCD} | RD={nut.RD} mm
                  </text>
                </>
              )}

              {/* Círculo do Casulo ØD e Furo Interno Ød */}
              <circle cx="0" cy="0" r={rBody} fill="none" stroke={strokeColor} strokeWidth="1.6" />
              <line x1={rBody * 0.72} y1={-rBody * 0.62} x2={rBody * 0.72} y2={rBody * 0.62} stroke={strokeColor} strokeWidth="1.4" />
              <circle cx="0" cy="0" r={rNom} fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1.5" />
            </g>

            {/* =========================================================================
                VISTA 3 (DIREITA): VISTA LATERAL COM TODAS AS COTAS DO CATÁLOGO
                (L, T, L1, ØF, PCD, Ød, RD, ØD(g6), WIPER BOTH ENDS)
                Idêntico ao 3º desenho da Página 42 e Página 181
                Origem: (X: 690, Y: 215)
                ========================================================================= */}
            <g id="catalog-view-3" transform="translate(690, 215)">
              <text x={scL / 2} y="-135" fill={strokeColor} fontSize="10.5" fontWeight="bold" textAnchor="middle">
                3. VISTA LATERAL COTADA (L, T, L1, ØF, PCD, Ød, RD, ØD g6)
              </text>

              {/* Linha de Centro Horizontal */}
              <line x1="-85" y1="0" x2={scL + 95} y2="0" stroke={centerLineColor} strokeWidth="1.1" strokeDasharray="16 4 3 4" />

              {/* Eixo do Fuso de Esferas com Roscas (Esquerda e Direita da Castanha) */}
              <g opacity="0.88">
                {/* Rosca esquerda saindo da flange */}
                <rect x="-46" y={-scNom / 2} width="46" height={scNom} fill={isBlueprint ? 'rgba(15, 29, 56, 0.5)' : 'rgba(15, 23, 42, 0.5)'} stroke={strokeColor} strokeWidth="1.3" />
                {/* Linhas helicoidais do canal do fuso (Esquerda) */}
                {[-36, -24, -12].map((xPos, i) => (
                  <g key={`th-l-${i}`}>
                    <line x1={xPos} y1={-scNom / 2} x2={xPos + 6} y2={scNom / 2} stroke={strokeColor} strokeWidth="1.1" />
                    <circle cx={xPos + 3} cy={-scPCD / 2} r="3.2" fill={isBlueprint ? '#0b1528' : '#0f172a'} stroke={dimColor} strokeWidth="1.1" />
                    <circle cx={xPos + 3} cy={scPCD / 2} r="3.2" fill={isBlueprint ? '#0b1528' : '#0f172a'} stroke={dimColor} strokeWidth="1.1" />
                  </g>
                ))}

                {/* Rosca direita saindo do corpo da castanha */}
                <rect x={scL} y={-scNom / 2} width="52" height={scNom} fill={isBlueprint ? 'rgba(15, 29, 56, 0.5)' : 'rgba(15, 23, 42, 0.5)'} stroke={strokeColor} strokeWidth="1.3" />
                {/* Linhas helicoidais do canal do fuso (Direita) */}
                {[scL + 10, scL + 22, scL + 34].map((xPos, i) => (
                  <g key={`th-r-${i}`}>
                    <line x1={xPos} y1={-scNom / 2} x2={xPos + 6} y2={scNom / 2} stroke={strokeColor} strokeWidth="1.1" />
                  </g>
                ))}

                {/* Linhas tracejadas do Diâmetro da Raiz RD ao longo do fuso */}
                <line x1="-46" y1={-scRD / 2} x2={scL + 52} y2={-scRD / 2} stroke="#22c55e" strokeWidth="1" strokeDasharray="3 2" opacity="0.75" />
                <line x1="-46" y1={scRD / 2} x2={scL + 52} y2={scRD / 2} stroke="#22c55e" strokeWidth="1" strokeDasharray="3 2" opacity="0.75" />
              </g>

              {/* Flange da Castanha (se não for cilíndrica RSI) */}
              {!isRoundNut ? (
                <g>
                  <rect
                    x="0"
                    y={-scF / 2}
                    width={scT}
                    height={scF}
                    fill={isBlueprint ? 'rgba(15, 29, 56, 0.85)' : 'rgba(15, 23, 42, 0.85)'}
                    stroke={highlightedDimension === 'F' || highlightedDimension === 'T' ? highlightColor : strokeColor}
                    strokeWidth="2"
                  />
                  {/* Linhas diagonais cruzadas na flange exatamente como no desenho da página 42 */}
                  <line x1="0" y1={-scD / 2} x2={scT} y2={-scNom / 2} stroke={strokeColor} strokeWidth="1" opacity="0.7" />
                  <line x1={scT} y1={-scD / 2} x2="0" y2={-scNom / 2} stroke={strokeColor} strokeWidth="1" opacity="0.7" />
                  <line x1="0" y1={scD / 2} x2={scT} y2={scNom / 2} stroke={strokeColor} strokeWidth="1" opacity="0.7" />
                  <line x1={scT} y1={scD / 2} x2="0" y2={scNom / 2} stroke={strokeColor} strokeWidth="1" opacity="0.7" />
                </g>
              ) : null}

              {/* Corpo Cilíndrico Preciso L1 × ØD(g6) */}
              <rect
                x={scT}
                y={-scD / 2}
                width={scL1}
                height={scD}
                fill={isBlueprint ? 'rgba(15, 29, 56, 0.78)' : 'rgba(15, 23, 42, 0.78)'}
                stroke={highlightedDimension === 'D' || highlightedDimension === 'L1' || highlightedDimension === 'L' ? highlightColor : strokeColor}
                strokeWidth="2"
              />

              {/* Placa / Tubo / Cassete de Recirculação no Corpo da Castanha (igual figura da pág. 42 / 181) */}
              <g>
                <rect
                  x={scT + 8}
                  y={-scD * 0.28}
                  width={Math.max(scL1 - 26, 24)}
                  height={scD * 0.56}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.4"
                />
                {/* Parafusos de fixação do retorno (+) */}
                <circle cx={scT + 16} cy={-scD * 0.14} r="4" fill="none" stroke={strokeColor} strokeWidth="1.2" />
                <circle cx={scT + Math.max(scL1 - 26, 24)} cy={scD * 0.14} r="4" fill="none" stroke={strokeColor} strokeWidth="1.2" />
                {/* Rasgo do raspador (Wiper) na extremidade direita */}
                <line x1={scL - 12} y1={-scD / 2} x2={scL - 12} y2={scD / 2} stroke={strokeColor} strokeWidth="1.3" />
              </g>

              {/* ---------------- COTAS SUPERIORES: L (TOTAL), T (FLANGE) e L1 (CORPO) ---------------- */}
              {/* Linhas de extensão verticais */}
              <line x1="0" y1={-(isRoundNut ? scD / 2 : scF / 2) - 4} x2="0" y2="-112" stroke={dimColor} strokeWidth="0.9" />
              {!isRoundNut && (
                <line x1={scT} y1={-scF / 2 - 4} x2={scT} y2="-86" stroke={dimColor} strokeWidth="0.9" />
              )}
              <line x1={scL} y1={-scD / 2 - 4} x2={scL} y2="-112" stroke={dimColor} strokeWidth="0.9" />

              {/* Cota T e L1 */}
              {!isRoundNut && (
                <>
                  <line
                    x1="0"
                    y1="-80"
                    x2={scT}
                    y2="-80"
                    stroke={getDimStroke('T')}
                    strokeWidth="1.3"
                    markerStart="url(#arrowStart)"
                    markerEnd="url(#arrowEnd)"
                  />
                  <text x={scT / 2} y="-84" fill={getDimStroke('T')} fontSize="10" fontWeight="bold" textAnchor="middle">
                    T={T}
                  </text>
                </>
              )}

              <line
                x1={scT}
                y1="-80"
                x2={scL}
                y2="-80"
                stroke={getDimStroke('L1')}
                strokeWidth="1.3"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text x={scT + scL1 / 2} y="-84" fill={getDimStroke('L1')} fontSize="10" fontWeight="bold" textAnchor="middle">
                L1 = {L1}
              </text>

              {/* Cota L (Comprimento Total) */}
              <line
                x1="0"
                y1="-105"
                x2={scL}
                y2="-105"
                stroke={getDimStroke('L')}
                strokeWidth="1.5"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text x={scL / 2} y="-110" fill={getDimStroke('L')} fontSize="11" fontWeight="bold" textAnchor="middle">
                L = {L} mm
              </text>

              {/* ---------------- COTAS ESQUERDAS: ØF (FLANGE) e PCD ---------------- */}
              {!isRoundNut && (
                <>
                  <line x1="0" y1={-scF / 2} x2="-82" y2={-scF / 2} stroke={getDimStroke('F')} strokeWidth="0.9" />
                  <line x1="0" y1={scF / 2} x2="-82" y2={scF / 2} stroke={getDimStroke('F')} strokeWidth="0.9" />
                  <line
                    x1="-76"
                    y1={-scF / 2}
                    x2="-76"
                    y2={scF / 2}
                    stroke={getDimStroke('F')}
                    strokeWidth="1.4"
                    markerStart="url(#arrowStart)"
                    markerEnd="url(#arrowEnd)"
                  />
                  <text x="-80" y="4" fill={getDimStroke('F')} fontSize="10.5" fontWeight="bold" textAnchor="end">
                    ØF={F}
                  </text>
                </>
              )}

              {/* Cota PCD nas esferas da esquerda (igual página 42) */}
              <line x1="-33" y1={-scPCD / 2} x2="-58" y2={-scPCD / 2} stroke={getDimStroke('PCD')} strokeWidth="0.9" />
              <line x1="-33" y1={scPCD / 2} x2="-58" y2={scPCD / 2} stroke={getDimStroke('PCD')} strokeWidth="0.9" />
              <line
                x1="-54"
                y1={-scPCD / 2}
                x2="-54"
                y2={scPCD / 2}
                stroke={getDimStroke('PCD')}
                strokeWidth="1.2"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text x="-56" y="-6" fill={getDimStroke('PCD')} fontSize="9.5" fontWeight="bold" textAnchor="end">
                PCD {nut.PCD}
              </text>

              {/* ---------------- COTAS DIREITAS: Ød (NOMINAL) e RD (RAIZ DO FUSO) ---------------- */}
              <line x1={scL + 52} y1={-scNom / 2} x2={scL + 84} y2={-scNom / 2} stroke={getDimStroke('Nominal')} strokeWidth="0.9" />
              <line x1={scL + 52} y1={scNom / 2} x2={scL + 84} y2={scNom / 2} stroke={getDimStroke('Nominal')} strokeWidth="0.9" />
              <line
                x1={scL + 78}
                y1={-scNom / 2}
                x2={scL + 78}
                y2={scNom / 2}
                stroke={getDimStroke('Nominal')}
                strokeWidth="1.3"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text x={scL + 82} y="-2" fill={getDimStroke('Nominal')} fontSize="10" fontWeight="bold">
                Ød={Nom}
              </text>
              <text x={scL + 82} y="11" fill="#22c55e" fontSize="9.5" fontWeight="bold">
                RD={nut.RD}
              </text>

              {/* ---------------- CHAMADAS INFERIORES: ØD(g6) e WIPER BOTH ENDS ---------------- */}
              {/* Chamada ØD(g6) */}
              <path
                d={`M ${scT + 22} ${scD / 2} L ${scT + 22} ${scF / 2 + 28} L ${scT + 92} ${scF / 2 + 28}`}
                fill="none"
                stroke={getDimStroke('D')}
                strokeWidth="1.3"
                markerStart="url(#arrowStart)"
              />
              <text x={scT + 26} y={scF / 2 + 24} fill={getDimStroke('D')} fontSize="10.5" fontWeight="bold">
                ØD(g6) = {D}
              </text>

              {/* Chamada WIPER BOTH ENDS */}
              <path
                d={`M ${scL - 6} ${scD / 2} L ${scL - 6} ${scF / 2 + 28} L ${scL + 95} ${scF / 2 + 28}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.2"
                markerStart="url(#arrowStart)"
              />
              <text x={scL - 2} y={scF / 2 + 24} fill={strokeColor} fontSize="9.5" fontWeight="bold">
                WIPER BOTH ENDS
              </text>
            </g>

            {/* Rodapé Técnico Integrado na Prancha */}
            <g transform="translate(20, 422)">
              <rect x="0" y="-18" width="980" height="32" fill={isBlueprint ? 'rgba(7, 13, 25, 0.9)' : 'rgba(2, 6, 23, 0.9)'} rx="4" stroke={isBlueprint ? '#1e3a8a' : '#334155'} />
              <text x="14" y="2" fill={isBlueprint ? '#93c5fd' : '#cbd5e1'} fontSize="10">
                {`CATÁLOGO HIWIN S99TE22-2009 (${nut.CatalogPage || 'Pág. 42'}) | MODELO: ${nut.Series || 'FSZ'} ${nut.Modelo} | Ød=${nut.Nominal}mm | Passo=${nut.Passo}mm | Esfera=Ø${nut.Dia_Esfera}mm | PCD=${nut.PCD}mm | RD=${nut.RD}mm | C=${parseInt(nut.Carga_Din_C).toLocaleString()} kgf | Co=${parseInt(nut.Carga_Est_Co).toLocaleString()} kgf${nut.Allowable_Axial_Load_kN ? ` | Axial Adm.=${nut.Allowable_Axial_Load_kN} kN` : ''}`}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Interactive GD&T Dimensions Bar */}
      <div className="p-2.5 sm:p-3 bg-slate-950/90 border-t border-slate-800 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
        <div className="flex items-center text-slate-400 font-mono text-[11px] sm:text-xs mr-1">
          <Info className="w-3.5 h-3.5 mr-1 text-cyan-400 shrink-0" />
          <span>Cotas do desenho sincronizadas c/ o modelo:</span>
        </div>

        {[
          { key: 'L', label: `L = ${L}mm` },
          { key: 'L1', label: `L1 = ${L1}mm` },
          { key: 'D', label: `ØD(g6) = ${D}mm` },
          ...(!isRoundNut
            ? [
                { key: 'F', label: `ØF = ${F}mm` },
                { key: 'T', label: `T = ${T}mm` },
                { key: 'BCD_E', label: `BCD-E = ${BCD}mm` },
                { key: 'L8', label: `L8 = ${L8}mm` },
                { key: 'L9', label: `L9 = ${L9}mm` }
              ]
            : []),
          { key: 'PCD', label: `PCD = ${nut.PCD}mm` },
          { key: 'Nominal', label: `Ød = ${Nom}mm / RD = ${nut.RD}mm` }
        ].map(item => (
          <button
            key={item.key}
            onMouseEnter={() => setHighlightedDimension(item.key)}
            onMouseLeave={() => setHighlightedDimension(null)}
            onClick={() => setHighlightedDimension(highlightedDimension === item.key ? null : item.key)}
            className={`px-2 py-0.5 rounded-md font-mono text-[11px] transition-colors border cursor-pointer tabular-nums ${
              highlightedDimension === item.key
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-md font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tolerances Modal */}
      {showTolerancesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Tolerâncias ISO de Usinagem de Pontas de Fuso & RD
                </h3>
              </div>
              <button
                onClick={() => setShowTolerancesModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-emerald-300">
                  <span>Regra do Diâmetro da Raiz (RD = {nut.RD} mm):</span>
                  <span>Usinagem Espiga &lt; RD - 0.5mm</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Para castanhas com retorno interno (FSI, FDI, RSI, RDI) ou tampão (FSH), o diâmetro do assento do rolamento adjacente deve ser 0.5 a 1.0 mm menor que o RD (máx Ø{(parseFloat(nut.RD) - 0.5).toFixed(2)} mm).
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-cyan-300">
                  <span>Assento do Rolamento Fixo (Lado Motor):</span>
                  <span>js5 / k5</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Ajuste com interferência leve para eliminar batimento radial.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-amber-300">
                  <span>Alojamento Externo da Castanha ØD ({nut.D} mm):</span>
                  <span>Eixo g6 / Furo H7</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  O diâmetro externo do casulo D é retificado com tolerância ISO g6 sobre o comprimento preciso L1 ({L1} mm).
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowTolerancesModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs transition-colors cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
