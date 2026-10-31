import React, { useState } from 'react';
import { CROSS_REFERENCE_DATABASE, findCrossReferenceMatch } from '../data/crossReferenceData';
import { CrossReferenceItem, BallScrewNut } from '../types';
import { askGeminiTechnicalAdvisor, AiTechnicalConsultantResponse } from '../services/aiAdvisorService';
import { 
  X, 
  Search, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Disc, 
  Send, 
  Copy, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Zap,
  Check
} from 'lucide-react';

interface CrossReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHiwinModel?: (series: string, model: string) => void;
  currentNut?: BallScrewNut;
}

export const CrossReferenceModal: React.FC<CrossReferenceModalProps> = ({
  isOpen,
  onClose,
  onSelectHiwinModel,
  currentNut
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [aiQuery, setAiQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AiTechnicalConsultantResponse | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filteredItems = CROSS_REFERENCE_DATABASE.filter(item => {
    const matchesBrand = selectedBrand === 'ALL' || item.brand === selectedBrand;
    if (!matchesBrand) return false;
    if (!searchTerm.trim()) return true;

    const term = searchTerm.toLowerCase();
    return (
      item.brand.toLowerCase().includes(term) ||
      item.competitorCode.toLowerCase().includes(term) ||
      item.hiwinModel.toLowerCase().includes(term) ||
      item.diameter.toString().includes(term) ||
      item.lead.toString().includes(term)
    );
  });

  const handleAskAi = async (queryText?: string) => {
    const textToSend = queryText || aiQuery;
    if (!textToSend.trim()) return;

    setIsAiLoading(true);
    try {
      const resp = await askGeminiTechnicalAdvisor(textToSend, currentNut);
      setAiResponse(resp);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleCopyReport = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyHiwinModel = (series: string, modelStr: string) => {
    if (onSelectHiwinModel) {
      onSelectHiwinModel(series, modelStr);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border-b border-slate-700 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-950/80 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-sans flex items-center gap-2">
                <span>Consulta Rápida de Concorrência & De / Para</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-800">
                  Validação Técnica
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Equivalência dimensional e mecânica direta (SKS, THK, NSK, Bosch Rexroth, PMI, TBI)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* AI NLP Consultant Box */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-indigo-500/40 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-cyan-400" />
                Assistente de Validação Técnica de Engenharia
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Digite a dúvida de aplicação ou código concorrente
              </span>
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Ex: O cliente tem um fuso SKS 3210 com flange simples, o que posso oferecer?"
                  value={aiQuery}
                  onChange={e => setAiQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAskAi()}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 outline-none font-mono"
                />
              </div>

              <button
                onClick={() => handleAskAi()}
                disabled={isAiLoading || !aiQuery.trim()}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer disabled:opacity-50 shrink-0"
              >
                {isAiLoading ? <span className="animate-spin">⏳</span> : <Sparkles className="w-4 h-4" />}
                <span>Consultar</span>
              </button>
            </div>

            {/* AI Response Card */}
            {aiResponse && (
              <div className="mt-3 p-4 bg-slate-900 rounded-2xl border border-indigo-500/50 space-y-2.5 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold text-white font-mono">
                      Modelo Recomendado: <span className="text-cyan-300 text-sm">{aiResponse.recommendedModel}</span>
                    </span>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                    {aiResponse.interchangeabilityLabel}
                  </span>
                </div>

                <div className="text-xs text-slate-300 leading-relaxed font-mono">
                  <strong className="text-amber-300">Justificativa Técnica:</strong> {aiResponse.engineeringJustification}
                </div>

                <div className="text-[11px] text-slate-400 font-mono">
                  <strong className="text-cyan-400">Alojamento & Flange:</strong> {aiResponse.housingCheck} | {aiResponse.flangeCheck}
                </div>

                <div className="pt-2 flex justify-between items-center border-t border-slate-800">
                  <button
                    onClick={() => handleCopyReport(aiResponse.fullTechnicalReport)}
                    className="text-xs text-indigo-300 hover:text-white font-mono flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copiado!' : 'Copiar Parecer Completo'}
                  </button>

                  <button
                    onClick={() => handleApplyHiwinModel(aiResponse.recommendedSeries, aiResponse.recommendedModel)}
                    className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Carregar Modelo no Catálogo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Database Search & Filter Bar */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Buscar concorrente (ex: 3210, BIF, FEM)..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none font-mono"
                />
              </div>

              {/* Brand Pills */}
              <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto scrollbar-none">
                {(['ALL', 'SKS', 'THK', 'NSK', 'Bosch Rexroth', 'PMI', 'TBI Motion'] as const).map(brand => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                      selectedBrand === brand
                        ? 'bg-indigo-600 text-white font-bold shadow'
                        : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {brand === 'ALL' ? 'Todas as Marcas' : brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Equivalency Table */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto max-h-[380px]">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead className="sticky top-0 bg-slate-900 border-b border-slate-800 text-slate-400 z-10">
                    <tr>
                      <th className="py-2.5 px-3">Marca Concorrente</th>
                      <th className="py-2.5 px-3">Código Concorrente</th>
                      <th className="py-2.5 px-3">Ø × Passo</th>
                      <th className="py-2.5 px-3">Flange</th>
                      <th className="py-2.5 px-3 text-cyan-400 font-bold">HIWIN Equivalente</th>
                      <th className="py-2.5 px-3">Intercambiabilidade</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredItems.map(item => (
                      <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-2.5 px-3 font-bold text-slate-300">{item.brand}</td>
                        <td className="py-2.5 px-3 text-amber-300 font-bold">{item.competitorCode}</td>
                        <td className="py-2.5 px-3 text-white">Ø{item.diameter} × P{item.lead}</td>
                        <td className="py-2.5 px-3 text-slate-400">{item.flangeType}</td>
                        <td className="py-2.5 px-3">
                          <span className="font-bold text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                            HIWIN {item.hiwinSeries} {item.hiwinModel}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          {item.interchangeability === 'DROP_IN' ? (
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Drop-in Exata
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800 inline-flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Funcional
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            onClick={() => handleApplyHiwinModel(item.hiwinSeries, item.hiwinModel)}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-cyan-600 hover:text-slate-950 text-slate-200 rounded-lg text-xs transition-colors cursor-pointer"
                            title="Carregar este modelo no catálogo"
                          >
                            Selecionar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400 shrink-0">
          <span>Banco de Equivalências HIWIN: <strong>{CROSS_REFERENCE_DATABASE.length} modelos mapeados</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
