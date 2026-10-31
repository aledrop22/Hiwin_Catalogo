import React, { useState, useRef } from 'react';
import { BallScrewNut } from '../types';
import { Maximize2, ZoomIn, ZoomOut, RotateCcw, Info, Move, Crosshair, Camera, Compass, Download, SlidersHorizontal, X as CloseIcon, CheckCircle2 } from 'lucide-react';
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

  // Check if nut is Round / Cylindrical without flange (RSI series)
  const isRoundNut = specs.shape === 'cylindrical';

  // Dimension values in mm
  const D = parseFloat(nut.D) || 50;
  const L = parseFloat(nut.L) || 60;
  const F = parseFloat(nut.F) || (isRoundNut ? D : 76);
  const T = parseFloat(nut.T) || (isRoundNut ? 0 : 12);
  const BCD = parseFloat(nut.BCD_E) || (isRoundNut ? 0 : 63);
  const Nom = parseFloat(nut.Nominal) || 32;
  const RD = parseFloat(nut.RD) || Nom * 0.85;
  const X = parseFloat(nut.X || '6.6') || 6.6;
  const Y = parseFloat(nut.Y || '11') || 11;
  const Z = parseFloat(nut.Z || '6.5') || 6.5;
  const W = parseFloat(nut.W || '38') || 38;
  const H = parseFloat(nut.H || '30') || 30;
  const oilHoleThread = T < 12 || isRoundNut ? 'M6×1P' : '1/8 PT';
  const isExternalTube = (nut.Series === 'FSV' || nut.Series === 'FDV') && !isRoundNut;

  // Responsive scale factors to prevent ANY overlapping regardless of diameter
  const maxDimLong = Math.max(isRoundNut ? D : F, L, 65);
  const kLong = Math.min(2.1, Math.max(0.68, 160 / maxDimLong));
  
  const maxDimFront = Math.max(isRoundNut ? D : F, 50);
  const kFront = Math.min(2.1, Math.max(0.68, 150 / maxDimFront));

  // Scaled dimensions for longitudinal view
  const scL = L * kLong;
  const scF = F * kLong;
  const scT = isRoundNut ? 0 : Math.max(T * kLong, 9);
  const scD = D * kLong;
  const scNom = Nom * kLong;
  const scRD = RD * kLong;

  // Scaled dimensions for front view
  const scFrontF = F * kFront;
  const scFrontD = D * kFront;
  const scFrontBCD = BCD * kFront;
  const scFrontNom = Nom * kFront;
  const scFrontX = Math.max(X * kFront, 4.5);
  const scFrontY = Math.max(Y * kFront, 7.5);

  const isBlueprint = drawingMode === 'blueprint';
  const bgClass = isBlueprint ? 'bg-[#0f1d38] text-cyan-200' : 'bg-slate-900 text-slate-200';
  const strokeColor = isBlueprint ? '#38bdf8' : '#e2e8f0';
  const centerLineColor = '#ef4444';
  const dimColor = '#f59e0b';
  const highlightColor = '#22c55e';
  const hatchColor = isBlueprint ? 'rgba(56, 189, 248, 0.18)' : 'rgba(226, 232, 240, 0.18)';

  const getDimStroke = (dimName: string) => {
    return highlightedDimension === dimName ? highlightColor : dimColor;
  };

  // Coordinates for collision-free dimensions in longitudinal view
  const yDimT = scF / 2 + 18;
  const yDimL = (isRoundNut ? scD / 2 : scF / 2) + (isRoundNut ? 28 : 46);
  const xDimF = -34;
  const xDimD = scL + 26;

  // Coordinates for collision-free leader line in front view
  const rFlange = scFrontF / 2;
  const rBCD = scFrontBCD / 2;
  const leaderStartX = -rBCD * Math.cos(Math.PI / 6);
  const leaderStartY = -rBCD * Math.sin(Math.PI / 6);
  const leaderOutX = -(rFlange + 24);
  const leaderOutY = -(rFlange * 0.65 + 20);
  const leaderShelfX = leaderOutX - 35;

  // CAD Interactive Pan & Zoom handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Left or middle mouse click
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
    // Zoom in / out smoothly with mouse wheel centered
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.88;
    setZoom(prev => Math.min(4.0, Math.max(0.5, Number((prev * factor).toFixed(2)))));
  };

  const handleDoubleClick = () => {
    // Double click to fit / reset position & zoom
    setPan({ x: 0, y: 0 });
    setZoom(1);
  };

  const handleReset = () => {
    setPan({ x: 0, y: 0 });
    setZoom(1);
  };

  const flatH = Math.min(rFlange * 0.82, Math.max(scFrontD / 2 + 5, rFlange * 0.76));
  const xInt = Math.sqrt(Math.max(4, rFlange * rFlange - flatH * flatH));
  const doubleFlatPath = `M ${-xInt} ${-flatH} L ${xInt} ${-flatH} A ${rFlange} ${rFlange} 0 0 1 ${xInt} ${flatH} L ${-xInt} ${flatH} A ${rFlange} ${rFlange} 0 0 1 ${-xInt} ${-flatH} Z`;

  if (displayMode === 'realistic') {
    return (
      <div className="flex flex-col h-full space-y-2">
        <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2 bg-slate-950/90 border border-slate-800 rounded-xl text-xs gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-slate-200 tracking-wide">
              FOTO & VISUAL TÉCNICO 3D — HIWIN {nut.Modelo}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950 text-cyan-300 border border-blue-800/60 font-semibold">
              {specs.shapeLabel}
            </span>
          </div>

          <div className="flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => setDisplayMode('cad')}
              className="px-2.5 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1.5 text-slate-400 hover:text-white"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Esboço CAD 2D</span>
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

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 text-xs font-mono gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="font-semibold text-slate-200 tracking-wide truncate">
            ESBOÇO CAD 2D — HIWIN {nut.Modelo} ({isRoundNut ? 'Série RSI Sem Flange' : nut.Series || 'FSV'})
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            isRoundNut ? 'bg-amber-950 text-amber-300 border border-amber-800' : 'bg-cyan-950 text-cyan-300 border border-cyan-800/50'
          }`}>
            {specs.shapeCode}
          </span>
        </div>

        {/* View mode & CAD Zoom buttons */}
        <div className="flex items-center gap-2">
          {/* Switcher CAD vs Realistic Photo */}
          <div className="flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => setDisplayMode('cad')}
              className="px-2 py-1 rounded text-xs transition-all cursor-pointer flex items-center gap-1 bg-blue-600 text-white font-medium"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>CAD 2D</span>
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
              CAD Escuro
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Tolerâncias de Usinagem Pop-up */}
            <button
              onClick={() => setShowTolerancesModal(true)}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
              title="Verificar tolerâncias ISO de usinagem das pontas de fuso (js5, k5, h6, g6)"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Tolerâncias de Pontas</span>
              <span className="sm:hidden">Tolerâncias</span>
            </button>

            {/* Native DXF Export Button */}
            <button
              onClick={() => downloadDxfFile(nut)}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold flex items-center gap-1 transition-all shadow cursor-pointer"
              title="Baixar arquivo .DXF 2D vetorial (compatível com softwares CAD e Corte a Laser)"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.DXF 2D</span>
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-0.5 border border-slate-800">
            <button
              onClick={() => setZoom(z => Math.max(0.5, Number((z - 0.2).toFixed(2))))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
              title="Diminuir Zoom (-)"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[11px] text-slate-400 w-10 text-center font-mono">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(z => Math.min(4.0, Number((z + 0.2).toFixed(2))))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
              title="Aumentar Zoom (+)"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleReset}
              className="p-1 hover:bg-slate-800 rounded text-slate-300 cursor-pointer"
              title="Enquadrar / Resetar Posição (Duplo clique na tela)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* SVG Canvas Area with full CAD Pan & Zoom */}
      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
        className={`relative flex-1 w-full min-h-[350px] overflow-hidden p-2 sm:p-4 flex items-center justify-center select-none ${bgClass} ${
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

        {/* CAD Canvas Navigation Overlay Hints */}
        <div className="absolute top-3 left-3 pointer-events-none bg-slate-950/70 backdrop-blur-xs border border-slate-800/80 px-2.5 py-1.5 rounded-lg text-[10px] text-slate-300 font-mono flex items-center gap-2">
          <Move className="w-3 h-3 text-cyan-400 shrink-0" />
          <span>Arraste para mover • Scroll do mouse para zoom • 2x clique para centralizar</span>
        </div>

        {/* Reset Pan button floating on bottom right */}
        {(pan.x !== 0 || pan.y !== 0 || zoom !== 1) && (
          <button
            onClick={handleReset}
            className="absolute bottom-3 right-3 bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-mono px-2.5 py-1 rounded-lg border border-blue-400/40 shadow-lg flex items-center gap-1.5 cursor-pointer z-10"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Enquadrar Desenho</span>
          </button>
        )}

        {/* Scalable & Pannable SVG Viewport */}
        <div 
          className="w-full h-full flex items-center justify-center origin-center transition-transform duration-75"
          style={{ 
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            willChange: 'transform'
          }}
        >
          <svg
            viewBox="0 0 860 440"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-[440px] select-none font-mono pointer-events-auto"
            style={{ shapeRendering: 'geometricPrecision' }}
          >
            <defs>
              {/* Hatch pattern for section cut */}
              <pattern id="sectionHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke={hatchColor} strokeWidth="1.2" />
              </pattern>
              {/* Arrow markers for dimensions */}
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
                VISTA 1: CORTE LONGITUDINAL LATERAL (A-A)
                Origem: (X: 210, Y: 210)
                ========================================================================= */}
            <g id="longitudinal-cut-view" transform="translate(210, 210)">
              {/* Linha de Centro do Fuso (Traceço e Ponto Vermelho) */}
              <line
                x1="-80"
                y1="0"
                x2={scL + 110}
                y2="0"
                stroke={centerLineColor}
                strokeWidth="1.2"
                strokeDasharray="16 4 3 4"
              />

              {/* Corpo do Fuso de Esferas (Passando por dentro da castanha) */}
              <rect
                x="-65"
                y={-scNom / 2}
                width={scL + 95}
                height={scNom}
                fill="none"
                stroke={isBlueprint ? '#38bdf8' : '#94a3b8'}
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.5"
              />
              {/* Diâmetro Primitivo RD */}
              <rect
                x="-65"
                y={-scRD / 2}
                width={scL + 95}
                height={scRD}
                fill="none"
                stroke={isBlueprint ? '#0284c7' : '#64748b'}
                strokeWidth="1"
                strokeDasharray="2 2"
                opacity="0.4"
              />

              {/* Se NÃO for RSI (Castanhas com Flange: FSV, FSW, FSI, FDI, FDV) */}
              {!isRoundNut ? (
                <>
                  {/* Castanha: Flange (Retângulo de scT x scF) */}
                  <rect
                    x="0"
                    y={-scF / 2}
                    width={scT}
                    height={scF}
                    fill="url(#sectionHatch)"
                    stroke={highlightedDimension === 'F' || highlightedDimension === 'T' ? highlightColor : strokeColor}
                    strokeWidth="2"
                    rx="1"
                    onMouseEnter={() => setHighlightedDimension('T')}
                    onMouseLeave={() => setHighlightedDimension(null)}
                  />

                  {/* Castanha: Corpo Cilíndrico (Retângulo de (scL - scT) x scD) */}
                  <rect
                    x={scT}
                    y={-scD / 2}
                    width={Math.max(scL - scT, 15)}
                    height={scD}
                    fill="url(#sectionHatch)"
                    stroke={highlightedDimension === 'D' || highlightedDimension === 'L' ? highlightColor : strokeColor}
                    strokeWidth="2"
                    rx="1"
                    onMouseEnter={() => setHighlightedDimension('D')}
                    onMouseLeave={() => setHighlightedDimension(null)}
                  />

                  {/* Furos de Fixação no Flange (Corte) */}
                  <rect x="0" y={-(scFrontBCD * kLong / kFront) / 2 - 3} width={scT} height="6" fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1" />
                  <rect x="0" y={(scFrontBCD * kLong / kFront) / 2 - 3} width={scT} height="6" fill={isBlueprint ? '#070d19' : '#020617'} stroke={strokeColor} strokeWidth="1" />
                </>
              ) : (
                /* Se for RSI: Castanha 100% CILÍNDRICA SEM FLANGE (Extensão completa de 0 a scL com diâmetro scD) */
                <rect
                  x="0"
                  y={-scD / 2}
                  width={scL}
                  height={scD}
                  fill="url(#sectionHatch)"
                  stroke={highlightedDimension === 'D' || highlightedDimension === 'L' ? highlightColor : strokeColor}
                  strokeWidth="2"
                  rx="1"
                  onMouseEnter={() => setHighlightedDimension('D')}
                  onMouseLeave={() => setHighlightedDimension(null)}
                />
              )}

              {/* Furo Central Passante (Diâmetro Interno para Fuso) */}
              <rect
                x="0"
                y={-scNom / 2}
                width={scL}
                height={scNom}
                fill={isBlueprint ? '#070d19' : '#020617'}
                stroke={strokeColor}
                strokeWidth="1.4"
              />

              {/* Sistema de Recirculação */}
              {isExternalTube ? (
                <g 
                  className="cursor-pointer"
                  onMouseEnter={() => setHighlightedDimension('W')}
                  onMouseLeave={() => setHighlightedDimension(null)}
                >
                  <rect
                    x={scT + 4}
                    y={-scD / 2 - 12}
                    width={Math.max(scL - scT - 8, 18)}
                    height="12"
                    rx="3"
                    fill={isBlueprint ? 'rgba(56, 189, 248, 0.25)' : 'rgba(148, 163, 184, 0.25)'}
                    stroke={highlightedDimension === 'W' || highlightedDimension === 'H' ? highlightColor : strokeColor}
                    strokeWidth="1.4"
                  />
                  <circle cx={scT + 10} cy={-scD / 2 - 6} r="2" fill={strokeColor} />
                  <circle cx={scT + Math.max(scL - scT - 14, 12)} cy={-scD / 2 - 6} r="2" fill={strokeColor} />
                  <text 
                    x={scT + (scL - scT) / 2} 
                    y={-scD / 2 - 16} 
                    fill={highlightedDimension === 'W' ? highlightColor : (isBlueprint ? '#7dd3fc' : '#cbd5e1')} 
                    fontSize="9.5" 
                    textAnchor="middle"
                  >
                    Tubo Ext. (W={W}, H={H})
                  </text>
                </g>
              ) : (
                <g>
                  {/* Defletor interno embutido (Série FSI, FSW, FDI e RSI) */}
                  <line 
                    x1={isRoundNut ? 12 : scT + 8} 
                    y1={-scNom / 2} 
                    x2={isRoundNut ? 20 : scT + 16} 
                    y2={-scD / 2 + 4} 
                    stroke="#38bdf8" 
                    strokeWidth="1.2" 
                    strokeDasharray="3 2" 
                  />
                  <line 
                    x1={scL - (isRoundNut ? 20 : 16)} 
                    y1={-scNom / 2} 
                    x2={scL - (isRoundNut ? 12 : 8)} 
                    y2={-scD / 2 + 4} 
                    stroke="#38bdf8" 
                    strokeWidth="1.2" 
                    strokeDasharray="3 2" 
                  />
                  <text 
                    x={isRoundNut ? scL / 2 : scT + (scL - scT) / 2} 
                    y={-scD / 2 - 8} 
                    fill={isBlueprint ? '#7dd3fc' : '#cbd5e1'} 
                    fontSize="9.5" 
                    textAnchor="middle"
                  >
                    {isRoundNut ? 'Defletor Interno RSI (Tipo I)' : 'Defletor Interno Embutido'}
                  </text>
                </g>
              )}

              {/* Ponto de Lubrificação: Flange para F*, Radial no meio para RSI */}
              {!isRoundNut ? (
                <g>
                  <line x1={scT / 2} y1={-scF / 2} x2={scT / 2} y2={-scF / 2 - 16} stroke={dimColor} strokeWidth="1.2" strokeDasharray="3 2" />
                  <circle cx={scT / 2} cy={-scF / 2} r="2.5" fill="#f59e0b" />
                  <text x={scT / 2} y={-scF / 2 - 20} fill="#fbbf24" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                    {oilHoleThread}
                  </text>
                </g>
              ) : (
                /* RSI: Ponto de óleo radial rosqueado no meio do corpo cilíndrico */
                <g>
                  <line x1={scL / 2} y1={-scD / 2} x2={scL / 2} y2={-scD / 2 - 18} stroke={dimColor} strokeWidth="1.2" strokeDasharray="3 2" />
                  <circle cx={scL / 2} cy={-scD / 2} r="2.5" fill="#f59e0b" />
                  <text x={scL / 2} y={-scD / 2 - 22} fill="#fbbf24" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                    Óleo Radial Pt ({oilHoleThread})
                  </text>
                </g>
              )}

              {/* ---------------- COTAS DIMENSIONAIS DA VISTA LATERAL ---------------- */}
              
              {/* Cota Espessura Flange T (SOMENTE SE NÃO FOR RSI) */}
              {!isRoundNut && (
                <g
                  className="cursor-pointer"
                  onMouseEnter={() => setHighlightedDimension('T')}
                  onMouseLeave={() => setHighlightedDimension(null)}
                >
                  <line 
                    x1="0" 
                    y1={yDimT} 
                    x2={scT} 
                    y2={yDimT} 
                    stroke={getDimStroke('T')} 
                    strokeWidth="1.4" 
                    markerStart={highlightedDimension === 'T' ? "url(#arrowStartHl)" : "url(#arrowStart)"} 
                    markerEnd={highlightedDimension === 'T' ? "url(#arrowEndHl)" : "url(#arrowEnd)"} 
                  />
                  <line x1="0" y1={scF / 2 + 3} x2="0" y2={yDimT + 6} stroke={getDimStroke('T')} strokeWidth="0.8" strokeDasharray="2 2" />
                  <line x1={scT} y1={scF / 2 + 3} x2={scT} y2={yDimT + 6} stroke={getDimStroke('T')} strokeWidth="0.8" strokeDasharray="2 2" />
                  <text x={scT / 2} y={yDimT - 5} fill={getDimStroke('T')} fontSize="10" fontWeight="bold" textAnchor="middle">
                    T={T}
                  </text>
                </g>
              )}

              {/* Cota Comprimento Total L */}
              <g 
                className="cursor-pointer"
                onMouseEnter={() => setHighlightedDimension('L')}
                onMouseLeave={() => setHighlightedDimension(null)}
              >
                <line 
                  x1="0" 
                  y1={yDimL} 
                  x2={scL} 
                  y2={yDimL} 
                  stroke={getDimStroke('L')} 
                  strokeWidth="1.4" 
                  markerStart={highlightedDimension === 'L' ? "url(#arrowStartHl)" : "url(#arrowStart)"} 
                  markerEnd={highlightedDimension === 'L' ? "url(#arrowEndHl)" : "url(#arrowEnd)"} 
                />
                <line x1="0" y1={(isRoundNut ? scD / 2 : scF / 2) + 3} x2="0" y2={yDimL + 6} stroke={getDimStroke('L')} strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1={scL} y1={scD / 2 + 4} x2={scL} y2={yDimL + 6} stroke={getDimStroke('L')} strokeWidth="0.8" strokeDasharray="2 2" />
                <text x={scL / 2} y={yDimL + 14} fill={getDimStroke('L')} fontSize="11" fontWeight="bold" textAnchor="middle">
                  L = {L} mm
                </text>
              </g>

              {/* Cota Diâmetro do Flange F (SOMENTE SE NÃO FOR RSI) */}
              {!isRoundNut && (
                <g
                  className="cursor-pointer"
                  onMouseEnter={() => setHighlightedDimension('F')}
                  onMouseLeave={() => setHighlightedDimension(null)}
                >
                  <line 
                    x1={xDimF} 
                    y1={-scF / 2} 
                    x2={xDimF} 
                    y2={scF / 2} 
                    stroke={getDimStroke('F')} 
                    strokeWidth="1.4" 
                    markerStart={highlightedDimension === 'F' ? "url(#arrowStartHl)" : "url(#arrowStart)"} 
                    markerEnd={highlightedDimension === 'F' ? "url(#arrowEndHl)" : "url(#arrowEnd)"} 
                  />
                  <line x1="-4" y1={-scF / 2} x2={xDimF - 6} y2={-scF / 2} stroke={getDimStroke('F')} strokeWidth="0.8" strokeDasharray="2 2" />
                  <line x1="-4" y1={scF / 2} x2={xDimF - 6} y2={scF / 2} stroke={getDimStroke('F')} strokeWidth="0.8" strokeDasharray="2 2" />
                  <text x={xDimF - 8} y="4" fill={getDimStroke('F')} fontSize="11" fontWeight="bold" textAnchor="end">
                    ØF={F}
                  </text>
                </g>
              )}

              {/* Cota Diâmetro do Corpo D */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setHighlightedDimension('D')}
                onMouseLeave={() => setHighlightedDimension(null)}
              >
                <line 
                  x1={xDimD} 
                  y1={-scD / 2} 
                  x2={xDimD} 
                  y2={scD / 2} 
                  stroke={getDimStroke('D')} 
                  strokeWidth="1.4" 
                  markerStart={highlightedDimension === 'D' ? "url(#arrowStartHl)" : "url(#arrowStart)"} 
                  markerEnd={highlightedDimension === 'D' ? "url(#arrowEndHl)" : "url(#arrowEnd)"} 
                />
                <line x1={scL + 3} y1={-scD / 2} x2={xDimD + 6} y2={-scD / 2} stroke={getDimStroke('D')} strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1={scL + 3} y1={scD / 2} x2={xDimD + 6} y2={scD / 2} stroke={getDimStroke('D')} strokeWidth="0.8" strokeDasharray="2 2" />
                <text x={xDimD + 8} y="4" fill={getDimStroke('D')} fontSize="11" fontWeight="bold" textAnchor="start">
                  ØD={D}g6
                </text>
              </g>

              <text x="0" y={-(isRoundNut ? scD / 2 + 30 : scF / 2 + 36)} fill={strokeColor} fontSize="11" fontWeight="bold">
                {isRoundNut ? 'VISTA LATERAL EM CORTE (A-A) — SÉRIE RSI' : 'VISTA LATERAL EM CORTE (A-A)'}
              </text>
            </g>

            {/* =========================================================================
                VISTA 2: VISTA FRONTAL (END VIEW)
                Origem: (X: 630, Y: 210)
                Para RSI: Vista frontal do corpo cilíndrico (SEM FLANGE NEM FUROS BCD)
                Para Outras: Vista frontal do flange com furos de fixação
                ========================================================================= */}
            <g id="front-view" transform="translate(630, 210)">
              {/* Linhas de Centro Cruzadas */}
              <line 
                x1={-(isRoundNut ? scFrontD / 2 + 25 : rFlange + 25)} 
                y1="0" 
                x2={(isRoundNut ? scFrontD / 2 + 25 : rFlange + 25)} 
                y2="0" 
                stroke={centerLineColor} 
                strokeWidth="1.2" 
                strokeDasharray="14 4 3 4" 
              />
              <line 
                x1="0" 
                y1={-(isRoundNut ? scFrontD / 2 + 25 : rFlange + 25)} 
                x2="0" 
                y2={(isRoundNut ? scFrontD / 2 + 25 : rFlange + 25)} 
                stroke={centerLineColor} 
                strokeWidth="1.2" 
                strokeDasharray="14 4 3 4" 
              />

              {!isRoundNut ? (
                /* CASO FLANGEADO (FSV, FSW, FSI, FDI, FDV, FSB, FSC, etc.) */
                <>
                  {/* Linhas de Centro Radiais para os furos de fixação */}
                  {specs.holeAngles.map((angle, idx) => {
                    const rad = (angle * Math.PI) / 180;
                    return (
                      <line 
                        key={idx}
                        x1={-(rFlange + 12) * Math.cos(rad)} 
                        y1={(rFlange + 12) * Math.sin(rad)} 
                        x2={(rFlange + 12) * Math.cos(rad)} 
                        y2={-(rFlange + 12) * Math.sin(rad)} 
                        stroke={centerLineColor} 
                        strokeWidth="0.7" 
                        strokeDasharray="6 3" 
                        opacity="0.5"
                      />
                    );
                  })}

                  {/* Contorno Exterior do Flange: DIN 69051 Forma B com 2 Chanfros Planos OU Forma A Circular */}
                  {specs.shape === 'double-flat' ? (
                    <g>
                      <path
                        d={doubleFlatPath}
                        fill={isBlueprint ? 'rgba(15, 29, 56, 0.75)' : 'rgba(15, 23, 42, 0.75)'}
                        stroke={highlightedDimension === 'F' ? highlightColor : strokeColor}
                        strokeWidth="2.2"
                        className="cursor-pointer"
                        onMouseEnter={() => setHighlightedDimension('F')}
                        onMouseLeave={() => setHighlightedDimension(null)}
                      />
                      {/* Linhas de referência dos chanfros planos superior e inferior */}
                      <line x1={-xInt - 10} y1={-flatH} x2={xInt + 10} y2={-flatH} stroke={strokeColor} strokeWidth="0.8" strokeDasharray="3 2" opacity="0.45" />
                      <line x1={-xInt - 10} y1={flatH} x2={xInt + 10} y2={flatH} stroke={strokeColor} strokeWidth="0.8" strokeDasharray="3 2" opacity="0.45" />
                    </g>
                  ) : (
                    /* Flange Circular Completo (Para 6 ou 8 furos) */
                    <circle
                      cx="0"
                      cy="0"
                      r={rFlange}
                      fill={isBlueprint ? 'rgba(15, 29, 56, 0.75)' : 'rgba(15, 23, 42, 0.75)'}
                      stroke={highlightedDimension === 'F' ? highlightColor : strokeColor}
                      strokeWidth="2.2"
                      className="cursor-pointer"
                      onMouseEnter={() => setHighlightedDimension('F')}
                      onMouseLeave={() => setHighlightedDimension(null)}
                    />
                  )}

                  {/* Corpo Cilíndrico Posterior ØD */}
                  <circle
                    cx="0"
                    cy="0"
                    r={scFrontD / 2}
                    fill="none"
                    stroke={highlightedDimension === 'D' ? highlightColor : strokeColor}
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                    opacity="0.7"
                  />

                  {/* Círculo Primitivo de Furação BCD_E */}
                  <circle
                    cx="0"
                    cy="0"
                    r={rBCD}
                    fill="none"
                    stroke={getDimStroke('BCD_E')}
                    strokeWidth="1.2"
                    strokeDasharray="6 3"
                  />

                  {/* Furos de Montagem Rebaixados conforme catálogo HIWIN */}
                  {specs.holeAngles.map((angle, idx) => {
                    const rad = (angle * Math.PI) / 180;
                    const holeX = rBCD * Math.cos(rad);
                    const holeY = -rBCD * Math.sin(rad);
                    return (
                      <g 
                        key={idx}
                        className="cursor-pointer"
                        onMouseEnter={() => setHighlightedDimension('BCD_E')}
                        onMouseLeave={() => setHighlightedDimension(null)}
                      >
                        {/* Rebaixo para Parafuso Allen Y x Z */}
                        <circle cx={holeX} cy={holeY} r={scFrontY / 2} fill="none" stroke={strokeColor} strokeWidth="0.8" strokeDasharray="3 2" />
                        {/* Furo Passante X */}
                        <circle cx={holeX} cy={holeY} r={scFrontX / 2} fill={isBlueprint ? '#0284c7' : '#334155'} stroke={strokeColor} strokeWidth="1.2" />
                      </g>
                    );
                  })}

                  {/* Ponto de Lubrificação Superior */}
                  <circle cx="0" cy={-rBCD} r="3" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
                  <text x="0" y={-rBCD - 7} fill="#fbbf24" fontSize="9" textAnchor="middle">
                    ÓLEO
                  </text>

                  {/* LINHA DE CHAMADA LIVRE DE COLISÕES PARA BCD_E */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHighlightedDimension('BCD_E')}
                    onMouseLeave={() => setHighlightedDimension(null)}
                  >
                    <path
                      d={`M ${leaderStartX} ${leaderStartY} L ${leaderOutX} ${leaderOutY} L ${leaderShelfX} ${leaderOutY}`}
                      fill="none"
                      stroke={getDimStroke('BCD_E')}
                      strokeWidth="1.3"
                    />
                    <circle cx={leaderStartX} cy={leaderStartY} r="2.5" fill={getDimStroke('BCD_E')} />
                    
                    <text x={leaderShelfX - 4} y={leaderOutY - 4} fill={getDimStroke('BCD_E')} fontSize="10.5" fontWeight="bold" textAnchor="end">
                      BCD E = Ø{BCD} mm
                    </text>
                    <text x={leaderShelfX - 4} y={leaderOutY + 10} fill={getDimStroke('BCD_E')} fontSize="9" textAnchor="end">
                      {specs.numHoles}× Ø{X} (Reb Ø{Y}×{Z}mm) — {specs.boltSize}
                    </text>
                  </g>

                  {/* Indicação do tipo de Flange */}
                  <text x="0" y={-(rFlange + 36)} fill={strokeColor} fontSize="11" fontWeight="bold" textAnchor="middle">
                    VISTA FRONTAL — {specs.shapeLabel.toUpperCase()}
                  </text>
                </>
              ) : (
                /* CASO RSI: CASTANHA CILÍNDRICA SEM FLANGE */
                <>
                  {/* Círculo do Corpo Cilíndrico Externo ØD */}
                  <circle
                    cx="0"
                    cy="0"
                    r={scFrontD / 2}
                    fill={isBlueprint ? 'rgba(15, 29, 56, 0.8)' : 'rgba(15, 23, 42, 0.8)'}
                    stroke={highlightedDimension === 'D' ? highlightColor : strokeColor}
                    strokeWidth="2.2"
                    className="cursor-pointer"
                    onMouseEnter={() => setHighlightedDimension('D')}
                    onMouseLeave={() => setHighlightedDimension(null)}
                  />

                  {/* Orifício de Lubrificação Radial no Topo */}
                  <circle cx="0" cy={-scFrontD / 2} r="3" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
                  <text x="0" y={-scFrontD / 2 - 8} fill="#fbbf24" fontSize="9" fontWeight="bold" textAnchor="middle">
                    ÓLEO Pt ({oilHoleThread})
                  </text>

                  {/* Linha de Chamada da Cota do Diâmetro Externo ØD */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHighlightedDimension('D')}
                    onMouseLeave={() => setHighlightedDimension(null)}
                  >
                    <path
                      d={`M ${-(scFrontD / 2) * Math.cos(Math.PI / 4)} ${-(scFrontD / 2) * Math.sin(Math.PI / 4)} L ${-(scFrontD / 2 + 25)} ${-(scFrontD / 2 + 25)} L ${-(scFrontD / 2 + 65)} ${-(scFrontD / 2 + 25)}`}
                      fill="none"
                      stroke={getDimStroke('D')}
                      strokeWidth="1.3"
                    />
                    <circle 
                      cx={-(scFrontD / 2) * Math.cos(Math.PI / 4)} 
                      cy={-(scFrontD / 2) * Math.sin(Math.PI / 4)} 
                      r="2.5" 
                      fill={getDimStroke('D')} 
                    />
                    <text x={-(scFrontD / 2 + 70)} y={-(scFrontD / 2 + 22)} fill={getDimStroke('D')} fontSize="10.5" fontWeight="bold" textAnchor="end">
                      ØD = {D} mm g6
                    </text>
                    <text x={-(scFrontD / 2 + 70)} y={-(scFrontD / 2 + 8)} fill={getDimStroke('D')} fontSize="9" textAnchor="end">
                      Corpo Cilíndrico sem Flange
                    </text>
                  </g>

                  {/* Indicação Técnica de Montagem sem Flange */}
                  <text x="0" y={scFrontD / 2 + 25} fill="#38bdf8" fontSize="9.5" textAnchor="middle">
                    Fixação: Alojamento H7 / Porca Trava
                  </text>

                  <text x="0" y={-(scFrontD / 2 + 36)} fill={strokeColor} fontSize="11" fontWeight="bold" textAnchor="middle">
                    VISTA FRONTAL (CORPO CILÍNDRICO SEM FLANGE)
                  </text>
                </>
              )}

              {/* Furo Central Passante (Diâmetro do Fuso Nominal) - Comum a todas */}
              <circle
                cx="0"
                cy="0"
                r={scFrontNom / 2}
                fill={isBlueprint ? '#070d19' : '#020617'}
                stroke={highlightedDimension === 'Nominal' ? highlightColor : strokeColor}
                strokeWidth="1.8"
                className="cursor-pointer"
                onMouseEnter={() => setHighlightedDimension('Nominal')}
                onMouseLeave={() => setHighlightedDimension(null)}
              />
            </g>

            {/* Legenda de Tolerâncias GD&T e Normas no Rodapé */}
            <g transform="translate(20, 410)">
              <rect x="0" y="-18" width="820" height="36" fill={isBlueprint ? 'rgba(7, 13, 25, 0.85)' : 'rgba(2, 6, 23, 0.85)'} rx="4" stroke={isBlueprint ? '#1e3a8a' : '#334155'} />
              <text x="14" y="4" fill={isBlueprint ? '#93c5fd' : '#cbd5e1'} fontSize="10">
                {isRoundNut 
                  ? `Norma DIN 69051 Forma R (Sem Flange) | Diâm: Ø${nut.Nominal}mm | Passo: ${nut.Passo}mm | PCD: ${nut.PCD}mm | RD: ${nut.RD}mm | C: ${nut.Carga_Din_C} kgf | Co: ${nut.Carga_Est_Co} kgf`
                  : `Norma DIN 69051 / JIS B1192 | Diâm: Ø${nut.Nominal}mm | Passo: ${nut.Passo}mm | PCD: ${nut.PCD}mm | RD: ${nut.RD}mm | C: ${nut.Carga_Din_C} kgf | Co: ${nut.Carga_Est_Co} kgf | K: ${nut.Rigidez_K} kgf/μm`
                }
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Interactive GD&T Dimensions Bar */}
      <div className="p-2.5 sm:p-3 bg-slate-950/90 border-t border-slate-800 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
        <div className="flex items-center text-slate-400 font-mono text-[11px] sm:text-xs mr-1">
          <Info className="w-3.5 h-3.5 mr-1 text-cyan-400 shrink-0" />
          <span className="hidden sm:inline">Destacar cota mecânica:</span>
          <span className="sm:hidden">Cota:</span>
        </div>

        {/* Dynamic dimension buttons (Excludes F, T, BCD for RSI series) */}
        {(isRoundNut ? [
          { key: 'L', label: `L = ${L}mm (Comprimento Total)` },
          { key: 'D', label: `ØD = ${D}mm g6 (Corpo Cilíndrico)` },
          { key: 'Nominal', label: `Ød = ${Nom}mm (Fuso Nominal)` },
          { key: 'RD', label: `Ødr = ${RD.toFixed(1)}mm (Raiz)` },
          { key: 'PCD', label: `dm = ${nut.PCD}mm (PCD Esferas)` },
        ] : [
          { key: 'L', label: `L = ${L}mm` },
          { key: 'D', label: `ØD = ${D}mm` },
          { key: 'F', label: `ØF = ${F}mm` },
          { key: 'T', label: `T = ${T}mm` },
          { key: 'BCD_E', label: `BCD = ${BCD}mm` },
          { key: 'Nominal', label: `Ød = ${Nom}mm` },
          ...(isExternalTube ? [{ key: 'W', label: `W = ${W} / H = ${H}mm` }] : []),
        ]).map(item => (
          <button
            key={item.key}
            onMouseEnter={() => setHighlightedDimension(item.key)}
            onMouseLeave={() => setHighlightedDimension(null)}
            onClick={() => setHighlightedDimension(highlightedDimension === item.key ? null : item.key)}
            className={`px-2 py-0.5 rounded-md font-mono text-[11px] transition-colors border cursor-pointer ${
              highlightedDimension === item.key
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-md font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {/* Tolerances Modal for Factory Floor / Machine Shop */}
      {showTolerancesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-5 sm:p-6 space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Tolerâncias ISO de Usinagem de Pontas de Fuso
                </h3>
              </div>
              <button
                onClick={() => setShowTolerancesModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Tabela de tolerâncias recomendadas pela HIWIN para usinagem de eixos em contato com mancais das séries BK, EK, FK e rolamentos BST:
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-cyan-300">
                  <span>Assento do Rolamento Fixo (Lado Motor):</span>
                  <span>js5 / k5</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Ajuste com interferência leve para eliminar batimento radial. Tolerância de circularidade máx: 0.003 mm.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-emerald-300">
                  <span>Assento do Rolamento Apoiado (Lado Livre):</span>
                  <span>g6 / h6</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Ajuste deslizante suave para permitir expansão térmica do fuso sem flexão ou flambagem.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-amber-300">
                  <span>Rosca da Porca de Precisão (RN):</span>
                  <span>Métrica Fina 6g</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Face de encosto da rosca perpendicular ao eixo com batimento máximo de 0.005 mm para torque uniforme.
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-bold text-purple-300">
                  <span>Acoplamento com Servomotor:</span>
                  <span>h6 / k6</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Rebaixo cilíndrico liso para fixação por anel de fixação expansivo ou chaveta DIN 6885.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowTolerancesModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs transition-colors cursor-pointer"
              >
                Entendido / Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
