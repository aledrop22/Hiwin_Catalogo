import React, { useState, useMemo } from 'react';
import { BallScrewNut } from '../types';
import { 
  Search, 
  Check, 
  Copy, 
  Layers, 
  ShieldCheck, 
  Wrench, 
  Disc, 
  Sliders, 
  ChevronRight,
  Info,
  Sparkles,
  FileSpreadsheet
} from 'lucide-react';

import { SeriesMeta, HIWIN_SERIES_CATALOG } from '../data/allHiwinSeries';
export type { SeriesMeta };
export { HIWIN_SERIES_CATALOG };

interface TechnicalSelectionHeaderProps {
  catalog: BallScrewNut[];
  allCatalogsBySeries: Record<string, BallScrewNut[]>;
  selectedNut: BallScrewNut;
  onSelectNut: (nut: BallScrewNut) => void;
  activeSeries: string;
  onSelectSeries: (series: string) => void;
  onOpenCadExport: () => void;
  onOpenCrossReferenceModal?: () => void;
}

export const TechnicalSelectionHeader: React.FC<TechnicalSelectionHeaderProps> = ({
  catalog,
  allCatalogsBySeries,
  selectedNut,
  onSelectNut,
  activeSeries,
  onSelectSeries,
  onOpenCadExport,
  onOpenCrossReferenceModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDia, setSelectedDia] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<string>('all');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [seriesTypeFilter, setSeriesTypeFilter] = useState<'all' | 'flanged' | 'round' | 'special'>('all');

  // Available diameters across the active series
  const availableDiameters = useMemo(() => {
    const list = Array.from(
      new Set(catalog.map(c => parseInt(c.Nominal, 10)).filter(n => !isNaN(n) && n > 0))
    );
    return list.sort((a: number, b: number) => a - b);
  }, [catalog]);

  // Available leads for the selected diameter (or all in series)
  const availableLeads = useMemo(() => {
    const subset = selectedDia === 'all' 
      ? catalog 
      : catalog.filter(c => c.Nominal === selectedDia);
    const list = Array.from(
      new Set(subset.map(c => parseFloat(c.Passo)).filter(n => !isNaN(n) && n > 0))
    );
    return list.sort((a: number, b: number) => a - b);
  }, [catalog, selectedDia]);

  // Filtered nuts according to user selection in top bar
  const matchingNuts = useMemo(() => {
    const term = searchTerm.trim().toUpperCase().replace(/^R/, ''); // handles R40, R32, etc.
    return catalog.filter(nut => {
      // Direct text search
      if (term) {
        const fullSearchMatch = 
          nut.Modelo.toUpperCase().includes(term) ||
          nut.Nominal === term ||
          `R${nut.Nominal}`.toUpperCase().includes(term) ||
          `${nut.Nominal}-${nut.Passo}`.includes(term) ||
          (nut.Series && nut.Series.toUpperCase().includes(term));
        if (!fullSearchMatch) return false;
      }

      // Diameter filter
      if (selectedDia !== 'all' && nut.Nominal !== selectedDia) {
        return false;
      }

      // Lead filter
      if (selectedLead !== 'all' && nut.Passo !== selectedLead) {
        return false;
      }

      return true;
    });
  }, [catalog, searchTerm, selectedDia, selectedLead]);

  // Handler for quick search query
  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    const clean = val.trim().toUpperCase();
    
    // Check if user typed like "R40" or "40"
    const diaMatch = clean.match(/^R?(\d{2,3})$/);
    if (diaMatch && diaMatch[1]) {
      const parsedDia = diaMatch[1];
      if (availableDiameters.includes(parseInt(parsedDia, 10))) {
        setSelectedDia(parsedDia);
      }
    }
  };

  // Helper to copy technical validation specs to clipboard
  const handleCopyTechnicalSpec = () => {
    const T = parseFloat(selectedNut.T) || 10;
    const oilHole = T < 12 ? 'M6×1P' : '1/8 PT';
    const dynKn = ((parseFloat(selectedNut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
    const statKn = ((parseFloat(selectedNut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);

    const text = `--- ESPECIFICAÇÃO TÉCNICA DE ATENDIMENTO HIWIN ---
Modelo: HIWIN ${selectedNut.Series || activeSeries} ${selectedNut.Modelo}
Diâmetro Nominal do Fuso: Ø${selectedNut.Nominal} mm (Compatível com eixos R${selectedNut.Nominal} / G${selectedNut.Nominal})
Passo do Fuso (Lead): ${selectedNut.Passo} mm
Diâmetro das Esferas: Ø${selectedNut.Dia_Esfera} mm
PCD (Diâmetro Primitivo das Esferas): ${selectedNut.PCD} mm
RD (Diâmetro da Raiz do Fuso): ${selectedNut.RD} mm
Circuitos de Recirculação: ${selectedNut.Circuitos} voltas

DIMENSÕES MECÂNICAS DA CASTANHA:
- Diâmetro Externo (D): Ø${selectedNut.D} mm (Tolerância g6)
- Comprimento Total (L): ${selectedNut.L} mm
- Diâmetro do Flange (F): Ø${selectedNut.F} mm
- Espessura do Flange (T): ${selectedNut.T} mm
- Furação do Flange (BCD_E): Ø${selectedNut.BCD_E} mm
- Furos de Fixação: 4x Ø${selectedNut.X || '5.5'} mm (Rebaixo Ø${selectedNut.Y || '9.5'} x ${selectedNut.Z || '5.5'} mm)
- Ponto de Lubrificação (S): ${oilHole} (Posição S = ${selectedNut.S || '12'} mm)

CAPACIDADES DE CARGA & RIGIDEZ:
- Carga Dinâmica Básica (C): ${parseInt(selectedNut.Carga_Din_C).toLocaleString()} kgf (${dynKn} kN)
- Carga Estática Básica (Co): ${parseInt(selectedNut.Carga_Est_Co).toLocaleString()} kgf (${statKn} kN)
- Rigidez Elástica (K): ${selectedNut.Rigidez_K} kgf/μm
Norma de Fabricação: DIN 69051 / JIS B1192`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    });
  };

  const currentSeriesMeta = HIWIN_SERIES_CATALOG.find(s => s.id === activeSeries) || HIWIN_SERIES_CATALOG[0];
  const T = parseFloat(selectedNut.T) || 10;
  const oilHole = T < 12 ? 'M6×1P' : '1/8 PT';
  const dynKn = ((parseFloat(selectedNut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
  const statKn = ((parseFloat(selectedNut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);

  return (
    <div className="space-y-4">
      {/* 1. SELEÇÃO PRINCIPAL DE TIPO DE CASTANHA (SÉRIES HIWIN) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide font-mono uppercase">
                1. Selecione o Tipo / Modelo de Castanha HIWIN
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Escolha a família construtiva conforme o método de recirculação e requisitos da máquina:
            </p>
          </div>

          <span className="text-xs font-mono text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60 self-start sm:self-auto">
            {HIWIN_SERIES_CATALOG.length} Séries Oficiais Disponíveis
          </span>
        </div>

        {/* Category Tabs for Header */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <button
            onClick={() => setSeriesTypeFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              seriesTypeFilter === 'all'
                ? 'bg-cyan-600 text-white font-bold shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Todas as Séries (18)
          </button>
          <button
            onClick={() => setSeriesTypeFilter('flanged')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              seriesTypeFilter === 'flanged'
                ? 'bg-cyan-600 text-white font-bold shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Com Flange (12)
          </button>
          <button
            onClick={() => setSeriesTypeFilter('round')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              seriesTypeFilter === 'round'
                ? 'bg-cyan-600 text-white font-bold shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Sem Flange / Cilíndricas (4)
          </button>
          <button
            onClick={() => setSeriesTypeFilter('special')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              seriesTypeFilter === 'special'
                ? 'bg-cyan-600 text-white font-bold shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Especiais / Quadradas (2)
          </button>
        </div>

        {/* Series Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
          {HIWIN_SERIES_CATALOG
            .filter(series => {
              if (seriesTypeFilter === 'flanged') return series.bodyType === 'flanged';
              if (seriesTypeFilter === 'round') return series.bodyType === 'round';
              if (seriesTypeFilter === 'special') return series.bodyType === 'square' || series.id === 'PFD';
              return true;
            })
            .map(series => {
              const count = allCatalogsBySeries[series.id]?.length || 0;
              const isSelected = activeSeries === series.id;

              return (
                <button
                  key={series.id}
                  onClick={() => {
                    onSelectSeries(series.id);
                    // reset filters when changing series
                    setSelectedDia('all');
                    setSelectedLead('all');
                    setSearchTerm('');
                  }}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-950/80 to-blue-950/90 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono font-black text-sm text-white">
                        {series.id}
                      </span>
                      <span 
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-300 border border-slate-700/60'
                        }`}
                        title={`${count} modelos disponíveis na série ${series.id}`}
                      >
                        {count} mod.
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-cyan-300 mt-0.5 truncate" title={series.category}>
                      {series.category}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1.5 flex items-center justify-between gap-1">
                    <span className="truncate">{series.recirculation}</span>
                    <div className="flex items-center gap-1 shrink-0 ml-1">
                      <span className="text-[9px] text-slate-500 font-mono">Qtd: {count}</span>
                      {isSelected && <Check className="w-3 h-3 text-cyan-400 flex-shrink-0" />}
                    </div>
                  </div>
                </button>
              );
            })}
        </div>

        {/* Selected Series Explanatory Bar */}
        <div className="mt-3 p-2.5 bg-slate-950/70 rounded-xl border border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono font-bold text-xs border border-cyan-800/40">
              {currentSeriesMeta.name}
            </span>
            <span className="text-slate-300">
              {currentSeriesMeta.description}
            </span>
          </div>
          <span className="text-slate-400 font-mono text-[11px]">
            Método: <strong className="text-slate-200">{currentSeriesMeta.recirculation}</strong>
          </span>
        </div>
      </div>

      {/* 2. FILTRO RÁPIDO DE DIÂMETRO & ATENDIMENTO AO CLIENTE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <h3 className="text-sm font-bold text-white tracking-wide font-mono uppercase">
              2. Filtre por Diâmetro Nominal (d) & Passo (l)
            </h3>
            <span className="text-xs text-slate-400 hidden md:inline">
              (Ex: cliente solicitou R40, Ø32, Ø25...)
            </span>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => handleSearchChange(e.target.value)}
              placeholder="Buscar modelo (ex: R40, 40-10, 32-10)..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Diameters Quick Chips Bar */}
        <div>
          <div className="text-[11px] font-mono text-slate-400 mb-1.5 flex items-center justify-between">
            <span>Selecione o Diâmetro do Fuso:</span>
            {selectedDia !== 'all' && (
              <button
                onClick={() => { setSelectedDia('all'); setSelectedLead('all'); }}
                className="text-cyan-400 hover:underline text-[11px] cursor-pointer"
              >
                Limpar filtro de diâmetro
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => { setSelectedDia('all'); setSelectedLead('all'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedDia === 'all'
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              Todos Diâmetros ({catalog.length})
            </button>

            {availableDiameters.map(dia => {
              const isSelected = selectedDia === dia.toString();
              const countForDia = catalog.filter(c => c.Nominal === dia.toString()).length;
              const isR40 = dia === 40; // visual highlight as user requested R40 example!

              return (
                <button
                  key={dia}
                  onClick={() => {
                    setSelectedDia(dia.toString());
                    setSelectedLead('all');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-950 border border-emerald-400'
                      : isR40
                        ? 'bg-slate-950 text-cyan-300 font-bold border border-cyan-700/80 hover:bg-slate-900'
                        : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>Ø{dia} {isR40 ? '(R40)' : ''}</span>
                  <span className={`text-[10px] px-1 py-0.2 rounded ${
                    isSelected ? 'bg-emerald-800 text-white' : 'bg-slate-900 text-slate-500'
                  }`}>
                    {countForDia}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead (Passo) Chips if diameter is chosen */}
        {availableLeads.length > 0 && (
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-400 text-[11px]">Passo do Fuso (Lead):</span>
            <button
              onClick={() => setSelectedLead('all')}
              className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                selectedLead === 'all'
                  ? 'bg-cyan-600 text-white font-bold'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              Todos Passos
            </button>
            {availableLeads.map(lead => (
              <button
                key={lead}
                onClick={() => setSelectedLead(lead.toString())}
                className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                  selectedLead === lead.toString()
                    ? 'bg-cyan-600 text-white font-bold border border-cyan-400'
                    : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                }`}
              >
                Passo {lead} mm
              </button>
            ))}
          </div>
        )}

        {/* Matching Nut Selector Pills (Fast switch between matching nuts) */}
        <div className="pt-2 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono">
            <span className="text-slate-400">
              Modelos compatíveis encontrados: <strong className="text-cyan-400">{matchingNuts.length}</strong>
            </span>
            <span className="text-[11px] text-slate-500">
              Clique em um modelo para carregar instantaneamente o desenho e parâmetros técnicos
            </span>
          </div>

          <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto pr-1">
            {matchingNuts.map(nut => {
              const isCurrent = selectedNut.Modelo === nut.Modelo && selectedNut.Series === (nut.Series || activeSeries);
              return (
                <button
                  key={`${nut.Series || activeSeries}-${nut.Modelo}`}
                  onClick={() => onSelectNut({ ...nut, Series: nut.Series || activeSeries })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-2 border ${
                    isCurrent
                      ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-md shadow-blue-950 ring-2 ring-blue-400/40'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-600 hover:text-cyan-300'
                  }`}
                >
                  <span className="font-extrabold">{nut.Modelo}</span>
                  <span className="text-[10px] text-slate-400 opacity-90">
                    Ø{nut.Nominal}×{nut.Passo} ({nut.Circuitos})
                  </span>
                  {isCurrent && <Check className="w-3 h-3 text-white" />}
                </button>
              );
            })}
            {matchingNuts.length === 0 && (
              <div className="text-xs text-amber-400 font-mono py-1">
                Nenhum modelo nesta série corresponde aos filtros selecionados. Tente limpar os filtros ou selecionar outra série.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. CARD DE VALIDAÇÃO IMEDIATA DE ATENDIMENTO (DADOS PRINCIPAIS NO TOPO) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40 border-2 border-cyan-500/50 rounded-2xl p-5 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-cyan-950 text-cyan-300 border border-cyan-700/60 font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Validação Técnica de Atendimento
              </span>
              <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-slate-800 text-slate-300">
                Série {selectedNut.Series || activeSeries} • {currentSeriesMeta.category}
              </span>
              <span className="text-xs text-emerald-400 font-mono bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                Compatível c/ Fuso R{selectedNut.Nominal} / G{selectedNut.Nominal}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight mt-1 flex items-center gap-2">
              HIWIN {selectedNut.Series || activeSeries} {selectedNut.Modelo}
              <span className="text-xs font-normal text-slate-400 font-sans">
                (Ø{selectedNut.Nominal} mm × Passo {selectedNut.Passo} mm • {selectedNut.Circuitos})
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenCrossReferenceModal && (
              <button
                onClick={onOpenCrossReferenceModal}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold font-mono border border-slate-700 transition-all cursor-pointer"
                title="Consultar equivalência com SKS, THK, NSK, Bosch Rexroth"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>De / Para Concorrentes</span>
              </button>
            )}

            <button
              onClick={handleCopyTechnicalSpec}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer border ${
                copiedNotification
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="Copiar especificações técnicas para e-mail ou proposta do cliente"
            >
              {copiedNotification ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-cyan-400" />
                  Copiar Dados
                </>
              )}
            </button>

            <button
              onClick={onOpenCadExport}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer font-mono"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Exportar CAD / DXF
            </button>
          </div>
        </div>

        {/* 4 Quick Columns for Technical Validation */}
        {(() => {
          const isRound = 
            selectedNut.Series === 'RSI' || 
            selectedNut.Modelo.startsWith('RSI') || 
            selectedNut.Modelo.startsWith('R') || 
            parseFloat(selectedNut.T || '0') === 0 || 
            parseFloat(selectedNut.BCD_E || '0') === 0;

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 text-xs font-mono">
              {/* Col 1: Geometria de Encaixe da Castanha */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-cyan-400 font-sans font-bold pb-1 border-b border-slate-800">
                  <Disc className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">1. Diâmetro & Encaixe (Mancal)</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Diâmetro Nominal (d):</span>
                  <strong className="text-white">Ø{selectedNut.Nominal} mm</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Passo do Fuso (l):</span>
                  <strong className="text-white">{selectedNut.Passo} mm</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Diâm. Corpo (D):</span>
                  <strong className="text-amber-300 font-bold">Ø{selectedNut.D} mm g6</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
                  <span className="text-slate-400">Comprimento (L):</span>
                  <strong className="text-white">{selectedNut.L} mm</strong>
                </div>
              </div>

              {/* Col 2: Flange & Furação de Fixação */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-blue-400 font-sans font-bold pb-1 border-b border-slate-800">
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {isRound ? '2. Alojamento Cilíndrico (RSI)' : '2. Flange & Furação Fixação'}
                  </span>
                </div>
                {!isRound ? (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Diâm. Flange (F):</span>
                      <strong className="text-white">Ø{selectedNut.F} mm</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Espessura Flange (T):</span>
                      <strong className="text-white">{selectedNut.T} mm</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Furação (BCD_E):</span>
                      <strong className="text-cyan-300 font-bold">Ø{selectedNut.BCD_E} mm</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
                      <span className="text-slate-400">Parafusos:</span>
                      <strong className="text-white truncate">4x Ø{selectedNut.X || '5.5'} (Reb Ø{selectedNut.Y})</strong>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Tipo de Corpo:</span>
                      <strong className="text-amber-300">Cilíndrico sem Flange</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Alojamento Mancal:</span>
                      <strong className="text-cyan-300">Furo Cilíndrico H7</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                      <span className="text-slate-400">Flange & BCD:</span>
                      <strong className="text-slate-400 font-normal">Não aplicável (Série R)</strong>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
                      <span className="text-slate-400">Fixação Axial:</span>
                      <strong className="text-emerald-300">Porca Trava / Anel DIN 471</strong>
                    </div>
                  </>
                )}
              </div>

              {/* Col 3: Capacidade de Carga & Rigidez */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-emerald-400 font-sans font-bold pb-1 border-b border-slate-800">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">3. Capacidades de Carga</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-x-2">
                  <span className="text-slate-400">Carga Din. (C):</span>
                  <div className="text-right">
                    <strong className="text-emerald-300">{parseInt(selectedNut.Carga_Din_C).toLocaleString()} kgf</strong>
                    <span className="text-[10px] text-slate-400 ml-1 font-normal font-sans">({dynKn} kN)</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-x-2">
                  <span className="text-slate-400">Carga Est. (Co):</span>
                  <div className="text-right">
                    <strong className="text-amber-300">{parseInt(selectedNut.Carga_Est_Co).toLocaleString()} kgf</strong>
                    <span className="text-[10px] text-slate-400 ml-1 font-normal font-sans">({statKn} kN)</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Rigidez Elástica (K):</span>
                  <strong className="text-white">{selectedNut.Rigidez_K} kgf/μm</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
                  <span className="text-slate-400">Circuitos:</span>
                  <strong className="text-white">{selectedNut.Circuitos}</strong>
                </div>
              </div>

              {/* Col 4: Montagem & Lubrificação */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-amber-400 font-sans font-bold pb-1 border-b border-slate-800">
                  <Wrench className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">4. Montagem & Lubrificação</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Ponto de Óleo:</span>
                  <strong className="text-amber-300">{oilHole}</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Posição Óleo (S):</span>
                  <strong className="text-white">{selectedNut.S && parseFloat(selectedNut.S) > 0 ? `${selectedNut.S} mm` : (isRound ? 'Corpo Central' : 'Flange')}</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
                  <span className="text-slate-400">Diâm. Esferas:</span>
                  <strong className="text-white">Ø{selectedNut.Dia_Esfera} mm</strong>
                </div>
                <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
                  <span className="text-slate-400">Eixo Raiz (RD):</span>
                  <strong className="text-white">Ø{selectedNut.RD} mm</strong>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
