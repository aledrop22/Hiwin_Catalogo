import React from 'react';
import { HIWIN_PRODUCT_HIERARCHY, HiwinProductDef } from '../data/hiwinProductHierarchy';
import { PRODUCT_REAL_IMAGES } from '../data/productImages';
import { 
  Compass, 
  RotateCw, 
  Boxes, 
  Disc, 
  Maximize2, 
  Zap, 
  Cpu, 
  Activity, 
  Minimize2, 
  Cog, 
  Bot, 
  Workflow, 
  Move3d, 
  ArrowRight, 
  Layers, 
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

interface HomePageProps {
  onSelectProduct: (productId: string) => void;
}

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
  'robos-cartesianos': Move3d
};

export const HomePage: React.FC<HomePageProps> = ({ onSelectProduct }) => {
  return (
    <div className="space-y-10 animate-fadeIn w-full max-w-7xl mx-auto pb-12">
      {/* Portal Hero Banner: Estendido até o fim da página em duas linhas */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl w-full">
        <div className="absolute -right-12 -top-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute right-1/3 -bottom-16 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 w-full space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>PORTAL TÉCNICO DE ENGENHARIA HIWIN</span>
          </div>

          {/* Título estendido ocupando a largura em 2 linhas harmônicas */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight font-sans w-full leading-tight">
            Catálogo Geral de Automação & Movimento Linear
          </h1>

          {/* Parágrafo explicativo estendido ocupando o comprimento da página em 2 linhas */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans w-full max-w-none">
            Selecione uma das linhas de produtos abaixo para consultar dimensões técnicas, parâmetros de capacidade de carga, decodificação de nomenclatura oficial de pedido e especificações completas de engenharia com arquivos CAD 2D.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              15 Linhas de Produtos Oficiais
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Parâmetros Conforme Norma DIN & ISO
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              Modelagem CAD 2D & Cotas Técnicas
            </span>
          </div>
        </div>
      </div>

      {/* 3 Categories Section */}
      <div className="space-y-12">
        {HIWIN_PRODUCT_HIERARCHY.map(category => {
          const isLinear = category.id === 'movimentacao_linear';
          const isDrive = category.id === 'acionamento_controle';
          const isRobotics = category.id === 'robotica_industrial';

          const badgeBg = isLinear
            ? 'bg-blue-950 text-blue-400 border-blue-800/60'
            : isDrive
            ? 'bg-amber-950 text-amber-400 border-amber-800/60'
            : 'bg-purple-950 text-purple-400 border-purple-800/60';

          const barColor = isLinear
            ? 'bg-blue-500'
            : isDrive
            ? 'bg-amber-500'
            : 'bg-purple-500';

          return (
            <div key={category.id} className="space-y-4">
              {/* Category Section Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-6 rounded-full ${barColor}`}></span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg sm:text-xl font-black text-white font-mono uppercase tracking-wide">
                        {category.title}
                      </h2>
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${badgeBg} font-bold`}>
                        {category.products.length} {category.products.length === 1 ? 'Produto' : 'Produtos'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Grid of Squares / Cards with Real Product Images */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${
                isLinear 
                  ? 'lg:grid-cols-3 xl:grid-cols-5' 
                  : isDrive 
                  ? 'lg:grid-cols-3 xl:grid-cols-4' 
                  : 'lg:grid-cols-3'
              } gap-4`}>
                {category.products.map(product => {
                  const Icon = PRODUCT_ICON_MAP[product.id] || Compass;
                  const isSpecial = product.id === 'fusos-esferas';
                  const imgData = PRODUCT_REAL_IMAGES[product.id];

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product.id)}
                      className={`group relative rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer border overflow-hidden ${
                        isSpecial
                          ? 'bg-slate-900/90 border-cyan-500/50 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-950/50 hover:-translate-y-1 ring-1 ring-cyan-500/20'
                          : 'bg-slate-900/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-950/60 hover:-translate-y-1'
                      }`}
                    >
                      {/* Top: Real Product Photo Frame */}
                      <div>
                        <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden mb-3 bg-slate-950 border border-slate-800">
                          {imgData?.imageUrl ? (
                            <img 
                              src={imgData.imageUrl} 
                              alt={imgData.alt || product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                              <Icon className="w-8 h-8" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none"></div>

                          {/* Technical Badge Overlay */}
                          {imgData?.badge && (
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/85 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono text-cyan-300 font-semibold shadow-sm">
                              {imgData.badge}
                            </div>
                          )}

                          {/* Series Count Pill Overlay */}
                          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/85 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono text-slate-300 font-bold shadow-sm">
                            {product.seriesList.length} {product.seriesList.length === 1 ? 'Série' : 'Séries'}
                          </div>
                        </div>

                        {/* Title Row with Compact Icon */}
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                            isSpecial
                              ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/60'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-white font-mono group-hover:text-cyan-300 transition-colors truncate">
                            {product.name}
                          </h3>
                        </div>

                        <p className="text-xs text-slate-400 font-sans line-clamp-2 leading-relaxed">
                          {product.tagline}
                        </p>
                      </div>

                      {/* Bottom Row: Sample Series Badges & Action Link */}
                      <div className="mt-4 pt-3 border-t border-slate-800/80">
                        <div className="flex flex-wrap gap-1 mb-2.5">
                          {product.seriesList.slice(0, 3).map((s, idx) => (
                            <span 
                              key={idx} 
                              className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-950/80 text-slate-400 rounded border border-slate-800"
                            >
                              {s.id}
                            </span>
                          ))}
                          {product.seriesList.length > 3 && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-950/40 text-slate-500 rounded">
                              +{product.seriesList.length - 3}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-xs font-mono font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                          <span>Acessar Catálogo</span>
                          <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

