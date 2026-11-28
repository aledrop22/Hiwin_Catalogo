import React, { useState, useMemo } from 'react';
import { BallScrewNut } from '../types';
import { HIWIN_SERIES_CATALOG } from '../data/allHiwinSeries';
import { HIWIN_PRODUCT_HIERARCHY, HiwinProductDef } from '../data/hiwinProductHierarchy';
import { 
  Layers, 
  Disc, 
  Calculator, 
  FileSpreadsheet, 
  Compass, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  X, 
  Check,
  LayoutGrid,
  BookOpen,
  GitCompare,
  SlidersHorizontal,
  ChevronDown,
  RotateCw,
  Boxes,
  Maximize2,
  Zap,
  Cpu,
  Activity,
  Minimize2,
  Cog,
  Bot,
  Workflow,
  Move3d,
  CheckCircle2,
  Home
} from 'lucide-react';

export type ActiveTab = 'todos' | 'atendimento' | 'nomenclatura' | 'catalogo_cad' | 'especificacoes' | 'calculadora' | 'comparador' | 'desenho' | 'catalogo';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  // Product Navigation
  activeProductId: string;
  onSelectProduct: (productId: string) => void;
  // Ball Screw specific Navigation
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  activeSeries: string;
  onSelectSeries: (series: string) => void;
  catalog: BallScrewNut[];
  allCatalogsBySeries: Record<string, BallScrewNut[]>;
  selectedNut: BallScrewNut;
  onSelectNut: (nut: BallScrewNut) => void;
  onOpenCadExport: () => void;
}

// Icon helper for product categories
const PRODUCT_ICON_MAP: Record<string, React.FC<any>> = {
  'guias-lineares': Compass,
  'fusos-esferas': RotateCw,
  'mancais-fusos': Boxes,
  'rolamentos-fusos': Disc,
  'rolamentos-rolos-cruzados': Maximize2,
  'servo-motores': Zap,
  'servo-drives': Cpu,
  'motores-lineares': Activity,
  'atuadores-lineares': Minimize2,
  'torque-motor': RotateCw,
  'redutores-harmonicos': Cog,
  'mesas-rotativas': RotateCw,
  'robos-articulados': Bot,
  'robos-scara': Workflow,
  'robos-cartesianos': Move3d,
  'concorrencia-intercambiabilidade': GitCompare
};

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  activeProductId,
  onSelectProduct,
  activeTab,
  onSelectTab,
  activeSeries,
  onSelectSeries,
  catalog,
  allCatalogsBySeries,
  selectedNut,
  onSelectNut,
  onOpenCadExport
}) => {
  // Collapsible category states
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    movimentacao_linear: true,
    acionamento_controle: false,
    robotica_industrial: false,
    estudo_concorrencia: true
  });

  const toggleCategory = (catId: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const handleSelectProductAndCloseMobile = (productId: string) => {
    onSelectProduct(productId);
    onCloseMobile();
  };

  const isBallScrewActive = activeProductId === 'fusos-esferas';

  // Content for the expanded sidebar
  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-200 select-none">
      {/* Sidebar Header */}
      <div className="p-3 border-b border-slate-800 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs font-bold text-white tracking-wider truncate font-mono uppercase">
              Catálogo HIWIN
            </h2>
            <p className="text-[10px] text-slate-400 font-mono truncate">
              Navegação por Produto
            </p>
          </div>
        </div>

        {/* Collapse Desktop & Close Mobile */}
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title={isCollapsed ? 'Expandir Menu' : 'Recuar Menu'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar">
        {/* Botão de Retorno ao Portal Inicial / Home */}
        <button
          onClick={() => handleSelectProductAndCloseMobile('home')}
          className={`w-full text-left px-3 py-2.5 rounded-2xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-between border ${
            activeProductId === 'home'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-950/50 border-cyan-400'
              : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/80 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Home className={`w-4 h-4 shrink-0 ${activeProductId === 'home' ? 'text-white' : 'text-cyan-400'}`} />
            <span className="truncate uppercase tracking-wider text-[11px]">Portal Inicial / Home</span>
          </div>
          <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
            activeProductId === 'home' ? 'bg-white/20 text-white font-bold' : 'bg-slate-800 text-slate-400 border border-slate-700'
          }`}>
            Geral
          </span>
        </button>

        {/* ========================================================================= */}
        {/* SEÇÃO PRINCIPAL: CATEGORIZAÇÃO OFICIAL HIWIN CONFORME SOLICITADO          */}
        {/* ========================================================================= */}
        <div className="space-y-3">
          {HIWIN_PRODUCT_HIERARCHY.map(group => {
            const isGroupOpen = openCategories[group.id] ?? true;
            return (
              <div key={group.id} className="rounded-2xl border border-slate-800/80 bg-slate-950/40 overflow-hidden">
                {/* Category Group Header */}
                <button
                  onClick={() => toggleCategory(group.id)}
                  className="w-full px-3 py-2.5 bg-slate-950/80 hover:bg-slate-900/90 flex items-center justify-between text-left transition-colors cursor-pointer border-b border-slate-800/60"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-1.5 h-3.5 rounded-full ${
                      group.id === 'movimentacao_linear' ? 'bg-blue-500' :
                      group.id === 'acionamento_controle' ? 'bg-amber-500' :
                      group.id === 'robotica_industrial' ? 'bg-purple-500' : 'bg-indigo-500'
                    }`}></span>
                    <span className="text-[11px] font-bold font-mono text-slate-200 uppercase tracking-wider truncate">
                      {group.title}
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isGroupOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Products in this category */}
                {isGroupOpen && (
                  <div className="p-1.5 space-y-1">
                    {group.products.map(prod => {
                      const isProductActive = activeProductId === prod.id;
                      const IconComponent = PRODUCT_ICON_MAP[prod.id] || Compass;

                      return (
                        <button
                          key={prod.id}
                          onClick={() => handleSelectProductAndCloseMobile(prod.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            isProductActive
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold shadow-md shadow-blue-900/40 ring-1 ring-cyan-400/50'
                              : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <IconComponent className={`w-3.5 h-3.5 shrink-0 ${isProductActive ? 'text-white' : 'text-cyan-400'}`} />
                            <span className="truncate text-[11px] font-medium">{prod.name}</span>
                          </div>
                          {prod.id === 'fusos-esferas' && (
                            <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded shrink-0 ${
                              isProductActive ? 'bg-white/20 text-white font-bold' : 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                            }`}>
                              Ativo
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* PRODUTO ATIVO / STATUS MINIMALISTA                                       */}
        {/* ========================================================================= */}
        {activeProductId !== 'home' && (
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
                  Produto em Exibição
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <p className="text-slate-200 font-bold font-sans">
                {HIWIN_PRODUCT_HIERARCHY.flatMap(g => g.products).find(p => p.id === activeProductId)?.name || (isBallScrewActive ? 'Fusos de Esferas' : '')}
              </p>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                Filtros e especificações de engenharia integrados diretamente na página.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/70">
        <button
          onClick={onOpenCadExport}
          className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-700"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" />
          Exportar SolidWorks / CAD
        </button>
      </div>
    </div>
  );

  // Collapsed icon-only bar for Desktop
  const collapsedContent = (
    <div className="hidden lg:flex flex-col h-full w-16 bg-slate-900 border-r border-slate-800 items-center py-4 space-y-3 select-none">
      <button
        onClick={onToggleCollapse}
        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
        title="Expandir Menu Lateral"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="w-8 h-[1px] bg-slate-800" />

      {/* Portal Home Button */}
      <button
        onClick={() => onSelectProduct('home')}
        className={`p-2.5 rounded-xl transition-all cursor-pointer ${
          activeProductId === 'home'
            ? 'bg-cyan-600 text-white shadow-md shadow-cyan-900/40'
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
        }`}
        title="Portal Inicial / Home"
      >
        <Home className="w-4 h-4" />
      </button>

      <div className="w-8 h-[1px] bg-slate-800/60" />

      {/* Main product categories icons */}
      <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar flex-1 items-center px-1">
        {HIWIN_PRODUCT_HIERARCHY.flatMap(g => g.products).slice(0, 7).map(prod => {
          const Icon = PRODUCT_ICON_MAP[prod.id] || Compass;
          const isActive = activeProductId === prod.id;
          return (
            <button
              key={prod.id}
              onClick={() => onSelectProduct(prod.id)}
              className={`p-2.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-900/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              title={prod.name}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      <div className="w-8 h-[1px] bg-slate-800 mt-auto" />

      {/* Active Indicator */}
      <div className="text-[9px] font-mono font-bold text-cyan-400 bg-cyan-950 px-1 py-0.5 rounded border border-cyan-800/40 truncate max-w-[50px] text-center">
        {isBallScrewActive ? activeSeries : 'HIWIN'}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 border-r border-slate-800 ${
          isCollapsed ? 'w-16' : 'w-64 xl:w-72'
        }`}
      >
        {isCollapsed ? collapsedContent : sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-4/5 max-w-xs h-full z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
