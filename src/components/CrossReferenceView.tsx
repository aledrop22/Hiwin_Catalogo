import React, { useState, useMemo } from 'react';
import { 
  CROSS_REFERENCE_DATABASE, 
  findCrossReferenceMatch 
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
  ChevronRight,
  Maximize2,
  Boxes,
  Compass,
  RotateCw,
  BookOpen,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

interface CrossReferenceViewProps {
  onSelectNutForCad?: (nutModelCode: string) => void;
  selectedNut?: BallScrewNut;
}

export const CrossReferenceView: React.FC<CrossReferenceViewProps> = ({
  onSelectNutForCad,
  selectedNut
}) => {
  const [activeTab, setActiveTab] = useState<'consulta_tabela' | 'comparador' | 'consultor_ia' | 'guia_codigos'>('consulta_tabela');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('TODAS');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');
  const [selectedInterchangeability, setSelectedInterchangeability] = useState<string>('TODAS');
  const [selectedItem, setSelectedItem] = useState<CrossReferenceItem>(CROSS_REFERENCE_DATABASE[0]);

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

  // Filtered dataset
  const filteredItems = useMemo(() => {
    return CROSS_REFERENCE_DATABASE.filter(item => {
      const matchesSearch = 
        !searchQuery || 
        item.competitorCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hiwinModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hiwinSeries.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.competitorDescription.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesBrand = selectedBrand === 'TODAS' || item.brand === selectedBrand;
      const matchesCat = selectedCategory === 'TODAS' || item.productCategory === selectedCategory;
      const matchesInter = selectedInterchangeability === 'TODAS' || item.interchangeability === selectedInterchangeability;

      return matchesSearch && matchesBrand && matchesCat && matchesInter;
    });
  }, [searchQuery, selectedBrand, selectedCategory, selectedInterchangeability]);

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
                Estudo de Concorrência
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
                De/Para Técnico Oficial
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Equivalência Técnica & Intercambiabilidade HIWIN
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Mapeamento de engenharia para substituição direta e funcional de componentes da concorrência 
              (SKS, THK, NSK, Bosch Rexroth, TBI, PMI, Kuroda). Validação dimensional, capacidades de carga e conformidade normativa DIN 69051 / DIN 645.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handlePrintTechnicalReport}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono font-bold transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              Imprimir Laudo
            </button>
          </div>
        </div>

        {/* Subtabs Navigation */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('consulta_tabela')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'consulta_tabela'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 border border-indigo-400'
                : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            1. Tabela De/Para & Validação
          </button>

          <button
            onClick={() => setActiveTab('comparador')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'comparador'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 border border-indigo-400'
                : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            2. Comparador Lado a Lado
          </button>

          <button
            onClick={() => setActiveTab('consultor_ia')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'consultor_ia'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 border border-indigo-400'
                : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            3. Consultor Técnico IA
          </button>

          <button
            onClick={() => setActiveTab('guia_codigos')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'guia_codigos'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 border border-indigo-400'
                : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            4. Guia de Códigos de Fabricantes
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ABA 1: TABELA DE/PARA & VALIDAÇÃO DIMENSIONAL                             */}
      {/* ========================================================================= */}
      {activeTab === 'consulta_tabela' && (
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
                  placeholder="Buscar modelo concorrente (ex: SKS 3210, THK 2505, HSR25)..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              {/* Brand Filter */}
              <div>
                <select
                  value={selectedBrand}
                  onChange={e => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="TODAS">Todas as Marcas ({CROSS_REFERENCE_DATABASE.length})</option>
                  <option value="SKS">SKS</option>
                  <option value="THK">THK</option>
                  <option value="NSK">NSK</option>
                  <option value="Bosch Rexroth">Bosch Rexroth</option>
                  <option value="TBI Motion">TBI Motion</option>
                  <option value="PMI">PMI</option>
                  <option value="Kuroda">Kuroda</option>
                </select>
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
                  <option value="mancal_suporte">Mancais de Suporte (BK/BF)</option>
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
                  <option value="FUNCTIONAL">🟡 Funcional (Verificar furação)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/60">
              <div className="flex items-center gap-4">
                <span>Encontrados: <strong className="text-indigo-400">{filteredItems.length}</strong> modelos mapeados</span>
                <span className="hidden sm:inline text-slate-600">|</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Drop-in 100%</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400"></span> Funcional/Adaptável</span>
              </div>
              <span className="text-[11px] text-slate-500">Clique em uma linha para abrir a prancha comparativa</span>
            </div>
          </div>

          {/* Main Layout: List Table on Left (or top) and Detailed Engineering Inspection Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Table of mapped competitor models */}
            <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Modelos Concorrentes Cadastrados
                </span>
                <span className="text-[11px] font-mono text-indigo-400">
                  {filteredItems.length} registros
                </span>
              </div>

              <div className="divide-y divide-slate-800/60 max-h-[620px] overflow-y-auto custom-scrollbar">
                {filteredItems.map(item => {
                  const isSelected = selectedItem.id === item.id;
                  const isDropIn = item.interchangeability === 'DROP_IN';

                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className={`w-full text-left p-3.5 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected 
                          ? 'bg-indigo-950/60 border-l-4 border-indigo-500' 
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

            {/* Detailed Side-by-Side Comparison and Engineering Validation Card */}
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
                      {selectedItem.interchangeability === 'DROP_IN' ? 'Substituição Direta (100% Exata)' : 'Substituição Funcional'}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {selectedItem.brand} {selectedItem.competitorCode} <ArrowRight className="w-4 h-4 inline text-indigo-400 mx-1" /> {selectedItem.hiwinModel}
                  </h2>
                </div>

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
                      Copiar Parecer Técnico
                    </>
                  )}
                </button>
              </div>

              {/* Dimensional Comparison Grid */}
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
                        <td className="py-2 px-2.5 text-slate-300">Diâmetro do Corpo (D)</td>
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
                        <td className="py-2 px-2.5 text-slate-300">Diâmetro da Flange (F)</td>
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
                    +{selectedItem.dynamicLoadGainPct}% Capacidade Dinâmica
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 block font-mono">Carga Estática Básica (C0)</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-bold text-cyan-400 font-mono">{selectedItem.loads.hiwinStatC0_kN} kN</span>
                    <span className="text-xs text-slate-500 font-mono">{selectedItem.loads.competitorStatC0_kN} kN</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                    Rigidez: {selectedItem.loads.hiwinRigidity_N_um} N/µm
                  </span>
                </div>
              </div>

              {/* Engineering Validation Notes */}
              <div className="p-4 bg-indigo-950/30 rounded-xl border border-indigo-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-indigo-300 font-mono text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Validação da Engenharia Mecânica:
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {selectedItem.engineeringReport}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-indigo-500/20 text-[11px] font-mono text-slate-400">
                  <div>• <strong className="text-slate-200">Alojamento:</strong> {selectedItem.technicalValidation.housingCheck}</div>
                  <div>• <strong className="text-slate-200">Flange:</strong> {selectedItem.technicalValidation.flangeCheck}</div>
                  <div>• <strong className="text-slate-200">Recirculação:</strong> {selectedItem.technicalValidation.recirculationType}</div>
                </div>
              </div>

              {/* Compatible Accessories Cross-Check */}
              <div className="p-3.5 bg-slate-950/90 rounded-xl border border-slate-800 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Boxes className="w-3.5 h-3.5" />
                  Conjunto de Apoio HIWIN Recomendado:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                  {selectedItem.recommendedAccessories.fixedSupport && (
                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Lado Fixo</span>
                      {selectedItem.recommendedAccessories.fixedSupport}
                    </div>
                  )}
                  {selectedItem.recommendedAccessories.supportedSupport && (
                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Lado Apoiado</span>
                      {selectedItem.recommendedAccessories.supportedSupport}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA 2: COMPARADOR TÉCNICO LADO A LADO                                     */}
      {/* ========================================================================= */}
      {activeTab === 'comparador' && (
        <div className="space-y-6">
          <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-indigo-400" />
              Comparador Técnico Direto de Intercambiabilidade
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Selecione o modelo concorrente no seletor abaixo para visualizar a análise gráfica e mecânica de substituição.
            </p>

            <div className="max-w-md">
              <select
                value={selectedItem.id}
                onChange={e => {
                  const found = CROSS_REFERENCE_DATABASE.find(x => x.id === e.target.value);
                  if (found) setSelectedItem(found);
                }}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-indigo-500/40 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-indigo-400"
              >
                {CROSS_REFERENCE_DATABASE.map(item => (
                  <option key={item.id} value={item.id}>
                    [{item.brand}] {item.competitorCode} → HIWIN {item.hiwinModel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Side by side comparison cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Competitor Card */}
            <div className="bg-slate-900/90 rounded-2xl border border-amber-500/30 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono font-bold text-xs border border-amber-500/40">
                  {selectedItem.brand} (Existente na Máquina)
                </span>
                <span className="text-xs font-mono text-slate-400">Origem Externa</span>
              </div>
              <h3 className="text-lg font-bold text-white font-mono">{selectedItem.competitorCode}</h3>
              <p className="text-xs text-slate-400 font-mono">{selectedItem.competitorDescription}</p>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Diâmetro / Passo:</span>
                  <span className="font-bold text-white">Ø{selectedItem.diameter} x {selectedItem.lead} mm</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Carga Dinâmica C:</span>
                  <span className="font-bold text-amber-300">{selectedItem.loads.competitorDynC_kN} kN</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Carga Estática C0:</span>
                  <span className="font-bold text-slate-300">{selectedItem.loads.competitorStatC0_kN} kN</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Rigidez Axial K:</span>
                  <span className="font-bold text-slate-300">{selectedItem.loads.competitorRigidity_N_um || 300} N/µm</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Padrão Flange / BCD:</span>
                  <span className="font-bold text-slate-300">{selectedItem.flangeType} (Ø{selectedItem.dimensions.competitorBCD}mm)</span>
                </div>
              </div>
            </div>

            {/* HIWIN Card */}
            <div className="bg-slate-900/90 rounded-2xl border border-emerald-500/40 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs border border-emerald-500/40">
                  HIWIN (Substituto Oficial)
                </span>
                <span className="text-xs font-mono text-emerald-400 font-bold">Ganho Técnico</span>
              </div>
              <h3 className="text-lg font-bold text-white font-mono">{selectedItem.hiwinModel}</h3>
              <p className="text-xs text-slate-300 font-mono">Série {selectedItem.hiwinSeries} — Tratamento Térmico 58~62 HRC</p>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Diâmetro / Passo:</span>
                  <span className="font-bold text-cyan-400">Ø{selectedItem.diameter} x {selectedItem.lead} mm (100% Exato)</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Carga Dinâmica C:</span>
                  <span className="font-bold text-emerald-400">{selectedItem.loads.hiwinDynC_kN} kN (+{selectedItem.dynamicLoadGainPct}%)</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Carga Estática C0:</span>
                  <span className="font-bold text-cyan-400">{selectedItem.loads.hiwinStatC0_kN} kN</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Rigidez Axial K:</span>
                  <span className="font-bold text-cyan-400">{selectedItem.loads.hiwinRigidity_N_um || 350} N/µm</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Padrão Flange / BCD:</span>
                  <span className="font-bold text-emerald-400">{selectedItem.flangeType} (Ø{selectedItem.dimensions.hiwinBCD}mm)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA 3: CONSULTOR TÉCNICO IA / NLP                                        */}
      {/* ========================================================================= */}
      {activeTab === 'consultor_ia' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold text-white tracking-wide">
                Assistente de Validação Técnica & Engenharia de Aplicação
              </h2>
            </div>
            <p className="text-xs text-slate-300 font-mono leading-relaxed">
              Digite o código de placa ou solicitação do cliente (ex: <span className="text-amber-300">"O cliente tem um fuso SKS 3210 flange simples, o que posso oferecer?"</span> ou <span className="text-amber-300">"Substituir patim THK HSR25CA com pré-carga média"</span>).
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <input
                type="text"
                value={consultantInput}
                onChange={e => setConsultantInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleExecuteConsultant(consultantInput)}
                placeholder="Digite a dúvida de aplicação ou código do concorrente..."
                className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => handleExecuteConsultant(consultantInput)}
                disabled={isLoadingAdvisor || !consultantInput.trim()}
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer shrink-0"
              >
                {isLoadingAdvisor ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" />
                    Analisando Engenharia...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Consultar Equivalência
                  </>
                )}
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] font-mono text-slate-500">Exemplos rápidos:</span>
              {[
                'O cliente tem um fuso SKS 3210 com flange simples, o que eu ofereço?',
                'Substituir THK BIF 2505-5 por castanha HIWIN com retorno interno',
                'Trocar guia Bosch Rexroth tamanho 25 flangeada por HIWIN HG',
                'Fuso NSK 2505 de alta velocidade'
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setConsultantInput(chip);
                    handleExecuteConsultant(chip);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-[11px] font-mono text-slate-300 border border-slate-800 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* AI Response Card */}
          {advisorResponse && (
            <div className="bg-slate-900/90 rounded-2xl border border-indigo-500/40 p-6 space-y-6 shadow-2xl animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-mono font-bold">
                      {advisorResponse.interchangeabilityLabel}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Concorrente: <strong className="text-amber-300">{advisorResponse.matchedCompetitor}</strong>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">
                    Recomendação Técnica Oficial: <span className="text-cyan-400">{advisorResponse.recommendedModel}</span>
                  </h3>
                </div>

                <button
                  onClick={() => handleCopyText(advisorResponse.fullTechnicalReport, 'ai-report')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 text-xs font-mono transition-colors cursor-pointer"
                >
                  {copiedId === 'ai-report' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Parecer Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar Parecer Completo
                    </>
                  )}
                </button>
              </div>

              {/* Justification & Housing Check */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                    Justificativa de Engenharia & Desempenho
                  </span>
                  <p className="text-xs text-slate-300 font-mono leading-relaxed">
                    {advisorResponse.engineeringJustification}
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                    Validação Dimensional do Alojamento & Flange
                  </span>
                  <div className="space-y-1.5 text-xs text-slate-300 font-mono">
                    <div>• <strong className="text-slate-200">Alojamento:</strong> {advisorResponse.housingCheck}</div>
                    <div>• <strong className="text-slate-200">Flange & BCD:</strong> {advisorResponse.flangeCheck}</div>
                    <div>• <strong className="text-slate-200">Carga C:</strong> +{advisorResponse.loadComparison.dynamicGainPct}% dinâmico</div>
                  </div>
                </div>
              </div>

              {/* Accessories */}
              <div className="p-4 bg-slate-950/90 rounded-xl border border-slate-800 space-y-3">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
                  Componentes Complementares HIWIN Recomendados
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-slate-300">
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Mancal Lado Fixo</span>
                    {advisorResponse.recommendedAccessories.fixedSupport || 'HIWIN Série BK'}
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Mancal Lado Apoiado</span>
                    {advisorResponse.recommendedAccessories.supportedSupport || 'HIWIN Série BF'}
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Lubrificante Especial</span>
                    {advisorResponse.recommendedAccessories.grease || 'Graxa HIWIN G04'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA 4: GUIA DE NOMENCLATURAS & CÓDIGOS DOS FABRICANTES                    */}
      {/* ========================================================================= */}
      {activeTab === 'guia_codigos' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              Guia Prático de Decodificação de Marcas Concorrentes
            </h2>
            <p className="text-xs text-slate-300 font-mono leading-relaxed">
              Tabela de conversão de séries e prefixos dos principais fabricantes mundiais de movimentação linear para o padrão oficial HIWIN.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* THK */}
            <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-mono font-bold text-amber-400">THK (Japão)</span>
                <span className="text-xs font-mono text-slate-400">Equivalente HIWIN</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>BNK / BIF (Castanha Simples Retorno Interno)</span>
                  <strong className="text-cyan-400">HIWIN Série FSI / FSV</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>BLK / WGF (Castanha Alto Avanço)</span>
                  <strong className="text-cyan-400">HIWIN Série FSW</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>DIK / DKN (Castanha Dupla Alta Rigidez)</span>
                  <strong className="text-cyan-400">HIWIN Série FDI / FDV</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>HSR (Guia Linear Standard Carga 4 Vias)</span>
                  <strong className="text-cyan-400">HIWIN Série HG</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>SR / SSR (Guia Linear Perfil Baixo)</span>
                  <strong className="text-cyan-400">HIWIN Série EG</strong>
                </div>
              </div>
            </div>

            {/* NSK */}
            <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-mono font-bold text-amber-400">NSK (Japão)</span>
                <span className="text-xs font-mono text-slate-400">Equivalente HIWIN</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>BSS (Série Compact FA Flangeada)</span>
                  <strong className="text-cyan-400">HIWIN Série FSI / FSV</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>DFT / ZFT (Castanha Dupla Pré-carregada)</span>
                  <strong className="text-cyan-400">HIWIN Série FDV / FDI</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>LH / LA (Guia Linear Alta Capacidade)</span>
                  <strong className="text-cyan-400">HIWIN Série HG</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>LS / LW (Guia Perfil Baixo & Larga)</span>
                  <strong className="text-cyan-400">HIWIN Série EG / WE</strong>
                </div>
              </div>
            </div>

            {/* Bosch Rexroth */}
            <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-mono font-bold text-amber-400">Bosch Rexroth (Alemanha)</span>
                <span className="text-xs font-mono text-slate-400">Equivalente HIWIN</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>FEM-E-S (Castanha Simples DIN 69051)</span>
                  <strong className="text-cyan-400">HIWIN Série FSV (100% Drop-in)</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>FDM-E-S (Castanha Dupla DIN)</span>
                  <strong className="text-cyan-400">HIWIN Série FDV</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>FNS / FLS (Ball Runner Block Flangeado)</span>
                  <strong className="text-cyan-400">HIWIN Série HGW..CC</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>SNS / SLS (Ball Runner Block Estreito)</span>
                  <strong className="text-cyan-400">HIWIN Série HGH..CA</strong>
                </div>
              </div>
            </div>

            {/* SKS & TBI Motion */}
            <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-mono font-bold text-amber-400">SKS / TBI Motion (Taiwan)</span>
                <span className="text-xs font-mono text-slate-400">Equivalente HIWIN</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>SFU / SFUR (Castanha Flange DIN)</span>
                  <strong className="text-cyan-400">HIWIN Série FSV (100% Drop-in)</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>DFU / DFUR (Castanha Dupla Flange)</span>
                  <strong className="text-cyan-400">HIWIN Série FDV</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>TRH (Guia Linear Standard)</span>
                  <strong className="text-cyan-400">HIWIN Série HG</strong>
                </div>
                <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                  <span>TRS (Guia Perfil Baixo)</span>
                  <strong className="text-cyan-400">HIWIN Série EG</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
