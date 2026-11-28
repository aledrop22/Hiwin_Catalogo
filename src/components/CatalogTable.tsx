import React, { useState, useMemo } from 'react';
import { BallScrewNut } from '../types';
import { Search, ArrowUpDown, BookOpen, Compass } from 'lucide-react';
import { HIWIN_SERIES_CATALOG } from '../data/allHiwinSeries';
import { getNutFlangeSpecs } from '../utils/flangeGeometry';

interface CatalogTableProps {
  catalog: BallScrewNut[];
  selectedNut: BallScrewNut;
  onSelectNut: (nut: BallScrewNut) => void;
  compareList: BallScrewNut[];
  onToggleCompare: (nut: BallScrewNut) => void;
  activeSeries: string;
  onSelectSeries: (series: string) => void;
}

export const CatalogTable: React.FC<CatalogTableProps> = ({
  catalog,
  selectedNut,
  onSelectNut,
  compareList,
  onToggleCompare,
  activeSeries,
  onSelectSeries
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiaFilter, setSelectedDiaFilter] = useState<string>('all');
  const [stockOnlyFilter, setStockOnlyFilter] = useState<boolean>(false);
  const [sortField, setSortField] = useState<keyof BallScrewNut>('Nominal');
  const [sortAsc, setSortAsc] = useState(true);

  const seriesMeta =
    HIWIN_SERIES_CATALOG.find(s => s.id === activeSeries) || HIWIN_SERIES_CATALOG[0];
  const isHeavyLoadSeries = activeSeries.endsWith('-HL');

  const nominalDiameters = useMemo(() => {
    const dias = Array.from(
      new Set(catalog.map(c => parseInt(c.Nominal, 10)).filter(n => !isNaN(n) && n > 0))
    );
    return dias.sort((a: number, b: number) => a - b);
  }, [catalog]);

  const getNutStock = (nut: BallScrewNut) => {
    const nom = parseInt(nut.Nominal, 10);
    const isPronta = [12, 16, 20, 25, 32, 40, 50].includes(nom);
    return {
      isPronta,
      label: isPronta ? 'Pronta Entrega' : 'Importação (35d)',
      badgeClass: isPronta
        ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
        : 'bg-slate-800 text-slate-400 border-slate-700'
    };
  };

  const filteredCatalog = useMemo(() => {
    return catalog
      .filter(item => {
        const term = searchTerm.trim().toUpperCase();
        const matchesSearch =
          !term ||
          item.Modelo.toUpperCase().includes(term) ||
          item.Nominal === term ||
          item.Passo === term ||
          (item.RecircCode && item.RecircCode.toUpperCase().includes(term)) ||
          item.Circuitos.toUpperCase().includes(term);

        const matchesDia =
          selectedDiaFilter === 'all' || item.Nominal === selectedDiaFilter;

        const stockInfo = getNutStock(item);
        const matchesStock = !stockOnlyFilter || stockInfo.isPronta;

        return matchesSearch && matchesDia && matchesStock;
      })
      .sort((a, b) => {
        const valA = String(a[sortField] ?? '');
        const valB = String(b[sortField] ?? '');
        const numA = parseFloat(valA);
        const numB = parseFloat(valB);

        if (!isNaN(numA) && !isNaN(numB)) {
          return sortAsc ? numA - numB : numB - numA;
        }
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
  }, [catalog, searchTerm, selectedDiaFilter, stockOnlyFilter, sortField, sortAsc]);

  const handleSort = (field: keyof BallScrewNut) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const isCompared = (nut: BallScrewNut) => {
    return compareList.some(c => c.Modelo === nut.Modelo && c.Series === nut.Series);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col">
      {/* Document Catalog Reference Banner */}
      <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>
            Tabela Oficial do Catálogo HIWIN — Série <strong className="text-white">{activeSeries}</strong> ({seriesMeta.catalogPages || seriesMeta.badge})
          </span>
        </div>
        <span className="text-[11px] text-cyan-300 bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-800/50">
          Clique na linha para o desenho 2D abaixo assumir todas as cotas automaticamente
        </span>
      </div>

      {/* Top Filter Bar */}
      <div className="p-3 sm:p-4 bg-slate-950/80 border-b border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Series Switcher ordered by catalog */}
          <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-mono max-w-full overflow-x-auto custom-scrollbar">
            <span className="px-2 py-1 text-slate-500 font-sans shrink-0">Série (Ordem PDF):</span>
            {HIWIN_SERIES_CATALOG.map(s => (
              <button
                key={s.id}
                onClick={() => onSelectSeries(s.id)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer shrink-0 ${
                  activeSeries === s.id
                    ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
                title={`${s.name} (${s.catalogPages || s.badge})`}
              >
                {s.id}
              </button>
            ))}
          </div>

          {/* Quick Search Input */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar modelo (ex: 16-5B1, R40-10B3, T4, S2)..."
              className="w-full pl-9 pr-8 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Stock Filter Toggle & Models Counter */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <button
              onClick={() => setStockOnlyFilter(!stockOnlyFilter)}
              className={`px-2.5 py-1 rounded-lg font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                stockOnlyFilter
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  stockOnlyFilter ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                }`}
              ></span>
              <span>Apenas Pronta Entrega</span>
            </button>

            <span className="text-slate-400 hidden sm:inline">
              (<strong className="text-cyan-400 font-bold">{filteredCatalog.length}</strong> modelos)
            </span>
          </div>
        </div>

        {/* Nominal Diameter Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs font-mono scrollbar-thin">
          <span className="text-slate-500 shrink-0 mr-1 text-[11px] font-sans">Ø Nominal:</span>
          <button
            onClick={() => setSelectedDiaFilter('all')}
            className={`px-2.5 py-1 rounded-lg shrink-0 transition-all cursor-pointer text-xs ${
              selectedDiaFilter === 'all'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Todos
          </button>
          {nominalDiameters.map(dia => (
            <button
              key={dia}
              onClick={() => setSelectedDiaFilter(dia.toString())}
              className={`px-2 py-1 rounded-lg shrink-0 transition-all cursor-pointer text-xs ${
                selectedDiaFilter === dia.toString()
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Ø{dia}
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE Stacked touch cards (< md) */}
      <div className="block md:hidden p-3 space-y-2.5 max-h-[460px] overflow-y-auto">
        {filteredCatalog.map(nut => {
          const isSelected = selectedNut.Modelo === nut.Modelo;
          const stock = getNutStock(nut);
          const inCompare = isCompared(nut);

          return (
            <div
              key={`${nut.Series}-${nut.Modelo}`}
              onClick={() => onSelectNut(nut)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-blue-950/70 border-cyan-400 shadow-md shadow-cyan-950/50'
                  : 'bg-slate-950/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-white font-mono">{nut.Modelo}</span>
                  <span className="text-xs text-cyan-400 font-mono">
                    Ø{nut.Nominal} × P{nut.Passo}
                  </span>
                </div>

                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${stock.badgeClass}`}
                >
                  {stock.isPronta ? 'Pronta Entrega' : '35d'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
                <div>
                  <span className="text-slate-500 text-[9px] block">RD (Raiz)</span>
                  <span className="text-emerald-300 font-bold">Ø{nut.RD} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[9px] block">C Din. / Co Est.</span>
                  <span className="text-white font-bold">
                    {parseInt(nut.Carga_Din_C).toLocaleString()} /{' '}
                    {parseInt(nut.Carga_Est_Co).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 text-[9px] block">BCD-E / Corpo</span>
                  <span className="text-amber-400 font-bold">
                    E={nut.BCD_E} | D={nut.D}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-800/60">
                <label
                  className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono cursor-pointer"
                  onClick={e => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={inCompare}
                    onChange={() => onToggleCompare(nut)}
                    className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0 cursor-pointer"
                  />
                  <span>Comparar</span>
                </label>

                <button
                  onClick={e => {
                    e.stopPropagation();
                    onSelectNut(nut);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 transition-all ${
                    isSelected ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-200'
                  }`}
                >
                  <Compass className="w-3 h-3" />
                  <span>{isSelected ? 'Desenho Ativo' : 'Carregar 2D'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP Table Data Container (>= md) */}
      <div className="hidden md:block overflow-x-auto max-h-[440px] scrollbar-thin">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px] select-none">
            <tr>
              <th className="p-2.5 w-10 text-center">Comp.</th>
              <th
                onClick={() => handleSort('Modelo')}
                className="p-2.5 cursor-pointer hover:text-cyan-300 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Model No.
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th
                onClick={() => handleSort('Nominal')}
                className="p-2.5 cursor-pointer hover:text-cyan-300 transition-colors text-right"
              >
                <div className="flex items-center justify-end gap-1">
                  Ød
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th
                onClick={() => handleSort('Passo')}
                className="p-2.5 cursor-pointer hover:text-cyan-300 transition-colors text-right"
              >
                <div className="flex items-center justify-end gap-1">
                  Lead
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th className="p-2.5 text-right">Ball Dia.</th>
              <th className="p-2.5 text-right">PCD</th>
              <th className="p-2.5 text-right font-black text-emerald-400 bg-emerald-950/30">
                RD (Raiz)
              </th>
              <th className="p-2.5 text-center">Circuits</th>
              <th
                onClick={() => handleSort('Carga_Din_C')}
                className="p-2.5 cursor-pointer hover:text-cyan-300 transition-colors text-right text-cyan-300"
              >
                <div className="flex items-center justify-end gap-1">
                  Dynamic C (kgf)
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th
                onClick={() => handleSort('Carga_Est_Co')}
                className="p-2.5 cursor-pointer hover:text-amber-300 transition-colors text-right text-amber-300"
              >
                <div className="flex items-center justify-end gap-1">
                  Static Co (kgf)
                  <ArrowUpDown className="w-3 h-3 opacity-60" />
                </div>
              </th>
              <th className="p-2.5 text-right">ØD(g6)</th>
              <th className="p-2.5 text-right">L</th>
              <th className="p-2.5 text-right">ØF</th>
              <th className="p-2.5 text-right">T</th>
              <th className="p-2.5 text-right font-bold text-amber-400">BCD-E</th>
              <th className="p-2.5 text-right">ØX</th>
              <th className="p-2.5 text-right">L8/L9 (W/H)</th>
              {isHeavyLoadSeries && (
                <th className="p-2.5 text-right text-purple-300 font-bold">
                  Allow. Axial (kN)
                </th>
              )}
              <th className="p-2.5 text-center">Desenho 2D</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {filteredCatalog.map(nut => {
              const isSelected = selectedNut.Modelo === nut.Modelo;
              const inCompare = isCompared(nut);
              const l8Val = nut.L8 || nut.W || '—';
              const l9Val = nut.L9 || nut.H || '—';

              return (
                <tr
                  key={`${nut.Series}-${nut.Modelo}`}
                  onClick={() => onSelectNut(nut)}
                  className={`transition-colors cursor-pointer group ${
                    isSelected
                      ? 'bg-blue-950/60 hover:bg-blue-950/80 border-l-4 border-l-cyan-400'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  <td className="p-2.5 text-center" onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={inCompare}
                      onChange={() => onToggleCompare(nut)}
                      className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0 cursor-pointer"
                    />
                  </td>
                  <td className="p-2.5 font-bold text-white group-hover:text-cyan-300 whitespace-nowrap">
                    {nut.Modelo}
                  </td>
                  <td className="p-2.5 text-right font-medium text-slate-200">{nut.Nominal}</td>
                  <td className="p-2.5 text-right font-medium text-cyan-400">{nut.Passo}</td>
                  <td className="p-2.5 text-right text-slate-400">{nut.Dia_Esfera}</td>
                  <td className="p-2.5 text-right text-slate-300">{nut.PCD}</td>
                  <td className="p-2.5 text-right font-black text-emerald-300 bg-emerald-950/20">
                    {nut.RD}
                  </td>
                  <td className="p-2.5 text-center text-slate-300">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px]">
                      {nut.Circuitos}
                    </span>
                  </td>
                  <td className="p-2.5 text-right font-bold text-cyan-200">
                    {parseInt(nut.Carga_Din_C).toLocaleString()}
                    {nut.Carga_Din_C_kN && (
                      <span className="text-[10px] text-slate-400 block">
                        ({nut.Carga_Din_C_kN} kN)
                      </span>
                    )}
                  </td>
                  <td className="p-2.5 text-right font-bold text-amber-200">
                    {parseInt(nut.Carga_Est_Co).toLocaleString()}
                    {nut.Carga_Est_Co_kN && (
                      <span className="text-[10px] text-slate-400 block">
                        ({nut.Carga_Est_Co_kN} kN)
                      </span>
                    )}
                  </td>
                  <td className="p-2.5 text-right text-white font-semibold">{nut.D}</td>
                  <td className="p-2.5 text-right text-white font-semibold">{nut.L}</td>
                  <td className="p-2.5 text-right text-slate-300">{nut.F}</td>
                  <td className="p-2.5 text-right text-slate-300">{nut.T}</td>
                  <td className="p-2.5 text-right font-bold text-amber-400">{nut.BCD_E}</td>
                  <td className="p-2.5 text-right text-slate-300">{nut.X}</td>
                  <td className="p-2.5 text-right text-slate-400 whitespace-nowrap">
                    {l8Val} / {l9Val}
                  </td>
                  {isHeavyLoadSeries && (
                    <td className="p-2.5 text-right font-black text-purple-300">
                      {nut.Allowable_Axial_Load_kN || '—'} kN
                    </td>
                  )}
                  <td className="p-2.5 text-center">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        onSelectNut(nut);
                      }}
                      className={`px-2.5 py-1 rounded text-[11px] font-sans font-medium transition-all cursor-pointer flex items-center justify-center gap-1 mx-auto ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Compass className="w-3 h-3" />
                      <span>{isSelected ? 'No 2D' : 'Ver 2D'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
