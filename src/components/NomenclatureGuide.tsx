import React, { useState } from 'react';
import { BallScrewNut } from '../types';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Sliders, 
  Sparkles,
  ArrowRight,
  Disc,
  Info,
  ExternalLink,
  Check
} from 'lucide-react';
import { HIWIN_SERIES_CATALOG } from '../data/allHiwinSeries';

export interface RolledNutModelInfo {
  sigla: string;
  desc: string;
  tipo: string;
  config: string;
  circ: string;
  app: string;
  flanged: boolean;
  dual: boolean;
  category: 'Flangeada' | 'Cilíndrica' | 'Quadrada' | 'Especial';
}

export const ROLLED_NUT_MODELS: RolledNutModelInfo[] = [
  { sigla: 'FSW', desc: 'Flange, castanha simples, recirculador dentro do diâmetro da castanha', tipo: 'Flange', config: 'Simples', circ: 'Dentro do diâmetro', app: 'Usada em aplicações gerais, fácil fixação devido à flange.', flanged: true, dual: false, category: 'Flangeada' },
  { sigla: 'RSV', desc: 'Sem flange, castanha simples, recirculador acima do diâmetro da castanha', tipo: 'Sem flange (Cilíndrica)', config: 'Simples', circ: 'Acima do diâmetro', app: 'Usada quando não há necessidade de flange, montagem compacta.', flanged: false, dual: false, category: 'Cilíndrica' },
  { sigla: 'RSB', desc: 'Sem flange, castanha simples, recirculador interligado', tipo: 'Sem flange (Cilíndrica)', config: 'Simples', circ: 'Interligado', app: 'Montagem cilíndrica de alta suavidade sem necessidade de flange.', flanged: false, dual: false, category: 'Cilíndrica' },
  { sigla: 'FSB', desc: 'Flange no final, castanha simples, recirculador interligado', tipo: 'Flange no final', config: 'Simples', circ: 'Interligado', app: 'Flange na extremidade com circuitos de recirculação interligados.', flanged: true, dual: false, category: 'Flangeada' },
  { sigla: 'FSV', desc: 'Flange no final, castanha simples, recirculador acima do diâmetro da castanha', tipo: 'Flange no final', config: 'Simples', circ: 'Acima do diâmetro', app: 'Padrão mundial DIN 69051 Forma B, versátil e alta capacidade.', flanged: true, dual: false, category: 'Flangeada' },
  { sigla: 'SSV', desc: 'Castanha quadrada, simples, recirculador interligado', tipo: 'Quadrada (Square)', config: 'Simples', circ: 'Interligado', app: 'Alojamentos prismáticos e fixação lateral sem flange.', flanged: false, dual: false, category: 'Quadrada' },
  { sigla: 'FSI', desc: 'Flange, castanha simples, recirculador interno', tipo: 'Flange', config: 'Simples', circ: 'Interno', app: 'Perfil DIN compacto com botões de recirculação interna.', flanged: true, dual: false, category: 'Flangeada' },
  { sigla: 'RSI', desc: 'Cilíndrica, castanha simples, recirculador interno', tipo: 'Cilíndrica sem flange', config: 'Simples', circ: 'Interno', app: 'Fixação em furo cilíndrico H7, corpo liso sem flange nem furação BCD.', flanged: false, dual: false, category: 'Cilíndrica' },
  { sigla: 'FDV', desc: 'Flange, castanha dupla, tubo acima do diâmetro da castanha', tipo: 'Flange', config: 'Dupla (Dual)', circ: 'Tubo acima do diâmetro', app: 'Zero folga axial e alta rigidez com tubos externos robustos.', flanged: true, dual: true, category: 'Flangeada' },
  { sigla: 'FDW', desc: 'Flange, castanha dupla, tubo dentro do diâmetro da castanha', tipo: 'Flange', config: 'Dupla (Dual)', circ: 'Tubo dentro do diâmetro', app: 'Castanha dupla com tubos embutidos para espaço radial restrito.', flanged: true, dual: true, category: 'Flangeada' },
  { sigla: 'FDI', desc: 'Flange, castanha dupla, recirculador interno', tipo: 'Flange', config: 'Dupla (Dual)', circ: 'Interno', app: 'Castanha dupla DIN 69051 com pré-carga e defletores internos.', flanged: true, dual: true, category: 'Flangeada' },
  { sigla: 'RDI', desc: 'Cilíndrica, castanha dupla, recirculador interno', tipo: 'Cilíndrica sem flange', config: 'Dupla (Dual)', circ: 'Interno', app: 'Castanha dupla cilíndrica sem flange com defletores internos.', flanged: false, dual: true, category: 'Cilíndrica' },
  { sigla: 'OFSW', desc: 'Deslocamento da pré-carga, flange, castanha simples, tubo dentro do diâmetro da castanha', tipo: 'Flange (Offset)', config: 'Simples com Offset', circ: 'Tubo dentro do diâmetro', app: 'Pré-carga por deslocamento de passo em corpo monobloco compacto.', flanged: true, dual: false, category: 'Especial' },
  { sigla: 'OFSI', desc: 'Deslocamento da pré-carga, flange, castanha simples, recirculador interno', tipo: 'Flange (Offset)', config: 'Simples com Offset', circ: 'Interno', app: 'Pré-carga por offset interno eliminando folga axial em corpo simples.', flanged: true, dual: false, category: 'Especial' },
  { sigla: 'FSH', desc: 'Passo grande, flange, castanha simples, tampão', tipo: 'Flange', config: 'Simples (Passo grande)', circ: 'Tampão (End-cap)', app: 'Passos rápidos de alta velocidade com retorno nas tampas terminais.', flanged: true, dual: false, category: 'Especial' },
  { sigla: 'DFSV', desc: 'Partida dupla, flange, castanha simples, tubo acima do diâmetro da castanha', tipo: 'Flange (Partida dupla)', config: 'Simples (2 entradas)', circ: 'Tubo acima do diâmetro', app: 'Para aplicações que exigem partida dupla e alta capacidade de carga.', flanged: true, dual: false, category: 'Especial' },
  { sigla: 'FSC', desc: 'Castanha simples, com flange, série Super S', tipo: 'Flange', config: 'Simples (Super S)', circ: 'Super S tangencial', app: 'Baixo ruído (-6dB) e movimentação ultra-suave.', flanged: true, dual: false, category: 'Especial' },
  { sigla: 'PFD', desc: 'Alta velocidade e passo longo, com flange', tipo: 'Flange', config: 'Simples alta velocidade', circ: 'Tampas frontais', app: 'Automação rápida, robótica e altas acelerações lineares.', flanged: true, dual: false, category: 'Especial' }
];

interface NomenclatureGuideProps {
  currentNut: BallScrewNut;
  onSelectSeries?: (seriesId: string) => void;
}

export const NomenclatureGuide: React.FC<NomenclatureGuideProps> = ({ currentNut, onSelectSeries }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [activeSubTab, setActiveSubTab] = useState<'decoder' | 'table36' | 'interactive'>('decoder');
  const [customCodeInput, setCustomCodeInput] = useState<string>('');
  const [siglaSearch, setSiglaSearch] = useState<string>('');
  const [siglaCategoryFilter, setSiglaCategoryFilter] = useState<string>('todos');

  // Breakdown current nut code
  const series = currentNut.Series || (currentNut.Modelo.startsWith('RSI') ? 'RSI' : 'FSV');
  const model = currentNut.Modelo;
  const isRound = series === 'RSI' || model.startsWith('R');
  
  // First letter: F vs R
  const letter1 = series[0] || (isRound ? 'R' : 'F');
  const letter1Desc = letter1 === 'R' 
    ? { title: 'R = Round (Cilíndrica sem Flange)', detail: 'Exclusiva da Série RSI. Corpo cilíndrico reto para montagem por alojamento interno H7 ou fixação por porca trava externa. NÃO POSSUI FLANGE nem furação BCD.', color: 'text-amber-400', badge: 'Sem Flange' }
    : { title: 'F = Flanged (Flangeada)', detail: 'Possui flange integral (circular, simples corte ou duplo corte DIN 69051 Forma B) com furos para parafusos em PCD/BCD.', color: 'text-blue-400', badge: 'Com Flange' };

  // Second letter: S vs D
  const letter2 = series[1] || 'S';
  const letter2Desc = letter2 === 'D'
    ? { title: 'D = Dual / Double (Castanha Dupla)', detail: 'Duas castanhas unidas com anel espaçador de pré-carga. Elimina 100% da folga axial e maximiza rigidez estática.', color: 'text-purple-400', badge: 'Dupla com Pré-Carga' }
    : { title: 'S = Single (Castanha Simples)', detail: 'Castanha simples monobloco com recirculação interna ou externa. Maior eficiência mecânica (93-95%) e baixo custo.', color: 'text-emerald-400', badge: 'Simples' };

  // Third letter: V vs W vs I vs D
  const letter3 = series[2] || 'V';
  const letter3Desc = letter3 === 'V'
    ? { title: 'V = Tubos Externos (External Tubes)', detail: 'Tubos de recirculação salientes com presilhas no dorso da castanha. Alta suavidade e robustez para cursos longos.', color: 'text-cyan-400' }
    : letter3 === 'W'
    ? { title: 'W = Tubo Embutido / Submerso (End-Cap)', detail: 'Tubo de recirculação rebaixado no perfil da castanha para montagens com restrição radial de espaço.', color: 'text-indigo-400' }
    : letter3 === 'I'
    ? { title: 'I = Defletor Interno (Internal Return)', detail: 'Botões defletores inseridos diretamente nas pistas das esferas. Perfil perfeitamente cilíndrico e compacto.', color: 'text-emerald-400' }
    : { title: 'D = Tampa Frontal (End-Cap Return)', detail: 'Recirculação por tampas frontais para passos longos e altíssima velocidade.', color: 'text-pink-400' };

  // Decode custom code if typed
  const targetCode = (customCodeInput.trim() || `${series} ${model}`).toUpperCase();
  const parsedCustom = (() => {
    const raw = targetCode.replace(/[-_\s]+/g, ' ');
    const parts = raw.split(' ');
    const s = parts[0] || series;
    const isR = s.startsWith('R');
    const isD = s[1] === 'D';
    const circType = s[2] || (isR ? 'I' : 'V');
    return {
      raw: targetCode,
      series: s,
      isRound: isR,
      isDouble: isD,
      circType: circType
    };
  })();

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-xl overflow-hidden font-sans">
      {/* Header bar with expand / collapse toggle */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-3.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-950 transition-colors select-none"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-mono tracking-tight">
                Nomenclatura Oficial HIWIN — Página 36 do Catálogo
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800/60 font-mono">
                Pág. 36
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">
              Regra de formação dos códigos de encomenda de fusos e castanhas (F vs R, S vs D, V vs W vs I, Raspadores e Pré-carga)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 text-xs font-mono text-slate-300 border border-slate-700">
            <span>Ativo:</span>
            <strong className="text-cyan-300">{series} {currentNut.Modelo}</strong>
          </div>
          <button 
            type="button" 
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Main Content (when expanded) */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
              <button
                onClick={() => setActiveSubTab('decoder')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeSubTab === 'decoder'
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                1. Decodificador do Modelo Ativo
              </button>
              <button
                onClick={() => setActiveSubTab('table36')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeSubTab === 'table36'
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                2. Tabela Completa (Pág. 36)
              </button>
              <button
                onClick={() => setActiveSubTab('interactive')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeSubTab === 'interactive'
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                3. Testar Outro Código HIWIN
              </button>
            </div>

            {isRound && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-950/60 border border-amber-800/80 text-xs font-mono text-amber-300">
                <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Nota Pág. 36: Série RSI é cilíndrica pura (SEM Flange nem BCD)</span>
              </div>
            )}
          </div>

          {/* TAB 1: DECODER OF CURRENT MODEL */}
          {activeSubTab === 'decoder' && (
            <div className="space-y-4">
              {/* Visual decomposition blocks */}
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between">
                  <span>DECOMPOSIÇÃO DO CÓDIGO DA CASTANHA:</span>
                  <span className="text-cyan-400">Norma HIWIN JIS B1192 / DIN 69051</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono">
                  {/* Bloco 1: Letra 1 (F ou R) */}
                  <div className={`p-2.5 rounded-xl border ${letter1 === 'R' ? 'bg-amber-950/40 border-amber-700/80' : 'bg-blue-950/40 border-blue-700/80'} flex flex-col items-center min-w-[75px]`}>
                    <span className="text-[10px] text-slate-400 uppercase">Formato</span>
                    <span className={`text-xl font-black ${letter1 === 'R' ? 'text-amber-400' : 'text-blue-400'}`}>
                      {letter1}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      {letter1 === 'R' ? 'Round (S/ Flange)' : 'Flanged (Com Flange)'}
                    </span>
                  </div>

                  {/* Bloco 2: Letra 2 (S ou D) */}
                  <div className="p-2.5 rounded-xl border bg-purple-950/30 border-purple-800/60 flex flex-col items-center min-w-[75px]">
                    <span className="text-[10px] text-slate-400 uppercase">Tipo</span>
                    <span className="text-xl font-black text-purple-400">
                      {letter2}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      {letter2 === 'D' ? 'Dual (Dupla)' : 'Single (Simples)'}
                    </span>
                  </div>

                  {/* Bloco 3: Letra 3 (V, W ou I) */}
                  <div className="p-2.5 rounded-xl border bg-cyan-950/30 border-cyan-800/60 flex flex-col items-center min-w-[85px]">
                    <span className="text-[10px] text-slate-400 uppercase">Circulação</span>
                    <span className="text-xl font-black text-cyan-400">
                      {letter3}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      {letter3 === 'V' ? 'Tubos Externos' : letter3 === 'W' ? 'Tubo Embutido' : 'Defletor Interno'}
                    </span>
                  </div>

                  <span className="text-slate-600 text-lg font-bold">−</span>

                  {/* Bloco 4: Diâmetro Nominal */}
                  <div className="p-2.5 rounded-xl border bg-slate-900 border-slate-700 flex flex-col items-center min-w-[75px]">
                    <span className="text-[10px] text-slate-400 uppercase">Ø Nominal</span>
                    <span className="text-xl font-black text-white">
                      {currentNut.Nominal}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      Ø{currentNut.Nominal} mm
                    </span>
                  </div>

                  <span className="text-slate-600 text-lg font-bold">−</span>

                  {/* Bloco 5: Passo de Avanço */}
                  <div className="p-2.5 rounded-xl border bg-slate-900 border-slate-700 flex flex-col items-center min-w-[70px]">
                    <span className="text-[10px] text-slate-400 uppercase">Passo</span>
                    <span className="text-xl font-black text-white">
                      {currentNut.Passo}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      {currentNut.Passo} mm/rot
                    </span>
                  </div>

                  {/* Bloco 6: Código de Circuitos */}
                  <div className="p-2.5 rounded-xl border bg-emerald-950/30 border-emerald-800/60 flex flex-col items-center min-w-[75px]">
                    <span className="text-[10px] text-slate-400 uppercase">Voltas</span>
                    <span className="text-xl font-black text-emerald-400">
                      {currentNut.Circuitos || 'B1'}
                    </span>
                    <span className="text-[10px] text-slate-300 font-sans mt-0.5 text-center">
                      Circuitos
                    </span>
                  </div>

                  {/* Bloco 7: Sentido e Acessórios padrão Pág 36 */}
                  <div className="p-2.5 rounded-xl border bg-slate-900/60 border-slate-800 flex flex-col items-center min-w-[85px] hidden sm:flex">
                    <span className="text-[10px] text-slate-400 uppercase">Padrão</span>
                    <span className="text-base font-bold text-slate-200">
                      R-WW-C5
                    </span>
                    <span className="text-[10px] text-slate-400 font-sans mt-0.5 text-center">
                      Dir. / Raspador
                    </span>
                  </div>
                </div>
              </div>

              {/* Explicações Detalhadas dos 3 Caracteres Fundamentais da Página 36 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
                {/* 1ª Letra: Flangeada vs Redonda (RSI) */}
                <div className={`p-3.5 rounded-xl border ${letter1 === 'R' ? 'bg-amber-950/20 border-amber-700/60' : 'bg-slate-950/70 border-slate-800'}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-400 font-sans">1ª Letra (Corpo):</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${letter1 === 'R' ? 'bg-amber-950 text-amber-300 border border-amber-800' : 'bg-blue-950 text-blue-300 border border-blue-800'}`}>
                      {letter1Desc.badge}
                    </span>
                  </div>
                  <h4 className={`text-sm font-bold ${letter1Desc.color} font-sans`}>
                    {letter1Desc.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-sans mt-1 leading-relaxed">
                    {letter1Desc.detail}
                  </p>
                </div>

                {/* 2ª Letra: Simples vs Dupla */}
                <div className="p-3.5 rounded-xl border bg-slate-950/70 border-slate-800">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-400 font-sans">2ª Letra (Configuração):</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950 text-purple-300 border border-purple-800">
                      {letter2Desc.badge}
                    </span>
                  </div>
                  <h4 className={`text-sm font-bold ${letter2Desc.color} font-sans`}>
                    {letter2Desc.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-sans mt-1 leading-relaxed">
                    {letter2Desc.detail}
                  </p>
                </div>

                {/* 3ª Letra: Sistema de Recirculação */}
                <div className="p-3.5 rounded-xl border bg-slate-950/70 border-slate-800">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-400 font-sans">3ª Letra (Recirculação):</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                      Esferas
                    </span>
                  </div>
                  <h4 className={`text-sm font-bold ${letter3Desc.color} font-sans`}>
                    {letter3Desc.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-sans mt-1 leading-relaxed">
                    {letter3Desc.detail}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPLETE TABLE FROM PAGE 36 */}
          {activeSubTab === 'table36' && (
            <div className="space-y-4">
              {/* Document Header with Official Reference */}
              <div className="bg-slate-950/90 rounded-xl border border-slate-800 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
                        Modelos de Castanhas Laminadas HIWIN (Classificação por Sigla)
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Referência Técnica: Catálogo Geral HIWIN Rolled Ball Screws — Página 36 • Normas DIN 69051 / JIS B1192
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-amber-950/60 text-amber-300 border border-amber-800/70 font-mono text-xs font-bold">
                    Ref. Catálogo: Pág. 36
                  </span>
                </div>

                {/* Bloco de Observações sobre a Nomenclatura (Regras Mnemônicas) */}
                <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-700/80 space-y-3 font-sans">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider">
                    <Info className="w-4 h-4" />
                    <span>Observações Essenciais sobre a Nomenclatura Oficial:</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-blue-400 font-mono font-bold block text-sm">F</span>
                      <span className="text-slate-300">Indica <strong>presença de flange</strong> (furos para fixação).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-amber-400 font-mono font-bold block text-sm">R</span>
                      <span className="text-slate-300">Indica modelo <strong>redondo / cilíndrico sem flange</strong> (montagem H7).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-purple-400 font-mono font-bold block text-sm">S / D</span>
                      <span className="text-slate-300"><strong>S</strong> = castanha simples; <strong>D</strong> = castanha dupla (com espaçador).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-cyan-400 font-mono font-bold block text-sm">W</span>
                      <span className="text-slate-300">Recirculador <strong>dentro do diâmetro</strong> da castanha (tubo embutido).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-cyan-400 font-mono font-bold block text-sm">V</span>
                      <span className="text-slate-300">Recirculador <strong>acima do diâmetro</strong> da castanha (tubo externo saliente).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-emerald-400 font-mono font-bold block text-sm">I</span>
                      <span className="text-slate-300">Recirculador <strong>interno</strong> (defletores ou botões na pista).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-emerald-400 font-mono font-bold block text-sm">B</span>
                      <span className="text-slate-300">Recirculador <strong>interligado</strong> entre circuitos.</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-pink-400 font-mono font-bold block text-sm">H</span>
                      <span className="text-slate-300">Recirculação por <strong>tampão</strong> (End-cap return).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-rose-400 font-mono font-bold block text-sm">OF (Prefixo)</span>
                      <span className="text-slate-300">Deslocamento da pré-carga (<strong>Offset preload</strong> em castanha simples).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-indigo-400 font-mono font-bold block text-sm">DF (Prefixo)</span>
                      <span className="text-slate-300">Fuso de <strong>partida dupla</strong> (Double-start thread).</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 sm:col-span-2">
                      <span className="text-yellow-400 font-mono font-bold block text-sm">SSV (Inicial S)</span>
                      <span className="text-slate-300">Castanha de <strong>formato quadrado (Square)</strong> para montagem sem flange.</span>
                    </div>
                  </div>

                  {/* Exemplos Práticos de Aplicação */}
                  <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800 text-xs space-y-1.5 font-sans">
                    <span className="text-slate-400 font-bold uppercase text-[11px] block font-mono">
                      Exemplos Práticos de Aplicação das Siglas:
                    </span>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-slate-300">
                      <div><strong className="text-blue-400 font-mono">FSW:</strong> Usada em aplicações gerais, fácil fixação devido à flange e perfil compacto.</div>
                      <div><strong className="text-amber-400 font-mono">RSV:</strong> Usada quando não há necessidade de flange, ideal para montagem cilíndrica compacta.</div>
                      <div><strong className="text-indigo-400 font-mono">DFSV:</strong> Para aplicações que exigem partida dupla, avanço rápido e alta capacidade de carga.</div>
                    </div>
                  </div>
                </div>

                {/* Filtros e Busca da Tabela de Siglas */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-mono">
                    <span className="text-slate-500 px-2 py-0.5 font-sans">Filtrar:</span>
                    {[
                      { id: 'todos', label: 'Todas (18)' },
                      { id: 'Flangeada', label: 'Flangeadas (F)' },
                      { id: 'Cilíndrica', label: 'Cilíndricas (R)' },
                      { id: 'Quadrada', label: 'Quadrada (SSV)' },
                      { id: 'Especial', label: 'Especiais (OF/DF/PFD)' }
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setSiglaCategoryFilter(f.id)}
                        className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          siglaCategoryFilter === f.id
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Input de busca rápida de sigla */}
                  <div className="relative min-w-[200px] max-w-xs flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={siglaSearch}
                      onChange={e => setSiglaSearch(e.target.value)}
                      placeholder="Buscar por sigla ou característica..."
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Tabela Interativa de Siglas */}
                <div className="overflow-x-auto border border-slate-800 rounded-xl">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-900/90 text-slate-400 uppercase text-[11px] border-b border-slate-800">
                      <tr>
                        <th className="py-2.5 px-3">Sigla</th>
                        <th className="py-2.5 px-3">Tipo de Castanha & Flange</th>
                        <th className="py-2.5 px-3">Configuração</th>
                        <th className="py-2.5 px-3">Sistema de Recirculação</th>
                        <th className="py-2.5 px-3 font-sans">Aplicação Recomendada</th>
                        {onSelectSeries && <th className="py-2.5 px-3 text-right">Ação</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-sans">
                      {ROLLED_NUT_MODELS
                        .filter(item => {
                          const matchesCat = siglaCategoryFilter === 'todos' || item.category === siglaCategoryFilter;
                          const term = siglaSearch.trim().toUpperCase();
                          const matchesSearch = !term || item.sigla.includes(term) || item.desc.toUpperCase().includes(term) || item.app.toUpperCase().includes(term);
                          return matchesCat && matchesSearch;
                        })
                        .map(item => {
                          const isCurrentActive = series === item.sigla;
                          return (
                            <tr 
                              key={item.sigla}
                              className={`hover:bg-slate-800/40 transition-colors ${isCurrentActive ? 'bg-blue-950/30' : ''}`}
                            >
                              <td className="py-2.5 px-3 font-mono">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                                  item.sigla === 'RSI'
                                    ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                    : item.flanged
                                    ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                    : 'bg-purple-950 text-purple-300 border border-purple-800'
                                }`}>
                                  {item.sigla}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-slate-200">
                                <div className="font-semibold text-xs text-white">
                                  {item.tipo}
                                </div>
                                <div className="text-[11px] text-slate-400 font-mono">
                                  {item.flanged ? 'Com Flange' : 'Sem Flange (Cilíndrica / R)'}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 text-slate-300">
                                <span className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                                  item.dual
                                    ? 'bg-purple-950 text-purple-300 border border-purple-800/60'
                                    : 'bg-slate-800 text-slate-300'
                                }`}>
                                  {item.config}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-cyan-300 font-mono text-[11px]">
                                {item.circ}
                              </td>
                              <td className="py-2.5 px-3 text-slate-300 text-xs">
                                {item.app}
                              </td>
                              {onSelectSeries && (
                                <td className="py-2.5 px-3 text-right font-mono">
                                  <button
                                    onClick={() => onSelectSeries(item.sigla)}
                                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer inline-flex items-center gap-1 ${
                                      isCurrentActive
                                        ? 'bg-blue-600 text-white shadow'
                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white'
                                    }`}
                                  >
                                    {isCurrentActive ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        <span>Ativa</span>
                                      </>
                                    ) : (
                                      <>
                                        <span>Selecionar</span>
                                        <ArrowRight className="w-3 h-3" />
                                      </>
                                    )}
                                  </button>
                                </td>
                              )}
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>

                {/* Matriz Técnica Completa de Códigos (Seções 1 a 4) */}
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">
                      Matriz Técnica Adicional de Códigos de Encomenda (Página 36)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    {/* Seção 1: Roscas e Voltas */}
                    <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-cyan-400 font-bold uppercase tracking-wider block border-b border-slate-800 pb-1.5 font-sans">
                        1. Roscas, Sentido & Códigos de Voltas
                      </span>
                      <ul className="space-y-2 text-slate-300 font-sans">
                        <li className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded bg-slate-800 text-slate-200 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">R</span>
                          <div>
                            <strong>R / L:</strong> Sentido da rosca. <strong>R = Rosca Direita</strong> (padrão mundial) | <strong>L = Rosca Esquerda</strong>.
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded bg-slate-800 text-slate-200 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">d-l</span>
                          <div>
                            <strong>Diâmetro e Passo:</strong> Ex: 25-05 = Ø25mm nominal com passo de 5mm por rotação.
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded bg-emerald-950 text-emerald-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">Bx</span>
                          <div>
                            <strong>Código de Voltas:</strong>
                            <div className="text-xs text-slate-400 mt-0.5">
                              • <strong>A:</strong> 1.5 voltas por circuito (A1 = 1.5×1, A2 = 1.5×2)<br/>
                              • <strong>B:</strong> 2.5 voltas por circuito (B1 = 2.5×1, B2 = 2.5×2, B3 = 2.5×3)<br/>
                              • <strong>C:</strong> 3.5 voltas por circuito (C1 = 3.5×1, C2 = 3.5×2)<br/>
                              • <strong>T:</strong> 1 volta fechada por defletor interno (T1, T2, T3, T4)
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>

                    {/* Seção 2: Raspadores e Vedações */}
                    <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-cyan-400 font-bold uppercase tracking-wider block border-b border-slate-800 pb-1.5 font-sans">
                        2. Sistema de Vedações & Raspadores (Wiper)
                      </span>
                      <ul className="space-y-2 text-slate-300 font-sans">
                        <li className="flex items-start gap-2">
                          <span className="w-7 h-5 rounded bg-slate-800 text-slate-200 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">WW</span>
                          <div>
                            <strong>WW (ou RR):</strong> Raspadores em ambas as extremidades com lábio de vedação elastomérico contra poeira e cavacos finos.
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-7 h-5 rounded bg-slate-800 text-slate-200 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">SS</span>
                          <div>
                            <strong>SS:</strong> Raspadores do tipo labirinto (sem atrito de contato, ideal para altíssima velocidade).
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-7 h-5 rounded bg-slate-800 text-slate-200 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">ZZ</span>
                          <div>
                            <strong>ZZ:</strong> Raspadores metálicos com anéis raspadores adicionais de proteção contra fagulhas e cavacos incandescentes.
                          </div>
                        </li>
                      </ul>
                    </div>

                    {/* Seção 3: Precisão e Pré-Carga */}
                    <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-2 sm:col-span-2">
                      <span className="text-cyan-400 font-bold uppercase tracking-wider block border-b border-slate-800 pb-1.5 font-sans">
                        3. Classes de Precisão & Graus de Pré-Carga
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 font-sans">
                        <div>
                          <strong className="text-white">Classes de Precisão:</strong>
                          <ul className="mt-1 space-y-1 text-slate-300 text-xs">
                            <li>• <strong>Retificados (Ground):</strong> C0 (3.5μm), C1 (5μm), C2 (7μm), C3 (8μm), C5 (18μm/300mm).</li>
                            <li>• <strong>Laminados (Rolled):</strong> C7 (50μm/300mm), C10 (210μm/300mm).</li>
                          </ul>
                        </div>
                        <div>
                          <strong className="text-white">Grau de Pré-Carga Axial:</strong>
                          <ul className="mt-1 space-y-1 text-slate-300 text-xs">
                            <li>• <strong>P0:</strong> Folga normal (~0.03mm) para transporte geral.</li>
                            <li>• <strong>P1:</strong> Folga zero / leve pré-carga (1-2% C).</li>
                            <li>• <strong>P2:</strong> Pré-carga média (3-5% C) com rigidez elevada.</li>
                            <li>• <strong>P3:</strong> Pré-carga pesada (8-10% C) para usinagem pesada.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INTERACTIVE CODE TESTER */}
          {activeSubTab === 'interactive' && (
            <div className="space-y-3 bg-slate-950/80 p-4 rounded-xl border border-slate-800 font-sans">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white font-mono">
                    SIMULADOR INTERATIVO DE CÓDIGO DE ENCOMENDA
                  </h4>
                  <p className="text-xs text-slate-400">
                    Digite qualquer código HIWIN para decodificar instantaneamente segundo a Página 36.
                  </p>
                </div>

                {/* Quick Examples */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="text-slate-500">Exemplos:</span>
                  {['RSI 20-05B2', 'FSV 25-05B1', 'FDI 32-10B2', 'FSW 40-10B2'].map(ex => (
                    <button
                      key={ex}
                      onClick={() => setCustomCodeInput(ex)}
                      className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-500 cursor-pointer"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={customCodeInput}
                  onChange={e => setCustomCodeInput(e.target.value)}
                  placeholder="Ex: RSI 25-05B2-R-WW-C5 ou FDI 32-10B2..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-bold border-b border-slate-800 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Resultado da Análise da Página 36 para: <span className="text-cyan-300">{parsedCustom.raw}</span></span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px] uppercase font-sans">Formato do Corpo</span>
                    <strong className={parsedCustom.isRound ? 'text-amber-400' : 'text-blue-400'}>
                      {parsedCustom.isRound ? 'Round (Cilíndrica SEM Flange - RSI)' : 'Flanged (Flangeada com Furação)'}
                    </strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px] uppercase font-sans">Configuração de Castanhas</span>
                    <strong className={parsedCustom.isDouble ? 'text-purple-400' : 'text-emerald-400'}>
                      {parsedCustom.isDouble ? 'Dual (Dupla com Pré-Carga / Folga Zero)' : 'Single (Simples Monobloco)'}
                    </strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px] uppercase font-sans">Recirculação das Esferas</span>
                    <strong className="text-cyan-400">
                      {parsedCustom.circType === 'V' ? 'Tubos Externos' : parsedCustom.circType === 'W' ? 'Tubo Embutido Submerso' : 'Defletor Interno'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
