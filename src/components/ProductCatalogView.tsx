import React, { useState } from 'react';
import { 
  HiwinProductDef, 
  HiwinSeriesItem 
} from '../data/hiwinProductHierarchy';
import { PRODUCT_REAL_IMAGES } from '../data/productImages';
import {
  LINEAR_GUIDE_SPECS,
  PRELOAD_CLASSES_DATA,
  LUBRICATION_ACCESSORIES_DATA,
  SUPPORT_UNITS_DATA,
  SHAFT_END_MACHINING_DATA,
  BST_BEARING_DATA,
  BEARING_ARRANGEMENTS_DATA
} from '../data/productSpecificCatalogData';
import { 
  Compass, 
  Layers, 
  BookOpen, 
  Disc, 
  Check, 
  FileSpreadsheet, 
  Sliders, 
  ShieldCheck, 
  ArrowRight, 
  ExternalLink,
  Info,
  Sparkles,
  Download,
  Copy,
  CheckCircle2,
  Box,
  Boxes,
  Share2,
  Droplets,
  Gauge,
  Cpu,
  Zap,
  Activity,
  Maximize2,
  RotateCw,
  GitCompare,
  Cog,
  Workflow,
  Radio,
  SlidersHorizontal,
  Table,
  CheckCircle
} from 'lucide-react';

interface ProductCatalogViewProps {
  product: HiwinProductDef;
  activeSubTab: string;
  onSelectSubTab: (tabId: string) => void;
}

export const ProductCatalogView: React.FC<ProductCatalogViewProps> = ({
  product,
  activeSubTab,
  onSelectSubTab
}) => {
  const [selectedSeries, setSelectedSeries] = useState<HiwinSeriesItem>(product.seriesList[0] || null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [linearGuideSeriesFilter, setLinearGuideSeriesFilter] = useState<'ALL' | 'HG' | 'EG' | 'MGN' | 'RG'>('ALL');
  const [supportUnitTypeFilter, setSupportUnitTypeFilter] = useState<'ALL' | 'Fixo' | 'Apoiado'>('ALL');

  const handleCopyNomenclature = () => {
    navigator.clipboard.writeText(product.nomenclatureExample.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Sync selected series if product changes
  React.useEffect(() => {
    if (product.seriesList && product.seriesList.length > 0) {
      setSelectedSeries(product.seriesList[0]);
    }
  }, [product.id]);

  const isAll = activeSubTab === 'visao_geral';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Product Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/60 uppercase">
                {product.categoryLabel}
              </span>
              <span className="text-xs text-slate-500 font-mono">• Catálogo Oficial HIWIN</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-sans tracking-tight">
              {product.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-center shrink-0">
            {PRODUCT_REAL_IMAGES[product.id] && (
              <div className="relative w-28 sm:w-36 h-20 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-md shrink-0">
                <img 
                  src={PRODUCT_REAL_IMAGES[product.id].imageUrl} 
                  alt={PRODUCT_REAL_IMAGES[product.id].alt || product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none"></div>
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-slate-900/90 text-[9px] font-mono text-cyan-300 font-semibold border border-slate-700">
                  {PRODUCT_REAL_IMAGES[product.id].badge}
                </span>
              </div>
            )}
            <button
              onClick={handleCopyNomenclature}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors border border-slate-700 cursor-pointer h-fit"
              title="Copiar código de exemplo de especificação"
            >
              {copiedCode ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
              <span>{copiedCode ? 'Copiado!' : 'Copiar Código'}</span>
            </button>
          </div>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-800/80">
          {product.highlights.map((hl, i) => (
            <div key={i} className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-950/40 border border-slate-800/50">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 mt-1.5"></span>
              <div>
                <h4 className="text-xs font-bold text-slate-200 font-mono">{hl.title}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{hl.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 
        ========================================================================================
        CASO ESPECIAL 1: GUIAS LINEARES (guias-lineares)
        ========================================================================================
      */}
      {product.id === 'guias-lineares' && (
        <div className="space-y-6">
          {/* TAB 1: SÉRIES E MODELOS */}
          {(isAll || activeSubTab === 'series_modelos') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Series Selector */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    Séries de Guias Lineares ({product.seriesList.length})
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400">Clique para inspecionar</span>
                </div>

                <div className="space-y-2">
                  {product.seriesList.map(series => {
                    const isSelected = selectedSeries?.id === series.id;
                    return (
                      <div
                        key={series.id}
                        onClick={() => setSelectedSeries(series)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 border-cyan-500/80 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/50'
                            : 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono text-white">{series.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                            isSelected
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}>
                            {series.badge}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">
                          {series.desc}
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {series.features.slice(0, 2).map((feat, fidx) => (
                            <span key={fidx} className="text-[10px] bg-slate-900/80 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Interactive Details */}
              <div className="lg:col-span-8 space-y-4">
                {selectedSeries && (
                  <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-5 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                          <h3 className="text-base font-bold text-white font-mono">
                            Especificações Técnicas — {selectedSeries.name}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">
                          {selectedSeries.desc}
                        </p>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800/60 font-semibold">
                        Norma DIN 645-1
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {Object.entries(selectedSeries.specs).map(([param, val]) => (
                        <div key={param} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/70 flex items-center justify-between">
                          <span className="text-xs text-slate-400 font-mono">{param}</span>
                          <span className="text-xs font-bold text-cyan-300 font-mono">{val}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Diferenciais Construtivos
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedSeries.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/50 text-xs text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: NOMENCLATURA */}
          {(isAll || activeSubTab === 'nomenclatura') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white font-mono">
                    2. Nomenclatura Oficial de Guias Lineares HIWIN
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">Padrão Internacional HIWIN</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">CÓDIGO DE ENCOMENDA TÉCNICA:</span>
                  <span className="text-base sm:text-lg font-black text-cyan-300 font-mono tracking-wider">
                    {product.nomenclatureExample.code}
                  </span>
                </div>
                <button
                  onClick={handleCopyNomenclature}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.nomenclatureExample.parts.map((part, pidx) => (
                  <div key={pidx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">{part.label}</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono mt-0.5 block">{part.value}</span>
                    <span className="text-[10px] text-slate-400 mt-1 block leading-tight">{part.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: COTAS & CAPACIDADE DE CARGA */}
          {(isAll || activeSubTab === 'cotas_cargas') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Table className="w-4 h-4 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      3. Tabela Dimensional & Capacidade de Carga Dinâmica/Estática
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">Cargas em kN e Momentos estáticos admissíveis MR, MP, MY em N·m</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                  {(['ALL', 'HG', 'EG', 'MGN', 'RG'] as const).map(seriesKey => (
                    <button
                      key={seriesKey}
                      onClick={() => setLinearGuideSeriesFilter(seriesKey)}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        linearGuideSeriesFilter === seriesKey
                          ? 'bg-cyan-600 text-white font-bold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {seriesKey === 'ALL' ? 'Todas' : seriesKey}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                      <th className="py-2.5 px-3">Modelo</th>
                      <th className="py-2.5 px-3">Série</th>
                      <th className="py-2.5 px-3">Trilho W×H (mm)</th>
                      <th className="py-2.5 px-3">Bloco B×L (mm)</th>
                      <th className="py-2.5 px-3 text-emerald-400 font-bold">C Dinâmica (kN)</th>
                      <th className="py-2.5 px-3 text-cyan-300 font-bold">C0 Estática (kN)</th>
                      <th className="py-2.5 px-3">MR Roll (N·m)</th>
                      <th className="py-2.5 px-3">MP Pitch (N·m)</th>
                      <th className="py-2.5 px-3">Parafuso Trilho</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {LINEAR_GUIDE_SPECS
                      .filter(item => linearGuideSeriesFilter === 'ALL' || item.series === linearGuideSeriesFilter)
                      .map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-2.5 px-3 font-bold text-white">{item.model}</td>
                          <td className="py-2.5 px-3 text-cyan-400">{item.series}</td>
                          <td className="py-2.5 px-3 text-slate-300">{item.railWidth} × {item.railHeight}</td>
                          <td className="py-2.5 px-3 text-slate-300">{item.blockWidth} × {item.blockLength}</td>
                          <td className="py-2.5 px-3 text-emerald-400 font-bold">{item.dynLoadC.toFixed(2)} kN</td>
                          <td className="py-2.5 px-3 text-cyan-300 font-bold">{item.statLoadC0.toFixed(2)} kN</td>
                          <td className="py-2.5 px-3 text-slate-400">{item.momentMR}</td>
                          <td className="py-2.5 px-3 text-slate-400">{item.momentMP}</td>
                          <td className="py-2.5 px-3 text-slate-400">{item.boltSize}</td>
                        </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PRÉ-CARGA & LUBRIFICAÇÃO */}
          {(isAll || activeSubTab === 'precarga_lubrificacao') && (
            <div className="space-y-4">
              {/* Preload Classes */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Gauge className="w-4 h-4 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      4. Classes de Pré-Carga HIWIN (Rigidez e Fator de Força)
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">Ajuste da deformação elástica dos corpos rolantes</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PRELOAD_CLASSES_DATA.map(p => (
                    <div key={p.code} className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800">
                          {p.code}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-mono font-bold">
                          {p.preloadFactor}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white">{p.label}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{p.application}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lubrication and Protection */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Droplets className="w-4 h-4 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      Sistemas de Lubrificação & Vedações Especiais
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">Módulos de longa vida e proteção contra cavacos agressivos</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {LUBRICATION_ACCESSORIES_DATA.map(l => (
                    <div key={l.code} className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-mono text-emerald-300">{l.code}</span>
                      </div>
                      <h4 className="text-xs font-bold text-white">{l.name}</h4>
                      <p className="text-[11px] text-slate-400">{l.description}</p>
                      <div className="pt-2 border-t border-slate-800/80 text-[10px] text-cyan-400 font-mono">
                        ✓ {l.benefits}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 
        ========================================================================================
        CASO ESPECIAL 2: MANCAIS PARA FUSOS DE ESFERAS (mancais-fusos)
        ========================================================================================
      */}
      {product.id === 'mancais-fusos' && (
        <div className="space-y-6">
          {/* TAB 1: SÉRIES FIXAS OU TAB 2: SÉRIES APOIADAS */}
          {(isAll || activeSubTab === 'series_fixas' || activeSubTab === 'series_apoiadas') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      {activeSubTab === 'series_fixas'
                        ? '1. Mancais de Lado Fixo (Fixed Side Units — WBK, BK, EK, FK)'
                        : activeSubTab === 'series_apoiadas'
                        ? '2. Mancais de Lado Apoiado / Livre (Supported Side Units — BF, EF, FF)'
                        : '1 & 2. Mancais de Lado Fixo & Apoiado HIWIN'}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      Rolamentos de contato angular pré-carregados para lado fixo e rolamentos rígidos para lado apoiado
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                  {(['ALL', 'Fixo', 'Apoiado'] as const).map(typeKey => (
                    <button
                      key={typeKey}
                      onClick={() => setSupportUnitTypeFilter(typeKey)}
                      className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        (activeSubTab === 'series_fixas' && typeKey === 'Fixo') ||
                        (activeSubTab === 'series_apoiadas' && typeKey === 'Apoiado') ||
                        (isAll && supportUnitTypeFilter === typeKey)
                          ? 'bg-cyan-600 text-white font-bold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {typeKey === 'ALL' ? 'Todos' : typeKey === 'Fixo' ? 'Lado Fixo' : 'Lado Apoiado'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                      <th className="py-2.5 px-3">Modelo</th>
                      <th className="py-2.5 px-3">Tipo</th>
                      <th className="py-2.5 px-3">Formato / Carcaça</th>
                      <th className="py-2.5 px-3">Furo d (mm)</th>
                      <th className="py-2.5 px-3">Rolamento Embutido</th>
                      <th className="py-2.5 px-3 text-emerald-400">Carga Axial Ca (kN)</th>
                      <th className="py-2.5 px-3 text-cyan-300">Rigidez (N/µm)</th>
                      <th className="py-2.5 px-3">Fixação Fuso</th>
                      <th className="py-2.5 px-3">Fuso Compatível</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {SUPPORT_UNITS_DATA
                      .filter(unit => {
                        if (activeSubTab === 'series_fixas') return unit.type === 'Fixo';
                        if (activeSubTab === 'series_apoiadas') return unit.type === 'Apoiado';
                        if (supportUnitTypeFilter !== 'ALL') return unit.type === supportUnitTypeFilter;
                        return true;
                      })
                      .map((unit, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-2.5 px-3 font-bold text-white">{unit.model}</td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              unit.type === 'Fixo'
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                : 'bg-blue-950 text-blue-400 border border-blue-800'
                            }`}>
                              {unit.type}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-300">{unit.housingType}</td>
                          <td className="py-2.5 px-3 text-cyan-400 font-bold">Ø{unit.shaftDiameter} mm</td>
                          <td className="py-2.5 px-3 text-slate-400">{unit.bearingType}</td>
                          <td className="py-2.5 px-3 text-emerald-400 font-bold">{unit.axialDynamicCa} kN</td>
                          <td className="py-2.5 px-3 text-cyan-300 font-bold">{unit.rigidityAxial > 0 ? `${unit.rigidityAxial} N/µm` : 'Livre (0)'}</td>
                          <td className="py-2.5 px-3 text-slate-400">{unit.locknut}</td>
                          <td className="py-2.5 px-3 text-slate-300">{unit.compatibleScrewDia}</td>
                        </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: NOMENCLATURA & COMBINAÇÕES */}
          {(isAll || activeSubTab === 'nomenclatura') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white font-mono">
                  3. Nomenclatura & Tabela de Combinações Fixo + Apoiado
                </h3>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">CÓDIGO DE ENCOMENDA:</span>
                  <span className="text-base sm:text-lg font-black text-cyan-300 font-mono tracking-wider">
                    {product.nomenclatureExample.code}
                  </span>
                </div>
                <button
                  onClick={handleCopyNomenclature}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.nomenclatureExample.parts.map((part, pidx) => (
                  <div key={pidx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">{part.label}</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono mt-0.5 block">{part.value}</span>
                    <span className="text-[10px] text-slate-400 mt-1 block leading-tight">{part.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: USINAGEM DE PONTAS */}
          {(isAll || activeSubTab === 'usinagem_pontas') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">
                    4. Usinagem Padronizada de Pontas de Fuso (Formas S1, S2, S3, S4)
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Cotas padronizadas HIWIN para acoplamento perfeito com os mancais</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SHAFT_END_MACHINING_DATA.map((mach, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                    <h4 className="text-xs font-bold text-cyan-300 font-mono">{mach.form}</h4>
                    <p className="text-[11px] text-slate-400">{mach.description}</p>
                    <div className="space-y-1 pt-2 border-t border-slate-800/60">
                      {mach.features.map((feat, fidx) => (
                        <div key={fidx} className="text-[10px] text-slate-300 flex items-center gap-1.5 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 
        ========================================================================================
        CASO ESPECIAL 3: ROLAMENTOS PARA FUSOS DE ESFERAS (rolamentos-fusos)
        ========================================================================================
      */}
      {product.id === 'rolamentos-fusos' && (
        <div className="space-y-6">
          {/* TAB 1: SÉRIE BST */}
          {(isAll || activeSubTab === 'serie_bst') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Disc className="w-4 h-4 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">
                    1. Rolamentos de Alta Capacidade Série BST (Ângulo de Contato 60°)
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Cargas axiais Ca/C0a em kN e rigidez axial duplex em N/µm</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                      <th className="py-2.5 px-3">Modelo</th>
                      <th className="py-2.5 px-3">Furo d (mm)</th>
                      <th className="py-2.5 px-3">Externo D (mm)</th>
                      <th className="py-2.5 px-3">Largura B (mm)</th>
                      <th className="py-2.5 px-3 text-emerald-400 font-bold">Carga Dinâmica Ca (kN)</th>
                      <th className="py-2.5 px-3 text-cyan-300 font-bold">Carga Estática C0a (kN)</th>
                      <th className="py-2.5 px-3 text-amber-400 font-bold">Rigidez Duplex (N/µm)</th>
                      <th className="py-2.5 px-3">RPM Máx (Graxa)</th>
                      <th className="py-2.5 px-3">Torque Inicial (N·cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {BST_BEARING_DATA.map((b, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-2.5 px-3 font-bold text-white">{b.model}</td>
                        <td className="py-2.5 px-3 text-cyan-400 font-bold">Ø{b.bore_d}</td>
                        <td className="py-2.5 px-3 text-slate-300">Ø{b.od_D}</td>
                        <td className="py-2.5 px-3 text-slate-300">{b.width_B} mm</td>
                        <td className="py-2.5 px-3 text-emerald-400 font-bold">{b.dynLoadCa.toFixed(1)} kN</td>
                        <td className="py-2.5 px-3 text-cyan-300 font-bold">{b.statLoadC0a.toFixed(1)} kN</td>
                        <td className="py-2.5 px-3 text-amber-400 font-bold">{b.rigidityDuplex} N/µm</td>
                        <td className="py-2.5 px-3 text-slate-400">{b.limitSpeedRpm} RPM</td>
                        <td className="py-2.5 px-3 text-slate-400">{b.startingTorque}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ARRANJOS DE MONTAGEM */}
          {(isAll || activeSubTab === 'arranjos') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <GitCompare className="w-4 h-4 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">
                    2. Arranjos e Configurações de Rolamentos (DF, DB, DT, DFD, DFF)
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Orientação das linhas de carga de 60° e rigidez combinada</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {BEARING_ARRANGEMENTS_DATA.map(arr => (
                  <div key={arr.code} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black font-mono text-white">{arr.code}</span>
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-xs font-mono font-bold border border-cyan-800">
                        {arr.symbol}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold block">
                      {arr.rigidityFactor}
                    </span>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{arr.desc}</p>
                    <div className="pt-2 border-t border-slate-800/80 text-[10px] text-slate-300 font-mono">
                      💡 <strong className="text-cyan-300">Aplicação:</strong> {arr.bestFor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: NOMENCLATURA */}
          {(isAll || activeSubTab === 'nomenclatura') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white font-mono">
                  3. Nomenclatura HIWIN Série BST
                </h3>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">CÓDIGO DE ENCOMENDA:</span>
                  <span className="text-base sm:text-lg font-black text-cyan-300 font-mono tracking-wider">
                    {product.nomenclatureExample.code}
                  </span>
                </div>
                <button
                  onClick={handleCopyNomenclature}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.nomenclatureExample.parts.map((part, pidx) => (
                  <div key={pidx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">{part.label}</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono mt-0.5 block">{part.value}</span>
                    <span className="text-[10px] text-slate-400 mt-1 block leading-tight">{part.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CARGAS E RIGIDEZ */}
          {(isAll || activeSubTab === 'cargas_rigidez') && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white font-mono">
                  4. Análise de Rigidez & Comparativo com Rolamentos Convencionais
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                  <span className="text-cyan-400 font-bold font-mono">Ângulo de Contato de 60°</span>
                  <p className="text-slate-400 text-[11px]">
                    Oferece 3× mais capacidade de suporte axial do que rolamentos de contato angular de 30° ou 40° convencionais.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                  <span className="text-emerald-400 font-bold font-mono">Esferas Menores e em Maior Quantidade</span>
                  <p className="text-slate-400 text-[11px]">
                    Aumenta a rigidez do conjunto e reduz substancialmente o torque de partida e geração de calor em altas rotações.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                  <span className="text-amber-400 font-bold font-mono">Precisão de Giro ISO Classe 4/2</span>
                  <p className="text-slate-400 text-[11px]">
                    Batimento axial e radial inferior a 2.5 µm para garantir precisão de posicionamento micrométrica do fuso.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 
        ========================================================================================
        CASO GERAL: DEMAIS PRODUTOS (Robótica, Motores, Atuadores, Redutores, etc.)
        ========================================================================================
      */}
      {product.id !== 'guias-lineares' && product.id !== 'mancais-fusos' && product.id !== 'rolamentos-fusos' && (
        <div className="space-y-6">
          {/* SÉRIES E ESPECIFICAÇÕES */}
          {(isAll || !activeSubTab.includes('nomenclatura')) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Series Selector */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    Modelos / Séries ({product.seriesList.length})
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400">Clique para selecionar</span>
                </div>

                <div className="space-y-2">
                  {product.seriesList.map(series => {
                    const isSelected = selectedSeries?.id === series.id;
                    return (
                      <div
                        key={series.id}
                        onClick={() => setSelectedSeries(series)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 border-cyan-500/80 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/50'
                            : 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono text-white">{series.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                            isSelected
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}>
                            {series.badge}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">
                          {series.desc}
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {series.features.slice(0, 2).map((feat, fidx) => (
                            <span key={fidx} className="text-[10px] bg-slate-900/80 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Interactive Details */}
              <div className="lg:col-span-8 space-y-4">
                {selectedSeries && (
                  <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-5 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                          <h3 className="text-base font-bold text-white font-mono">
                            Especificações Técnicas — {selectedSeries.name}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">
                          {selectedSeries.desc}
                        </p>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800/60 font-semibold">
                        Norma Oficial HIWIN
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {Object.entries(selectedSeries.specs).map(([param, val]) => (
                        <div key={param} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/70 flex items-center justify-between">
                          <span className="text-xs text-slate-400 font-mono">{param}</span>
                          <span className="text-xs font-bold text-cyan-300 font-mono">{val}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Diferenciais Construtivos & Recursos
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedSeries.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/50 text-xs text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* NOMENCLATURA CARD */}
          {(isAll || activeSubTab.includes('nomenclatura')) && (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white font-mono">
                    Nomenclatura & Código de Encomenda — {product.name}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">Exemplo Oficial HIWIN</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">CÓDIGO DE ENCOMENDA:</span>
                  <span className="text-base sm:text-lg font-black text-cyan-300 font-mono tracking-wider">
                    {product.nomenclatureExample.code}
                  </span>
                </div>
                <button
                  onClick={handleCopyNomenclature}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.nomenclatureExample.parts.map((part, pidx) => (
                  <div key={pidx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">{part.label}</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono mt-0.5 block">{part.value}</span>
                    <span className="text-[10px] text-slate-400 mt-1 block leading-tight">{part.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
