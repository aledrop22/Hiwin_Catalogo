import React from 'react';
import { BallScrewNut } from '../types';
import { 
  Shield, 
  Layers, 
  Activity, 
  RotateCw, 
  Disc, 
  Wrench, 
  Maximize2,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Info
} from 'lucide-react';

interface NutDetailCardProps {
  nut: BallScrewNut;
  onOpenCadExport: () => void;
  onOpenCrossReferenceModal?: () => void;
}

export const NutDetailCard: React.FC<NutDetailCardProps> = ({ 
  nut, 
  onOpenCadExport,
  onOpenCrossReferenceModal
}) => {
  const isRoundNut = 
    nut.Series === 'RSI' || 
    nut.Modelo.startsWith('RSI') || 
    nut.Modelo.startsWith('R') ||
    parseFloat(nut.T || '0') === 0 || 
    parseFloat(nut.BCD_E || '0') === 0;

  const nominalNum = parseInt(nut.Nominal || '25', 10);
  const isProntaEntrega = [12, 16, 20, 25, 32, 40, 50].includes(nominalNum);
  const dynKn =
    nut.Carga_Din_C_kN || ((parseInt(nut.Carga_Din_C || '0') * 9.80665) / 1000).toFixed(1);
  const statKn =
    nut.Carga_Est_Co_kN || ((parseInt(nut.Carga_Est_Co || '0') * 9.80665) / 1000).toFixed(1);
  const oilHole = parseFloat(nut.T || '0') < 12 || isRoundNut ? 'M6×1P' : '1/8 PT';
  const l1Val =
    nut.L1 ||
    Math.max(10, (parseFloat(nut.L || '40') || 40) - (parseFloat(nut.T || '10') || 10)).toFixed(0);

  const mancalFixoRec = `BK${nominalNum <= 15 ? '12' : nominalNum <= 20 ? '15' : nominalNum <= 25 ? '20' : nominalNum <= 32 ? '25' : '30'}`;
  const mancalApoiadoRec = `BF${nominalNum <= 15 ? '12' : nominalNum <= 20 ? '15' : nominalNum <= 25 ? '20' : nominalNum <= 32 ? '25' : '30'}`;
  const acoplamentoRec = `GS${nominalNum <= 20 ? '19' : '24'}`;

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold font-mono ${
              isRoundNut 
                ? 'bg-amber-950 text-amber-300 border border-amber-800/60' 
                : 'bg-blue-950 text-blue-400 border border-blue-800/50'
            }`}>
              {isRoundNut ? `Série ${nut.Series || 'RSI'} (Cilíndrica Sem Flange)` : `Série ${nut.Series || 'FSZ'} Flangeada`}
            </span>
            {nut.CatalogPage && (
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-bold">
                Catálogo {nut.CatalogPage}
              </span>
            )}
            <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold flex items-center gap-1 ${
              isProntaEntrega
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                : 'bg-amber-950 text-amber-300 border border-amber-800'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isProntaEntrega ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              {isProntaEntrega ? 'Pronta Entrega (24h)' : 'Importação (35 dias)'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight mt-1 truncate">
            HIWIN {nut.Series} {nut.Modelo} — L1={l1Val}mm | RD=Ø{nut.RD}mm
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
          {onOpenCrossReferenceModal && (
            <button
              onClick={onOpenCrossReferenceModal}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-all cursor-pointer font-mono"
              title="Comparar com concorrentes (SKS, THK, NSK, Rexroth)"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>De / Para</span>
            </button>
          )}

          <button
            onClick={onOpenCadExport}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all cursor-pointer font-mono"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
            <span>CAD / DXF</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 font-mono">
        {/* RD Raiz do Fuso */}
        <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-500/50 flex flex-col justify-between min-w-0">
          <div className="text-[11px] text-emerald-300 flex items-center gap-1.5 font-sans mb-1 font-bold">
            <Wrench className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">RD (Diâm. Raiz do Fuso)</span>
          </div>
          <div className="text-base sm:text-lg font-black text-emerald-300 tracking-tight truncate">
            Ø{nut.RD}{' '}
            <span className="text-xs text-emerald-400 font-sans font-normal">mm</span>
          </div>
          <div className="text-[10px] text-emerald-300/80 font-sans truncate mt-1">
            PCD: Ø{nut.PCD} mm • Esfera Ø{nut.Dia_Esfera} mm
          </div>
        </div>

        {/* Carga Dinâmica */}
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 flex flex-col justify-between min-w-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-sans mb-1">
            <Shield className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="truncate">Carga Dinâmica (C)</span>
          </div>
          <div className="text-base sm:text-lg font-black text-white tracking-tight truncate">
            {parseInt(nut.Carga_Din_C || '0').toLocaleString()}{' '}
            <span className="text-xs text-slate-400 font-sans font-normal">kgf</span>
          </div>
          <div className="text-[10px] text-cyan-400/90 font-sans truncate mt-1">
            ≈ {dynKn} kN (10⁶ rot.)
          </div>
        </div>

        {/* Carga Estática */}
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 flex flex-col justify-between min-w-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-sans mb-1">
            <Layers className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="truncate">Carga Estática (Co)</span>
          </div>
          <div className="text-base sm:text-lg font-black text-white tracking-tight truncate">
            {parseInt(nut.Carga_Est_Co || '0').toLocaleString()}{' '}
            <span className="text-xs text-slate-400 font-sans font-normal">kgf</span>
          </div>
          <div className="text-[10px] text-indigo-300/80 font-sans truncate mt-1">
            ≈ {statKn} kN (limite estático)
          </div>
        </div>

        {/* Rigidez Axial / Allowable Axial Load */}
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 flex flex-col justify-between min-w-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-sans mb-1">
            <Activity className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">
              {nut.Allowable_Axial_Load_kN ? 'Allowable Axial Load' : 'Rigidez & Circuitos'}
            </span>
          </div>
          <div className="text-base sm:text-lg font-black text-amber-400 tracking-tight truncate">
            {nut.Allowable_Axial_Load_kN ? `${nut.Allowable_Axial_Load_kN} kN` : `${nut.Rigidez_K || '—'} kgf/μm`}
          </div>
          <div className="text-[10px] text-slate-400 font-sans truncate mt-1">
            Circuitos: {nut.Circuitos} ({nut.RecircCode || 'Pág. 39'})
          </div>
        </div>
      </div>

      {/* Mechanical Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Nut Body Geometry */}
        <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2 text-slate-200 font-semibold font-sans">
              <Disc className={`w-4 h-4 ${isRoundNut ? 'text-amber-400' : 'text-blue-400'} shrink-0`} />
              <span className="text-xs sm:text-sm truncate">
                {isRoundNut ? 'Cotas da Castanha Cilíndrica (Sem Flange)' : 'Cotas da Castanha & Flange'}
              </span>
            </div>
            {isRoundNut && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-800">
                Série RSI
              </span>
            )}
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            {/* D */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">D</span>
                <span className="truncate">Diâmetro do Corpo Cilíndrico</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                Ø{nut.D} mm g6
              </span>
            </div>

            {/* L */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">L</span>
                <span className="truncate">Comprimento Total da Castanha</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                {nut.L} mm
              </span>
            </div>

            {!isRoundNut ? (
              <>
                {/* F */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">F</span>
                    <span className="truncate">Diâmetro do Flange</span>
                  </span>
                  <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                    Ø{nut.F} mm
                  </span>
                </div>

                {/* T */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">T</span>
                    <span className="truncate">Espessura do Flange</span>
                  </span>
                  <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                    {nut.T} mm
                  </span>
                </div>

                {/* BCD_E */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-amber-950 text-amber-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">E</span>
                    <span className="truncate">Círculo de Furação (PCD/BCD)</span>
                  </span>
                  <span className="text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50 shrink-0">
                    Ø{nut.BCD_E} mm
                  </span>
                </div>
              </>
            ) : (
              <>
                {/* Formato para RSI */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-amber-950 text-amber-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">R</span>
                    <span className="truncate">Tipo de Corpo</span>
                  </span>
                  <span className="text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50 shrink-0">
                    Cilíndrico (Sem Flange)
                  </span>
                </div>

                {/* Montagem para RSI */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-blue-950 text-blue-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">Fix</span>
                    <span className="truncate">Fixação & Alojamento</span>
                  </span>
                  <span className="text-blue-300 font-bold bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/50 shrink-0 text-[11px]">
                    Furo Cilíndrico H7
                  </span>
                </div>

                {/* Flange & Furação para RSI */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                    <span className="w-5 h-5 rounded bg-slate-800 text-slate-400 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">BCD</span>
                    <span className="truncate">Flange & Furos BCD</span>
                  </span>
                  <span className="text-slate-400 font-medium bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700 shrink-0 text-[11px]">
                    Não aplicável (Série R)
                  </span>
                </div>
              </>
            )}

            {/* Óleo */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-cyan-950 text-cyan-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">Pt</span>
                <span className="truncate">Ponto de Óleo</span>
              </span>
              <span className="text-cyan-300 font-bold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50 shrink-0">
                {oilHole} {nut.S && parseFloat(nut.S) > 0 ? `(S=${nut.S}mm)` : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Screw Shaft & Screw Groove Geometry */}
        <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
          <div className="flex items-center gap-2 text-slate-200 font-semibold font-sans pb-2 border-b border-slate-800/80">
            <Wrench className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs sm:text-sm truncate">Geometria da Rosca & Eixo</span>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            {/* Eixo Nominal */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">d</span>
                <span className="truncate">Diâmetro Nominal do Eixo</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                Ø{nut.Nominal} mm
              </span>
            </div>

            {/* Passo */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">l</span>
                <span className="truncate">Passo de Avanço (Lead)</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                {nut.Passo} mm/rot
              </span>
            </div>

            {/* Esfera */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">Dw</span>
                <span className="truncate">Diâmetro das Esferas</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                Ø{nut.Dia_Esfera} mm
              </span>
            </div>

            {/* PCD Esferas */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">dm</span>
                <span className="truncate">PCD das Esferas</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                {nut.PCD} mm
              </span>
            </div>

            {/* Eixo Raiz RD */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">dr</span>
                <span className="truncate">Diâm. Raiz (dr/RD)</span>
              </span>
              <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                Ø{nut.RD} mm
              </span>
            </div>

            {/* Furos Flange ou Recirculação para RSI */}
            {!isRoundNut ? (
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                  <span className="w-5 h-5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">Fx</span>
                  <span className="truncate">Furos Flange (4x)</span>
                </span>
                <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 shrink-0">
                  Ø{nut.X} (Reb. {nut.Y}×{nut.Z})
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <span className="text-slate-400 font-sans flex items-center gap-1.5 truncate mr-2">
                  <span className="w-5 h-5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">I</span>
                  <span className="truncate">Recirculação Esferas</span>
                </span>
                <span className="text-emerald-300 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50 shrink-0 text-[11px]">
                  Defletores Internos
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cross-Selling: Compatible Accessories Module */}
      <div className="p-4 bg-slate-950/90 rounded-xl border border-amber-500/40 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <h4 className="text-xs sm:text-sm font-bold text-white font-mono flex items-center gap-1.5">
              <span>Acessórios Compatíveis Recomendados (Cross-Selling)</span>
            </h4>
          </div>
          <span className="text-[10px] text-amber-300 font-mono bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
            Aumente o ticket médio da venda
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs font-mono">
          {/* Mancal Fixo */}
          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 block uppercase">Lado Fixo:</span>
            <div className="font-bold text-cyan-300 text-sm">{mancalFixoRec} / FK{nominalNum <= 20 ? '15' : '20'}</div>
            <div className="text-[10px] text-slate-400">Rolamento angular 60° pré-carregado + porca de precisão RN</div>
          </div>

          {/* Mancal Apoiado */}
          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 block uppercase">Lado Apoiado:</span>
            <div className="font-bold text-emerald-300 text-sm">{mancalApoiadoRec} / FF{nominalNum <= 20 ? '15' : '20'}</div>
            <div className="text-[10px] text-slate-400">Rolamento radial C3 + anel elástico DIN 471</div>
          </div>

          {/* Acoplamento */}
          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 block uppercase">Acoplamento:</span>
            <div className="font-bold text-amber-300 text-sm">{acoplamentoRec} (Fole/Alumínio)</div>
            <div className="text-[10px] text-slate-400">Zero backlash, alta rigidez torsional</div>
          </div>

          {/* Graxa */}
          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 block uppercase">Lubrificante Original:</span>
            <div className="font-bold text-indigo-300 text-sm">HIWIN G01 / G03</div>
            <div className="text-[10px] text-slate-400">Cartucho 70g extrema pressão & baixo atrito</div>
          </div>
        </div>
      </div>
    </div>
  );
};
