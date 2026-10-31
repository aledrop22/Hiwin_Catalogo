import React, { useState, useMemo } from 'react';
import { BallScrewNut, EngineeringCalculationInput, MountSupportType } from '../types';
import { calculateBallscrewPerformance, MOUNT_FACTORS } from '../utils/engineering';
import { Calculator, ShieldCheck, AlertTriangle, Activity, Gauge, RefreshCw, Zap } from 'lucide-react';

interface EngineeringCalculatorProps {
  nut: BallScrewNut;
}

export const EngineeringCalculator: React.FC<EngineeringCalculatorProps> = ({ nut }) => {
  const [inputs, setInputs] = useState<EngineeringCalculationInput>({
    strokeLengthMm: 500,
    totalLengthMm: 750,
    mountType: 'fixed-supported',
    rpm: 1500,
    axialLoadKgf: 300,
    preloadPercentage: 6
  });

  const perf = useMemo(() => {
    return calculateBallscrewPerformance(nut, inputs);
  }, [nut, inputs]);

  const handleInputChange = (field: keyof EngineeringCalculationInput, value: any) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 text-base">
              Dimensionamento Mecânico HIWIN (Capítulo 4)
            </h3>
            <p className="text-xs text-slate-400">
              Cálculo de Flambagem, Velocidade Crítica, Vida Útil e Torque de Acionamento
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-500 font-mono">Modelo Ativo</span>
          <p className="text-sm font-bold text-cyan-400 font-mono">{nut.Modelo}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Parametric Inputs Column */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
          <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
            Condições Operacionais de Entrada
          </h4>

          {/* Mount Type */}
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              Método de Fixação dos Mancais (M29-M32)
            </label>
            <select
              value={inputs.mountType}
              onChange={e => handleInputChange('mountType', e.target.value as MountSupportType)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {Object.entries(MOUNT_FACTORS).map(([key, factor]) => (
                <option key={key} value={key}>
                  {factor.labelPt} (Nf={factor.nf}, Mf={factor.mf})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Total Length Lt */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Comprimento Lt (mm)
              </label>
              <input
                type="number"
                min="100"
                max="6000"
                step="50"
                value={inputs.totalLengthMm}
                onChange={e => handleInputChange('totalLengthMm', parseFloat(e.target.value) || 100)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>

            {/* Stroke / Curso */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Curso Útil (mm)
              </label>
              <input
                type="number"
                min="50"
                max="5000"
                step="50"
                value={inputs.strokeLengthMm}
                onChange={e => handleInputChange('strokeLengthMm', parseFloat(e.target.value) || 50)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* RPM */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Rotação Máx. (RPM)
              </label>
              <input
                type="number"
                min="50"
                max="6000"
                step="50"
                value={inputs.rpm}
                onChange={e => handleInputChange('rpm', parseFloat(e.target.value) || 50)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>

            {/* Axial Load */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Carga Axial Fa (kgf)
              </label>
              <input
                type="number"
                min="10"
                max="30000"
                step="20"
                value={inputs.axialLoadKgf}
                onChange={e => handleInputChange('axialLoadKgf', parseFloat(e.target.value) || 10)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          {/* Preload Percentage */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-slate-400">Pré-carga (% de C dinâmica)</span>
              <span className="text-cyan-400 font-mono font-medium">{inputs.preloadPercentage}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={inputs.preloadPercentage}
              onChange={e => handleInputChange('preloadPercentage', parseFloat(e.target.value) || 0)}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              HIWIN recomenda 4%~8% para média/alta rigidez sem elevação térmica excessiva.
            </p>
          </div>
        </div>

        {/* Results & Engineering Metrics Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Card 1: Velocidade Crítica */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-blue-400" />
                  Velocidade Crítica (Np)
                </span>
                {perf.isSpeedSafe ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/40">
                    <ShieldCheck className="w-3 h-3" /> Seguro
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-800/40">
                    <AlertTriangle className="w-3 h-3" /> Excede Np
                  </span>
                )}
              </div>
              <div className="text-xl font-bold font-mono text-slate-100">
                {perf.maxAllowableSpeedRpm.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">rpm máx.</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-mono">
                Nc teórica: {perf.criticalSpeedRpm.toLocaleString()} rpm (Fórmula M31-M32)
              </div>
            </div>

            {/* Card 2: Flambagem */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-amber-400" />
                  Carga de Flambagem (Fp)
                </span>
                {perf.isBucklingSafe ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/40">
                    <ShieldCheck className="w-3 h-3" /> Seguro
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-800/40">
                    <AlertTriangle className="w-3 h-3" /> Risco de Flambagem
                  </span>
                )}
              </div>
              <div className="text-xl font-bold font-mono text-slate-100">
                {perf.maxAllowableBucklingKgf.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">kgf máx.</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-mono">
                Fk crítica: {perf.bucklingLoadKgf.toLocaleString()} kgf (Fórmula M29-M30)
              </div>
            </div>

            {/* Card 3: Vida Útil Nominal Lh */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-purple-400" />
                  Expectativa de Vida Útil (Lh)
                </span>
                <span className="text-[11px] text-cyan-400 font-mono">
                  {perf.nominalLifeRevs > 1e7 ? 'Excelente' : 'Normal'}
                </span>
              </div>
              <div className="text-xl font-bold font-mono text-slate-100">
                {perf.nominalLifeHours.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">horas</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-mono">
                {(perf.nominalLifeRevs / 1e6).toFixed(1)} × 10⁶ revs @ {inputs.rpm} rpm (M13-M15)
              </div>
            </div>

            {/* Card 4: Torque e Eficiência */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-yellow-400" />
                  Torque de Acionamento (Ta)
                </span>
                <span className="text-[11px] text-emerald-400 font-mono">
                  η = {(perf.mechanicalEfficiency * 100).toFixed(1)}%
                </span>
              </div>
              <div className="text-xl font-bold font-mono text-slate-100">
                {perf.driveTorqueNm} <span className="text-xs text-slate-400 font-sans font-normal">N.m</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-mono">
                {perf.driveTorqueKgfMm} kgf-mm | Ângulo α: {perf.leadAngleDeg}° (M19)
              </div>
            </div>
          </div>

          {/* Dm-N Limit check strip */}
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono font-medium text-slate-300">Valor Dm-N:</span>
              <span className="font-mono text-cyan-400 font-bold">{perf.dmNValue.toLocaleString()}</span>
              <span className="text-slate-500 text-[11px]">
                (Limite padrão: 70.000 | Alta velocidade: 180.000)
              </span>
            </div>
            {perf.isDmNSafe ? (
              <span className="text-emerald-400 text-[11px] font-medium bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40 shrink-0">
                Dentro do Limite Padrão
              </span>
            ) : (
              <span className="text-amber-400 text-[11px] font-medium bg-amber-950/50 px-2 py-0.5 rounded border border-amber-800/40 shrink-0">
                Requer Tipo Específico Dm-N
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
