/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import Papa from 'papaparse';
import { BallScrewNut } from './types';
import { TechnicalSelectionHeader, HIWIN_SERIES_CATALOG } from './components/TechnicalSelectionHeader';
import { BUILTIN_SERIES_CATALOGS } from './data/allHiwinSeries';
import { TechnicalDrawing2D } from './components/TechnicalDrawing2D';
import { NutDetailCard } from './components/NutDetailCard';
import { EngineeringCalculator } from './components/EngineeringCalculator';
import { CatalogTable } from './components/CatalogTable';
import { SolidWorksExportModal } from './components/SolidWorksExportModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { NomenclatureGuide } from './components/NomenclatureGuide';
import { NutComparator } from './components/NutComparator';
import { HiwinLogo } from './components/HiwinLogo';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { getNutFlangeSpecs } from './utils/flangeGeometry';
import { HIWIN_PRODUCT_HIERARCHY, findHiwinProductById, HiwinProductDef } from './data/hiwinProductHierarchy';
import { ProductCatalogView } from './components/ProductCatalogView';
import { HomePage } from './components/HomePage';
import { CrossReferenceView } from './components/CrossReferenceView';
import { CrossReferenceModal } from './components/CrossReferenceModal';
import { 
  FileSpreadsheet, 
  Layers, 
  CheckCircle2, 
  Code2,
  Menu,
  LayoutGrid,
  ShieldCheck,
  Compass,
  Disc,
  Calculator,
  ExternalLink,
  ChevronRight,
  GitCompare,
  BookOpen,
  ArrowRight,
  RotateCw,
  Sun,
  Moon,
  Sparkles,
  Share2
} from 'lucide-react';

// Embedded default fallback in case CSV fetch is delayed
const INITIAL_FSV_CATALOG: BallScrewNut[] = [
  { Modelo: '16-4B2', Nominal: '16', Passo: '4', Dia_Esfera: '2.381', PCD: '16.25', RD: '13.792', Circuitos: '2.5x2', Rigidez_K: '26', Carga_Din_C: '802', Carga_Est_Co: '1722', D: '30', L: '48', F: '52', T: '10', BCD_E: '40', W: '23', H: '21', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV' },
  { Modelo: '16-5B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '16', Carga_Din_C: '763', Carga_Est_Co: '1400', D: '31', L: '45', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV' },
  { Modelo: '16-5B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '33', Carga_Din_C: '1385', Carga_Est_Co: '2799', D: '31', L: '60', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV' },
  { Modelo: '20-5B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '19', Carga_Din_C: '837', Carga_Est_Co: '1733', D: '35', L: '45', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV' },
  { Modelo: '25-6B2', Nominal: '25', Passo: '6', Dia_Esfera: '3.969', PCD: '25.8', RD: '21.744', Circuitos: '2.5x2', Rigidez_K: '48', Carga_Din_C: '2308', Carga_Est_Co: '5523', D: '42', L: '68', F: '68', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSV' },
  { Modelo: '28-5B2', Nominal: '28', Passo: '5', Dia_Esfera: '3.175', PCD: '28.6', RD: '25.324', Circuitos: '2.5x2', Rigidez_K: '50', Carga_Din_C: '1785', Carga_Est_Co: '4932', D: '44', L: '60', F: '70', T: '12', BCD_E: '56', W: '34', H: '28', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSV' },
  { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', Rigidez_K: '60', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '57', L: '98', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSV' },
  { Modelo: '36-10B2', Nominal: '36', Passo: '10', Dia_Esfera: '6.350', PCD: '37.4', RD: '30.91', Circuitos: '2.5x2', Rigidez_K: '68', Carga_Din_C: '5105', Carga_Est_Co: '12669', D: '62', L: '102', F: '104', T: '18', BCD_E: '82', W: '49', H: '40', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV' },
  { Modelo: '40-10C1', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '3.5x1', Rigidez_K: '51', Carga_Din_C: '3932', Carga_Est_Co: '9841', D: '65', L: '82', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV' },
  { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '5980', Carga_Est_Co: '14900', D: '65', L: '104', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV' },
  { Modelo: '50-10B3', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.91', Circuitos: '2.5x3', Rigidez_K: '129', Carga_Din_C: '8394', Carga_Est_Co: '26505', D: '78', L: '134', F: '119', T: '18', BCD_E: '98', W: '62', H: '48', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV' },
  { Modelo: '63-20B3', Nominal: '63', Passo: '20', Dia_Esfera: '12.700', PCD: '66', RD: '53.16', Circuitos: '2.5x3', Rigidez_K: '210', Carga_Din_C: '30715', Carga_Est_Co: '90887', D: '117', L: '244', F: '157', T: '32', BCD_E: '137', W: '82', H: '70', X: '11', Y: '17.5', Z: '11', S: '30', Series: 'FSV' },
  { Modelo: '80-20B3', Nominal: '80', Passo: '20', Dia_Esfera: '9.525', PCD: '82.2', RD: '72.466', Circuitos: '2.5x3', Rigidez_K: '252', Carga_Din_C: '23363', Carga_Est_Co: '88276', D: '125', L: '245', F: '190', T: '28', BCD_E: '154', W: '94', H: '70', X: '18', Y: '26', Z: '17.5', S: '25', Series: 'FSV' },
  { Modelo: '100-20B3', Nominal: '100', Passo: '20', Dia_Esfera: '9.525', PCD: '102.2', RD: '92.466', Circuitos: '2.5x3', Rigidez_K: '305', Carga_Din_C: '25684', Carga_Est_Co: '111637', D: '150', L: '250', F: '228', T: '32', BCD_E: '185', W: '114', H: '80', X: '22', Y: '32', Z: '21.5', S: '30', Series: 'FSV' }
];

// Mapping of CSV file paths for all 7 catalog series
const SERIES_CSV_MAP: Record<string, string> = {
  FSV: '/data/fsv_catalog_clean.csv',
  FSW: '/data/fsw_catalog.csv',
  FSI: '/data/fsi_catalog.csv',
  FDI: '/data/fdi_catalog.csv',
  FDV: '/data/fdv_catalog.csv',
  RSI: '/data/rsi_catalog.csv',
  PFD: '/data/pfd_catalog.csv'
};

export default function App() {
  const [allCatalogsBySeries, setAllCatalogsBySeries] = useState<Record<string, BallScrewNut[]>>({
    ...BUILTIN_SERIES_CATALOGS,
    FSV: INITIAL_FSV_CATALOG
  });
  const [activeSeries, setActiveSeries] = useState<string>('FSV');
  const [catalog, setCatalog] = useState<BallScrewNut[]>(INITIAL_FSV_CATALOG);
  // Default to 40-10C1 (or 40-10B2) so user immediately sees the R40 requested model!
  const [selectedNut, setSelectedNut] = useState<BallScrewNut>(INITIAL_FSV_CATALOG[8]);
  const [compareList, setCompareList] = useState<BallScrewNut[]>([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isCrossReferenceModalOpen, setIsCrossReferenceModalOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Active HIWIN Product Category Navigation (Default: Home)
  const [activeProductId, setActiveProductId] = useState<string>('home');
  const [productSubTab, setProductSubTab] = useState<string>('visao_geral');

  // Sidebar & Navigation states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('todos');
  const [drawingLayout, setDrawingLayout] = useState<'auto' | 'stacked' | 'split'>('auto');

  // Load all available series CSVs into memory so switching and searching is instantaneous
  useEffect(() => {
    Object.entries(SERIES_CSV_MAP).forEach(([seriesKey, csvPath]) => {
      Papa.parse<BallScrewNut>(csvPath, {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: results => {
          if (results.data && results.data.length > 0) {
            const formatted = results.data
              .filter(item => item.Modelo && item.Nominal)
              .map(item => ({ ...item, Series: seriesKey }));

            setAllCatalogsBySeries(prev => ({
              ...prev,
              [seriesKey]: formatted
            }));

            // If this is the active series, update active catalog
            if (seriesKey === activeSeries) {
              setCatalog(formatted);
            }
          }
        },
        error: err => {
          console.warn(`Aviso ao carregar CSV da série ${seriesKey}:`, err);
        }
      });
    });
  }, []);

  // When activeSeries changes, update the active catalog and select a default model
  const handleSelectSeries = useCallback((newSeries: string) => {
    setActiveSeries(newSeries);
    const seriesList = allCatalogsBySeries[newSeries] || BUILTIN_SERIES_CATALOGS[newSeries];
    if (seriesList && seriesList.length > 0) {
      setCatalog(seriesList);
      // Try to preserve diameter if possible (e.g. R40), otherwise pick first
      const currentNom = selectedNut?.Nominal;
      const sameDiaMatch = seriesList.find(c => c.Nominal === currentNom);
      setSelectedNut(sameDiaMatch || seriesList[0]);
    } else {
      const csvPath = SERIES_CSV_MAP[newSeries];
      if (csvPath) {
        Papa.parse<BallScrewNut>(csvPath, {
          download: true,
          header: true,
          skipEmptyLines: true,
          complete: results => {
            if (results.data && results.data.length > 0) {
              const formatted = results.data
                .filter(item => item.Modelo && item.Nominal)
                .map(item => ({ ...item, Series: newSeries }));
              setAllCatalogsBySeries(prev => ({ ...prev, [newSeries]: formatted }));
              setCatalog(formatted);
              setSelectedNut(formatted[0]);
            }
          }
        });
      }
    }
  }, [allCatalogsBySeries, selectedNut?.Nominal]);

  const handleToggleCompare = (nut: BallScrewNut) => {
    setCompareList(prev => {
      const exists = prev.some(item => item.Modelo === nut.Modelo && item.Series === nut.Series);
      if (exists) {
        return prev.filter(item => !(item.Modelo === nut.Modelo && item.Series === nut.Series));
      } else {
        if (prev.length >= 4) {
          alert('Você pode comparar até 4 modelos simultaneamente.');
          return prev;
        }
        return [...prev, nut];
      }
    });
  };

  const handleSelectNut = (nut: BallScrewNut) => {
    setSelectedNut(nut);
    if (nut.Series && nut.Series !== activeSeries) {
      setActiveSeries(nut.Series);
      if (allCatalogsBySeries[nut.Series]) {
        setCatalog(allCatalogsBySeries[nut.Series]);
      }
    }
  };

  const handleSelectCrossReferenceModel = (seriesKey: string, modelStr: string) => {
    setActiveProductId('fusos-esferas');
    handleSelectSeries(seriesKey);

    // Try finding the exact or closest model in the catalog
    const seriesList = allCatalogsBySeries[seriesKey] || BUILTIN_SERIES_CATALOGS[seriesKey] || INITIAL_FSV_CATALOG;
    const cleanModel = modelStr.replace(/[^0-9-]/g, '').trim();
    const found = seriesList.find(c => c.Modelo.includes(cleanModel) || modelStr.includes(c.Modelo));
    if (found) {
      setSelectedNut(found);
    }
    setActiveTab('atendimento');
  };

  const NAV_PILLS: { id: ActiveTab; label: string; icon: React.FC<any> }[] = [
    { id: 'todos', label: 'Visão Geral', icon: LayoutGrid },
    { id: 'atendimento', label: '1. Validação', icon: ShieldCheck },
    { id: 'nomenclatura', label: '2. Nomenclatura', icon: BookOpen },
    { id: 'catalogo_cad', label: '3. Catálogo / CAD 2D', icon: Compass },
    { id: 'especificacoes', label: '4. Cotas & GD&T', icon: Disc },
    { id: 'calculadora', label: '5. Dimensionamento', icon: Calculator },
    { id: 'comparador', label: '6. Comparador', icon: GitCompare },
  ];

  const currentProductDef = findHiwinProductById(activeProductId);
  const isBallScrewActive = activeProductId === 'fusos-esferas';
  const currentSeries = selectedNut?.Series || activeSeries;
  const seriesMeta = HIWIN_SERIES_CATALOG.find(s => s.id === currentSeries);
  const currentFlangeSpecs = getNutFlangeSpecs(selectedNut);
  const recircTypeShort = seriesMeta
    ? (seriesMeta.id.endsWith('I') || seriesMeta.id === 'RSI' ? 'Interno (I)' :
       seriesMeta.id.endsWith('V') ? 'Tubo Saliente (V)' :
       seriesMeta.id.endsWith('W') ? 'Tubo Embutido (W)' :
       seriesMeta.id.endsWith('B') ? 'Interligado (B)' :
       seriesMeta.id.endsWith('E') ? 'Externo (E)' :
       seriesMeta.recirculation.split(' ')[0])
    : selectedNut?.Circuitos;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-hidden">
      {/* Top Application Header */}
      <header className="bg-slate-900/95 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md">
        <div className="w-full px-3 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="Abrir Menu Lateral"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo HIWIN Oficial */}
            <div 
              onClick={() => setActiveProductId('home')}
              className="cursor-pointer transition-transform hover:scale-105 shrink-0"
              title="Ir para o Portal Inicial / Home"
            >
              <HiwinLogo variant="badge" className="h-9 px-2 shadow-sm" />
            </div>

            <div 
              onClick={() => setActiveProductId('home')} 
              className="min-w-0 cursor-pointer group"
              title="Ir para o Portal Inicial / Home"
            >
              <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-widest font-mono block group-hover:text-cyan-400 transition-colors">
                HIWIN PRECISION MOTION
              </span>
              <h1 className="text-xs sm:text-sm font-bold text-slate-200 tracking-tight truncate font-sans group-hover:text-white transition-colors">
                {activeProductId === 'home' 
                  ? 'Portal Técnico de Engenharia HIWIN'
                  : isBallScrewActive 
                  ? 'Sistema ERP de Consulta de Modelos de Castanha' 
                  : `${currentProductDef?.name} • Linha ${currentProductDef?.categoryLabel}`}
              </h1>
            </div>
          </div>

          {/* Header Right: Active Model Pill or Current Product Pill */}
          <div className="flex items-center gap-2 shrink-0">
            {activeProductId === 'home' ? (
              <div 
                className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 bg-slate-950/90 rounded-xl border border-slate-800 text-xs font-mono"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0"></span>
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider hidden sm:inline">
                  Portal:
                </span>
                <span className="text-white font-bold text-xs sm:text-sm">
                  Página Inicial
                </span>
                <span className="text-slate-400 text-[10px] bg-slate-800 px-1.5 py-0.5 rounded hidden md:inline font-sans">
                  3 Linhas • 15 Produtos
                </span>
              </div>
            ) : isBallScrewActive ? (
              <div 
                className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-emerald-950/90 to-slate-950 rounded-xl border border-emerald-500/60 shadow-md shadow-emerald-950/40 text-xs font-mono"
                title={`Série: ${currentSeries} | Diâmetro: Ø${selectedNut.Nominal}mm | Passo: ${selectedNut.Passo}mm | Recirculador: ${seriesMeta?.recirculation || recircTypeShort}`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider hidden sm:inline">
                  Ativo:
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-emerald-300 font-black text-xs sm:text-sm">
                    {currentSeries}
                  </span>
                  <span className="text-white font-black text-xs sm:text-sm">
                    Ø{selectedNut.Nominal}
                  </span>
                  <span className="text-slate-300 text-xs">
                    × Passo {selectedNut.Passo}
                  </span>
                  <span className="text-emerald-400 text-[10px] bg-emerald-900/60 px-1.5 py-0.5 rounded border border-emerald-700/50 hidden md:inline font-sans font-medium">
                    {recircTypeShort}
                  </span>
                </div>
              </div>
            ) : (
              <div 
                className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-blue-950/90 to-slate-950 rounded-xl border border-blue-500/60 shadow-md shadow-blue-950/40 text-xs font-mono"
                title={`Produto: ${currentProductDef?.name}`}
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0"></span>
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider hidden sm:inline">
                  Produto:
                </span>
                <span className="text-white font-bold text-xs sm:text-sm">
                  {currentProductDef?.name}
                </span>
                <span className="text-cyan-300 text-[10px] bg-cyan-900/60 px-1.5 py-0.5 rounded border border-cyan-700/50 hidden md:inline font-medium">
                  {currentProductDef?.categoryLabel}
                </span>
              </div>
            )}

            {/* Estudo de Concorrência & CAD Export Quick Buttons */}
            <button
              onClick={() => {
                setActiveProductId('concorrencia-intercambiabilidade');
                setProductSubTab('visao_geral');
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-indigo-950/80 hover:bg-indigo-900/90 text-indigo-300 border border-indigo-500/40 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer shadow-md shadow-indigo-950/50"
              title="Acessar Módulo Completo de Estudo de Concorrência (SKS, THK, NSK, Bosch Rexroth, PMI, TBI)"
            >
              <GitCompare className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden md:inline">Estudo de Concorrência</span>
              <span className="md:hidden">Concorrência</span>
            </button>

            <button
              onClick={() => setIsCrossReferenceModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-medium border border-slate-700 transition-all cursor-pointer"
              title="Consulta rápida De / Para Concorrentes"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">De / Para Rápido</span>
              <span className="md:hidden">De/Para</span>
            </button>

            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-600/25 transition-all cursor-pointer font-mono"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar CAD</span>
              <span className="sm:hidden">CAD</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700 cursor-pointer"
              title={theme === 'dark' ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
            </button>
          </div>
        </div>

        {/* Sub-header Navigation Tabs Bar (Apenas visível ao entrar dentro da página de um produto) */}
        {activeProductId !== 'home' && (
          <div className="w-full px-2 sm:px-4 py-1.5 border-t border-slate-800/80 bg-slate-950/80 flex items-center justify-start gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none">
            {isBallScrewActive ? (
              NAV_PILLS.map(pill => {
                const Icon = pill.icon;
                const isSelected = activeTab === pill.id;
                return (
                  <button
                    key={pill.id}
                    onClick={() => setActiveTab(pill.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] xl:text-xs font-mono font-medium whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-cyan-600 text-white shadow-md font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{pill.label}</span>
                  </button>
                );
              })
            ) : (
              currentProductDef?.tabs.map(tab => {
                const isSelected = productSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setProductSubTab(tab.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] xl:text-xs font-mono font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-cyan-600 text-white shadow-md font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>{tab.label}</span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </header>

      {/* Main Workspace with Collapsible Sidebar */}
      <div className="flex-1 flex w-full max-w-[100vw] overflow-x-hidden">
        {/* Collapsible Left Sidebar */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          activeProductId={activeProductId}
          onSelectProduct={id => {
            setActiveProductId(id);
            setProductSubTab('visao_geral');
          }}
          activeTab={activeTab}
          onSelectTab={tab => setActiveTab(tab)}
          activeSeries={activeSeries}
          onSelectSeries={handleSelectSeries}
          catalog={catalog}
          allCatalogsBySeries={allCatalogsBySeries}
          selectedNut={selectedNut}
          onSelectNut={handleSelectNut}
          onOpenCadExport={() => setIsExportModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 overflow-y-auto space-y-8">
          {isBallScrewActive ? (
            <>
              {/* Comparison Drawer if active */}
              <ComparisonDrawer
                compareList={compareList}
                onRemove={nut => handleToggleCompare(nut)}
                onClear={() => setCompareList([])}
                onSelectNut={handleSelectNut}
              />

          {/* 
            =============================================================================
            MÓDULO 1: ATENDIMENTO & VALIDAÇÃO TÉCNICA IMEDIATA
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'atendimento') && (
            <section className="space-y-3">
              <TechnicalSelectionHeader
                catalog={catalog}
                allCatalogsBySeries={allCatalogsBySeries}
                selectedNut={selectedNut}
                onSelectNut={handleSelectNut}
                activeSeries={activeSeries}
                onSelectSeries={handleSelectSeries}
                onOpenCadExport={() => setIsExportModalOpen(true)}
                onOpenCrossReferenceModal={() => setIsCrossReferenceModalOpen(true)}
              />
            </section>
          )}

          {/* 
            =============================================================================
            MÓDULO 2: GUIA DE NOMENCLATURA & CÓDIGOS HIWIN (CATÁLOGO PÁGINA 36)
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'nomenclatura') && (
            <section className="space-y-3">
              {activeTab === 'todos' && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
                    <h3 className="text-sm sm:text-base font-bold text-white font-mono uppercase tracking-wide truncate">
                      2. Nomenclatura dos Fusos & Castanhas HIWIN — Página 36 do Catálogo
                    </h3>
                  </div>
                  <span className="text-xs text-amber-300 font-mono bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-800/50 hidden sm:inline">
                    Regra Essencial: F = Flangeada | R = Cilíndrica (Sem Flange/RSI) | S = Simples | D = Dupla
                  </span>
                </div>
              )}

              <NomenclatureGuide
                currentNut={selectedNut}
                onSelectSeries={handleSelectSeries}
              />
            </section>
          )}

          {/* 
            =============================================================================
            MÓDULO 3: CATÁLOGO & DESENHO TÉCNICO CAD 2D (UNIFICADOS)
            A tabela do catálogo fica no topo para escolher o modelo/formato,
            e o desenho técnico paramétrico 2D com a geometria e furação real fica na parte de baixo.
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'catalogo_cad' || activeTab === 'desenho' || activeTab === 'catalogo') && (
            <section className="space-y-4">
              {activeTab === 'todos' && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0"></span>
                    <h3 className="text-sm sm:text-base font-bold text-white font-mono uppercase tracking-wide truncate">
                      3. Catálogo de Modelos & Desenho Técnico CAD 2D — HIWIN Série {selectedNut.Series || activeSeries}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    Escolha o modelo no catálogo acima para atualizar o desenho 2D e furação real abaixo
                  </span>
                </div>
              )}

              {/* PARTE SUPERIOR: TABELA DO CATÁLOGO DE MODELOS */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    Catálogo de Modelos — HIWIN Série {activeSeries}
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/70 px-2.5 py-0.5 rounded border border-cyan-800/40">
                    💡 Clique em qualquer linha para atualizar o desenho abaixo
                  </span>
                </div>
                <CatalogTable
                  catalog={catalog}
                  selectedNut={selectedNut}
                  onSelectNut={handleSelectNut}
                  compareList={compareList}
                  onToggleCompare={handleToggleCompare}
                  activeSeries={activeSeries}
                  onSelectSeries={handleSelectSeries}
                />
              </div>

              {/* PARTE INFERIOR: DESENHO TÉCNICO CAD 2D E FURAÇÃO REAL */}
              <div className="space-y-3 pt-3 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 p-3 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2 truncate">
                        <span>Desenho CAD 2D & Geometria Real:</span>
                        <span className="text-cyan-300 font-black">{selectedNut.Series || activeSeries} {selectedNut.Modelo}</span>
                      </h4>
                      <p className="text-xs text-slate-400 font-mono truncate">
                        {currentFlangeSpecs.shapeLabel} • {currentFlangeSpecs.numHoles > 0 ? `${currentFlangeSpecs.numHoles}× Furos Allen ${currentFlangeSpecs.boltSize} (BCD Ø${selectedNut.BCD_E}mm)` : 'Cilíndrica sem flange (Alojamento Liso)'} • {currentFlangeSpecs.recircLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-semibold">
                      {currentFlangeSpecs.shapeCode}
                    </span>
                  </div>
                </div>

                {/* Prancha do Desenho Técnico CAD 2D + Foto 3D */}
                <div className="h-[580px] sm:h-[640px] w-full min-w-0">
                  <TechnicalDrawing2D nut={selectedNut} />
                </div>
              </div>
            </section>
          )}

          {/* 
            =============================================================================
            MÓDULO 4: ESPECIFICAÇÕES MECÂNICAS & GD&T
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'especificacoes') && (
            <section className="space-y-3">
              {activeTab === 'todos' && (
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 shrink-0"></span>
                  <h3 className="text-sm sm:text-base font-bold text-white font-mono uppercase tracking-wide">
                    4. Especificações Mecânicas & GD&T — HIWIN {selectedNut.Series || activeSeries} {selectedNut.Modelo}
                  </h3>
                </div>
              )}

              <NutDetailCard 
                nut={selectedNut} 
                onOpenCadExport={() => setIsExportModalOpen(true)}
                onOpenCrossReferenceModal={() => setIsCrossReferenceModalOpen(true)}
              />
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-xs space-y-2">
                <div className="flex items-center justify-between text-slate-200 font-semibold font-mono">
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    Tabelas Paramétricas & Automatização CAD
                  </span>
                  <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/40">
                    Série {selectedNut.Series || activeSeries}
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {selectedNut.Series === 'RSI' || selectedNut.Modelo.startsWith('RSI') || selectedNut.Modelo.startsWith('R') ? (
                    <>As cotas nominais cilíndricas <code className="text-cyan-300 font-mono">D={selectedNut.D}mm, L={selectedNut.L}mm, dr={selectedNut.RD}mm</code> (sem flange, norma DIN 69051 Forma R) são extraídas com precisão técnica dos catálogos HIWIN para automatizar a modelagem e geração de arquivos CAD 2D/3D.</>
                  ) : (
                    <>As cotas nominais <code className="text-cyan-300 font-mono">D={selectedNut.D}mm, L={selectedNut.L}mm, F={selectedNut.F}mm, T={selectedNut.T}mm, BCD_E={selectedNut.BCD_E}mm</code> são extraídas com precisão técnica dos catálogos HIWIN para automatizar a modelagem paramétrica 3D e pranchas 2D em ambiente CAD.</>
                  )}
                </p>
              </div>
            </section>
          )}

          {/* 
            =============================================================================
            MÓDULO 5: CALCULADORA DE ENGENHARIA DE FUSOS (Capítulo 4 HIWIN Formulas)
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'calculadora') && (
            <section className="space-y-3">
              {activeTab === 'todos' && (
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
                  <h3 className="text-sm sm:text-base font-bold text-white font-mono uppercase tracking-wide">
                    5. Dimensionamento & Verificação de Engenharia (Cálculo de Vida & Velocidade Crítica)
                  </h3>
                </div>
              )}
              <EngineeringCalculator nut={selectedNut} />
            </section>
          )}

          {/* 
            =============================================================================
            MÓDULO 6: COMPARADOR TÉCNICO DE CASTANHAS & DIFERENCIAIS
            ============================================================================= 
          */}
          {(activeTab === 'todos' || activeTab === 'comparador') && (
            <section className="space-y-3">
              {activeTab === 'todos' && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <h3 className="text-sm sm:text-base font-bold text-white font-mono flex items-center gap-2 uppercase tracking-wide">
                      <GitCompare className="w-4 h-4 text-emerald-400" />
                      6. Comparador Técnico de Castanhas & Diferenciais
                    </h3>
                  </div>
                  <span className="text-xs text-emerald-400 font-mono bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                    Compare capacidade de carga, rigidez e geometria lado a lado
                  </span>
                </div>
              )}

              <NutComparator
                selectedNut={selectedNut}
                onSelectNut={handleSelectNut}
                allCatalogsBySeries={allCatalogsBySeries}
                onNavigateToTab={tab => setActiveTab(tab as any)}
                onOpenCadExport={() => setIsExportModalOpen(true)}
              />
            </section>
          )}
        </>
      ) : activeProductId === 'home' ? (
        <HomePage
          onSelectProduct={id => {
            setActiveProductId(id);
            setProductSubTab('visao_geral');
          }}
        />
      ) : activeProductId === 'concorrencia-intercambiabilidade' ? (
        <CrossReferenceView
          onSelectNutForCad={() => {
            setActiveProductId('fusos-esferas');
          }}
          onSelectHiwinModel={handleSelectCrossReferenceModel}
          selectedNut={selectedNut}
        />
      ) : currentProductDef ? (
        <ProductCatalogView
          product={currentProductDef}
          activeSubTab={productSubTab}
          onSelectSubTab={setProductSubTab}
        />
      ) : null}
    </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950 py-3.5 px-4 text-center text-xs text-slate-500 font-mono flex flex-wrap items-center justify-between gap-2">
        <span>HIWIN Ballscrew Engineering Database & CAD Parameterization Engine • Baseada no Catálogo Oficial MC BS-001/2014</span>
        <span className="text-cyan-400 font-semibold">FSV • FSW • FSI • FDI • FDV • RSI • PFD</span>
      </footer>

      {/* SolidWorks & CAD Export Modal */}
      <SolidWorksExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        catalog={catalog}
        selectedNut={selectedNut}
      />

      {/* Cross-Reference (De / Para Concorrentes) Modal */}
      <CrossReferenceModal
        isOpen={isCrossReferenceModalOpen}
        onClose={() => setIsCrossReferenceModalOpen(false)}
        onSelectHiwinModel={handleSelectCrossReferenceModel}
        currentNut={selectedNut}
      />
    </div>
  );
}
