import React, { useState } from 'react';
import { HIWIN_PRODUCT_HIERARCHY, HiwinProductDef } from '../data/hiwinProductHierarchy';
import { PRODUCT_REAL_IMAGES, CATEGORY_BANNER_IMAGES } from '../data/productImages';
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
  ChevronRight,
  GitCompare,
  Eye,
  Award,
  Globe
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
  'robos-cartesianos': Move3d,
  'concorrencia-intercambiabilidade': GitCompare
};

export const HomePage: React.FC<HomePageProps> = ({ onSelectProduct }) => {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (productId: string) => {
    setImageErrors(prev => ({ ...prev, [productId]: true }));
  };

  return (
    <div className="space-y-12 animate-fadeIn w-full max-w-7xl mx-auto pb-14 text-slate-100 notranslate" translate="no">
      {/* ========================================================================= */}
      {/* PORTAL HERO BANNER 8K: Automação, Robótica & Engenharia de Precisão HIWIN */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden bg-slate-950 p-6 sm:p-10 lg:p-12 rounded-3xl border border-slate-800 shadow-2xl w-full">
        {/* Background 8K Ultra-HD Industrial Photo */}
        <div 
          className="absolute inset-0 bg-cover bg-center filter brightness-50 opacity-35 pointer-events-none scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url(${CATEGORY_BANNER_IMAGES.hero.bannerUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60 pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-16 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-cyan-500/40 text-xs font-mono text-cyan-400 shadow-lg shadow-cyan-950/40">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="font-bold tracking-wider uppercase">Portal Técnico de Engenharia & Automação HIWIN</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-sans w-full leading-tight">
            Tecnologia de Movimento Linear & Robótica Industrial
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans max-w-4xl">
            Catálogo técnico completo com parametrização dimensional, capacidades de carga conforme normas internacionais DIN e ISO, 
            diagramas 2D vetoriais interativos e estudo de intercambiabilidade técnica com os principais fabricantes mundiais.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 text-xs font-mono text-slate-300">
            <span className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>16 Linhas de Produtos & Automação</span>
            </span>
            <span className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Normas DIN 69051, DIN 645-1 e ISO</span>
            </span>
            <span className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>Equivalência Multimarcas (THK, NSK, Rexroth, TBI, PMI)</span>
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SEÇÕES DE PRODUTOS DA HIERARQUIA HIWIN                                    */}
      {/* ========================================================================= */}
      <div className="space-y-14">
        {HIWIN_PRODUCT_HIERARCHY.map(category => {
          const isLinear = category.id === 'movimentacao_linear';
          const isDrive = category.id === 'acionamento_controle';
          const isRobotics = category.id === 'robotica_industrial';
          const isComparison = category.id === 'estudo_concorrencia';

          const badgeBg = isLinear
            ? 'bg-blue-950/90 text-blue-300 border-blue-800/60'
            : isDrive
            ? 'bg-amber-950/90 text-amber-300 border-amber-800/60'
            : isRobotics
            ? 'bg-purple-950/90 text-purple-300 border-purple-800/60'
            : 'bg-indigo-950/90 text-indigo-300 border-indigo-800/60';

          const barColor = isLinear
            ? 'bg-blue-500'
            : isDrive
            ? 'bg-amber-500'
            : isRobotics
            ? 'bg-purple-500'
            : 'bg-indigo-500';

          return (
            <div key={category.id} className="space-y-5">
              {/* Category Header with Title & Subtitle */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-7 rounded-full ${barColor}`}></span>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg sm:text-xl font-black text-white font-mono uppercase tracking-wide">
                        {category.title}
                      </h2>
                      <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${badgeBg} font-bold`}>
                        {category.products.length} {category.products.length === 1 ? 'Linha' : 'Linhas'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Grid of Squares / Product Cards with 4K Ultra-HD Photos */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${
                isLinear 
                  ? 'lg:grid-cols-3 xl:grid-cols-5' 
                  : isDrive 
                  ? 'lg:grid-cols-3 xl:grid-cols-4' 
                  : isRobotics 
                  ? 'lg:grid-cols-3'
                  : 'lg:grid-cols-1 max-w-2xl'
              } gap-4`}>
                {category.products.map(product => {
                  const Icon = PRODUCT_ICON_MAP[product.id] || Compass;
                  const isSpecial = product.id === 'fusos-esferas';
                  const isCompCard = product.id === 'concorrencia-intercambiabilidade';
                  const imgData = PRODUCT_REAL_IMAGES[product.id];
                  const hasError = imageErrors[product.id];

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product.id)}
                      className={`group relative rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer border overflow-hidden ${
                        isSpecial
                          ? 'bg-slate-900/90 border-cyan-500/50 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-950/60 hover:-translate-y-1 ring-1 ring-cyan-500/30'
                          : isCompCard
                          ? 'bg-slate-900/90 border-indigo-500/50 hover:border-indigo-400 hover:shadow-2xl hover:shadow-indigo-950/60 hover:-translate-y-1 ring-1 ring-indigo-500/30'
                          : 'bg-slate-900/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-950/60 hover:-translate-y-1'
                      }`}
                    >
                      {/* Top: 4K Real Photo Frame with Badges */}
                      <div>
                        <div className="relative w-full h-40 sm:h-44 rounded-xl overflow-hidden mb-3 bg-slate-950 border border-slate-800 shadow-inner">
                          {imgData?.imageUrl && !hasError ? (
                            <img 
                              src={imgData.imageUrl} 
                              alt={imgData.alt || product.name}
                              referrerPolicy="no-referrer"
                              onError={() => handleImageError(product.id)}
                              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 text-slate-500 p-4 space-y-2">
                              <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-cyan-400">
                                <Icon className="w-6 h-6" />
                              </div>
                              <span className="text-[10px] font-mono text-slate-400">HIWIN Precision</span>
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent pointer-events-none" />

                          {/* Technical Badge Overlay (Left) */}
                          {imgData?.badge && (
                            <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono text-cyan-300 font-semibold shadow-md">
                              {imgData.badge}
                            </div>
                          )}

                          {/* 4K Resolution Pill Overlay (Right) */}
                          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono text-emerald-400 font-bold shadow-md">
                            {imgData?.resolution || '4K Ultra-HD'}
                          </div>

                          {/* Bottom info strip on photo */}
                          {imgData?.tagline && (
                            <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-slate-950/85 backdrop-blur-sm border border-slate-800 text-[10px] font-mono text-slate-300 truncate">
                              {imgData.tagline}
                            </div>
                          )}
                        </div>

                        {/* Title Row with Compact Product Icon */}
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                            isSpecial
                              ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/60'
                              : isCompCard
                              ? 'bg-indigo-950 text-indigo-400 border border-indigo-800/60'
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
                              className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-950/90 text-slate-300 rounded border border-slate-800"
                            >
                              {s.id}
                            </span>
                          ))}
                          {product.seriesList.length > 3 && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-950/60 text-slate-500 rounded">
                              +{product.seriesList.length - 3}
                            </span>
                          )}
                        </div>

                        <div className={`flex items-center justify-between text-xs font-mono font-semibold transition-colors ${
                          isCompCard ? 'text-indigo-400 group-hover:text-indigo-300' : 'text-cyan-400 group-hover:text-cyan-300'
                        }`}>
                          <span>{isCompCard ? 'Acessar Comparador' : 'Acessar Catálogo & CAD'}</span>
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
