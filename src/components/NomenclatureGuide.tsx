import React, { useState, useMemo } from 'react';
import { BallScrewNut } from '../types';
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Info,
  Check,
  Layers,
  Filter
} from 'lucide-react';
import {
  PAGE_39_RECIRCULATOR_COLUMNS,
  ORDERED_CATALOG_SERIES,
  COMPLETE_HIWIN_NUT_DATABASE
} from '../data/hiwinCatalogCompleteData';

export interface RolledNutModelInfo {
  sigla: string;
  desc: string;
  tipo: string;
  config: string;
  circ: string;
  app: string;
  flanged: boolean;
  dual: boolean;
  category: 'Flangeada' | 'Cilíndrica' | 'Quadrada' | 'Especial';
}

export const ROLLED_NUT_MODELS: RolledNutModelInfo[] = ORDERED_CATALOG_SERIES.map(item => ({
  sigla: item.id,
  desc: item.formulaMeaning,
  tipo: item.flangeType === 'flanged' ? 'Flange' : item.flangeType === 'round' ? 'Sem flange (Cilíndrica)' : 'Quadrada (Square)',
  config: item.nutType === 'double' ? 'Dupla (Double)' : item.nutType === 'offset' ? 'Simples Offset' : item.nutType === 'double-start' ? 'Dupla Entrada' : 'Simples (Single)',
  circ: item.circulationCode,
  app: item.description,
  flanged: item.flangeType === 'flanged',
  dual: item.nutType === 'double',
  category: item.flangeType === 'round' ? 'Cilíndrica' : item.flangeType === 'square' ? 'Quadrada' : item.groupName.includes('High Lead') || item.groupName.includes('Heavy') ? 'Especial' : 'Flangeada'
}));

interface NomenclatureGuideProps {
  currentNut: BallScrewNut;
  onSelectSeries?: (seriesId: string) => void;
  onSelectNut?: (nut: BallScrewNut) => void;
}

export const NomenclatureGuide: React.FC<NomenclatureGuideProps> = ({
  currentNut,
  onSelectSeries,
  onSelectNut
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [activeSubTab, setActiveSubTab] = useState<'page39' | 'recirc_matrix' | 'series_order'>('page39');
  const [selectedRecircCode, setSelectedRecircCode] = useState<string>('ALL');

  const series = currentNut.Series || 'FSZ';

  // Aggregate all nuts across COMPLETE_HIWIN_NUT_DATABASE that match the selectedRecircCode
  const allDatabaseNuts = useMemo(() => {
    const list: BallScrewNut[] = [];
    Object.entries(COMPLETE_HIWIN_NUT_DATABASE).forEach(([seriesKey, items]) => {
      items.forEach(nut => {
        list.push({ ...nut, Series: nut.Series || seriesKey });
      });
    });
    return list;
  }, []);

  const filteredByRecirc = useMemo(() => {
    if (selectedRecircCode === 'ALL') return allDatabaseNuts;
    return allDatabaseNuts.filter(
      n =>
        n.RecircCode === selectedRecircCode ||
        n.Modelo.toUpperCase().includes(selectedRecircCode)
    );
  }, [allDatabaseNuts, selectedRecircCode]);

  const activeRecircDef = useMemo(() => {
    for (const col of PAGE_39_RECIRCULATOR_COLUMNS) {
      const found = col.items.find(i => i.code === selectedRecircCode);
      if (found) return found;
    }
    return null;
  }, [selectedRecircCode]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden font-sans">
      {/* Header bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-900/90 transition-colors select-none"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-mono tracking-tight">
                5. Specification Illustration — Página 39 do Catálogo Oficial HIWIN (S99TE22-2009)
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Decomposição do código 1R40-10B2-PFDWE2-800-1000-0.0035-M · 6 Colunas de Recirculadores (Number of Turns) · Ordem das Séries Pág. 40–185
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-slate-300">
            <span>Modelo Ativo:</span>
            <strong className="text-cyan-300">{series} {currentNut.Modelo}</strong>
            <span>· RD {currentNut.RD}mm</span>
          </div>
          <button
            type="button"
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-5">
          {/* Sub-navigation tabs matching user's screenshots */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
              <button
                onClick={() => setActiveSubTab('page39')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeSubTab === 'page39'
                    ? 'bg-blue-600 text-white font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                1. Página 39: Nomenclatura & 6 Colunas de Recirculadores
              </button>
              <button
                onClick={() => setActiveSubTab('recirc_matrix')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeSubTab === 'recirc_matrix'
                    ? 'bg-blue-600 text-white font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                2. Busca por Recirculador (A1, B2, T3, S2, K4, X2, Y2, Z2)
              </button>
              <button
                onClick={() => setActiveSubTab('series_order')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeSubTab === 'series_order'
                    ? 'bg-blue-600 text-white font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                3. Ordem Oficial das Castanhas (Págs. 40–41, 154, 171, 178–185)
              </button>
            </div>
          </div>

          {/* =================================================================
              ABA 1: PÁGINA 39 — HIWIN BALLSCREW NOMENCLATURE & NUMBER OF TURNS
             ================================================================= */}
          {activeSubTab === 'page39' && (
            <div className="space-y-5">
              {/* HIWIN Ballscrew Nomenclature Diagram: 1R40 - 10B2 - PFDWE2 - 800 - 1000 - 0.0035 - M */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                  <div>
                    <h4 className="text-sm font-bold text-white font-mono">
                      HIWIN Ballscrew Nomenclature — Página 39 (5. Specification Illustration)
                    </h4>
                    <p className="text-xs text-slate-400">
                      Estrutura completa de especificação do fuso e castanha exatamente como na página 39 do catálogo inglês:
                    </p>
                  </div>
                  <span className="text-xs font-mono text-cyan-400">
                    S99TE22-2009 · Page 39
                  </span>
                </div>

                {/* Big Code Breakdown Bar */}
                <div className="flex flex-wrap items-stretch gap-2 font-mono">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between min-w-[90px]">
                    <span className="text-[10px] text-slate-400">Start / Hand</span>
                    <span className="text-lg font-black text-cyan-300">1R</span>
                    <span className="text-[10px] text-slate-400 font-sans">1: Single start · R: Right hand</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between min-w-[85px]">
                    <span className="text-[10px] text-slate-400">Nominal Dia.</span>
                    <span className="text-lg font-black text-white">{currentNut.Nominal || '40'}</span>
                    <span className="text-[10px] text-slate-400 font-sans">Ø{currentNut.Nominal || '40'} mm</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between min-w-[80px]">
                    <span className="text-[10px] text-slate-400">Lead (Passo)</span>
                    <span className="text-lg font-black text-white">{currentNut.Passo || '10'}</span>
                    <span className="text-[10px] text-slate-400 font-sans">{currentNut.Passo || '10'} mm</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-700/60 flex flex-col justify-between min-w-[110px]">
                    <span className="text-[10px] text-emerald-300 font-bold">Number of turns</span>
                    <span className="text-lg font-black text-emerald-400">{currentNut.RecircCode || 'B2'}</span>
                    <span className="text-[10px] text-emerald-200/80 font-sans">{currentNut.Circuitos} voltas</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-700/60 flex flex-col justify-between min-w-[130px]">
                    <span className="text-[10px] text-blue-300 font-bold">Nut Configuration</span>
                    <span className="text-lg font-black text-blue-400">{series}</span>
                    <span className="text-[10px] text-blue-200/80 font-sans">Preload + Shape + Circ.</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between min-w-[115px]">
                    <span className="text-[10px] text-slate-400">Thread / Total L</span>
                    <span className="text-base font-bold text-slate-200">800 - 1000</span>
                    <span className="text-[10px] text-slate-400 font-sans">Rosca / Total (mm)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between min-w-[110px]">
                    <span className="text-[10px] text-slate-400">Lead Deviation</span>
                    <span className="text-base font-bold text-amber-300">0.0035 - M</span>
                    <span className="text-[10px] text-slate-400 font-sans">C0~C7 · Note (D/M/H/L)</span>
                  </div>
                </div>

                {/* Detailed Legend Grid from Page 39 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono pt-2">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="text-cyan-400 font-bold">Start Type & Preload Type</div>
                    <div className="text-slate-300 font-sans space-y-0.5 text-[11px]">
                      <div><strong>1:</strong> Single start | <strong>2:</strong> Double start | <strong>3:</strong> Triple | <strong>4:</strong> Four</div>
                      <div><strong>P:</strong> Compression type preload</div>
                      <div><strong>O:</strong> Offset type preload (OFSW / OFSI)</div>
                      <div><strong>D / T / Q / F:</strong> High lead double / triple / quad / five start</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="text-cyan-400 font-bold">Nut Shape & Nut Type</div>
                    <div className="text-slate-300 font-sans space-y-0.5 text-[11px]">
                      <div><strong>S:</strong> Square nut (Castanha quadrada SSV)</div>
                      <div><strong>R:</strong> Round (Cilíndrica sem flange RSI/RDI/RSV/RSB)</div>
                      <div><strong>F:</strong> Nut with flange (Flangeada)</div>
                      <div><strong>S:</strong> Single nut (Simples) | <strong>D:</strong> Double nut (Dupla)</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="text-cyan-400 font-bold">Circulation Type (9 Códigos Pág. 39)</div>
                    <div className="text-slate-300 font-sans space-y-0.5 text-[11px]">
                      <div><strong>V:</strong> Tubes above nut body (Tubo acima do corpo)</div>
                      <div><strong>W:</strong> Tubes within nut body (Tubo dentro do corpo)</div>
                      <div><strong>B:</strong> Bonded tube | <strong>I:</strong> Internal cap | <strong>H:</strong> End cap</div>
                      <div><strong>C:</strong> Super S | <strong>T:</strong> Super T | <strong>P:</strong> RD above | <strong>S:</strong> RD within</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="text-cyan-400 font-bold">Optional Functions & Note</div>
                    <div className="text-slate-300 font-sans space-y-0.5 text-[11px]">
                      <div><strong>E2:</strong> Self-lubrication (Pág. 171)</div>
                      <div><strong>R1:</strong> Rotating Nut (Pág. 175) | <strong>C1, C2:</strong> Cool Type</div>
                      <div><strong>Q1:</strong> Spacer (Espaçador p/ Heavy Load RD)</div>
                      <div><strong>D:</strong> Biaxial | <strong>M:</strong> Stainless | <strong>H:</strong> Hollow | <strong>L:</strong> Heavy Load</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6 COLUMNS OF NUMBER OF TURNS (RECIRCULADORES) FROM BOTTOM OF PAGE 39 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white font-mono">
                      Tabela Oficial "Number of turns" (6 Colunas de Recirculadores — Página 39)
                    </h4>
                    <p className="text-xs text-slate-400">
                      Clique em qualquer código abaixo (ex: A1, B2, T3, S2, K4, X2, Y2, Z2) para listar todas as castanhas, diâmetros e RD correspondentes:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 font-mono text-xs">
                  {PAGE_39_RECIRCULATOR_COLUMNS.map(col => (
                    <div key={col.colId} className="bg-slate-900 rounded-xl border border-slate-800 p-2.5 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="text-[11px] font-bold text-cyan-400 border-b border-slate-800 pb-1">
                          {col.title}
                        </div>
                        <div className="text-[10px] text-slate-400 font-sans mt-1 mb-2">
                          {col.subtitle}
                        </div>
                        <div className="space-y-1">
                          {col.items.map(item => {
                            const isSelected = selectedRecircCode === item.code;
                            return (
                              <button
                                key={item.code}
                                onClick={() => {
                                  setSelectedRecircCode(item.code);
                                  setActiveSubTab('recirc_matrix');
                                }}
                                className={`w-full px-2 py-1.5 rounded-lg text-left transition-all cursor-pointer flex items-center justify-between border ${
                                  isSelected
                                    ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                                    : 'bg-slate-950 hover:bg-slate-800 text-slate-200 border-slate-800'
                                }`}
                              >
                                <span className="font-bold text-cyan-300">{item.code}</span>
                                <span className="text-[10px] text-slate-400 tabular-nums">{item.turnsFormula}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              ABA 2: BUSCA INTERATIVA POR RECIRCULADOR (MOSTRA CASTANHAS, Ø, RD, C, Co)
             ================================================================= */}
          {activeSubTab === 'recirc_matrix' && (
            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-white">
                      FILTRAR CASTANHAS E FUSOS PELO TIPO DE RECIRCULADOR (PÁGINA 39):
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedRecircCode('ALL')}
                    className={`px-2.5 py-1 rounded text-xs font-mono cursor-pointer ${
                      selectedRecircCode === 'ALL'
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Todos Recirculadores ({allDatabaseNuts.length})
                  </button>
                </div>

                {/* All Recirculator Chips */}
                <div className="flex flex-wrap gap-1.5 font-mono">
                  {PAGE_39_RECIRCULATOR_COLUMNS.flatMap(c => c.items).map(item => {
                    const count = allDatabaseNuts.filter(
                      n => n.RecircCode === item.code || n.Modelo.toUpperCase().includes(item.code)
                    ).length;
                    const isSelected = selectedRecircCode === item.code;
                    return (
                      <button
                        key={item.code}
                        onClick={() => setSelectedRecircCode(item.code)}
                        className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1.5 border ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-500'
                        }`}
                      >
                        <span>{item.code}</span>
                        <span className="text-[10px] opacity-80">({item.turnsFormula})</span>
                        <span className="text-[10px] px-1 rounded bg-slate-950/60 tabular-nums">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {activeRecircDef && (
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <strong className="text-emerald-400 font-mono">
                        Recirculador {activeRecircDef.code} ({activeRecircDef.turnsFormula} voltas):
                      </strong>{' '}
                      <span className="text-slate-300">{activeRecircDef.description}</span>
                    </div>
                    <div className="text-slate-400 font-mono">
                      Séries Compatíveis: <strong className="text-cyan-300">{activeRecircDef.compatibleSeries.join(', ')}</strong>
                    </div>
                  </div>
                )}

                {/* Table of Matching Nuts, Diameters, RD, Dynamic C & Static Co */}
                <div className="overflow-x-auto max-h-[380px] border border-slate-800 rounded-xl">
                  <table className="w-full text-left text-xs font-mono tabular-nums">
                    <thead className="sticky top-0 bg-slate-900 text-slate-400 border-b border-slate-800 text-[11px]">
                      <tr>
                        <th className="py-2.5 px-3">Série Castanha</th>
                        <th className="py-2.5 px-3">Modelo Completo</th>
                        <th className="py-2.5 px-3">Recirculador</th>
                        <th className="py-2.5 px-3 text-right">Ø Nom. (d)</th>
                        <th className="py-2.5 px-3 text-right">Passo (l)</th>
                        <th className="py-2.5 px-3 text-right text-emerald-400">Raiz RD (mm)</th>
                        <th className="py-2.5 px-3 text-right">P.C.D.</th>
                        <th className="py-2.5 px-3 text-right text-cyan-300">Carga Din. C (kgf)</th>
                        <th className="py-2.5 px-3 text-right text-indigo-300">Carga Est. Co (kgf)</th>
                        <th className="py-2.5 px-3 text-right">ØD × L</th>
                        <th className="py-2.5 px-3 text-center">Pág. Catálogo</th>
                        <th className="py-2.5 px-3 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredByRecirc.map((nut, idx) => (
                        <tr
                          key={`${nut.Series}-${nut.Modelo}-${idx}`}
                          onClick={() => {
                            if (onSelectSeries && nut.Series) onSelectSeries(nut.Series);
                            if (onSelectNut) onSelectNut(nut);
                          }}
                          className="hover:bg-slate-800/50 transition-colors cursor-pointer"
                        >
                          <td className="py-2 px-3 font-bold text-cyan-300">{nut.Series}</td>
                          <td className="py-2 px-3 font-bold text-white">{nut.Modelo}</td>
                          <td className="py-2 px-3 text-emerald-300">
                            {nut.RecircCode || '—'} ({nut.Circuitos})
                          </td>
                          <td className="py-2 px-3 text-right text-white">Ø{nut.Nominal}</td>
                          <td className="py-2 px-3 text-right text-slate-300">{nut.Passo}</td>
                          <td className="py-2 px-3 text-right font-bold text-emerald-400">Ø{nut.RD}</td>
                          <td className="py-2 px-3 text-right text-slate-400">{nut.PCD}</td>
                          <td className="py-2 px-3 text-right font-bold text-cyan-300">
                            {parseInt(nut.Carga_Din_C).toLocaleString()}
                          </td>
                          <td className="py-2 px-3 text-right font-bold text-indigo-300">
                            {parseInt(nut.Carga_Est_Co).toLocaleString()}
                          </td>
                          <td className="py-2 px-3 text-right text-slate-300">
                            Ø{nut.D} × {nut.L}
                          </td>
                          <td className="py-2 px-3 text-center text-slate-400">{nut.CatalogPage || 'Pág. 42'}</td>
                          <td className="py-2 px-3 text-right">
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                if (onSelectSeries && nut.Series) onSelectSeries(nut.Series);
                                if (onSelectNut) onSelectNut(nut);
                              }}
                              className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold cursor-pointer"
                            >
                              Carregar Desenho
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              ABA 3: ORDEM EXATA DOS MODELOS DE CASTANHA CONFORME PRINTS (PÁGS 40-41, 154, 171, 178-185)
             ================================================================= */}
          {activeSubTab === 'series_order' && (
            <div className="space-y-4">
              <div className="overflow-x-auto border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px]">
                    <tr>
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">Série / Código</th>
                      <th className="py-2.5 px-3">Família no Catálogo</th>
                      <th className="py-2.5 px-3">Páginas PDF</th>
                      <th className="py-2.5 px-3">Fórmula Construtiva (Inglês)</th>
                      <th className="py-2.5 px-3 font-sans">Descrição Técnica</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {ORDERED_CATALOG_SERIES.map((item, index) => {
                      const isCurrent = series === item.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => onSelectSeries && onSelectSeries(item.id)}
                          className={`hover:bg-slate-800/40 transition-colors cursor-pointer ${
                            isCurrent ? 'bg-blue-950/30' : ''
                          }`}
                        >
                          <td className="py-2.5 px-3 text-slate-500 tabular-nums">{index + 1}</td>
                          <td className="py-2.5 px-3 font-bold text-cyan-300">{item.code}</td>
                          <td className="py-2.5 px-3 text-slate-200">{item.groupName}</td>
                          <td className="py-2.5 px-3 text-amber-300">{item.catalogPages}</td>
                          <td className="py-2.5 px-3 text-slate-300">{item.formulaMeaning}</td>
                          <td className="py-2.5 px-3 text-slate-400 font-sans">{item.description}</td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                if (onSelectSeries) onSelectSeries(item.id);
                              }}
                              className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                                isCurrent
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                              }`}
                            >
                              {isCurrent ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Ativa</span>
                                </>
                              ) : (
                                <>
                                  <span>Abrir Ficha</span>
                                  <ArrowRight className="w-3 h-3" />
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
