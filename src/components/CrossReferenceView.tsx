import React, { useState, useMemo } from 'react';
import { 
  CROSS_REFERENCE_DATABASE, 
  COMPETITOR_BRANDS_INFO,
  findCrossReferenceMatch,
  getCrossReferenceByBrand,
  decodeCompetitorCode,
  DecodedCompetitorCode
} from '../data/crossReferenceData';
import { CrossReferenceItem, BallScrewNut } from '../types';
import { 
  askGeminiTechnicalAdvisor, 
  AiTechnicalConsultantResponse 
} from '../services/aiAdvisorService';
import { 
  Search, 
  ShieldCheck, 
  GitCompare, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Copy, 
  Check, 
  Printer, 
  Layers, 
  ArrowRight, 
  Info, 
  FileText, 
  SlidersHorizontal, 
  Maximize2, 
  Boxes, 
  Compass, 
  RotateCw, 
  BookOpen, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Zap,
  Globe,
  Award,
  Clock,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export type CompetitorTabKey = 
  | 'visao_geral'
  | 'thk'
  | 'nsk'
  | 'rexroth'
  | 'tbi_pmi'
  | 'sks_outros'
  | 'comparador_multimarca'
  | 'decodificador'
  | 'consultor_ia';

interface CrossReferenceViewProps {
  onSelectNutForCad?: (nutModelCode?: string) => void;
  onSelectHiwinModel?: (series: string, model: string) => void;
  selectedNut?: BallScrewNut;
}

export const CrossReferenceView: React.FC<CrossReferenceViewProps> = ({
  onSelectNutForCad,
  onSelectHiwinModel,
  selectedNut
}) => {
  const [activeTab, setActiveTab] = useState<CompetitorTabKey>('visao_geral');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');
  const [selectedInterchangeability, setSelectedInterchangeability] = useState<string>('TODAS');
  const [selectedItem, setSelectedItem] = useState<CrossReferenceItem>(CROSS_REFERENCE_DATABASE[0]);

  // Multibrand comparator selection state
  const [multibrandCategory, setMultibrandCategory] = useState<'fuso' | 'guia'>('fuso');
  const [selectedSizePreset, setSelectedSizePreset] = useState<string>('25-05');

  // Intelligent Code Decoder state
  const [decoderInput, setDecoderInput] = useState<string>('SFU 2505-4');
  const [decodedResult, setDecodedResult] = useState<DecodedCompetitorCode | null>(() => decodeCompetitorCode('SFU 2505-4'));

  // AI Consultant query state
  const [consultantInput, setConsultantInput] = useState<string>('');
  const [isLoadingAdvisor, setIsLoadingAdvisor] = useState<boolean>(false);
  const [advisorResponse, setAdvisorResponse] = useState<AiTechnicalConsultantResponse | null>(null);

  // Copy feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenHiwinNutInCad = (item: CrossReferenceItem) => {
    if (onSelectHiwinModel) {
      onSelectHiwinModel(item.hiwinSeries, item.hiwinModel);
    } else if (onSelectNutForCad) {
      onSelectNutForCad(item.hiwinModel);
    }
  };

  // Filtered dataset for Visão Geral
  const filteredItems = useMemo(() => {
    return CROSS_REFERENCE_DATABASE.filter(item => {
      const matchesSearch = 
        !searchQuery || 
        item.competitorCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hiwinModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hiwinSeries.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.competitorDescription.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = selectedCategory === 'TODAS' || item.productCategory === selectedCategory;
      const matchesInter = selectedInterchangeability === 'TODAS' || item.interchangeability === selectedInterchangeability;

      return matchesSearch && matchesCat && matchesInter;
    });
  }, [searchQuery, selectedCategory, selectedInterchangeability]);

  // Items for dedicated brand tabs
  const getBrandItems = (brandKey: 'thk' | 'nsk' | 'rexroth' | 'tbi_pmi' | 'sks_outros') => {
    let list: CrossReferenceItem[] = [];
    if (brandKey === 'thk') list = CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'THK');
    if (brandKey === 'nsk') list = CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'NSK');
    if (brandKey === 'rexroth') list = CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'Bosch Rexroth');
    if (brandKey === 'tbi_pmi') list = CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'TBI Motion' || i.brand === 'PMI');
    if (brandKey === 'sks_outros') list = CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'SKS' || i.brand === 'Thomson' || i.brand === 'Kuroda');

    if (selectedCategory !== 'TODAS') {
      list = list.filter(i => i.productCategory === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(i => i.competitorCode.toLowerCase().includes(q) || i.hiwinModel.toLowerCase().includes(q) || i.competitorDescription.toLowerCase().includes(q));
    }
    return list;
  };

  // Preset sizes for Multibrand Comparison
  const MULTIBRAND_PRESETS = [
    { id: '16-05', label: 'Fuso Ø16 Passo 5mm (Compacto)', cat: 'fuso', dia: 16, lead: 5 },
    { id: '20-05', label: 'Fuso Ø20 Passo 5mm (Intermediário)', cat: 'fuso', dia: 20, lead: 5 },
    { id: '25-05', label: 'Fuso Ø25 Passo 5mm (Padrão Industrial)', cat: 'fuso', dia: 25, lead: 5 },
    { id: '25-10', label: 'Fuso Ø25 Passo 10mm (Alto Avanço)', cat: 'fuso', dia: 25, lead: 10 },
    { id: '32-10', label: 'Fuso Ø32 Passo 10mm (Pesado CNC)', cat: 'fuso', dia: 32, lead: 10 },
    { id: '40-10', label: 'Fuso Ø40 Passo 10mm (Extra Pesado)', cat: 'fuso', dia: 40, lead: 10 },
    { id: 'guia-25', label: 'Guia Linear Tamanho 25 (Flangeada HGW/HSR)', cat: 'guia', dia: 25, lead: 0 },
    { id: 'mancal-bk12', label: 'Mancal Fixo BK12 (Ponta Fuso Ø16)', cat: 'mancal', dia: 12, lead: 0 },
    { id: 'mancal-bk20', label: 'Mancal Fixo BK20 (Ponta Fuso Ø25)', cat: 'mancal', dia: 20, lead: 0 }
  ];

  // Multibrand items matching preset
  const multibrandItems = useMemo(() => {
    const preset = MULTIBRAND_PRESETS.find(p => p.id === selectedSizePreset);
    if (!preset) return [];
    return CROSS_REFERENCE_DATABASE.filter(item => {
      if (preset.cat === 'fuso') {
        return item.productCategory === 'fuso_esferas' && item.diameter === preset.dia && item.lead === preset.lead;
      }
      if (preset.cat === 'guia') {
        return item.productCategory === 'guia_linear' && item.diameter === preset.dia;
      }
      if (preset.cat === 'mancal') {
        return item.productCategory === 'mancal_suporte' && item.diameter === preset.dia;
      }
      return false;
    });
  }, [selectedSizePreset]);

  // Handle Decoder
  const handleRunDecoder = (inputStr: string) => {
    setDecoderInput(inputStr);
    const result = decodeCompetitorCode(inputStr);
    setDecodedResult(result);
  };

  // Handle AI query execution
  const handleExecuteConsultant = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsLoadingAdvisor(true);
    try {
      const res = await askGeminiTechnicalAdvisor(queryText, selectedNut);
      setAdvisorResponse(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingAdvisor(false);
    }
  };

  const handlePrintTechnicalReport = () => {
    window.print();
  };

  // Navigation tab definitions
  const TAB_BUTTONS: { id: CompetitorTabKey; label: string; icon: React.FC<any>; badge?: string; color?: string }[] = [
    { id: 'visao_geral', label: 'Visão Geral & De/Para', icon: Layers, badge: `${CROSS_REFERENCE_DATABASE.length}` },
    { id: 'thk', label: '🇯🇵 THK (Japão)', icon: Globe, color: 'text-amber-400' },
    { id: 'nsk', label: '🇯🇵 NSK (Japão)', icon: Globe, color: 'text-cyan-400' },
    { id: 'rexroth', label: '🇩🇪 Bosch Rexroth', icon: Award, color: 'text-blue-400' },
    { id: 'tbi_pmi', label: '🇹🇼 TBI / PMI (Taiwan)', icon: RotateCw, color: 'text-emerald-400' },
    { id: 'sks_outros', label: '🌐 SKS / Thomson / Outros', icon: Boxes },
    { id: 'comparador_multimarca', label: '⚖️ Comparador Multimarcas (3 em 1)', icon: GitCompare, badge: 'Destaque' },
    { id: 'decodificador', label: '🔍 Decodificador Inteligente', icon: Search },
    { id: 'consultor_ia', label: '🤖 Consultor Técnico IA', icon: Sparkles, color: 'text-amber-300' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn text-slate-100">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <GitCompare className="w-3.5 h-3.5" />
                Estudo de Concorrência & Intercambiabilidade
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
                {CROSS_REFERENCE_DATABASE.length} Modelos Mapeados
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-mono hidden sm:inline">
                Padrão DIN 69051 & DIN 645-1
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Catálogo de Equivalências & Comparador com Produtos Concorrentes
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Consulte e compare os produtos originais HIWIN diretamente com os principais fabricantes mundiais 
              (THK, NSK, Bosch Rexroth, TBI Motion, PMI, SKS e Thomson). Validação dimensional exata, laudos técnicos e comparativo de vida útil.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handlePrintTechnicalReport}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono font-bold transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              Imprimir Laudo Técnico
            </button>
          </div>
        </div>

        {/* Competitor Subtabs Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-slate-800/80">
          {TAB_BUTTONS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery('');
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-900/50 border border-indigo-400 scale-[1.02]'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${tab.color || ''}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-sans ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-indigo-300 border border-slate-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ABA 1: VISÃO GERAL & TABELA DE/PARA GLOBAL                                */}
      {/* ========================================================================= */}
      {activeTab === 'visao_geral' && (
        <div className="space-y-6">
          {/* Controls & Filter Bar */}
          <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Buscar código (ex: SFU 2505, HSR 25, FEM-E-S, BK12)..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="TODAS">Todos os Produtos</option>
                  <option value="fuso_esferas">Fusos de Esferas & Castanhas</option>
                  <option value="guia_linear">Guias Lineares & Blocos</option>
                  <option value="mancal_suporte">Mancais de Suporte (BK/BF/FK)</option>
                </select>
              </div>

              {/* Interchangeability Filter */}
              <div>
                <select
                  value={selectedInterchangeability}
                  onChange={e => setSelectedInterchangeability(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="TODAS">Todas as Intercambiabilidades</option>
                  <option value="DROP_IN">🟢 Drop-in 100% Exata (Sem retrabalho)</option>
                  <option value="FUNCTIONAL">🟡 Funcional (Verificar dimensões)</option>
                </select>
              </div>

              {/* Quick Jump to Brand Tab */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono text-slate-400">
                <span className="shrink-0 text-slate-500">Filtrar:</span>
                <button onClick={() => setActiveTab('thk')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-amber-300">THK</button>
                <button onClick={() => setActiveTab('nsk')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-cyan-300">NSK</button>
                <button onClick={() => setActiveTab('rexroth')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-blue-300">Rexroth</button>
                <button onClick={() => setActiveTab('tbi_pmi')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-emerald-300">TBI/PMI</button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/60">
              <div className="flex items-center gap-4">
                <span>Encontrados: <strong className="text-indigo-400">{filteredItems.length}</strong> modelos mapeados</span>
                <span className="hidden sm:inline text-slate-600">|</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Drop-in 100% Exato</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400"></span> Funcional com Atenção</span>
              </div>
              <span className="text-[11px] text-slate-500">Selecione uma linha para inspecionar as cotas</span>
            </div>
          </div>

          {/* Master-Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: List */}
            <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Modelos Concorrentes Cadastrados
                </span>
                <span className="text-[11px] font-mono text-indigo-400 font-bold">
                  {filteredItems.length} registros
                </span>
              </div>

              <div className="divide-y divide-slate-800/60 max-h-[640px] overflow-y-auto custom-scrollbar">
                {filteredItems.map(item => {
                  const isSelected = selectedItem.id === item.id;
                  const isDropIn = item.interchangeability === 'DROP_IN';

                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className={`w-full text-left p-3.5 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected 
                          ? 'bg-indigo-950/70 border-l-4 border-indigo-500' 
                          : 'hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                            {item.brand}
                          </span>
                          <span className="text-xs font-bold font-mono text-white truncate">
                            {item.competitorCode}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.competitorDescription}
                        </p>
                        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 pt-0.5">
                          <span>Ø{item.diameter}mm</span>
                          {item.lead > 0 && <span>Passo {item.lead}mm</span>}
                          <span className="text-slate-500">•</span>
                          <span className="text-cyan-400 font-bold">HIWIN: {item.hiwinModel}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                          isDropIn 
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40' 
                            : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                        }`}>
                          {isDropIn ? 'Drop-in 100%' : 'Funcional'}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">
                          +{item.dynamicLoadGainPct}% Carga C
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Detailed Card */}
            <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-5 shadow-2xl sticky top-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
                      Laudo Técnico de Intercambiabilidade
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      selectedItem.interchangeability === 'DROP_IN'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      {selectedItem.interchangeability === 'DROP_IN' ? '100% Drop-in Exato' : 'Substituição Funcional'}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white flex items-center flex-wrap gap-1.5">
                    <span className="text-amber-400">{selectedItem.brand} {selectedItem.competitorCode}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                    <span className="text-cyan-400">{selectedItem.hiwinModel}</span>
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenHiwinNutInCad(selectedItem)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold transition-all shadow-md cursor-pointer"
                    title="Abrir este modelo no CAD 2D interativo da HIWIN"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Ver no CAD HIWIN</span>
                  </button>

                  <button
                    onClick={() => handleCopyText(selectedItem.engineeringReport, `report-${selectedItem.id}`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 text-xs font-mono transition-colors cursor-pointer"
                  >
                    {copiedId === `report-${selectedItem.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar Parecer
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Dimensional Comparison Table */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                  Conferência Dimensional Lado a Lado (mm)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-mono border-collapse">
                    <thead>
                      <tr className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                        <th className="py-2 px-2.5 text-left">Cota / Parâmetro</th>
                        <th className="py-2 px-2.5 text-center text-amber-300 bg-amber-950/20">{selectedItem.brand} (Concorrente)</th>
                        <th className="py-2 px-2.5 text-center text-cyan-300 bg-cyan-950/20">HIWIN (Equivalente)</th>
                        <th className="py-2 px-2.5 text-center">Status Mecânico</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      <tr>
                        <td className="py-2 px-2.5 text-slate-300">Diâmetro Nominal / Passo</td>
                        <td className="py-2 px-2.5 text-center font-bold text-white">Ø{selectedItem.diameter} x {selectedItem.lead || '-'} mm</td>
                        <td className="py-2 px-2.5 text-center font-bold text-cyan-400">Ø{selectedItem.diameter} x {selectedItem.lead || '-'} mm</td>
                        <td className="py-2 px-2.5 text-center text-emerald-400">✓ Idêntico</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 text-slate-300">Diâmetro do Corpo / Altura H (D)</td>
                        <td className="py-2 px-2.5 text-center text-slate-200">Ø{selectedItem.dimensions.competitorD} mm</td>
                        <td className="py-2 px-2.5 text-center font-bold text-cyan-400">Ø{selectedItem.dimensions.hiwinD} mm</td>
                        <td className="py-2 px-2.5 text-center text-emerald-400">
                          {selectedItem.dimensions.competitorD === selectedItem.dimensions.hiwinD ? '✓ 100% Coincidente' : '⚠ Variação de ajuste'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 text-slate-300">Comprimento Total (L)</td>
                        <td className="py-2 px-2.5 text-center text-slate-200">{selectedItem.dimensions.competitorL} mm</td>
                        <td className="py-2 px-2.5 text-center font-bold text-cyan-400">{selectedItem.dimensions.hiwinL} mm</td>
                        <td className="py-2 px-2.5 text-center text-emerald-400">
                          {Math.abs(selectedItem.dimensions.competitorL - selectedItem.dimensions.hiwinL) <= 3 ? '✓ Compatível' : '⚠ Verificar curso'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 text-slate-300">Diâmetro da Flange / Largura (F)</td>
                        <td className="py-2 px-2.5 text-center text-slate-200">Ø{selectedItem.dimensions.competitorF} mm</td>
                        <td className="py-2 px-2.5 text-center font-bold text-cyan-400">Ø{selectedItem.dimensions.hiwinF} mm</td>
                        <td className="py-2 px-2.5 text-center text-emerald-400">✓ Encaixe DIN</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 text-slate-300">Círculo de Furação (BCD)</td>
                        <td className="py-2 px-2.5 text-center text-slate-200">Ø{selectedItem.dimensions.competitorBCD} mm</td>
                        <td className="py-2 px-2.5 text-center font-bold text-cyan-400">Ø{selectedItem.dimensions.hiwinBCD} mm</td>
                        <td className="py-2 px-2.5 text-center text-emerald-400">
                          {selectedItem.dimensions.competitorBCD === selectedItem.dimensions.hiwinBCD ? '✓ Furação Idêntica' : '⚠ Furação Adaptável'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Load Ratings Comparison */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-950/80 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[11px] text-slate-400 block font-mono">Carga Dinâmica Básica (C)</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-bold text-cyan-400 font-mono">{selectedItem.loads.hiwinDynC_kN} kN</span>
                    <span className="text-xs text-slate-500 line-through font-mono">{selectedItem.loads.competitorDynC_kN} kN</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold block mt-0.5">
                    +{selectedItem.dynamicLoadGainPct}% Capacidade Dinâmica HIWIN
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 block font-mono">Carga Estática Básica (C0)</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-bold text-cyan-400 font-mono">{selectedItem.loads.hiwinStatC0_kN} kN</span>
                    <span className="text-xs text-slate-500 font-mono">{selectedItem.loads.competitorStatC0_kN} kN</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                    Rigidez K: {selectedItem.loads.hiwinRigidity_N_um || 320} N/µm
                  </span>
                </div>
              </div>

              {/* Engineering Validation Checks */}
              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Validação de Alojamento e Flange:</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {selectedItem.technicalValidation.housingCheck}
                  </p>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Recirculação & Classe de Precisão:</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {selectedItem.technicalValidation.recirculationType} ({selectedItem.technicalValidation.precisionGradeEquiv})
                  </p>
                </div>
              </div>

              {/* Engineering Report Summary */}
              <div className="p-3.5 bg-indigo-950/30 rounded-xl border border-indigo-500/30 text-xs font-mono space-y-2">
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block">
                  Parecer Técnico para Laudo de Manutenção:
                </span>
                <p className="text-slate-200 text-[11px] leading-relaxed">
                  "{selectedItem.engineeringReport}"
                </p>
              </div>

              {/* Recommended Accessories */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5 text-xs font-mono">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Acessórios HIWIN Recomendados para Substituição:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1">
                  {selectedItem.recommendedAccessories.fixedSupport && (
                    <div>• <strong>Mancal Fixo:</strong> {selectedItem.recommendedAccessories.fixedSupport}</div>
                  )}
                  {selectedItem.recommendedAccessories.supportedSupport && (
                    <div>• <strong>Mancal Apoiado:</strong> {selectedItem.recommendedAccessories.supportedSupport}</div>
                  )}
                  {selectedItem.recommendedAccessories.lockNut && (
                    <div>• <strong>Porca de Precisão:</strong> {selectedItem.recommendedAccessories.lockNut}</div>
                  )}
                  {selectedItem.recommendedAccessories.grease && (
                    <div>• <strong>Lubrificante:</strong> {selectedItem.recommendedAccessories.grease}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABAS DEDICADAS POR MARCA (THK, NSK, REXROTH, TBI/PMI, SKS/OUTROS)         */}
      {/* ========================================================================= */}
      {(['thk', 'nsk', 'rexroth', 'tbi_pmi', 'sks_outros'] as const).includes(activeTab as any) && (
        <div className="space-y-6">
          {(() => {
            const brandKey = activeTab as 'thk' | 'nsk' | 'rexroth' | 'tbi_pmi' | 'sks_outros';
            const brandInfoKey = 
              brandKey === 'thk' ? 'THK' :
              brandKey === 'nsk' ? 'NSK' :
              brandKey === 'rexroth' ? 'Bosch Rexroth' :
              brandKey === 'tbi_pmi' ? 'TBI Motion' : 'SKS';

            const brandInfo = COMPETITOR_BRANDS_INFO[brandInfoKey];
            const items = getBrandItems(brandKey);

            return (
              <>
                {/* Brand Showcase Banner */}
                <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{brandInfo.flag}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-bold text-white">{brandInfo.name}</h2>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-500/40">
                            {brandInfo.country}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">Norma Técnica Base: {brandInfo.norm}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">Total Mapeado:</span>
                      <span className="px-2.5 py-1 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold">
                        {items.length} modelos cadastrados
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-mono leading-relaxed">
                    {brandInfo.description}
                  </p>

                  {/* Why choose HIWIN over this competitor */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-indigo-500/30 space-y-2">
                    <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Por que migrar para HIWIN frente a {brandInfo.name}?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-slate-300 pt-1">
                      {brandInfo.hiwinAdvantages.map((adv, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Filter and Models Grid for this Brand */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder={`Filtrar modelos de ${brandInfo.name}...`}
                        className="bg-transparent text-xs font-mono text-white placeholder-slate-500 focus:outline-none w-64"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-slate-400">Categoria:</span>
                      <button
                        onClick={() => setSelectedCategory('TODAS')}
                        className={`px-2.5 py-1 rounded-lg ${selectedCategory === 'TODAS' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                      >
                        Todas
                      </button>
                      <button
                        onClick={() => setSelectedCategory('fuso_esferas')}
                        className={`px-2.5 py-1 rounded-lg ${selectedCategory === 'fuso_esferas' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                      >
                        Fusos
                      </button>
                      <button
                        onClick={() => setSelectedCategory('guia_linear')}
                        className={`px-2.5 py-1 rounded-lg ${selectedCategory === 'guia_linear' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                      >
                        Guias Lineares
                      </button>
                    </div>
                  </div>

                  {/* Brand Items Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map(item => {
                      const isDropIn = item.interchangeability === 'DROP_IN';

                      return (
                        <div
                          key={item.id}
                          className="bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-indigo-500/50 p-4 space-y-3.5 transition-all shadow-lg flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-amber-300 border border-slate-700">
                                {item.brand}
                              </span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                                isDropIn ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40' : 'bg-amber-950 text-amber-300 border-amber-500/40'
                              }`}>
                                {isDropIn ? '🟢 Drop-in 100%' : '🟡 Funcional'}
                              </span>
                            </div>

                            <div>
                              <h3 className="text-sm font-bold font-mono text-white">{item.competitorCode}</h3>
                              <p className="text-[11px] text-slate-400 truncate">{item.competitorDescription}</p>
                            </div>

                            {/* HIWIN Replacement Pill */}
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                              <span className="text-[10px] text-slate-400 font-mono block">Substituto Oficial HIWIN:</span>
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold font-mono text-cyan-400">{item.hiwinModel}</span>
                                <span className="text-[10px] font-mono font-bold text-emerald-400">+{item.dynamicLoadGainPct}% Carga C</span>
                              </div>
                            </div>

                            {/* Quick dimensions */}
                            <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono p-2 bg-slate-950/60 rounded-lg text-slate-300">
                              <div>
                                <span className="text-slate-500 block">Diâmetro</span>
                                <span className="font-bold text-white">Ø{item.diameter}mm</span>
                              </div>
                              <div>
                                <span className="text-slate-500 block">Passo</span>
                                <span className="font-bold text-white">{item.lead ? `${item.lead}mm` : '-'}</span>
                              </div>
                              <div>
                                <span className="text-slate-500 block">Flange BCD</span>
                                <span className="font-bold text-white">Ø{item.dimensions.hiwinBCD}mm</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                            <button
                              onClick={() => {
                                setSelectedItem(item);
                                setActiveTab('visao_geral');
                              }}
                              className="text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                            >
                              Ver Laudo Completo →
                            </button>

                            <button
                              onClick={() => handleOpenHiwinNutInCad(item)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600/80 hover:bg-cyan-600 text-white text-[10px] font-mono font-semibold transition-all cursor-pointer shadow"
                            >
                              <Compass className="w-3 h-3" />
                              <span>Ver no CAD</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA: COMPARADOR MULTIMARCAS LADO A LADO (3 EM 1)                          */}
      {/* ========================================================================= */}
      {activeTab === 'comparador_multimarca' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                  <GitCompare className="w-5 h-5 text-indigo-400" />
                  Comparador Multimarcas Lado a Lado (HIWIN vs. Concorrentes)
                </h2>
                <p className="text-xs text-slate-300 font-mono">
                  Compare as cotas mecânicas, capacidades de carga dinâmica e ganhos de vida útil entre HIWIN e múltiplas marcas simultaneamente.
                </p>
              </div>

              {/* Preset Selector */}
              <div className="min-w-[280px]">
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Selecione o tamanho / aplicação padrão:</label>
                <select
                  value={selectedSizePreset}
                  onChange={e => setSelectedSizePreset(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-indigo-500/40 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-indigo-400"
                >
                  {MULTIBRAND_PRESETS.map(preset => (
                    <option key={preset.id} value={preset.id}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Cards Grid: HIWIN vs Competitors for this dimension */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. HIWIN Card (Hero Reference) */}
            {(() => {
              const baseItem = multibrandItems[0] || CROSS_REFERENCE_DATABASE[0];
              return (
                <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/40 rounded-2xl border-2 border-emerald-500/60 p-5 space-y-4 shadow-2xl relative">
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                      Referência Original
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                      HIWIN Original
                    </span>
                    <h3 className="text-xl font-bold font-mono text-white">{baseItem.hiwinModel}</h3>
                    <p className="text-xs text-slate-300 font-mono">Pista Gótica em Arco • Classe C7 / C5</p>
                  </div>

                  <div className="space-y-2.5 pt-2 text-xs font-mono">
                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Carga Dinâmica C:</span>
                      <span className="text-sm font-bold text-cyan-400">{baseItem.loads.hiwinDynC_kN} kN</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Carga Estática C0:</span>
                      <span className="font-bold text-white">{baseItem.loads.hiwinStatC0_kN} kN</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Diâmetro do Corpo D:</span>
                      <span className="font-bold text-white">Ø{baseItem.dimensions.hiwinD} mm</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Comprimento L:</span>
                      <span className="font-bold text-white">{baseItem.dimensions.hiwinL} mm</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Furação Flange BCD:</span>
                      <span className="font-bold text-white">Ø{baseItem.dimensions.hiwinBCD} mm</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenHiwinNutInCad(baseItem)}
                    className="w-full py-2.5 px-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    <Compass className="w-4 h-4" />
                    Abrir no CAD 2D da HIWIN
                  </button>
                </div>
              );
            })()}

            {/* 2 & 3. Competitor Cards for the selected size */}
            {multibrandItems.slice(0, 2).map((item, idx) => (
              <div 
                key={item.id} 
                className="bg-slate-900/90 rounded-2xl border border-amber-500/30 p-5 space-y-4 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono font-bold text-xs border border-amber-500/40">
                      {item.brand} (Concorrente #{idx + 1})
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      HIWIN: +{item.dynamicLoadGainPct}% C
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white font-mono">{item.competitorCode}</h3>
                    <p className="text-xs text-slate-400 font-mono truncate">{item.competitorDescription}</p>
                  </div>

                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Carga Dinâmica C:</span>
                      <span className="font-bold text-amber-300">{item.loads.competitorDynC_kN} kN</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Carga Estática C0:</span>
                      <span className="font-bold text-slate-300">{item.loads.competitorStatC0_kN} kN</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Diâmetro do Corpo D:</span>
                      <span className="font-bold text-slate-300">Ø{item.dimensions.competitorD} mm</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Comprimento L:</span>
                      <span className="font-bold text-slate-300">{item.dimensions.competitorL} mm</span>
                    </div>

                    <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Furação Flange BCD:</span>
                      <span className="font-bold text-slate-300">Ø{item.dimensions.competitorBCD} mm</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300 leading-relaxed">
                    <strong>Intercambiabilidade:</strong> {item.technicalValidation.fitStatus} ({item.technicalValidation.housingCheck})
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedItem(item);
                    setActiveTab('visao_geral');
                  }}
                  className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer"
                >
                  Ver Ficha Técnica Completa
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA: DECODIFICADOR INTELIGENTE DE CÓDIGOS DA CONCORRÊNCIA                  */}
      {/* ========================================================================= */}
      {activeTab === 'decodificador' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <h2 className="text-base font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" />
              Decodificador Inteligente de Códigos da Concorrência
            </h2>
            <p className="text-xs text-slate-300 font-mono leading-relaxed">
              Cole ou digite o código que está gravado na peça da sua máquina (ex: THK, NSK, Rexroth, TBI, SKS). 
              O decodificador analisa a nomenclatura, extrai as medidas nominais e indica o produto original HIWIN correspondente.
            </p>

            {/* Input Bar */}
            <div className="flex flex-col sm:flex-row gap-2 max-w-2xl">
              <input
                type="text"
                value={decoderInput}
                onChange={e => handleRunDecoder(e.target.value)}
                placeholder="Exemplo: SFU 2505-4, HSR 25A, FEM-E-S 32x10, BIF 2005, BK15..."
                className="flex-1 px-4 py-3 bg-slate-950 border border-indigo-500/40 rounded-xl text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
              />
              <button
                onClick={() => handleRunDecoder(decoderInput)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-md cursor-pointer shrink-0"
              >
                Decodificar Código
              </button>
            </div>

            {/* Quick Suggestion Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Exemplos rápidos:</span>
              {['SFU 1605-4', 'SFU 2505-4', 'SFU 3210-4', 'HSR 25A', 'FEM-E-S 32x10', 'BIF 2505-5', 'BSS 2505-4', 'TRH 25 FL', 'BK15'].map(sample => (
                <button
                  key={sample}
                  onClick={() => handleRunDecoder(sample)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Decoded Result Presentation */}
          {decodedResult ? (
            <div className="p-6 bg-slate-900/90 rounded-2xl border border-emerald-500/40 space-y-6 shadow-2xl animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                    Resultado da Decodificação Técnica
                  </span>
                  <h3 className="text-xl font-bold font-mono text-white flex items-center gap-2 mt-0.5">
                    <span>{decodedResult.originalInput}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                    <span className="text-cyan-400">{decodedResult.recommendedHiwinModel}</span>
                  </h3>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                  decodedResult.interchangeabilityStatus === 'DROP_IN'
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-950 text-amber-300 border-amber-500/40'
                }`}>
                  {decodedResult.interchangeabilityStatus === 'DROP_IN' ? '🟢 Substituição Direta Drop-in' : '🟡 Substituição Funcional'}
                </span>
              </div>

              {/* Parametric Breakdown Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Marca Identificada</span>
                  <span className="font-bold text-amber-400 text-sm">{decodedResult.detectedBrand}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Categoria de Produto</span>
                  <span className="font-bold text-white text-sm">{decodedResult.productTypeLabel}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Diâmetro / Tamanho</span>
                  <span className="font-bold text-cyan-400 text-sm">Ø{decodedResult.diameterOrSize} mm</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Passo do Fuso</span>
                  <span className="font-bold text-cyan-400 text-sm">{decodedResult.lead ? `${decodedResult.lead} mm` : 'N/A'}</span>
                </div>
              </div>

              {/* Technical Advice Box */}
              <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
                <span className="text-slate-400 font-bold block">Parecer de Engenharia para Montagem:</span>
                <p className="text-slate-200 leading-relaxed">
                  {decodedResult.interchangeabilityNote}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {decodedResult.matchedDatabaseItem ? (
                  <button
                    onClick={() => {
                      setSelectedItem(decodedResult.matchedDatabaseItem!);
                      setActiveTab('visao_geral');
                    }}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer"
                  >
                    Ver Comparativo Dimensional Detalhado →
                  </button>
                ) : <div />}

                <button
                  onClick={() => {
                    if (decodedResult.matchedDatabaseItem) {
                      handleOpenHiwinNutInCad(decodedResult.matchedDatabaseItem);
                    } else if (onSelectHiwinModel) {
                      onSelectHiwinModel(decodedResult.recommendedHiwinSeries, decodedResult.recommendedHiwinModel);
                    }
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <Compass className="w-4 h-4" />
                  Abrir Modelo no CAD 2D da HIWIN
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-400 font-mono text-xs">
              Digite um código na barra acima para decodificar as características técnicas.
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA: CONSULTOR TÉCNICO IA                                                 */}
      {/* ========================================================================= */}
      {activeTab === 'consultor_ia' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-950 border border-indigo-500/40 flex items-center justify-center text-amber-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Consultor de Engenharia de Aplicação (IA Gemini)</h2>
                <p className="text-xs text-slate-400 font-mono">Tire dúvidas sobre equivalências mecânicas, limites de rotação e folgas axiais</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={consultantInput}
                  onChange={e => setConsultantInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleExecuteConsultant(consultantInput)}
                  placeholder="Ex: Posso trocar a castanha THK BIF 2505 pela FSV 25-5B2 sem mexer na placa do mancal?"
                  className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={() => handleExecuteConsultant(consultantInput)}
                  disabled={isLoadingAdvisor || !consultantInput.trim()}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-md cursor-pointer shrink-0"
                >
                  {isLoadingAdvisor ? 'Consultando...' : 'Perguntar'}
                </button>
              </div>

              {/* Preset Queries */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono text-slate-400">
                <span className="text-slate-500">Perguntas frequentes:</span>
                {[
                  'Qual o modelo HIWIN direto para o fuso SKS SFU 2505-4?',
                  'Como substituir um bloco Bosch Rexroth R1651 por HIWIN HGW?',
                  'Qual mancal HIWIN utilizar no lugar do BK15?'
                ].map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setConsultantInput(sample);
                      handleExecuteConsultant(sample);
                    }}
                    className="px-2.5 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 text-[11px] transition-colors cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Advisor Response Display */}
            {advisorResponse && (
              <div className="mt-4 p-5 bg-slate-950 rounded-2xl border border-indigo-500/30 space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Resposta do Consultor HIWIN
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Confiança: <strong className="text-emerald-400">{advisorResponse.confidence}</strong>
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono text-slate-200 leading-relaxed">
                  <p>{advisorResponse.technicalAssessment}</p>
                  
                  {advisorResponse.recommendedHiwinModel && (
                    <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/30">
                      <span className="text-slate-400 block text-[10px]">Modelo HIWIN Sugerido:</span>
                      <strong className="text-cyan-400 text-sm">{advisorResponse.recommendedHiwinModel}</strong>
                    </div>
                  )}

                  {advisorResponse.criticalChecks && advisorResponse.criticalChecks.length > 0 && (
                    <div className="pt-2">
                      <span className="text-amber-400 font-bold block mb-1">Pontos Críticos de Atenção:</span>
                      <ul className="list-disc pl-5 space-y-1 text-slate-300">
                        {advisorResponse.criticalChecks.map((check, i) => (
                          <li key={i}>{check}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
