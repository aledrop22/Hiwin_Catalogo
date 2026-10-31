import React, { useState } from 'react';
import { BallScrewNut } from '../types';
import { generateCadDesignTable, generateCadParametricScript } from '../utils/engineering';
import { generateNativeDxfString, downloadDxfFile } from '../utils/dxfGenerator';
import { X, Copy, Check, Download, FileSpreadsheet, Terminal, Code2, Database, Compass } from 'lucide-react';
import Papa from 'papaparse';

interface SolidWorksExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  catalog: BallScrewNut[];
  selectedNut: BallScrewNut;
}

export const SolidWorksExportModal: React.FC<SolidWorksExportModalProps> = ({
  isOpen,
  onClose,
  catalog,
  selectedNut
}) => {
  const [activeTab, setActiveTab] = useState<'cad_table' | 'dxf' | 'cad_script' | 'python' | 'rawcsv'>('cad_table');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // CAD Parametric Table CSV content
  const cadTableCsv = generateCadDesignTable(catalog);

  // Native DXF string
  const dxfContent = generateNativeDxfString(selectedNut);

  // Parametric Script for active nut
  const cadScript = generateCadParametricScript(selectedNut);

  // Python ETL automation script
  const pythonScript = `"""
Automação de Extração e Padronização do Catálogo HIWIN
Converte dados densos do catálogo técnico PDF em CSV padronizado ("Fonte Única de Dados")
compatível com aplicações web e rotinas de modelagem CAD 2D/3D.
"""
import pandas as pd

# Colunas padrão GD&T e mecânicas da HIWIN
colunas_padrao = [
    'Modelo', 'Nominal', 'Passo', 'Dia_Esfera', 'PCD', 'RD', 
    'Circuitos', 'Rigidez_K', 'Carga_Din_C', 'Carga_Est_Co', 
    'D', 'L', 'F', 'T', 'BCD_E', 'W', 'H', 'X', 'Y', 'Z', 'S'
]

def process_hiwin_catalog(input_file='raw_fsv_data.txt', output_file='fsv_catalog_clean.csv'):
    print(f"Lendo dados brutos de: {input_file}...")
    
    # Leitura com separador customizado (ex: pipe | ou vírgula)
    df = pd.read_csv(input_file, sep=',', names=colunas_padrao, header=0)
    
    # Limpeza de espaços em branco nas colunas de texto
    df = df.apply(lambda x: x.str.strip() if x.dtype == "object" else x)
    
    # Converte colunas numéricas para float/int garantindo precisão de engenharia
    numeric_cols = ['Nominal', 'Passo', 'Dia_Esfera', 'PCD', 'RD', 'Rigidez_K', 'Carga_Din_C', 'Carga_Est_Co', 'D', 'L', 'F', 'T', 'BCD_E']
    for col in numeric_cols:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors='ignore')
            
    # Salva o arquivo CSV padronizado
    df.to_csv(output_file, index=False, encoding='utf-8')
    print(f"Sucesso: {len(df)} modelos HIWIN exportados para {output_file}!")
    return df

if __name__ == "__main__":
    df = process_hiwin_catalog()
    print(df.head())
`;

  // Raw CSV
  const rawCsv = Papa.unparse(catalog);

  const getCurrentText = () => {
    switch (activeTab) {
      case 'cad_table':
        return cadTableCsv;
      case 'dxf':
        return dxfContent;
      case 'cad_script':
        return cadScript;
      case 'python':
        return pythonScript;
      case 'rawcsv':
        return rawCsv;
    }
  };

  const getFileName = () => {
    switch (activeTab) {
      case 'cad_table':
        return 'HIWIN_Tabela_Parametrica_CAD.csv';
      case 'dxf':
        return `HIWIN_${selectedNut.Series || 'FSV'}_${selectedNut.Modelo}_2D.dxf`;
      case 'cad_script':
        return `HIWIN_${selectedNut.Modelo}_param.scr`;
      case 'python':
        return 'process_hiwin_catalog.py';
      case 'rawcsv':
        return 'fsv_catalog_clean.csv';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCurrentText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (activeTab === 'dxf') {
      downloadDxfFile(selectedNut);
      return;
    }
    const text = getCurrentText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = getFileName();
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in notranslate" translate="no">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base font-mono">
                Central de Exportação e Integração CAD
              </h3>
              <p className="text-xs text-slate-400">
                Geração de arquivos paramétricos, tabelas de dados e modelos vetoriais para modelagem CAD 2D e 3D
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-2.5 bg-slate-950/40 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('cad_table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-mono cursor-pointer ${
                activeTab === 'cad_table'
                  ? 'bg-blue-600 text-white font-medium shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Tabela Paramétrica CAD (.csv)
            </button>
            <button
              onClick={() => setActiveTab('dxf')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-mono cursor-pointer ${
                activeTab === 'dxf'
                  ? 'bg-cyan-600 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Desenho Vetorial CAD (.dxf)
            </button>
            <button
              onClick={() => setActiveTab('cad_script')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-mono cursor-pointer ${
                activeTab === 'cad_script'
                  ? 'bg-blue-600 text-white font-medium shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              Script Paramétrico CAD (.scr)
            </button>
            <button
              onClick={() => setActiveTab('rawcsv')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-mono cursor-pointer ${
                activeTab === 'rawcsv'
                  ? 'bg-blue-600 text-white font-medium shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              Catálogo CSV Completo
            </button>
            <button
              onClick={() => setActiveTab('python')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-mono cursor-pointer ${
                activeTab === 'python'
                  ? 'bg-blue-600 text-white font-medium shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Script Python ETL
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 cursor-pointer font-mono text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copiar Código
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors shadow-md shadow-cyan-600/20 cursor-pointer font-mono text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              Baixar {getFileName()}
            </button>
          </div>
        </div>

        {/* Informational Banner */}
        <div className="px-6 py-2.5 bg-blue-950/30 border-b border-blue-900/30 text-[11px] text-blue-300 font-mono">
          {activeTab === 'cad_table' && (
            <span>
              💡 <strong>Instrução para Modelagem Paramétrica CAD:</strong> No seu software CAD 3D, crie uma peça com dimensões nomeadas (`D1`, `D2`, etc.) e importe este arquivo CSV como tabela de projeto / família de peças. Todos os {catalog.length} modelos virarão configurações automáticas instantâneas!
            </span>
          )}
          {activeTab === 'dxf' && (
            <span>
              💡 <strong>Instrução para Arquivo DXF:</strong> Arquivo vetorial 2D padronizado contendo o perfil frontal, furação da flange e corte longitudinal com cotas nominais para importação direta em qualquer sistema CAD.
            </span>
          )}
          {activeTab === 'cad_script' && (
            <span>
              💡 <strong>Instrução para Execução de Script CAD:</strong> No seu ambiente CAD, execute este arquivo <code className="bg-slate-800 px-1 py-0.5 rounded text-cyan-300">.scr</code> para gerar automaticamente os círculos da flange e corte longitudinal com cotas exatas do modelo <strong>{selectedNut.Modelo}</strong>.
            </span>
          )}
          {activeTab === 'rawcsv' && (
            <span>
              💡 <strong>Fonte de Dados:</strong> Arquivo CSV puro (modelos de Ø16mm a Ø100mm) com todas as cotas GD&T e capacidades de carga para integração direta de banco de dados.
            </span>
          )}
          {activeTab === 'python' && (
            <span>
              💡 <strong>Rotina de Automação em Python:</strong> Pipeline com Pandas para converter e limpar arquivos TXT ou OCR extraídos de tabelas PDF em CSV padronizado de engenharia.
            </span>
          )}
        </div>

        {/* Code / Text Area */}
        <div className="flex-1 overflow-auto p-6 bg-slate-950 font-mono text-xs text-slate-300">
          <pre className="whitespace-pre overflow-x-auto leading-relaxed">
            {getCurrentText()}
          </pre>
        </div>
      </div>
    </div>
  );
};
