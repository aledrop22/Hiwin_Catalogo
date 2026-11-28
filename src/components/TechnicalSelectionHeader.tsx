import React, { useState, useMemo } from 'react';
import { BallScrewNut, SpindleAssemblySheet } from '../types';
import {
  Search,
  Check,
  Copy,
  Layers,
  ShieldCheck,
  Wrench,
  Disc,
  Sparkles,
  FileSpreadsheet,
  BookOpen,
  Compass,
  Activity,
  Cpu
} from 'lucide-react';

import { SeriesMeta, HIWIN_SERIES_CATALOG } from '../data/allHiwinSeries';
import {
  PAGE_39_RECIRCULATOR_COLUMNS,
  SPINDLE_ASSEMBLY_SHEETS,
  PAGE_178_HEAVY_LOAD_SUMMARIES
} from '../data/hiwinCatalogCompleteData';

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

type CatalogDivision = 'ground' | 'spindle_assembly' | 'rolled' | 'e2' | 'heavy_load';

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
  const [selectedRecirc, setSelectedRecirc] = useState<string>('all');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [activeDivision, setActiveDivision] = useState<CatalogDivision>('ground');
  const [selectedSpindleSheet, setSelectedSpindleSheet] = useState<SpindleAssemblySheet>(
    SPINDLE_ASSEMBLY_SHEETS[0]
  );
  const [selectedStrokeIndex, setSelectedStrokeIndex] = useState<number>(0);

  // Determine division automatically if user switches series from outside
  const currentSeriesMeta =
    HIWIN_SERIES_CATALOG.find(s => s.id === activeSeries) || HIWIN_SERIES_CATALOG[0];

  // Filter series according to the selected Catalog Division (strictly ordered per PDF pages)
  const divisionSeriesList = useMemo(() => {
    if (activeDivision === 'ground') {
      return HIWIN_SERIES_CATALOG.filter(s => s.manufacturingType === 'ground');
    }
    if (activeDivision === 'rolled') {
      return HIWIN_SERIES_CATALOG.filter(s => s.manufacturingType === 'rolled');
    }
    if (activeDivision === 'e2') {
      return HIWIN_SERIES_CATALOG.filter(s => s.manufacturingType === 'e2');
    }
    if (activeDivision === 'heavy_load') {
      return HIWIN_SERIES_CATALOG.filter(s => s.manufacturingType === 'heavy_load');
    }
    return HIWIN_SERIES_CATALOG.filter(s => s.manufacturingType === 'ground');
  }, [activeDivision]);

  // Available diameters across the active series
  const availableDiameters = useMemo(() => {
    const list = Array.from(
      new Set(catalog.map(c => parseInt(c.Nominal, 10)).filter(n => !isNaN(n) && n > 0))
    );
    return list.sort((a: number, b: number) => a - b);
  }, [catalog]);

  // Available leads for the selected diameter (or all in series)
  const availableLeads = useMemo(() => {
    const subset =
      selectedDia === 'all' ? catalog : catalog.filter(c => c.Nominal === selectedDia);
    const list = Array.from(
      new Set(subset.map(c => parseFloat(c.Passo)).filter(n => !isNaN(n) && n > 0))
    );
    return list.sort((a: number, b: number) => a - b);
  }, [catalog, selectedDia]);

  // Available recirculator codes in the current series
  const availableRecircCodes = useMemo(() => {
    const codes = new Set<string>();
    catalog.forEach(nut => {
      if (nut.RecircCode) {
        codes.add(nut.RecircCode);
      } else {
        const match = nut.Modelo.match(/\d+-(\d+(?:\.\d+)?)([A-Z]\d?)/i);
        if (match && match[2]) codes.add(match[2].toUpperCase());
      }
    });
    return Array.from(codes);
  }, [catalog]);

  // Filtered nuts according to user selection in top bar
  const matchingNuts = useMemo(() => {
    const term = searchTerm.trim().toUpperCase().replace(/^R/, '');
    return catalog.filter(nut => {
      if (term) {
        const fullSearchMatch =
          nut.Modelo.toUpperCase().includes(term) ||
          nut.Nominal === term ||
          `R${nut.Nominal}`.toUpperCase().includes(term) ||
          `${nut.Nominal}-${nut.Passo}`.includes(term) ||
          (nut.RecircCode && nut.RecircCode.toUpperCase().includes(term)) ||
          (nut.Series && nut.Series.toUpperCase().includes(term));
        if (!fullSearchMatch) return false;
      }

      if (selectedDia !== 'all' && nut.Nominal !== selectedDia) {
        return false;
      }

      if (selectedLead !== 'all' && nut.Passo !== selectedLead) {
        return false;
      }

      if (selectedRecirc !== 'all') {
        const nutRecirc =
          nut.RecircCode ||
          (nut.Modelo.match(/\d+-(\d+(?:\.\d+)?)([A-Z]\d?)/i)?.[2]?.toUpperCase() ?? '');
        if (!nutRecirc.startsWith(selectedRecirc)) return false;
      }

      return true;
    });
  }, [catalog, searchTerm, selectedDia, selectedLead, selectedRecirc]);

  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    const clean = val.trim().toUpperCase();
    const diaMatch = clean.match(/^R?(\d{2,3})$/);
    if (diaMatch && diaMatch[1]) {
      const parsedDia = diaMatch[1];
      if (availableDiameters.includes(parseInt(parsedDia, 10))) {
        setSelectedDia(parsedDia);
      }
    }
  };

  const handleDivisionChange = (div: CatalogDivision) => {
    setActiveDivision(div);
    setSelectedDia('all');
    setSelectedLead('all');
    setSelectedRecirc('all');
    setSearchTerm('');

    if (div === 'ground') {
      onSelectSeries('FSZ');
    } else if (div === 'rolled') {
      onSelectSeries('FSZ-R');
    } else if (div === 'e2') {
      onSelectSeries('FSV-E2');
    } else if (div === 'heavy_load') {
      onSelectSeries('FSV-HL');
    }
  };

  const handleCopyTechnicalSpec = () => {
    const T = parseFloat(selectedNut.T) || 10;
    const oilHole = T < 12 ? 'M6×1P' : '1/8 PT';
    const dynKn =
      selectedNut.Carga_Din_C_kN ||
      ((parseFloat(selectedNut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
    const statKn =
      selectedNut.Carga_Est_Co_kN ||
      ((parseFloat(selectedNut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);

    const text = `--- FICHA TÉCNICA CATÁLOGO HIWIN (${selectedNut.CatalogPage || currentSeriesMeta.catalogPages || currentSeriesMeta.badge}) ---
Modelo: HIWIN ${selectedNut.Series || activeSeries} ${selectedNut.Modelo}
Diâmetro Nominal do Fuso (Ød): Ø${selectedNut.Nominal} mm
Passo do Fuso (Lead): ${selectedNut.Passo} mm
Recirculador (Number of turns): ${selectedNut.RecircCode || 'B2'} (${selectedNut.Circuitos} voltas)
Diâmetro das Esferas (Ball Dia.): Ø${selectedNut.Dia_Esfera} mm
PCD (Diâmetro Primitivo): ${selectedNut.PCD} mm
RD (Root Diameter / Raiz do Fuso): Ø${selectedNut.RD} mm

CARGAS & CAPACIDADES:
- Carga Dinâmica Básica (C): ${parseInt(selectedNut.Carga_Din_C).toLocaleString()} kgf (${dynKn} kN)
- Carga Estática Básica (Co): ${parseInt(selectedNut.Carga_Est_Co).toLocaleString()} kgf (${statKn} kN)
- Rigidez Axial (K): ${selectedNut.Rigidez_K} kgf/μm${
      selectedNut.Allowable_Axial_Load_kN
        ? `\n- Carga Axial Admissível (Allowable Axial Load): ${selectedNut.Allowable_Axial_Load_kN} kN`
        : ''
    }

DIMENSÕES 2D DA CASTANHA:
- Diâmetro Externo Corpo (ØD g6): Ø${selectedNut.D} mm
- Comprimento Total (L): ${selectedNut.L} mm
- Comprimento Corpo (L1): ${selectedNut.L1 || Math.max(10, parseFloat(selectedNut.L) - parseFloat(selectedNut.T))} mm
- Diâmetro Flange (ØF): Ø${selectedNut.F} mm
- Espessura Flange (T): ${selectedNut.T} mm
- Círculo de Furação (BCD-E): Ø${selectedNut.BCD_E} mm
- Furos de Fixação (ØX): Ø${selectedNut.X} mm
- Chato do Flange (L8 / L9 / H / W): L8=${selectedNut.L8 || selectedNut.W} mm | L9=${selectedNut.L9 || selectedNut.H} mm
- Furo de Lubrificação: ${oilHole}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    });
  };

  const T = parseFloat(selectedNut.T) || 10;
  const oilHole = T < 12 ? 'M6×1P' : '1/8 PT';
  const dynKn =
    selectedNut.Carga_Din_C_kN ||
    ((parseFloat(selectedNut.Carga_Din_C) * 9.80665) / 1000).toFixed(1);
  const statKn =
    selectedNut.Carga_Est_Co_kN ||
    ((parseFloat(selectedNut.Carga_Est_Co) * 9.80665) / 1000).toFixed(1);
  const l1Val =
    selectedNut.L1 ||
    Math.max(10, (parseFloat(selectedNut.L) || 40) - (parseFloat(selectedNut.T) || 10)).toFixed(0);
  const l8Val = selectedNut.L8 || selectedNut.W || '—';
  const l9Val = selectedNut.L9 || selectedNut.H || '—';

  const activeStrokeRow =
    selectedSpindleSheet.strokes[selectedStrokeIndex] || selectedSpindleSheet.strokes[0];

  return (
    <div className="space-y-4">
      {/* BARRA SUPERIOR DE DIVISÕES DO CATÁLOGO HIWIN S99TE22-2009 (NA ORDEM DOS PRINTS) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide font-mono uppercase">
                Catálogo Técnico HIWIN Ballscrews (Págs. 39 a 185) — Seleção Dinâmica 2D + Tabela
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Navegue exatamente na sequência oficial do catálogo em inglês: ao selecionar qualquer modelo, o desenho 2D de 3 vistas e todas as cotas se preenchem automaticamente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60">
              {HIWIN_SERIES_CATALOG.length} Séries Mapeadas • JSON Integrado
            </span>
          </div>
        </div>

        {/* 5 ABAS PRINCIPAIS NA ORDEM EXATA DOS PRINTS ENVIADOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2">
          <button
            onClick={() => handleDivisionChange('ground')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              activeDivision === 'ground'
                ? 'bg-cyan-950/90 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                6.1 Ground Series
              </span>
              <span className="text-[10px] font-mono text-slate-400">Págs. 40–87</span>
            </div>
            <div className="font-mono font-black text-xs sm:text-sm text-white mt-1.5">
              1. Fusos Retificados (Castanhas)
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              FSZ (Pág. 42) → FSC/FDC → FST/FDT → FSV/FSW/FDV/FDW → PFDW
            </div>
          </button>

          <button
            onClick={() => setActiveDivision('spindle_assembly')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              activeDivision === 'spindle_assembly'
                ? 'bg-emerald-950/90 border-emerald-400 text-white shadow-lg shadow-emerald-950/50 ring-1 ring-emerald-400'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                Ballscrew Data + RD
              </span>
              <span className="text-[10px] font-mono text-slate-400">Págs. 88–151</span>
            </div>
            <div className="font-mono font-black text-xs sm:text-sm text-white mt-1.5">
              2. Conjunto Castanha + Fuso
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Desenho do Conjunto + Tabela RD, Carga Dinâmica (C) e Estática (Co)
            </div>
          </button>

          <button
            onClick={() => handleDivisionChange('rolled')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              activeDivision === 'rolled'
                ? 'bg-amber-950/90 border-amber-400 text-white shadow-lg shadow-amber-950/50 ring-1 ring-amber-400'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                7.3 Rolled Series
              </span>
              <span className="text-[10px] font-mono text-slate-400">Págs. 154–168</span>
            </div>
            <div className="font-mono font-black text-xs sm:text-sm text-white mt-1.5">
              3. Fusos Laminados (Rolled)
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              FSZ, FSC, FST, FSW, RSV, RSB, FSB, FSV, SSV, FSH/DFSH
            </div>
          </button>

          <button
            onClick={() => handleDivisionChange('e2')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              activeDivision === 'e2'
                ? 'bg-blue-950/90 border-blue-400 text-white shadow-lg shadow-blue-950/50 ring-1 ring-blue-400'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                8.2 HIWIN E2
              </span>
              <span className="text-[10px] font-mono text-slate-400">Pág. 171</span>
            </div>
            <div className="font-mono font-black text-xs sm:text-sm text-white mt-1.5">
              4. Série E2 Autolubrificante
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              FSV-E2, FSW-E2, FDV-E2, FDW-E2, PFDW-E2, OFSW-E2
            </div>
          </button>

          <button
            onClick={() => handleDivisionChange('heavy_load')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              activeDivision === 'heavy_load'
                ? 'bg-purple-950/90 border-purple-400 text-white shadow-lg shadow-purple-950/50 ring-1 ring-purple-400'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold">
                8.4 Heavy Load HL
              </span>
              <span className="text-[10px] font-mono text-slate-400">Págs. 178–185</span>
            </div>
            <div className="font-mono font-black text-xs sm:text-sm text-white mt-1.5">
              5. Heavy Load (Resumo + Tabelas)
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Resumo Pág. 178 + FSV-HL (Pág. 181), FSC-HL, FSP-HL, FSS-HL
            </div>
          </button>
        </div>

        {/* SE ESTIVER NA ABA 2 (CONJUNTO CASTANHA + FUSO - PÁGINAS 88 A 151) */}
        {activeDivision === 'spindle_assembly' ? (
          <div className="space-y-4 pt-2">
            <div className="bg-slate-950 border border-emerald-500/40 rounded-2xl p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-bold">
                    Páginas 88 a 151 • Desenho do Conjunto (Castanha + Fuso Usinado) & Ballscrew Data
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white font-mono mt-1">
                    Selecione o Modelo do Fuso (Conjunto Castanha + Eixo)
                  </h3>
                </div>
                <span className="text-xs font-mono text-emerald-300 bg-emerald-950/70 px-3 py-1 rounded-xl border border-emerald-800">
                  Destaque Obrigatório: RD (Raiz), Carga Dinâmica (C) e Carga Estática (Co)
                </span>
              </div>

              {/* Lista de Modelos de Conjunto Fuso + Castanha (Págs. 88–151) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2">
                {SPINDLE_ASSEMBLY_SHEETS.map(sheet => {
                  const isSel = selectedSpindleSheet.id === sheet.id;
                  return (
                    <button
                      key={sheet.id}
                      onClick={() => {
                        setSelectedSpindleSheet(sheet);
                        setSelectedStrokeIndex(0);
                      }}
                      className={`p-2.5 rounded-xl border text-left font-mono transition-all cursor-pointer ${
                        isSel
                          ? 'bg-emerald-950/90 border-emerald-400 text-white shadow-md ring-1 ring-emerald-400'
                          : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-black text-white">{sheet.spindleModel}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300">
                          {sheet.catalogPage}
                        </span>
                      </div>
                      <div className="text-[10px] text-cyan-300 mt-1 font-bold">
                        RD: Ø{sheet.rd} mm
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        C: {sheet.dynamicLoadC_kgf.toLocaleString()} | Co:{' '}
                        {sheet.staticLoadCo_kgf.toLocaleString()} kgf
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* PAINEL DIVIDIDO: DESENHO DO CONJUNTO (ESQUERDA) + TABELA BALLSCREW DATA FIEL AO PRINT (DIREITA) */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 pt-2">
                {/* Coluna Esquerda (7 cols): Desenho Técnico 2D do Conjunto Fuso + Castanha + Usinagem das Pontas */}
                <div className="xl:col-span-7 bg-[#070d19] border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                        Desenho de Conjunto (Fuso + Castanha + Usinagem) • {selectedSpindleSheet.catalogPage}
                      </span>
                      <h4 className="text-sm font-black text-white font-mono">
                        {selectedSpindleSheet.categoryLabel} — Código: {activeStrokeRow.hiwinCode}
                      </h4>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-700">
                      Classe {activeStrokeRow.accuracyGrade}
                    </span>
                  </div>

                  {/* SVG Paramétrico do Conjunto Fuso + Castanha (Idêntico à Pág. 88 image_0ee41039.png) */}
                  <div className="w-full overflow-x-auto">
                    <svg
                      viewBox="0 0 760 300"
                      className="w-full h-auto min-w-[540px] select-none"
                    >
                      {/* Eixo de Simetria */}
                      <line
                        x1="30"
                        y1="115"
                        x2="530"
                        y2="115"
                        stroke="#f59e0b"
                        strokeWidth="1"
                        strokeDasharray="14 4 3 4"
                      />

                      {/* Cotas Superiores L3, L2, L1 */}
                      <g stroke="#38bdf8" strokeWidth="1" fill="#38bdf8" fontSize="11" fontFamily="monospace">
                        {/* L3 Total */}
                        <line x1="50" y1="22" x2="500" y2="22" />
                        <line x1="50" y1="15" x2="50" y2="95" strokeOpacity="0.4" />
                        <line x1="500" y1="15" x2="500" y2="95" strokeOpacity="0.4" />
                        <text x="275" y="17" textAnchor="middle" fontWeight="bold" fill="#fff">
                          L3 = {activeStrokeRow.L3} mm (Comprimento Total)
                        </text>

                        {/* L2 */}
                        <line x1="170" y1="42" x2="500" y2="42" />
                        <line x1="170" y1="36" x2="170" y2="90" strokeOpacity="0.4" />
                        <text x="335" y="38" textAnchor="middle">
                          L2 = {activeStrokeRow.L2} mm
                        </text>

                        {/* L1 Rosca */}
                        <line x1="210" y1="62" x2="465" y2="62" />
                        <line x1="210" y1="56" x2="210" y2="92" strokeOpacity="0.4" />
                        <line x1="465" y1="56" x2="465" y2="92" strokeOpacity="0.4" />
                        <text x="338" y="58" textAnchor="middle" fill="#22d3ee">
                          L1 = {activeStrokeRow.L1} mm (Rosca)
                        </text>
                      </g>

                      {/* Ponta Esquerda Usinada (Journal + Rosca M) */}
                      <rect
                        x="50"
                        y="103"
                        width="35"
                        height="24"
                        fill="#0f172a"
                        stroke="#e2e8f0"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="85"
                        y="98"
                        width="85"
                        height="34"
                        fill="#1e293b"
                        stroke="#e2e8f0"
                        strokeWidth="1.5"
                      />
                      {/* Colar de Encosto */}
                      <rect
                        x="170"
                        y="86"
                        width="40"
                        height="58"
                        fill="#0f172a"
                        stroke="#e2e8f0"
                        strokeWidth="1.5"
                      />
                      <line x1="190" y1="86" x2="210" y2="144" stroke="#64748b" strokeWidth="1" />
                      <line x1="190" y1="144" x2="210" y2="86" stroke="#64748b" strokeWidth="1" />

                      {/* Fuso Rosqueado com indicação de Ød e RD */}
                      <rect
                        x="210"
                        y="96"
                        width="255"
                        height="38"
                        fill="#0f172a"
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                      />
                      {/* Ranhuras helicoidais do fuso */}
                      {Array.from({ length: 18 }).map((_, idx) => (
                        <line
                          key={idx}
                          x1={218 + idx * 13}
                          y1={96}
                          x2={212 + idx * 13}
                          y2={134}
                          stroke="#334155"
                          strokeWidth="1.5"
                        />
                      ))}

                      {/* Castanha Montada no Fuso */}
                      <g>
                        {/* Flange da Castanha */}
                        <rect
                          x="310"
                          y="62"
                          width="18"
                          height="106"
                          fill="#1e293b"
                          stroke="#22d3ee"
                          strokeWidth="2"
                        />
                        {/* Corpo Cilíndrico da Castanha */}
                        <rect
                          x="328"
                          y="80"
                          width="76"
                          height="70"
                          fill="#0f172a"
                          stroke="#22d3ee"
                          strokeWidth="2"
                        />
                        <text
                          x="366"
                          y="118"
                          textAnchor="middle"
                          fill="#22d3ee"
                          fontSize="11"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {selectedSpindleSheet.nutSeries}
                        </text>
                        {/* Cotas da Castanha no Conjunto */}
                        <text
                          x="319"
                          y="182"
                          textAnchor="middle"
                          fill="#cbd5e1"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          ØF={selectedSpindleSheet.nutDimensions.F}
                        </text>
                        <text
                          x="375"
                          y="165"
                          textAnchor="middle"
                          fill="#cbd5e1"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          ØD={selectedSpindleSheet.nutDimensions.D}g6
                        </text>
                      </g>

                      {/* Ponta Direita */}
                      <rect
                        x="465"
                        y="98"
                        width="35"
                        height="34"
                        fill="#1e293b"
                        stroke="#e2e8f0"
                        strokeWidth="1.5"
                      />

                      {/* Destaque de RD (Root Diameter) e PCD direto no eixo */}
                      <g fontFamily="monospace" fontSize="11">
                        <line x1="255" y1="134" x2="255" y2="205" stroke="#10b981" strokeWidth="1.5" />
                        <rect
                          x="190"
                          y="205"
                          width="145"
                          height="42"
                          rx="6"
                          fill="#064e3b"
                          stroke="#10b981"
                          strokeWidth="1.5"
                        />
                        <text x="262" y="222" textAnchor="middle" fill="#a7f3d0" fontWeight="bold">
                          RD = Ø{selectedSpindleSheet.rd} mm
                        </text>
                        <text x="262" y="238" textAnchor="middle" fill="#6ee7b7" fontSize="10">
                          PCD = Ø{selectedSpindleSheet.pcd} mm
                        </text>
                      </g>

                      {/* VISTA D-D (Flange Frontal com 30° | 30° e BCD) à Direita */}
                      <g transform="translate(635, 135)">
                        <circle
                          cx="0"
                          cy="0"
                          r="62"
                          fill="#0f172a"
                          stroke="#e2e8f0"
                          strokeWidth="1.8"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r="45"
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="1.2"
                          strokeDasharray="6 3"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r="30"
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r="18"
                          fill="#070d19"
                          stroke="#10b981"
                          strokeWidth="1.5"
                        />
                        {/* Eixos de centro */}
                        <line x1="-72" y1="0" x2="72" y2="0" stroke="#f59e0b" strokeDasharray="8 3" />
                        <line x1="0" y1="-72" x2="0" y2="72" stroke="#f59e0b" strokeDasharray="8 3" />
                        {/* 4 Furos a 30° */}
                        {[60, 120, 240, 300].map(deg => {
                          const rad = (deg * Math.PI) / 180;
                          const hx = 45 * Math.cos(rad);
                          const hy = -45 * Math.sin(rad);
                          return (
                            <circle
                              key={deg}
                              cx={hx}
                              cy={hy}
                              r="6"
                              fill="#070d19"
                              stroke="#22d3ee"
                              strokeWidth="1.8"
                            />
                          );
                        })}
                        <text
                          x="0"
                          y="-76"
                          textAnchor="middle"
                          fill="#38bdf8"
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {selectedSpindleSheet.nutDimensions.flangeAngle}° | {selectedSpindleSheet.nutDimensions.flangeAngle}° • BCD {selectedSpindleSheet.nutDimensions.BCD}
                        </text>
                        <text
                          x="0"
                          y="84"
                          textAnchor="middle"
                          fill="#cbd5e1"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          D-D VIEW (Flange {selectedSpindleSheet.nutDimensions.H_flat}mm)
                        </text>
                      </g>
                    </svg>
                  </div>

                  {/* Tabela de Cursos (Stroke / HIWIN Code / L1 / L2 / L3 / Accuracy grade) */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
                      <span>Tabela de Cursos Padronizados do Conjunto (Unit: mm):</span>
                      <span className="text-cyan-400">Clique em um curso para atualizar L1, L2 e L3</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs font-mono border-collapse">
                        <thead>
                          <tr className="bg-slate-900 text-slate-300 border-b border-slate-700">
                            <th className="p-2 text-center">Stroke</th>
                            <th className="p-2 text-left">HIWIN Code</th>
                            <th className="p-2 text-right">L1</th>
                            <th className="p-2 text-right">L2</th>
                            <th className="p-2 text-right">L3</th>
                            <th className="p-2 text-center">Accuracy grade</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {selectedSpindleSheet.strokes.map((st, idx) => {
                            const isActiveStroke = idx === selectedStrokeIndex;
                            return (
                              <tr
                                key={st.hiwinCode}
                                onClick={() => setSelectedStrokeIndex(idx)}
                                className={`cursor-pointer transition-colors ${
                                  isActiveStroke
                                    ? 'bg-emerald-950/60 text-white font-bold'
                                    : 'hover:bg-slate-900/60 text-slate-300'
                                }`}
                              >
                                <td className="p-2 text-center text-cyan-300">{st.strokeMm}</td>
                                <td className="p-2 text-left text-white">{st.hiwinCode}</td>
                                <td className="p-2 text-right">{st.L1}</td>
                                <td className="p-2 text-right">{st.L2}</td>
                                <td className="p-2 text-right font-bold text-amber-300">{st.L3}</td>
                                <td className="p-2 text-center">{st.accuracyGrade}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Coluna Direita (5 cols): TABELA BALLSCREW DATA (IDÊNTICA AO PRINT image_75967043.png) */}
                <div className="xl:col-span-5 bg-slate-900 border-2 border-emerald-500/60 rounded-xl overflow-hidden shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="bg-sky-900/60 border-b border-sky-700/60 px-4 py-2.5 text-center">
                      <h4 className="text-sm font-black text-white font-mono tracking-wide uppercase">
                        Ballscrew Data — {selectedSpindleSheet.spindleModel}
                      </h4>
                      <p className="text-[11px] text-sky-200 font-mono">
                        Especificações Oficiais do Fuso & Castanha ({selectedSpindleSheet.catalogPage})
                      </p>
                    </div>

                    <table className="w-full text-xs font-mono border-collapse">
                      <tbody className="divide-y divide-slate-800">
                        <tr className="bg-slate-950/50">
                          <td className="p-2.5 text-slate-300 font-semibold">Direction</td>
                          <td className="p-2.5 text-center text-white font-bold" colSpan={2}>
                            {selectedSpindleSheet.direction}
                          </td>
                        </tr>
                        <tr className="bg-slate-900/80">
                          <td className="p-2.5 text-slate-300 font-semibold">Lead (mm)</td>
                          <td className="p-2.5 text-center text-cyan-300 font-bold" colSpan={2}>
                            {selectedSpindleSheet.lead}
                          </td>
                        </tr>
                        <tr className="bg-slate-950/50">
                          <td className="p-2.5 text-slate-300 font-semibold">Lead Angle</td>
                          <td className="p-2.5 text-center text-white" colSpan={2}>
                            {selectedSpindleSheet.leadAngleDeg}
                          </td>
                        </tr>
                        <tr className="bg-slate-900/80">
                          <td className="p-2.5 text-slate-300 font-semibold">P.C.D (mm)</td>
                          <td className="p-2.5 text-center text-white font-bold" colSpan={2}>
                            {selectedSpindleSheet.pcd}
                          </td>
                        </tr>
                        {/* DESTAQUE OBRIGATÓRIO: RD (mm) */}
                        <tr className="bg-emerald-950/80 border-y-2 border-emerald-500/70">
                          <td className="p-2.5 text-emerald-300 font-black flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            RD (mm) — Raiz do Fuso
                          </td>
                          <td
                            className="p-2.5 text-center text-emerald-300 font-black text-sm"
                            colSpan={2}
                          >
                            Ø {selectedSpindleSheet.rd} mm
                          </td>
                        </tr>
                        <tr className="bg-slate-900/80">
                          <td className="p-2.5 text-slate-300 font-semibold">Steel Ball (mm)</td>
                          <td className="p-2.5 text-center text-white" colSpan={2}>
                            {selectedSpindleSheet.steelBallDia}
                          </td>
                        </tr>
                        <tr className="bg-slate-950/50">
                          <td className="p-2.5 text-slate-300 font-semibold">Circuits</td>
                          <td className="p-2.5 text-center text-amber-300 font-bold" colSpan={2}>
                            {selectedSpindleSheet.circuits}
                          </td>
                        </tr>
                        {/* DESTAQUE OBRIGATÓRIO: Dynamic Load C (kgf) */}
                        <tr className="bg-cyan-950/80 border-t border-cyan-500/50">
                          <td className="p-2.5 text-cyan-300 font-black">
                            Dynamic Load C (kgf)
                          </td>
                          <td
                            className="p-2.5 text-center text-cyan-200 font-black text-sm"
                            colSpan={2}
                          >
                            {selectedSpindleSheet.dynamicLoadC_kgf.toLocaleString()} kgf
                          </td>
                        </tr>
                        {/* DESTAQUE OBRIGATÓRIO: Static Load Co (kgf) */}
                        <tr className="bg-amber-950/70 border-b border-amber-500/50">
                          <td className="p-2.5 text-amber-300 font-black">
                            Static Load Co (kgf)
                          </td>
                          <td
                            className="p-2.5 text-center text-amber-200 font-black text-sm"
                            colSpan={2}
                          >
                            {selectedSpindleSheet.staticLoadCo_kgf.toLocaleString()} kgf
                          </td>
                        </tr>
                        <tr className="bg-slate-950/50">
                          <td className="p-2.5 text-slate-300 font-semibold">Axial Play (mm)</td>
                          <td className="p-2.5 text-center text-white" colSpan={2}>
                            {selectedSpindleSheet.axialPlayMm}
                          </td>
                        </tr>
                        <tr className="bg-slate-900/80">
                          <td className="p-2.5 text-slate-300 font-semibold">
                            Drag Torque (kgf-cm)
                          </td>
                          <td className="p-2.5 text-center text-white" colSpan={2}>
                            {selectedSpindleSheet.dragTorqueKgfCm}
                          </td>
                        </tr>
                        <tr className="bg-slate-950/50">
                          <td className="p-2.5 text-slate-300 font-semibold">Spacer Ball</td>
                          <td className="p-2.5 text-center text-slate-400" colSpan={2}>
                            {selectedSpindleSheet.spacerBallRatio || '-'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-slate-400">
                      Usinagem do Fuso baseada em <strong className="text-emerald-400">RD = {selectedSpindleSheet.rd} mm</strong>
                    </span>
                    <button
                      onClick={() => {
                        onSelectSeries(selectedSpindleSheet.nutSeries);
                        setActiveDivision('ground');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold cursor-pointer"
                    >
                      Abrir Série {selectedSpindleSheet.nutSeries}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* SE ESTIVER NA ABA 5 (HEAVY LOAD PÁG. 178 RESUMO + PÁGS. 181 A 185) */}
            {activeDivision === 'heavy_load' && (
              <div className="bg-slate-950/90 border border-purple-500/40 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700/60 font-bold">
                      Página 178 • 8.4 Heavy Load Ballscrew HL Series — Resumo Técnico de Cada Modelo
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-white font-mono mt-1">
                      Resumo dos 3 Modelos Heavy Load (Pág. 178) & Mapeamento Completo (Págs. 181 a 185)
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-800/50">
                    Capacidade de Carga 2 a 3× Superior • Espaçadores Q1 • Precisão JIS C7
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {PAGE_178_HEAVY_LOAD_SUMMARIES.map(hl => {
                    const targetCodes =
                      hl.id === 'hl-external-fsv'
                        ? ['FSV-HL']
                        : hl.id === 'hl-rd-series'
                        ? ['FSP-HL', 'FSS-HL']
                        : ['FSC-HL'];
                    return (
                      <div
                        key={hl.id}
                        className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-xl p-3.5 flex flex-col justify-between space-y-2.5 transition-all"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                              {hl.subtitle}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              {hl.targetTablePages}
                            </span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-black text-white font-mono mt-1.5">
                            {hl.title}
                          </h4>
                          <div className="grid grid-cols-3 gap-1.5 mt-2 p-2 rounded-lg bg-slate-950 text-[10px] font-mono">
                            <div>
                              <span className="text-slate-500 block">Diâmetros</span>
                              <strong className="text-cyan-300">{hl.nominalDiaRange}</strong>
                            </div>
                            <div>
                              <span className="text-slate-500 block">Passos</span>
                              <strong className="text-white">{hl.leadRange}</strong>
                            </div>
                            <div>
                              <span className="text-slate-500 block">Valor DN</span>
                              <strong className="text-emerald-300">{hl.dnValueMax}</strong>
                            </div>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">
                            {hl.highlights[0]}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-mono text-slate-400 truncate">
                            Aplic.: {hl.applications.slice(0, 2).join(', ')}
                          </span>
                          <div className="flex items-center gap-1">
                            {targetCodes.map(code => (
                              <button
                                key={code}
                                onClick={() => onSelectSeries(code)}
                                className={`px-2 py-1 rounded text-[10px] font-mono font-bold cursor-pointer transition-all ${
                                  activeSeries === code
                                    ? 'bg-purple-600 text-white shadow'
                                    : 'bg-slate-800 text-purple-300 hover:bg-slate-700'
                                }`}
                              >
                                Ver Tabela {code}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* GRADE DE SÉRIES DE CASTANHAS NA ORDEM EXATA DOS PRINTS */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">
                  Séries desta Seção (Ordem Oficial do Catálogo):
                </span>
                <span className="text-[11px] font-mono text-cyan-400">
                  Clique no modelo de castanha para carregar sua ficha técnica e desenho 2D
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                {divisionSeriesList.map((series, index) => {
                  const count = allCatalogsBySeries[series.id]?.length || 0;
                  const isSelected = activeSeries === series.id;

                  return (
                    <button
                      key={series.id}
                      onClick={() => {
                        onSelectSeries(series.id);
                        setSelectedDia('all');
                        setSelectedLead('all');
                        setSelectedRecirc('all');
                        setSearchTerm('');
                      }}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-gradient-to-b from-cyan-950/90 to-blue-950/90 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400'
                          : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono font-black text-sm text-white">
                            {index + 1}. {series.id}
                          </span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold shrink-0 ${
                              isSelected
                                ? 'bg-cyan-500 text-slate-950'
                                : 'bg-slate-800 text-cyan-300 border border-slate-700/60'
                            }`}
                          >
                            {series.catalogPages || series.badge}
                          </span>
                        </div>
                        <div
                          className="text-[11px] font-semibold text-cyan-300 mt-0.5 truncate"
                          title={series.category}
                        >
                          {series.category}
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1.5 flex items-center justify-between gap-1">
                        <span className="truncate">{series.recirculation}</span>
                        <div className="flex items-center gap-1 shrink-0 ml-1">
                          <span className="text-[9px] text-slate-400 font-mono">{count} mod.</span>
                          {isSelected && <Check className="w-3 h-3 text-cyan-400 flex-shrink-0" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Barra Explicativa da Série Ativa */}
            <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono font-bold text-xs border border-cyan-800/40">
                  {currentSeriesMeta.name} ({currentSeriesMeta.catalogPages || currentSeriesMeta.badge})
                </span>
                <span className="text-slate-300">{currentSeriesMeta.description}</span>
              </div>
              <span className="text-slate-400 font-mono text-[11px]">
                Recirculação: <strong className="text-slate-200">{currentSeriesMeta.recirculation}</strong>
              </span>
            </div>
          </>
        )}
      </div>

      {/* 2. FILTRO POR RECIRCULADOR (PÁG. 39), DIÂMETRO NOMINAL (Ød) E PASSO (Lead) */}
      {activeDivision !== 'spindle_assembly' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h3 className="text-sm font-bold text-white tracking-wide font-mono uppercase">
                2. Escolha a Linha da Tabela (Diâmetro Ød, Passo ou Recirculador Pág. 39)
              </h3>
            </div>

            {/* Busca Rápida */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => handleSearchChange(e.target.value)}
                placeholder="Buscar modelo (ex: 16-5B1, R40-10B3, T3, S2)..."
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

          {/* Filtro por Diâmetro Nominal */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-400 mr-1">Diâmetro Ød:</span>
            <button
              onClick={() => {
                setSelectedDia('all');
                setSelectedLead('all');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedDia === 'all'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              Todos ({catalog.length})
            </button>

            {availableDiameters.map(dia => {
              const isSelected = selectedDia === dia.toString();
              const countForDia = catalog.filter(c => c.Nominal === dia.toString()).length;
              return (
                <button
                  key={dia}
                  onClick={() => {
                    setSelectedDia(dia.toString());
                    setSelectedLead('all');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1 ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-bold border border-emerald-400'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>Ø{dia}</span>
                  <span className="text-[10px] opacity-75">({countForDia})</span>
                </button>
              );
            })}
          </div>

          {/* Filtro por Passo e por Recirculador (Number of Turns - Pág 39) */}
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Passo (Lead):</span>
              <button
                onClick={() => setSelectedLead('all')}
                className={`px-2 py-0.5 rounded text-xs cursor-pointer ${
                  selectedLead === 'all'
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Todos
              </button>
              {availableLeads.map(lead => (
                <button
                  key={lead}
                  onClick={() => setSelectedLead(lead.toString())}
                  className={`px-2 py-0.5 rounded text-xs cursor-pointer ${
                    selectedLead === lead.toString()
                      ? 'bg-cyan-600 text-white font-bold'
                      : 'bg-slate-950 text-slate-300 border border-slate-800'
                  }`}
                >
                  {lead} mm
                </button>
              ))}
            </div>

            {availableRecircCodes.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-amber-400 text-[11px]">Recirculador (Pág. 39):</span>
                <button
                  onClick={() => setSelectedRecirc('all')}
                  className={`px-2 py-0.5 rounded text-xs cursor-pointer ${
                    selectedRecirc === 'all'
                      ? 'bg-amber-600 text-slate-950 font-bold'
                      : 'bg-slate-950 text-slate-400 border border-slate-800'
                  }`}
                >
                  Todos
                </button>
                {availableRecircCodes.map(code => (
                  <button
                    key={code}
                    onClick={() => setSelectedRecirc(code)}
                    className={`px-2 py-0.5 rounded text-xs cursor-pointer ${
                      selectedRecirc === code
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-950 text-amber-300 border border-amber-800/50'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Lista de Modelos da Série Ativa (Ao clicar, preenche imediatamente o desenho 2D e as cotas) */}
          <div className="pt-2 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono">
              <span className="text-slate-400">
                Modelos da Série <strong className="text-white">{activeSeries}</strong> ({matchingNuts.length}):
              </span>
              <span className="text-[11px] text-cyan-400">
                ⚡ Ao clicar no modelo abaixo, a castanha toma forma automaticamente com as cotas da tabela
              </span>
            </div>

            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
              {matchingNuts.map(nut => {
                const isCurrent =
                  selectedNut.Modelo === nut.Modelo &&
                  (selectedNut.Series || activeSeries) === (nut.Series || activeSeries);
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
                    <span className="text-[10px] text-slate-300 opacity-90">
                      Ø{nut.Nominal}×{nut.Passo} ({nut.Circuitos}) • RD {nut.RD}
                    </span>
                    {isCurrent && <Check className="w-3 h-3 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. FICHA TÉCNICA SINCRONIZADA DA CASTANHA SELECIONADA (COTAS + RD + CARGAS DINÂMICA/ESTÁTICA) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40 border-2 border-cyan-500/50 rounded-2xl p-5 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-cyan-950 text-cyan-300 border border-cyan-700/60 font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Ficha Técnica Sincronizada ({selectedNut.CatalogPage || currentSeriesMeta.catalogPages || currentSeriesMeta.badge})
              </span>
              <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-slate-800 text-slate-300">
                Série {selectedNut.Series || activeSeries} • {currentSeriesMeta.category}
              </span>
              <span className="text-xs text-emerald-400 font-mono bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/40 font-bold">
                RD (Raiz do Fuso): Ø{selectedNut.RD} mm
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight mt-1 flex flex-wrap items-center gap-2">
              <span>
                HIWIN {selectedNut.Series || activeSeries} {selectedNut.Modelo}
              </span>
              <span className="text-xs font-normal text-slate-400 font-sans">
                (Ød={selectedNut.Nominal} mm × Lead={selectedNut.Passo} mm • Circuitos {selectedNut.Circuitos})
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenCrossReferenceModal && (
              <button
                onClick={onOpenCrossReferenceModal}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold font-mono border border-slate-700 transition-all cursor-pointer"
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
            >
              {copiedNotification ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-cyan-400" />
                  Copiar Ficha Técnica
                </>
              )}
            </button>

            <button
              onClick={onOpenCadExport}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer font-mono"
            >
              <FileSpreadsheet className="w-4 h-4" />
              SolidWorks / DXF
            </button>
          </div>
        </div>

        {/* 4 COLUNAS DE DADOS DA TABELA QUE PREENCHEM O DESENHO 2D */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 text-xs font-mono">
          {/* Col 1: Cargas & RD (Destaque Principal solicitado pelo usuário) */}
          <div className="bg-slate-950/90 p-3 rounded-xl border border-emerald-500/40 space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 text-emerald-400 font-sans font-bold pb-1 border-b border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">1. RD & Capacidades de Carga</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-emerald-300 font-bold">RD (Raiz Fuso):</span>
              <strong className="text-emerald-300 text-sm font-black">Ø{selectedNut.RD} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-x-2">
              <span className="text-slate-400">Carga Dinâmica (C):</span>
              <div className="text-right">
                <strong className="text-cyan-300">
                  {parseInt(selectedNut.Carga_Din_C).toLocaleString()} kgf
                </strong>
                <span className="text-[10px] text-slate-400 ml-1">({dynKn} kN)</span>
              </div>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-x-2">
              <span className="text-slate-400">Carga Estática (Co):</span>
              <div className="text-right">
                <strong className="text-amber-300">
                  {parseInt(selectedNut.Carga_Est_Co).toLocaleString()} kgf
                </strong>
                <span className="text-[10px] text-slate-400 ml-1">({statKn} kN)</span>
              </div>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
              <span className="text-slate-400">
                {selectedNut.Allowable_Axial_Load_kN ? 'Carga Axial Adm.:' : 'Rigidez Axial (K):'}
              </span>
              <strong className="text-white">
                {selectedNut.Allowable_Axial_Load_kN
                  ? `${selectedNut.Allowable_Axial_Load_kN} kN`
                  : `${selectedNut.Rigidez_K} kgf/μm`}
              </strong>
            </div>
          </div>

          {/* Col 2: Vista Lateral (ØD g6, L, T, L1, PCD, Ød) */}
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 text-cyan-400 font-sans font-bold pb-1 border-b border-slate-800">
              <Disc className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">2. Cotas Vista Lateral (L, T, L1, ØD)</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Diâmetro Corpo (ØD g6):</span>
              <strong className="text-amber-300 font-bold">Ø{selectedNut.D} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Comprimento Total (L):</span>
              <strong className="text-white">{selectedNut.L} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Espessura Flange (T):</span>
              <strong className="text-white">{selectedNut.T} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
              <span className="text-slate-400">Comprimento Corpo (L1):</span>
              <strong className="text-cyan-300">{l1Val} mm</strong>
            </div>
          </div>

          {/* Col 3: Vistas Frontais do Flange (ØF, BCD-E, ØX, L8, L9, 30°|30°) */}
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 text-blue-400 font-sans font-bold pb-1 border-b border-slate-800">
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">3. Flange & BCD (Vistas 1 e 2)</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Diâmetro Flange (ØF):</span>
              <strong className="text-white">Ø{selectedNut.F} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Círculo Furação (BCD-E):</span>
              <strong className="text-cyan-300 font-bold">Ø{selectedNut.BCD_E} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Furos Fixação (ØX):</span>
              <strong className="text-white">Ø{selectedNut.X} mm (30°|30°)</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
              <span className="text-slate-400">Chatos (L8 / L9 / W / H):</span>
              <strong className="text-amber-300">
                L8={l8Val} | L9={l9Val} mm
              </strong>
            </div>
          </div>

          {/* Col 4: Geometria Interna de Esferas & Recirculação */}
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 text-amber-400 font-sans font-bold pb-1 border-b border-slate-800">
              <Wrench className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">4. Esferas, PCD & Recirculador</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Diâm. Nominal × Passo:</span>
              <strong className="text-white">
                Ø{selectedNut.Nominal} × {selectedNut.Passo} mm
              </strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">PCD (Centro Esferas):</span>
              <strong className="text-cyan-300">Ø{selectedNut.PCD} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 border-b border-slate-900/60 gap-1">
              <span className="text-slate-400">Esfera (Ball Dia. Dw):</span>
              <strong className="text-white">Ø{selectedNut.Dia_Esfera} mm</strong>
            </div>
            <div className="flex flex-wrap items-baseline justify-between py-1 gap-1">
              <span className="text-slate-400">Voltas / Lubrificação:</span>
              <strong className="text-amber-300">
                {selectedNut.Circuitos} • {oilHole}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
