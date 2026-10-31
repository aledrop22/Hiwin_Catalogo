import React, { useState } from 'react';
import { BallScrewNut } from '../types';
import { 
  GitCompare, 
  Plus, 
  Trash2, 
  Pencil,
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  ShieldCheck, 
  Disc, 
  Compass, 
  Search, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

interface NutComparatorProps {
  selectedNut: BallScrewNut;
  onSelectNut: (nut: BallScrewNut) => void;
  allCatalogsBySeries: Record<string, BallScrewNut[]>;
  onNavigateToTab?: (tab: string) => void;
  onOpenCadExport?: () => void;
}

export const NutComparator: React.FC<NutComparatorProps> = ({
  selectedNut,
  onSelectNut,
  allCatalogsBySeries,
  onNavigateToTab,
  onOpenCadExport
}) => {
  // All nuts flat array
  const allNuts = React.useMemo(() => {
    const list: BallScrewNut[] = [];
    Object.entries(allCatalogsBySeries).forEach(([series, nuts]) => {
      if (Array.isArray(nuts)) {
        nuts.forEach((n: BallScrewNut) => {
          list.push({ ...n, Series: n.Series || series });
        });
      }
    });
    return list;
  }, [allCatalogsBySeries]);

  // Comparison items list (default: selectedNut + 1 or 2 relevant counterparts)
  const [compareItems, setCompareItems] = useState<BallScrewNut[]>(() => {
    const initial: BallScrewNut[] = [selectedNut];
    
    // Suggest a counterpart: If selected is FSV 40, find RSI 40 or FDI 40
    const targetNom = selectedNut.Nominal;
    const isFlanged = selectedNut.Series !== 'RSI' && !selectedNut.Modelo.startsWith('RSI');
    
    if (isFlanged) {
      // Find a round/cylindrical RSI counterpart
      const rsiMatch = allNuts.find(n => (n.Series === 'RSI' || n.Modelo.startsWith('RSI')) && n.Nominal === targetNom);
      if (rsiMatch) initial.push(rsiMatch);
      // Or find a double nut FDI counterpart
      const fdiMatch = allNuts.find(n => n.Series === 'FDI' && n.Nominal === targetNom);
      if (fdiMatch) initial.push(fdiMatch);
    } else {
      // Find flanged FSV counterpart
      const fsvMatch = allNuts.find(n => n.Series === 'FSV' && n.Nominal === targetNom);
      if (fsvMatch) initial.push(fsvMatch);
    }

    // Fallback if needed
    if (initial.length === 1 && allNuts.length > 1) {
      const other = allNuts.find(n => n.Modelo !== selectedNut.Modelo);
      if (other) initial.push(other);
    }

    return initial;
  });

  // Modal / Selector state
  const [isAddingNut, setIsAddingNut] = useState(false);
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeriesFilter, setSelectedSeriesFilter] = useState('ALL');

  const filteredAvailableNuts = React.useMemo(() => {
    return allNuts.filter(nut => {
      const series = nut.Series || 'FSV';
      if (selectedSeriesFilter !== 'ALL' && series !== selectedSeriesFilter) return false;
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      const code = `${series} ${nut.Modelo}`.toLowerCase();
      return code.includes(term) || nut.Nominal.includes(term) || nut.Passo.includes(term);
    });
  }, [allNuts, selectedSeriesFilter, searchTerm]);

  const handleOpenAddNut = () => {
    setReplacingIndex(null);
    setSearchTerm('');
    setSelectedSeriesFilter('ALL');
    setIsAddingNut(true);
  };

  const handleOpenReplaceNut = (index: number) => {
    setReplacingIndex(index);
    setSearchTerm('');
    setSelectedSeriesFilter('ALL');
    setIsAddingNut(true);
  };

  const handleSelectNut = (nut: BallScrewNut) => {
    if (replacingIndex !== null) {
      // Check if this nut is already present in another comparison column
      const alreadyInOther = compareItems.some(
        (item, i) => i !== replacingIndex && item.Modelo === nut.Modelo && (item.Series || '') === (nut.Series || '')
      );
      if (alreadyInOther) {
        alert('Este modelo já está presente em outra coluna do comparador.');
        return;
      }
      setCompareItems(prev => {
        const copy = [...prev];
        copy[replacingIndex] = nut;
        return copy;
      });
      setIsAddingNut(false);
      setReplacingIndex(null);
    } else {
      // Adding a new comparison column
      if (compareItems.some(item => item.Modelo === nut.Modelo && (item.Series || '') === (nut.Series || ''))) {
        return;
      }
      if (compareItems.length >= 4) {
        alert('O comparador suporta até 4 modelos simultâneos para manter clareza de visualização.');
        return;
      }
      setCompareItems(prev => [...prev, nut]);
      setIsAddingNut(false);
    }
  };

  const handleRemoveNut = (index: number) => {
    if (compareItems.length <= 1) {
      alert('Mantenha pelo menos um modelo no comparador.');
      return;
    }
    setCompareItems(prev => prev.filter((_, i) => i !== index));
  };

  // Helper for quick presets
  const handleApplyPreset = (type: 'flanged_vs_round' | 'single_vs_double' | 'lead_pitch') => {
    const curNom = selectedNut.Nominal;
    if (type === 'flanged_vs_round') {
      const fsv = allNuts.find(n => n.Series === 'FSV' && n.Nominal === curNom) || selectedNut;
      const rsi = allNuts.find(n => (n.Series === 'RSI' || n.Modelo.startsWith('RSI')) && n.Nominal === curNom) ||
                  allNuts.find(n => n.Series === 'RSI');
      if (fsv && rsi) setCompareItems([fsv, rsi]);
    } else if (type === 'single_vs_double') {
      const single = allNuts.find(n => (n.Series === 'FSV' || n.Series === 'FSI') && n.Nominal === curNom) || selectedNut;
      const double = allNuts.find(n => (n.Series === 'FDI' || n.Series === 'FDV') && n.Nominal === curNom) ||
                     allNuts.find(n => n.Series === 'FDI');
      if (single && double) setCompareItems([single, double]);
    } else if (type === 'lead_pitch') {
      const stdPitch = allNuts.find(n => n.Series === 'FSV' && n.Nominal === curNom && parseFloat(n.Passo) <= 10) || selectedNut;
      const highLead = allNuts.find(n => n.Series === 'FSW' && n.Nominal === curNom && parseFloat(n.Passo) >= 16) ||
                       allNuts.find(n => n.Series === 'FSW') ||
                       allNuts.find(n => parseFloat(n.Passo) >= 20);
      if (stdPitch && highLead) setCompareItems([stdPitch, highLead]);
    }
  };

  // Find max values for dynamic bar comparison
  const maxDynC = Math.max(...compareItems.map(item => parseFloat(item.Carga_Din_C) || 1));
  const maxStatCo = Math.max(...compareItems.map(item => parseFloat(item.Carga_Est_Co) || 1));
  const maxRigidK = Math.max(...compareItems.map(item => parseFloat(item.Rigidez_K) || 1));

  return (
    <div className="space-y-6">
      {/* Header Institucional do Comparador */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <GitCompare className="w-4 h-4" />
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                Módulo Comparativo de Engenharia
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                {compareItems.length} {compareItems.length === 1 ? 'modelo' : 'modelos'} em análise
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
              Comparador Técnico Lado a Lado de Castanhas HIWIN
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Analise instantaneamente as diferenças mecânicas, capacidades de carga dinâmica, rigidez elástica, geometria de flange e tipo de fixação para escolher a castanha ideal para sua aplicação CNC, robótica ou máquina especial.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleOpenAddNut}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-mono font-bold shadow-md shadow-emerald-950/40 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Adicionar Modelo (+ {4 - compareItems.length})
            </button>
          </div>
        </div>

        {/* Quick Comparison Presets Strip */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400 text-[11px] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Cenários Rápidos de Comparação:
          </span>
          <button
            onClick={() => handleApplyPreset('flanged_vs_round')}
            className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-600/50 transition-colors cursor-pointer text-[11px]"
          >
            Flangeada (FSV) vs Cilíndrica (RSI)
          </button>
          <button
            onClick={() => handleApplyPreset('single_vs_double')}
            className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-600/50 transition-colors cursor-pointer text-[11px]"
          >
            Castanha Simples vs Dupla Pré-carregada
          </button>
          <button
            onClick={() => handleApplyPreset('lead_pitch')}
            className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-600/50 transition-colors cursor-pointer text-[11px]"
          >
            Passo Padrão vs Passo Rápido (FSW)
          </button>
        </div>
      </div>

      {/* Model Selection / Replacement Modal */}
      {isAddingNut && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-5 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 min-w-0">
                {replacingIndex !== null ? (
                  <>
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                      <Pencil className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white font-mono truncate">
                        Substituir Modelo da Coluna #{replacingIndex + 1}
                      </h3>
                      <p className="text-[11px] text-emerald-400 font-mono truncate">
                        Atual: {compareItems[replacingIndex]?.Series || 'FSV'} {compareItems[replacingIndex]?.Modelo} (Ø{compareItems[replacingIndex]?.Nominal}×{compareItems[replacingIndex]?.Passo})
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                      <GitCompare className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      Adicionar Modelo ao Comparador
                    </h3>
                  </>
                )}
              </div>
              <button 
                onClick={() => {
                  setIsAddingNut(false);
                  setReplacingIndex(null);
                }}
                className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Pesquise por modelo ou diâmetro (ex: 40-10, 25, RSI)..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <select
                value={selectedSeriesFilter}
                onChange={e => setSelectedSeriesFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-mono text-white rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
              >
                <option value="ALL">Todas as Séries ({allNuts.length})</option>
                {Object.keys(allCatalogsBySeries).map(s => (
                  <option key={s} value={s}>Série {s} ({allCatalogsBySeries[s]?.length || 0})</option>
                ))}
              </select>
            </div>

            {/* Nut list */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-80 custom-scrollbar">
              {filteredAvailableNuts.map(nut => {
                const isCurrentInThisSlot = replacingIndex !== null &&
                  compareItems[replacingIndex]?.Modelo === nut.Modelo &&
                  (compareItems[replacingIndex]?.Series || '') === (nut.Series || '');

                const isAlreadyInAnother = compareItems.some((i, idx) => {
                  if (replacingIndex !== null && idx === replacingIndex) return false;
                  return i.Modelo === nut.Modelo && (i.Series || '') === (nut.Series || '');
                });

                return (
                  <div
                    key={`${nut.Series}-${nut.Modelo}`}
                    className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                      isCurrentInThisSlot
                        ? 'bg-emerald-950/40 border-emerald-500/50'
                        : isAlreadyInAnother
                        ? 'bg-slate-950/50 border-slate-800/60 opacity-60'
                        : 'bg-slate-950 border-slate-800 hover:border-emerald-500/80 hover:bg-slate-850'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white text-xs">
                          {nut.Series || 'FSV'} {nut.Modelo}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded font-mono bg-slate-800 text-cyan-300">
                          Ø{nut.Nominal} × {nut.Passo} mm
                        </span>
                        {(nut.Series === 'RSI' || nut.Modelo.startsWith('RSI')) && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded font-mono bg-amber-950 text-amber-300 border border-amber-800/40">
                            Cilíndrica
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        C: {parseInt(nut.Carga_Din_C).toLocaleString()} kgf • D: Ø{nut.D}mm • L: {nut.L}mm
                      </div>
                    </div>

                    <button
                      disabled={isAlreadyInAnother || isCurrentInThisSlot}
                      onClick={() => handleSelectNut(nut)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1 ${
                        isCurrentInThisSlot
                          ? 'text-emerald-300 bg-emerald-950 border border-emerald-700/50 cursor-default'
                          : isAlreadyInAnother
                          ? 'text-slate-500 bg-slate-900 cursor-not-allowed'
                          : replacingIndex !== null
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm cursor-pointer'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm cursor-pointer'
                      }`}
                    >
                      {isCurrentInThisSlot ? (
                        'Atual Nesta Coluna'
                      ) : isAlreadyInAnother ? (
                        'Já em Outra Coluna'
                      ) : replacingIndex !== null ? (
                        <>
                          <Pencil className="w-3 h-3" />
                          Substituir por este
                        </>
                      ) : (
                        'Selecionar'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Cards de Topo dos Modelos em Comparação */}
      <div className={`grid grid-cols-1 md:grid-cols-${Math.min(compareItems.length, 4)} gap-4`}>
        {compareItems.map((nut, idx) => {
          const isCurrentActive = selectedNut.Modelo === nut.Modelo && (selectedNut.Series || '') === (nut.Series || '');
          const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
          const dynKn = ((parseFloat(nut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
          const statKn = ((parseFloat(nut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);

          return (
            <div
              key={`${nut.Series}-${nut.Modelo}-${idx}`}
              className={`rounded-2xl border p-4 flex flex-col justify-between relative transition-all ${
                isCurrentActive
                  ? 'bg-gradient-to-b from-emerald-950/70 to-slate-950 border-emerald-500 shadow-lg shadow-emerald-950/40'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Top Tag, Edit / Replace Pencil, and Delete */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  {isCurrentActive ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500 text-slate-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse"></span>
                      MODELO ATIVO
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded-md bg-slate-800">
                      Item #{idx + 1}
                    </span>
                  )}
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-bold ${
                    isRound ? 'bg-amber-950 text-amber-300 border border-amber-800/40' : 'bg-blue-950 text-blue-300 border border-blue-800/40'
                  }`}>
                    {isRound ? 'Cilíndrica' : 'Flangeada'}
                  </span>
                </div>

                {/* Card Actions: Pencil for Edit/Replace + Trash for Remove */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenReplaceNut(idx)}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-emerald-600 hover:text-slate-950 text-emerald-400 transition-all cursor-pointer border border-slate-700/60 hover:border-emerald-500 flex items-center gap-1 group shadow-sm"
                    title="Editar e substituir este modelo por outro sem deletar"
                  >
                    <Pencil className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
                    <span className="text-[10px] font-mono font-semibold hidden sm:inline">
                      Editar
                    </span>
                  </button>

                  {compareItems.length > 1 && (
                    <button
                      onClick={() => handleRemoveNut(idx)}
                      className="p-1.5 rounded-lg bg-slate-800/50 hover:bg-red-500/20 hover:text-red-400 text-slate-400 border border-slate-700/50 hover:border-red-500/50 transition-all cursor-pointer"
                      title="Remover este modelo do comparador"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Title & Commercial Code */}
              <div className="space-y-1 mb-4">
                <div className="text-[11px] font-mono text-cyan-400 font-semibold uppercase">
                  Série {nut.Series || 'FSV'}
                </div>
                <h3 className="text-base sm:text-lg font-black text-white font-mono tracking-tight">
                  {nut.Modelo}
                </h3>
                <div className="text-xs font-mono text-slate-300">
                  Ø{nut.Nominal} mm × Passo {nut.Passo} mm
                </div>
              </div>

              {/* Capacidade Dinâmica e Estática Rápidas */}
              <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Carga Dinâmica (C):</span>
                    <strong className="text-emerald-400">{parseInt(nut.Carga_Din_C).toLocaleString()} kgf ({dynKn} kN)</strong>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full" 
                      style={{ width: `${(parseFloat(nut.Carga_Din_C) / maxDynC) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Carga Estática (Co):</span>
                    <strong className="text-amber-400">{parseInt(nut.Carga_Est_Co).toLocaleString()} kgf ({statKn} kN)</strong>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full" 
                      style={{ width: `${(parseFloat(nut.Carga_Est_Co) / maxStatCo) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2">
                {!isCurrentActive ? (
                  <button
                    onClick={() => onSelectNut(nut)}
                    className="w-full py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Tornar Ativo no ERP
                  </button>
                ) : (
                  <div className="w-full py-1.5 px-2.5 rounded-xl bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 text-xs font-mono font-bold text-center">
                    ✓ Modelo Ativo no Sistema
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Matriz Comparativa Detalhada (Parâmetros Técnicos lado a lado) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
              Matriz de Especificações Mecânicas & Diferenciais
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">
            Normas HIWIN & DIN 69051
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                <th className="p-3 font-semibold w-56">Parâmetro / Dimensão</th>
                {compareItems.map((nut, idx) => (
                  <th key={idx} className="p-3 font-bold text-white min-w-[200px]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-cyan-400">{nut.Series || 'FSV'}</span>
                      <span>{nut.Modelo}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {/* 1. Tipo Construtivo */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Tipo de Corpo
                </td>
                {compareItems.map((nut, idx) => {
                  const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
                  return (
                    <td key={idx} className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        isRound ? 'bg-amber-950 text-amber-300 border border-amber-800/40' : 'bg-blue-950 text-blue-300 border border-blue-800/40'
                      }`}>
                        {isRound ? 'Cilíndrico sem Flange (DIN Forma R)' : 'Flangeado (DIN 69051 Forma B)'}
                      </span>
                    </td>
                  );
                })}
              </tr>

              {/* 2. Diâmetro Nominal e Passo */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Diâmetro Nominal (d) × Passo (l)
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 font-bold text-white">
                    Ø{nut.Nominal} mm × {nut.Passo} mm
                  </td>
                ))}
              </tr>

              {/* 3. Diâmetro do Corpo (D) */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Diâmetro Externo Corpo (D g6)
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 text-amber-300 font-bold">
                    Ø{nut.D} mm
                  </td>
                ))}
              </tr>

              {/* 4. Comprimento Total (L) */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Comprimento Total (L)
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 text-white">
                    {nut.L} mm
                  </td>
                ))}
              </tr>

              {/* 5. Dimensões de Flange (F, T, BCD) */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Flange: ØF × Espessura T
                </td>
                {compareItems.map((nut, idx) => {
                  const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
                  return (
                    <td key={idx} className="p-3">
                      {!isRound ? (
                        <span className="text-white">
                          Ø{nut.F} mm × T={nut.T} mm
                        </span>
                      ) : (
                        <span className="text-slate-500 italic">Não aplicável (sem flange)</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* 6. Furação BCD & Fixação */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Furação de Fixação (BCD_E)
                </td>
                {compareItems.map((nut, idx) => {
                  const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
                  return (
                    <td key={idx} className="p-3">
                      {!isRound ? (
                        <span className="text-cyan-300 font-bold">
                          BCD Ø{nut.BCD_E} mm (4x Ø{nut.X || '5.5'})
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          Alojamento H7 / Porca Trava Axial
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* 7. Diâmetro das Esferas */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Diâmetro Esferas (Dw) / Raiz (RD)
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 text-white">
                    Ø{nut.Dia_Esfera} mm (Eixo RD: Ø{nut.RD} mm)
                  </td>
                ))}
              </tr>

              {/* 8. Circuitos */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Circuitos & Voltas
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 text-cyan-400 font-bold">
                    {nut.Circuitos}
                  </td>
                ))}
              </tr>

              {/* 9. Capacidade Dinâmica C */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Carga Dinâmica C (kgf / kN)
                </td>
                {compareItems.map((nut, idx) => {
                  const kn = ((parseFloat(nut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
                  return (
                    <td key={idx} className="p-3 text-emerald-400 font-bold">
                      {parseInt(nut.Carga_Din_C).toLocaleString()} kgf ({kn} kN)
                    </td>
                  );
                })}
              </tr>

              {/* 10. Capacidade Estática Co */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Carga Estática Co (kgf / kN)
                </td>
                {compareItems.map((nut, idx) => {
                  const kn = ((parseFloat(nut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);
                  return (
                    <td key={idx} className="p-3 text-amber-400 font-bold">
                      {parseInt(nut.Carga_Est_Co).toLocaleString()} kgf ({kn} kN)
                    </td>
                  );
                })}
              </tr>

              {/* 11. Rigidez K */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Rigidez Elástica (K)
                </td>
                {compareItems.map((nut, idx) => (
                  <td key={idx} className="p-3 text-white">
                    {nut.Rigidez_K} kgf/μm
                  </td>
                ))}
              </tr>

              {/* 12. Ponto de Lubrificação */}
              <tr className="hover:bg-slate-850/40">
                <td className="p-3 font-medium text-slate-400 bg-slate-950/30">
                  Porta de Lubrificação
                </td>
                {compareItems.map((nut, idx) => {
                  const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
                  return (
                    <td key={idx} className="p-3 text-slate-300">
                      {isRound ? 'Ponto radial no corpo (M6)' : (nut.S ? `Furo na flange (S=${nut.S}mm)` : 'Flange')}
                    </td>
                  );
                })}
              </tr>

              {/* 13. Aplicação & Diferencial Chave */}
              <tr className="hover:bg-slate-850/40 bg-slate-950/20">
                <td className="p-3 font-medium text-emerald-400 bg-slate-950/50">
                  Diferencial Técnico de Aplicação
                </td>
                {compareItems.map((nut, idx) => {
                  const isRound = nut.Series === 'RSI' || nut.Modelo.startsWith('RSI') || nut.Modelo.startsWith('R');
                  const isDouble = nut.Series === 'FDI' || nut.Series === 'FDV';
                  const isHighLead = parseFloat(nut.Passo) >= 16;

                  let diffText = 'Castanha universal padrão DIN com recirculação interna e excelente rigidez.';
                  if (isRound) {
                    diffText = 'Espaço radial ultra compacto (sem orelhas de flange). Ideal para cabeçotes e mesas móveis com restrição de espaço.';
                  } else if (isDouble) {
                    diffText = 'Pré-carga de fábrica com espaçador entre corpos. Folga axial ZERO para usinagem CNC de altíssima precisão.';
                  } else if (isHighLead) {
                    diffText = 'Passo longo para altas velocidades de avanço linear (>60 m/min) sem rotação excessiva do fuso.';
                  }

                  return (
                    <td key={idx} className="p-3 text-slate-300 font-sans text-xs leading-relaxed">
                      {diffText}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
