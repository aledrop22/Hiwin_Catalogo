import React from 'react';
import { BallScrewNut } from '../types';
import { X, Check, BarChart2 } from 'lucide-react';

interface ComparisonDrawerProps {
  compareList: BallScrewNut[];
  onRemove: (nut: BallScrewNut) => void;
  onClear: () => void;
  onSelectNut: (nut: BallScrewNut) => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  compareList,
  onRemove,
  onClear,
  onSelectNut
}) => {
  if (compareList.length === 0) return null;

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-4 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg">
            <BarChart2 className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-white font-mono">
            Comparador Lado a Lado ({compareList.length} modelos selecionados)
          </h4>
        </div>
        <button
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-rose-400 font-mono transition-colors"
        >
          Limpar Comparação
        </button>
      </div>

      <div className="overflow-x-auto mt-3">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-800">
              <th className="py-2 pr-4 text-slate-500 font-sans">Parâmetro / Modelo</th>
              {compareList.map(nut => (
                <th key={nut.Modelo} className="py-2 px-3 text-cyan-400 font-bold">
                  <div className="flex items-center justify-between gap-2">
                    <span 
                      onClick={() => onSelectNut(nut)} 
                      className="cursor-pointer hover:underline"
                    >
                      {nut.Modelo}
                    </span>
                    <button
                      onClick={() => onRemove(nut)}
                      className="text-slate-500 hover:text-rose-400"
                      title="Remover"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Ø Nominal (mm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3 font-bold">{n.Nominal}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Passo do Fuso (mm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3 text-cyan-400 font-bold">{n.Passo}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Carga Dinâmica C (kgf)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3 font-bold text-slate-100">{parseInt(n.Carga_Din_C).toLocaleString()}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Carga Estática Co (kgf)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3">{parseInt(n.Carga_Est_Co).toLocaleString()}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Rigidez K (kgf/μm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3 text-emerald-400">{n.Rigidez_K}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Diâmetro Corpo D (mm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3">Ø{n.D}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Comprimento Total L (mm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3">{n.L}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Flange F × T (mm)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3">Ø{n.F} × {n.T}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Furação PCD (BCD_E)</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3 text-amber-400">Ø{n.BCD_E}</td>)}
            </tr>
            <tr>
              <td className="py-2 pr-4 text-slate-400 font-sans">Circuitos / Voltas</td>
              {compareList.map(n => <td key={n.Modelo} className="py-2 px-3">{n.Circuitos}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
