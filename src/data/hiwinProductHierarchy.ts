import React from 'react';
import { 
  Compass, 
  Layers, 
  Cpu, 
  Bot, 
  RotateCw, 
  Zap, 
  Cog, 
  Activity, 
  Move3d, 
  Maximize2, 
  Minimize2, 
  CircleDot, 
  Disc,
  Boxes,
  Workflow,
  Radio
} from 'lucide-react';

export interface HiwinSubTab {
  id: string;
  label: string;
  badge?: string;
  iconName?: string;
}

export interface HiwinSeriesItem {
  id: string;
  name: string;
  desc: string;
  badge: string;
  features: string[];
  specs: Record<string, string | number>;
}

export interface HiwinProductDef {
  id: string;
  category: 'movimentacao_linear' | 'acionamento_controle' | 'robotica_industrial' | 'estudo_concorrencia';
  categoryLabel: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  tabs: HiwinSubTab[];
  seriesList: HiwinSeriesItem[];
  nomenclatureExample: {
    code: string;
    parts: { label: string; value: string; desc: string }[];
  };
  highlights: { title: string; desc: string }[];
}

export interface HiwinCategoryGroup {
  id: 'movimentacao_linear' | 'acionamento_controle' | 'robotica_industrial' | 'estudo_concorrencia';
  title: string;
  subtitle: string;
  iconName: string;
  products: HiwinProductDef[];
}

export const HIWIN_PRODUCT_HIERARCHY: HiwinCategoryGroup[] = [
  {
    id: 'movimentacao_linear',
    title: 'Movimentação Linear',
    subtitle: 'Guiamentos de alta precisão e transmissão mecânica',
    iconName: 'Compass',
    products: [
      {
        id: 'guias-lineares',
        category: 'movimentacao_linear',
        categoryLabel: 'Movimentação Linear',
        name: 'Guias Lineares',
        tagline: 'Linear Guideways de alta rigidez e capacidade de carga em 4 direções',
        description: 'Sistemas de trilhos e blocos de esferas ou rolos com alta rigidez, baixo coeficiente de atrito (0.002~0.004) e capacidade de carga auto-alinhante conforme norma DIN 645-1.',
        iconName: 'Compass',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_modelos', label: '1. Séries (HG, EG, MG, RG, WE)', badge: 'Catálogo' },
          { id: 'nomenclatura', label: '2. Nomenclatura HIWIN' },
          { id: 'cotas_cargas', label: '3. Cotas & Capacidade de Carga' },
          { id: 'precarga_lubrificacao', label: '4. Pré-Carga & Lubrificação' }
        ],
        seriesList: [
          {
            id: 'HG',
            name: 'Série HG — Alta Carga',
            desc: 'Guias padrão para centros de usinagem, fresadoras e automação pesada',
            badge: 'Padrão Heavy',
            features: ['Arranjo em X (face-to-face) auto-alinhante', 'Capacidade de carga igual nas 4 direções', 'Tamanhos de 15 a 65mm'],
            specs: { 'Tamanhos': '15, 20, 25, 30, 35, 45, 55, 65', 'Carga Dinâmica C': '11.38 a 208.36 kN', 'Carga Estática C0': '16.97 a 322.0 kN', 'Classe Precisão': 'C, H, P, SP, UP', 'Pré-carga': 'Z0, ZA, ZB' }
          },
          {
            id: 'EG',
            name: 'Série EG — Perfil Baixo',
            desc: 'Guias compactas para equipamentos de montagem, semicondutores e automação compacta',
            badge: 'Compacta',
            features: ['Altura reduzida para espaços confinados', 'Excelente rigidez em momento de tombamento', 'Tamanhos de 15 a 35mm'],
            specs: { 'Tamanhos': '15, 20, 25, 30, 35', 'Carga Dinâmica C': '5.35 a 37.83 kN', 'Carga Estática C0': '9.4 a 69.84 kN', 'Classe Precisão': 'C, H, P, SP, UP', 'Pré-carga': 'Z0, ZA, ZB' }
          },
          {
            id: 'MG',
            name: 'Série MGN / MGW — Miniatura',
            desc: 'Guias miniatura em aço inoxidável para equipamentos médicos, 3D e laboratórios',
            badge: 'Miniatura Inox',
            features: ['Construção em Aço Inox martensítico', 'Design gótico de contato de arco a 45°', 'Tamanhos de 2 a 15mm'],
            specs: { 'Tamanhos': '2, 3, 5, 7, 9, 12, 15', 'Carga Dinâmica C': '0.19 a 8.93 kN', 'Carga Estática C0': '0.38 a 13.38 kN', 'Classe Precisão': 'C, H, P', 'Pré-carga': 'ZF, Z0, Z1' }
          },
          {
            id: 'RG',
            name: 'Série RG — Rolos Cilíndricos',
            desc: 'Ultra-alta rigidez e extrema capacidade de carga para mandrilhadoras e corte pesado',
            badge: 'Ultra Rigidez',
            features: ['Substituição de esferas por rolos cilíndricos', 'Linha de contato linear (deformação mínima)', 'Tamanhos de 25 a 65mm'],
            specs: { 'Tamanhos': '25, 30, 35, 45, 55, 65', 'Carga Dinâmica C': '27.7 a 275.3 kN', 'Carga Estática C0': '57.1 a 589.0 kN', 'Classe Precisão': 'H, P, SP, UP', 'Pré-carga': 'ZA, ZB, ZC' }
          },
          {
            id: 'WE',
            name: 'Série WE — Trilho Largo',
            desc: 'Trilho largo de alta resistência a momentos fletores para aplicações mono-trilho',
            badge: 'Trilho Largo',
            features: ['Resistência máxima ao momento estático MR', 'Permite montagem com 1 único trilho', 'Tamanhos 17, 21, 27, 35, 50'],
            specs: { 'Tamanhos': '17, 21, 27, 35, 50', 'Momento MR': '130 a 2.500 N·m', 'Carga Dinâmica C': '5.23 a 62.4 kN', 'Classe Precisão': 'C, H, P', 'Pré-carga': 'Z0, ZA' }
          }
        ],
        nomenclatureExample: {
          code: 'HGH 25 CA Z0 P - R 1000 - 20/20 P II + E2',
          parts: [
            { label: 'Série', value: 'HG', desc: 'Guia linear para cargas pesadas' },
            { label: 'Tipo de Bloco', value: 'H', desc: 'Bloco tipo quadrado alto (W=com abas)' },
            { label: 'Tamanho', value: '25', desc: 'Largura do trilho de 25 mm' },
            { label: 'Fixação', value: 'CA', desc: 'Carga pesada, fixação por cima' },
            { label: 'Pré-carga', value: 'Z0', desc: 'Pré-carga leve (0 a 0.02C)' },
            { label: 'Precisão', value: 'P', desc: 'Classe Precision (tolerância de altura ±0.02mm)' },
            { label: 'Comprimento', value: 'R 1000', desc: 'Comprimento do trilho de 1000 mm' },
            { label: 'Acessório', value: '+ E2', desc: 'Tanque de lubrificação automática autônomo' }
          ]
        },
        highlights: [
          { title: 'Quatro Vias de Carga Igual', desc: 'Capacidade idêntica nas direções radial, radial invertida e laterais.' },
          { title: 'Auto-Alinhamento', desc: 'Arranjo DF absorve pequenos erros de paralelismo na base da máquina.' },
          { title: 'Tecnologia SynchMotion (QH/QE/QR)', desc: 'Espaçadores entre esferas reduzem ruído acústico e dispersão de graxa.' }
        ]
      },
      {
        id: 'fusos-esferas',
        category: 'movimentacao_linear',
        categoryLabel: 'Movimentação Linear',
        name: 'Fusos de Esferas',
        tagline: 'Transmissão mecânica de esferas recirculantes de alto rendimento (>90%)',
        description: 'Módulo completo de engenharia com todas as 18 séries HIWIN, CAD 2D paramétrico com geometria real de furação e chanfros planos DIN 69051, renderização 3D, verificação de vida útil e compatibilidade de mancais.',
        iconName: 'RotateCw',
        tabs: [
          { id: 'todos', label: 'Visão Geral' },
          { id: 'atendimento', label: '1. Validação' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'catalogo_cad', label: '3. Catálogo / CAD 2D', badge: 'Principal' },
          { id: 'especificacoes', label: '4. Cotas & GD&T' },
          { id: 'calculadora', label: '5. Dimensionamento' },
          { id: 'comparador', label: '6. Comparador' }
        ],
        seriesList: [], // Managed by allHiwinSeries.ts
        nomenclatureExample: {
          code: 'R 25-05 K4 - FSV - C7 - 1000 - 0.05',
          parts: [
            { label: 'Sentido', value: 'R', desc: 'Rosca à Direita (Right Hand)' },
            { label: 'Diâmetro', value: '25', desc: 'Diâmetro nominal de 25 mm' },
            { label: 'Passo', value: '05', desc: 'Passo de avanço de 5 mm por rotação' },
            { label: 'Circuitos', value: 'K4', desc: '4 circuitos de recirculação de esferas' },
            { label: 'Série Castanha', value: 'FSV', desc: 'Castanha simples com flange e tubos salientes' },
            { label: 'Classe Precisão', value: 'C7', desc: 'Tolerância de passo ±50µm / 300mm' }
          ]
        },
        highlights: [
          { title: '18 Séries HIWIN Integradas', desc: 'FSV, FSW, FSI, FDI, FDV, RSI, FSB, FSC, PFD e especiais.' },
          { title: 'CAD 2D & Furações Reais', desc: 'Geometria com 4 furos planos DIN 69051 Forma B ou 6/8 furos circulares.' },
          { title: 'Cálculo de Flambagem & Rotação Crítica', desc: 'Verificação mecânica de velocidade e cargas admissíveis.' }
        ]
      },
      {
        id: 'mancais-fusos',
        category: 'movimentacao_linear',
        categoryLabel: 'Movimentação Linear',
        name: 'Mancais para Fusos de Esferas',
        tagline: 'Unidades de suporte fixas e apoiadas com rolamentos de contato angular',
        description: 'Mancais de suporte de alta rigidez pré-montados com rolamentos angulares Classe P5/P4 para absorver esforços axiais extremos em fusos de esferas com vedação labirinto integrada.',
        iconName: 'Boxes',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_fixas', label: '1. Séries Fixas (WBK, EK, BK, FK, AK)', badge: 'Lado Fixo' },
          { id: 'series_apoiadas', label: '2. Séries Apoiadas (EF, BF, FF, AF)', badge: 'Lado Livre' },
          { id: 'nomenclatura', label: '3. Nomenclatura & Códigos' },
          { id: 'usinagem_pontas', label: '4. Cotas & Usinagem de Pontas' }
        ],
        seriesList: [
          {
            id: 'WBK',
            name: 'Série WBK — Cargas Pesadas CNC',
            desc: 'Mancal fixo flangeado de ultra rigidez com rolamentos DF/DFD/DFF para centros de usinagem',
            badge: 'Pesado CNC',
            features: ['Conjuntos duplex/triplex/quadruplex', 'Pré-carga ajustada de fábrica', 'Retentores de alta vedação'],
            specs: { 'Diâmetros de Fuso': 'Ø15 a Ø40 mm', 'Montagem': 'Flange Redondo Face', 'Rolamento': 'Contato Angular 60°', 'Rigidez Axial': '750 a 2.450 N/µm' }
          },
          {
            id: 'BK',
            name: 'Série BK — Bloco Retangular Fixo',
            desc: 'Mancal fixo tipo pedestal para montagem em bases planas com furação vertical',
            badge: 'Pedestal Fixo',
            features: ['Montagem padrão DIN', 'Inclui porca de travamento retificada e anéis espaçadores', 'Tamanhos BK10 a BK40'],
            specs: { 'Diâmetros de Fuso': 'Ø10 a Ø40 mm', 'Montagem': 'Base Pedestal', 'Rolamento': 'Angular pré-carregado P5', 'Carga Axial Ca': '4.5 a 38.0 kN' }
          },
          {
            id: 'EK',
            name: 'Série EK — Fixo Compacto',
            desc: 'Mancal fixo ultra-compacto para atuadores e máquinas de espaço reduzido',
            badge: 'Compacto Fixo',
            features: ['Menor largura e altura de centro', 'Acabamento oxidado negro anticorrosão', 'Tamanhos EK06 a EK20'],
            specs: { 'Diâmetros de Fuso': 'Ø6 a Ø20 mm', 'Montagem': 'Pedestal Compacto', 'Rolamento': 'Contato Angular', 'Folga Axial': 'Zero (Pré-carregado)' }
          },
          {
            id: 'FK',
            name: 'Série FK — Flangeado Fixo',
            desc: 'Mancal fixo com flange circular para inserção direta em carcaças de máquinas',
            badge: 'Flange Fixo',
            features: ['Alojamento concêntrico mandrilhado', 'Fixação frontal com parafusos Allen', 'Tamanhos FK10 a FK30'],
            specs: { 'Diâmetros de Fuso': 'Ø10 a Ø30 mm', 'Montagem': 'Flange Frontal', 'Rolamento': 'Angular 45°', 'Carga Axial Ca': '4.5 a 29.5 kN' }
          },
          {
            id: 'BF_EF_FF',
            name: 'Séries Apoiadas (BF, EF, FF, AF)',
            desc: 'Mancais de apoio para a extremidade livre do fuso com rolamentos rígidos de esferas e anel elástico',
            badge: 'Apoiado Livre',
            features: ['Absorve dilatação térmica axial do fuso', 'Inclui anel elástico de retenção (Snap Ring)', 'Combina perfeitamente com BK/EK/FK'],
            specs: { 'Diâmetros de Fuso': 'Ø6 a Ø40 mm', 'Montagem': 'Pedestal ou Flange', 'Rolamento': 'Rígido de Esferas C3', 'Função': 'Suporte Radial Livre' }
          }
        ],
        nomenclatureExample: {
          code: 'BK 20 C7 / BF 20',
          parts: [
            { label: 'Tipo', value: 'BK', desc: 'Mancal Fixo Retangular' },
            { label: 'Tamanho', value: '20', desc: 'Eixo usinado Ø20 mm (para fuso Ø25 mm)' },
            { label: 'Grau de Precisão', value: 'C7', desc: 'Rolamento pré-carregado para fusos laminados' },
            { label: 'Mancal Apoiado', value: 'BF 20', desc: 'Mancal livre correspondente com anel elástico' }
          ]
        },
        highlights: [
          { title: 'Ponta Padronizada HIWIN', desc: 'Usinagens tipo S1, S2, S3, S4 testadas para encaixe perfeito sem folga.' },
          { title: 'Porca Retificada RN', desc: 'Porcas de precisão com trava radial garantem torque de fixação estável.' }
        ]
      },
      {
        id: 'rolamentos-fusos',
        category: 'movimentacao_linear',
        categoryLabel: 'Movimentação Linear',
        name: 'Rolamentos para Fusos de Esferas',
        tagline: 'Rolamentos de esferas de contato angular com ângulo de contato de 60°',
        description: 'Projetados especificamente para suportar as altíssimas cargas axiais de fusos de esferas, combinando precisão de giro ISO Classe 4/2 com rigidez axial insuperável.',
        iconName: 'Disc',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'serie_bst', label: '1. Série BST de Alta Capacidade', badge: 'Ângulo 60°' },
          { id: 'arranjos', label: '2. Configurações (DF, DB, DT, DFD)' },
          { id: 'nomenclatura', label: '3. Nomenclatura' },
          { id: 'cargas_rigidez', label: '4. Capacidades de Carga & Rigidez' }
        ],
        seriesList: [
          {
            id: 'BST',
            name: 'Série BST — Contato Angular 60°',
            desc: 'Rolamentos especiais com ângulo de contato de 60° e número máximo de esferas de alta precisão',
            badge: 'Ângulo 60°',
            features: ['Capacidade de carga axial 3x superior a rolamentos convencionais', 'Gaiola em poliamida reforçada', 'Vedação de contato de baixo atrito'],
            specs: { 'Furo Interno d': '17 a 60 mm', 'Diâmetro Externo D': '47 a 120 mm', 'Ângulo Contato': '60°', 'Rigidez Axial Duplex': '750 a 1.850 N/µm', 'Precisão': 'P4 / P2' }
          }
        ],
        nomenclatureExample: {
          code: '30 BST 62 L DF P4',
          parts: [
            { label: 'Furo Interno', value: '30', desc: 'Diâmetro interno de 30 mm' },
            { label: 'Série', value: 'BST', desc: 'Rolamento de suporte para fuso de esferas (60°)' },
            { label: 'Diâmetro Externo', value: '62', desc: 'Diâmetro externo de 62 mm' },
            { label: 'Vedação', value: 'L', desc: 'Vedação de contato com lábio leve' },
            { label: 'Arranjo', value: 'DF', desc: 'Par Duplex Face-a-Face com pré-carga' },
            { label: 'Classe Precisão', value: 'P4', desc: 'Precisão dimensional e de giro ISO 4' }
          ]
        },
        highlights: [
          { title: 'Ângulo de Contato de 60°', desc: 'Máxima capacidade de empuxo axial em avanços rápidos.' },
          { title: 'Pares Casados Pré-carregados', desc: 'Conjuntos fornecidos lapidados para pré-carga exata de fábrica.' }
        ]
      },
      {
        id: 'rolamentos-rolos-cruzados',
        category: 'movimentacao_linear',
        categoryLabel: 'Movimentação Linear',
        name: 'Rolamentos de Rolos Cruzados',
        tagline: 'Rolamentos compactos de alta rigidez para articulações robóticas e mesas giratórias',
        description: 'Rolamentos com rolos cilíndricos dispostos perpendicularmente em ranhuras em V de 90°, suportando simultaneamente cargas radiais, axiais e momentos de tombamento em dimensões mínimas.',
        iconName: 'Maximize2',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_crb', label: '1. Séries CRB, CRBH, CRBA, CRBC', badge: 'Modelos' },
          { id: 'nomenclatura', label: '2. Nomenclatura HIWIN' },
          { id: 'dimensional', label: '3. Tabela Dimensional' },
          { id: 'aplicacoes_rigidez', label: '4. Aplicações Robóticas & Rigidez' }
        ],
        seriesList: [
          {
            id: 'CRBH',
            name: 'Série CRBH — Anéis Integrados',
            desc: 'Anéis interno e externo inteiriços de altíssima precisão de giro e rigidez para robótica',
            badge: 'Inteiriço',
            features: ['Não requer flanges de aperto nos anéis', 'Precisão de giro ultra elevada', 'Furos Ø20 a Ø250 mm'],
            specs: { 'Furo Interno': '20 a 250 mm', 'Carga Dinâmica C': '4.1 a 112.0 kN', 'Carga Estática C0': '4.8 a 228.0 kN', 'Batimento Radial': '≤ 2.5 µm' }
          },
          {
            id: 'CRB',
            name: 'Série CRB — Anel Externo Bipartido',
            desc: 'Padrão tradicional com anel externo dividido conectado por parafusos de retenção',
            badge: 'Padrão',
            features: ['Ideal para aplicações com anel interno giratório', 'Rigidez 3 a 4x maior que esferas', 'Montagem compacta'],
            specs: { 'Furo Interno': '30 a 200 mm', 'Carga Dinâmica C': '7.6 a 89.5 kN', 'Carga Estática C0': '9.8 a 175.0 kN' }
          }
        ],
        nomenclatureExample: {
          code: 'CRBH 100 20 A U1 P5',
          parts: [
            { label: 'Série', value: 'CRBH', desc: 'Anéis interno e externo integrados' },
            { label: 'Diâmetro do Eixo', value: '100', desc: 'Diâmetro interno de 100 mm' },
            { label: 'Largura', value: '20', desc: 'Espessura do rolamento de 20 mm' },
            { label: 'Vedação', value: 'A', desc: 'Vedação bilateral de borracha' },
            { label: 'Folga Radial', value: 'U1', desc: 'Pré-carga positiva (folga negativa para rigidez)' },
            { label: 'Precisão', value: 'P5', desc: 'Classe de precisão ISO 5' }
          ]
        },
        highlights: [
          { title: 'Rigidez 4× Superior a Esferas', desc: 'Contato linear dos rolos elimina deformação sob momentos fletores.' },
          { title: 'Uso Crucial em Juntas de Robôs', desc: 'Padrão mundial para eixos J4, J5 e J6 de robôs 6 eixos e SCARA.' }
        ]
      }
    ]
  },
  {
    id: 'acionamento_controle',
    title: 'Acionamento e Controle',
    subtitle: 'Eletrônica de potência, servomotores e atuadores diretos',
    iconName: 'Zap',
    products: [
      {
        id: 'servo-motores',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Servo Motores AC',
        tagline: 'Motores síncronos de ímãs permanentes de alta dinâmica e baixo cogging',
        description: 'Servomotores CA com encoders ópticos e magnéticos de até 23 bits (8.388.608 pulsos/volta), excelente densidade de torque, baixa inércia e certificações CE/UL.',
        iconName: 'Zap',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'familias_motores', label: '1. Famílias FR & G', badge: 'Modelos' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'curvas_torque', label: '3. Curvas Torque × RPM' },
          { id: 'encoders_conexoes', label: '4. Encoders & Conexões' }
        ],
        seriesList: [
          {
            id: 'FR',
            name: 'Série FR — Alta Dinâmica',
            desc: 'Servomotores compactos de 50W a 2kW para resposta ultrarrápida em aceleração',
            badge: 'Alta Dinâmica',
            features: ['Inércia ultra baixa', 'Encoder absoluto de 23 bits multiturn sem bateria', 'Velocidade nominal até 6.000 RPM'],
            specs: { 'Potências': '50W a 2000W', 'Torque Nominal': '0.16 a 6.37 N·m', 'Torque Pico': '0.48 a 19.1 N·m', 'Flange': '40, 60, 80, 100 mm', 'Grau Proteção': 'IP67' }
          },
          {
            id: 'G',
            name: 'Série G — Alta Inércia',
            desc: 'Servomotores de inércia média/alta para máquinas-ferramenta e grandes cargas de inércia',
            badge: 'Alta Inércia',
            features: ['Excelente estabilidade em usinagem', 'Alta relação de inércia carga/motor de até 30:1', 'Potências de 1kW a 5kW'],
            specs: { 'Potências': '1000W a 5000W', 'Torque Nominal': '4.77 a 23.9 N·m', 'Flange': '130, 180 mm', 'Grau Proteção': 'IP67' }
          }
        ],
        nomenclatureExample: {
          code: 'FR - 400 - 30 - 23 - B - 1',
          parts: [
            { label: 'Série', value: 'FR', desc: 'Servomotor AC baixa inércia' },
            { label: 'Potência', value: '400', desc: '400 Watts de potência nominal' },
            { label: 'Velocidade', value: '30', desc: '3.000 RPM de velocidade nominal' },
            { label: 'Encoder', value: '23', desc: 'Encoder absoluto óptico 23 bits' },
            { label: 'Freio', value: 'B', desc: 'Com freio eletromagnético de retenção 24VDC' },
            { label: 'Tensão', value: '1', desc: 'Alimentação 220V Monofásica/Trifásica' }
          ]
        },
        highlights: [
          { title: 'Encoder Absoluto 23-bit', desc: 'Elimina necessidade de home switch e baterias externas.' },
          { title: 'Proteção IP67 Total', desc: 'Resistente a névoa de óleo e cavacos de usinagem.' }
        ]
      },
      {
        id: 'servo-drives',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Servo Drives',
        tagline: 'Amplificadores digitais com suporte a redes EtherCAT e controle inteligente',
        description: 'Drives de alta performance com algoritmos avançados de auto-tuning, supressão de ressonância mecânica com filtros notch quádruplos e comunicação em tempo real EtherCAT CoE (CiA 402).',
        iconName: 'Cpu',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_drives', label: '1. Séries D1-N, D2T, ED1', badge: 'EtherCAT' },
          { id: 'redes_industriais', label: '2. Redes & Protocolos' },
          { id: 'nomenclatura', label: '3. Nomenclatura' },
          { id: 'tuning_software', label: '4. Recursos & Comissionamento' }
        ],
        seriesList: [
          {
            id: 'D2T',
            name: 'Série D2T — EtherCAT Avançado',
            desc: 'Drive moderno de alta velocidade com ciclo de comunicação EtherCAT de até 250 µs',
            badge: 'EtherCAT',
            features: ['Suporte a modos CSP, CSV, CST', 'Gantry Control integrado para eixos duplos', 'Função de Segurança STO (SIL 3)'],
            specs: { 'Alimentação': '220VAC / 380VAC', 'Corrente de Pico': '10A a 90A', 'Filtros Notch': '4 filtros automáticos', 'Comunicação': 'EtherCAT / Modbus TCP' }
          },
          {
            id: 'D1-N',
            name: 'Série D1-N — Multifuncional',
            desc: 'Drive para controle por trem de pulsos, analógica ±10V ou redes CANopen e Modbus',
            badge: 'Pulso / Analógica',
            features: ['Entrada de pulso até 4 MHz', 'Entrada analógica de 16 bits', 'Painel de programação digital integrado'],
            specs: { 'Alimentação': '100~240VAC 1/3PH', 'Potência': '100W a 2kW', 'Entradas/Saídas': '8 DI / 4 DO configuráveis' }
          }
        ],
        nomenclatureExample: {
          code: 'D2T - 04 - 21 - E - 0',
          parts: [
            { label: 'Série', value: 'D2T', desc: 'Servo drive de alta performance' },
            { label: 'Potência', value: '04', desc: '400 Watts de capacidade' },
            { label: 'Tensão', value: '21', desc: '220VAC Monofásico' },
            { label: 'Interface', value: 'E', desc: 'Comunicação EtherCAT (CiA 402)' },
            { label: 'Segurança', value: '0', desc: 'Com função STO (Safe Torque Off)' }
          ]
        },
        highlights: [
          { title: 'Auto-Tuning Inteligente', desc: 'Calibração automática de ganhos de velocidade e posição em menos de 10 segundos.' },
          { title: 'Gantry Control Síncrono', desc: 'Controle de pórticos com sincronismo mestre-escravo no próprio drive.' }
        ]
      },
      {
        id: 'motores-lineares',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Motores Lineares',
        tagline: 'Tração direta sem atrito mecânico para velocidades extremas de até 10 m/s',
        description: 'Motores síncronos lineares de acionamento direto (Direct Drive Linear) que eliminam fusos, polias e engrenagens, alcançando acelerações de até 10G e precisão submícron.',
        iconName: 'Activity',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'lms_vs_lmc', label: '1. Ironcore (LMS) vs Coreless (LMC)', badge: 'Tecnologia' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'forca_velocidade', label: '3. Força Contínua/Pico & Velocidade' },
          { id: 'pistas_magneticas', label: '4. Pistas Magnéticas' }
        ],
        seriesList: [
          {
            id: 'LMS',
            name: 'Série LMS — Ironcore de Alta Força',
            desc: 'Núcleo de ferro laminado para máxima densidade de força de empuxo em usinagem e corte a laser',
            badge: 'Ironcore',
            features: ['Força contínua até 3.600 N', 'Força de pico até 10.000 N', 'Opção com refrigeração líquida integrada'],
            specs: { 'Força Contínua Fc': '103 a 3.600 N', 'Força de Pico Fp': '289 a 10.500 N', 'Velocidade Máxima': 'Até 5 m/s', 'Aceleração': 'Até 50 m/s² (5G)' }
          },
          {
            id: 'LMC',
            name: 'Série LMC — Coreless Sem Cogging',
            desc: 'Bobina sem núcleo magnético, zero força de atração e zero cogging para escaneamento perfeito',
            badge: 'Coreless (U-Channel)',
            features: ['Construção em canal U de ímãs', 'Zero força de atração sobre guias', 'Ideal para semicondutores e metrologia'],
            specs: { 'Força Contínua Fc': '21 a 450 N', 'Força de Pico Fp': '80 a 1.800 N', 'Velocidade Máxima': 'Até 10 m/s', 'Ripple de Força': '0% (Zero Cogging)' }
          }
        ],
        nomenclatureExample: {
          code: 'LMS - 23 - F - C - 1',
          parts: [
            { label: 'Série', value: 'LMS', desc: 'Motor Linear Ironcore' },
            { label: 'Tamanho', value: '23', desc: 'Largura do forcer de 120 mm' },
            { label: 'Bobinagem', value: 'F', desc: 'Comprimento padrão do bloco de bobinas' },
            { label: 'Arrefecimento', value: 'C', desc: 'Refrigeração a água integrada' }
          ]
        },
        highlights: [
          { title: 'Zero Desgaste Mecânico', desc: 'Sem peças em atrito de contato, vida útil virtualmente ilimitada.' },
          { title: 'Resposta Dinâmica Instantânea', desc: 'Banda passante de controle 10x superior a sistemas com fuso de esferas.' }
        ]
      },
      {
        id: 'atuadores-lineares',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Atuadores Lineares',
        tagline: 'Cilindros eletromecânicos compactos com motor CC, redutor e fuso integrados',
        description: 'Atuadores elétricos autônomos para elevação, ajuste ergonômico, automação industrial e hospitalar com proteção IP66 e capacidade de carga de até 12.000 N.',
        iconName: 'Minimize2',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_industriais', label: '1. Séries Industriais (LAM, LAS, LAN, LAK)', badge: 'Séries' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'curso_forca', label: '3. Curso, Força & IP' },
          { id: 'controladores', label: '4. Controladores & Acessórios' }
        ],
        seriesList: [
          {
            id: 'LAM',
            name: 'Série LAM — Industrial Pesada',
            desc: 'Atuador elétrico de alta robustez com capacidade de carga axial de até 6.000 N',
            badge: 'Industrial',
            features: ['Fuso trapezoidal ou fuso de esferas', 'Fim de curso integrado ajustável', 'Grau de proteção IP66'],
            specs: { 'Força Máxima': '6.000 N (Empuxo)', 'Velocidade': '5 a 52 mm/s', 'Curso Útil': '100 a 400 mm', 'Tensão': '12VDC / 24VDC' }
          },
          {
            id: 'LAN',
            name: 'Série LAN — Extra Pesada (12.000 N)',
            desc: 'Atuador de altíssima força para maquinário agrícola, usinas solares e portões pesados',
            badge: '12 kN Força',
            features: ['Carcaça em alumínio fundido', 'Potenciômetro ou encoder Hall opcional', 'Ciclo de trabalho 10%'],
            specs: { 'Força Máxima': '12.000 N', 'Velocidade': '4 a 22 mm/s', 'Curso Útil': '100 a 600 mm', 'Proteção': 'IP66' }
          }
        ],
        nomenclatureExample: {
          code: 'LAM 1 - 1 - 200 - 24 - P',
          parts: [
            { label: 'Série', value: 'LAM1', desc: 'Atuador Linear Industrial Médio' },
            { label: 'Redução', value: '1', desc: 'Relação de redução de alta força' },
            { label: 'Curso', value: '200', desc: 'Comprimento de avanço útil de 200 mm' },
            { label: 'Tensão', value: '24', desc: 'Motor 24 VDC' },
            { label: 'Feedback', value: 'P', desc: 'Sensor potenciométrico de posição absoluto' }
          ]
        },
        highlights: [
          { title: 'Substituição Direta de Pneumática', desc: 'Elimina compressores, vazamentos de ar e mangueiras ruidosas.' },
          { title: 'Auto-Travamento Estático', desc: 'Mantém a carga travada sem consumo de energia quando desligado.' }
        ]
      },
      {
        id: 'torque-motor',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Torque Motor (DDR)',
        tagline: 'Motores rotativos Direct Drive de altíssimo torque e eixo oco para mesas CNC',
        description: 'Motores sem carcaça de acionamento direto (Direct Drive Rotary) para montagem concêntrica em eixos rotativos de centros 5 eixos, tornos verticais e mesas indexadoras com zero folga.',
        iconName: 'RotateCw',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_tms_tmrw', label: '1. Séries TMS & TMRW', badge: 'Modelos' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'torque_zero_backlash', label: '3. Alto Torque & Zero Backlash' },
          { id: 'refrigeracao', label: '4. Arrefecimento a Água' }
        ],
        seriesList: [
          {
            id: 'TMRW',
            name: 'Série TMRW — Com Refrigeração a Água',
            desc: 'Torque contínuo colossal para eixos B e C de centros de usinagem 5 eixos de alto desempenho',
            badge: 'Water Cooling',
            features: ['Eixo oco de grande diâmetro (passagem de cabos/tubos)', 'Camisa de água integrada no estator', 'Torque de pico até 4.500 N·m'],
            specs: { 'Torque Contínuo': '15 a 2.500 N·m', 'Torque de Pico': '45 a 5.400 N·m', 'Diâmetro Externo': 'Ø146 a Ø560 mm', 'Diâmetro Furo Oco': 'Ø60 a Ø380 mm' }
          },
          {
            id: 'TMS',
            name: 'Série TMS — Convecção Natural',
            desc: 'Design compacto para mesas giratórias de alta velocidade e indexadores de montagem',
            badge: 'Convecção',
            features: ['Acelerações angulares extremas', 'Zero folga de engrenagem (Zero Backlash)', 'Operação ultra silenciosa'],
            specs: { 'Torque Contínuo': '9.8 a 180 N·m', 'Torque Pico': '29 a 540 N·m', 'RPM Máximo': 'Até 800 RPM' }
          }
        ],
        nomenclatureExample: {
          code: 'TMRW - 74 - C - W - 1',
          parts: [
            { label: 'Série', value: 'TMRW', desc: 'Torque Motor com refrigeração líquida' },
            { label: 'Tamanho', value: '74', desc: 'Diâmetro de estator de 310 mm' },
            { label: 'Comprimento', value: 'C', desc: 'Altura de pacote magnético de 100 mm' },
            { label: 'Arrefecimento', value: 'W', desc: 'Camisa de água para estabilidade térmica' }
          ]
        },
        highlights: [
          { title: 'Zero Backlash Absoluto', desc: 'Elimina folgas angulares de redutores, alcançando repetibilidade de 1 arco-segundo.' },
          { title: 'Eixo Oco Central', desc: 'Permite passagem de tubos hidráulicos de fixação e cabeamento.' }
        ]
      },
      {
        id: 'redutores-harmonicos',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Redutores Harmônicos (Datorker)',
        tagline: 'Strain wave gear de ultra precisão, folga zero e alta relação em peso reduzido',
        description: 'Redutores de onda de deformação (Strain Wave Gear Datorker®) com dentes côncavos patenteados, proporcionando backlash inferior a 10 arco-segundos em articulações de robôs industriais.',
        iconName: 'Cog',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_datorker', label: '1. Séries WSC, WSI, WTI', badge: 'Séries' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'relacoes_torque', label: '3. Relações (50:1 ~ 160:1)' },
          { id: 'rigidez_folga', label: '4. Folga Angular & Rigidez' }
        ],
        seriesList: [
          {
            id: 'WSC',
            name: 'Série WSC — Tipo Copo Fechado',
            desc: 'Redutor padrão compacto com copo flexível (Flexspline) de alta capacidade de torque repetitivo',
            badge: 'Tipo Copo',
            features: ['Relações de redução 50:1 a 160:1', 'Folga angular < 10 arco-segundos', 'Rolamento de rolos cruzados de saída integrado'],
            specs: { 'Tamanhos': '14, 17, 20, 25, 32', 'Torque Repetitivo': '6.8 a 441 N·m', 'Folga Backlash': '< 10 arcsec', 'Relações': '50, 80, 100, 120, 160' }
          },
          {
            id: 'WTI',
            name: 'Série WTI — Eixo Vazado (Hollow Shaft)',
            desc: 'Construção plana com grande furo central passante para cabeamento em punhos de robôs',
            badge: 'Eixo Oco',
            features: ['Furo central amplo', 'Espessura axial ultra plana', 'Ideal para robôs colaborativos e exoesqueletos'],
            specs: { 'Tamanhos': '14, 17, 20, 25, 32', 'Furo Central': 'Ø14 a Ø40 mm', 'Torque Repetitivo': '7.3 a 372 N·m', 'Precisão de Transmissão': '< 1 arcmin' }
          }
        ],
        nomenclatureExample: {
          code: 'WSC - 20 - 100 - I - F',
          parts: [
            { label: 'Série', value: 'WSC', desc: 'Datorker tipo copo fechado' },
            { label: 'Tamanho', value: '20', desc: 'Tamanho dimensional 20 (OD ~90mm)' },
            { label: 'Redução', value: '100', desc: 'Relação de redução 100:1' },
            { label: 'Forma', value: 'I', desc: 'Eixo de entrada com acoplador para servomotor' },
            { label: 'Fixação', value: 'F', desc: 'Flange de montagem vedado' }
          ]
        },
        highlights: [
          { title: 'Dentes Côncavos HIWIN', desc: 'Distribuição contínua de tensão aumenta a vida à fadiga em 30%.' },
          { title: 'Alta Rigidez Torsional', desc: 'Rolamento de rolos cruzados interno absorve diretamente momentos fletores.' }
        ]
      },
      {
        id: 'mesas-rotativas',
        category: 'acionamento_controle',
        categoryLabel: 'Acionamento e Controle',
        name: 'Mesas Rotativas (Rotary Tables)',
        tagline: 'Mesas basculantes e rotativas com motor de torque integrado para centros 4 e 5 eixos',
        description: 'Sistemas prontos de 4º e 5º eixo com freio pneumático de alta retenção, encoder óptico de precisão de ±5 arco-segundos e montagem horizontal ou vertical.',
        iconName: 'RotateCw',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_rab_rae', label: '1. Mesas RAB / RAE', badge: 'CNC 4º/5º Eixo' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'cargas_momentos', label: '3. Cargas Axiais & Radiais' },
          { id: 'integracao_cnc', label: '4. Integração com CNC' }
        ],
        seriesList: [
          {
            id: 'RAB',
            name: 'Série RAB — Mesa Basculante Duplo Eixo (Tilting)',
            desc: 'Mesa berço biaxial (A/C) para usinagem simultânea de 5 eixos com altíssima rigidez de fixação',
            badge: 'Biaxial Berço (A/C)',
            features: ['Motores de torque nos 2 eixos', 'Freios de fixação pneumáticos de alta pressão', 'Diâmetro de prato até Ø500 mm'],
            specs: { 'Diâmetro do Prato': 'Ø170 a Ø500 mm', 'Carga Máxima na Mesa': '60 a 300 kg', 'Torque de Frenagem': '400 a 2.500 N·m', 'Precisão de Indexação': '± 5 arcsec' }
          },
          {
            id: 'RAE',
            name: 'Série RAE — Mesa Mono-Eixo 4º Eixo',
            desc: 'Mesa rotativa de acionamento direto para centros de usinagem verticais de 3 eixos existentes',
            badge: 'Mono-Eixo (4º Eixo)',
            features: ['Montagem plug-and-play', 'Rotação rápida para fresamento de alta velocidade', 'Vedação total contra fluido de corte'],
            specs: { 'Diâmetro do Prato': 'Ø125 a Ø320 mm', 'RPM Máximo': 'Até 2.000 RPM (Torneamento)', 'Carga Admissível': '35 a 150 kg' }
          }
        ],
        nomenclatureExample: {
          code: 'RAB - 250 - A - P - 1',
          parts: [
            { label: 'Série', value: 'RAB', desc: 'Mesa biaxial basculante 5 eixos' },
            { label: 'Tamanho', value: '250', desc: 'Prato giratório de Ø250 mm' },
            { label: 'Encoder', value: 'A', desc: 'Encoder angular Heidenhain de alta precisão' },
            { label: 'Freio', value: 'P', desc: 'Sistema de freio pneumático a 6 bar' }
          ]
        },
        highlights: [
          { title: 'Transforme Centro 3 Eixos em 5 Eixos', desc: 'Expansão rápida da capacidade fabril sem trocar a máquina-ferramenta.' },
          { title: 'Freio Pneumático Reforçado', desc: 'Suporta forças de corte agressivas sem deflexão angular.' }
        ]
      }
    ]
  },
  {
    id: 'robotica_industrial',
    title: 'Robótica Industrial',
    subtitle: 'Manipuladores robóticos articulados, SCARA e sistemas cartesianos',
    iconName: 'Bot',
    products: [
      {
        id: 'robos-articulados',
        category: 'robotica_industrial',
        categoryLabel: 'Robótica Industrial',
        name: 'Robôs Articulados',
        tagline: 'Robôs antropomórficos de 6 eixos para solda, pintura, montagem e manuseio',
        description: 'Braços robóticos industriais com 6 graus de liberdade, arquitetura aberta de controle PC-based, proteção IP65 e repetibilidade de até ±0.02 mm.',
        iconName: 'Bot',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_ra', label: '1. Modelos RA605, RA610, RA620', badge: 'Modelos' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'envelope_trabalho', label: '3. Raio de Alcance & Carga Útil' },
          { id: 'controlador_io', label: '4. Controlador & I/O' }
        ],
        seriesList: [
          {
            id: 'RA605',
            name: 'Série RA605 — Compacto Rápido',
            desc: 'Robô ágil de 5 kg de capacidade útil para alimentação de máquinas, montagem e inspeção',
            badge: '5 kg Carga Útil',
            features: ['Raio de alcance de 710 a 900 mm', 'Peso do manipulador apenas 40 kg', 'Montagem em piso, parede ou teto'],
            specs: { 'Carga Útil': '5 kg', 'Raio de Ação': '710 mm (RA605-710) / 909 mm (RA605-909)', 'Repetibilidade': '± 0.02 mm', 'Grau Proteção': 'IP65', 'Eixos': '6 Eixos rotativos' }
          },
          {
            id: 'RA610',
            name: 'Série RA610 — Médio Porte Industrial',
            desc: 'Robô versátil de 10 kg de carga para soldagem MIG/TIG, rebarbação e paletização média',
            badge: '10 kg Carga Útil',
            features: ['Alcance expandido de 1.355 a 1.475 mm', 'Passagem interna de cabos e mangueiras', 'Software de simulação 3D HiwinRobot Studio'],
            specs: { 'Carga Útil': '10 kg / 12 kg', 'Raio de Ação': '1.355 mm a 1.475 mm', 'Repetibilidade': '± 0.05 mm', 'Eixos': '6 Eixos' }
          },
          {
            id: 'RA620',
            name: 'Série RA620 — Alta Capacidade',
            desc: 'Robô robusto de 20 kg para manuseio pesado de peças fundidas e estamparia',
            badge: '20 kg Carga Útil',
            features: ['Raio de alcance até 1.700 mm', 'Servo acionamentos HIWIN em todas as juntas', 'Comunicação Profinet / EtherNet/IP / CC-Link'],
            specs: { 'Carga Útil': '20 kg', 'Raio de Ação': '1.739 mm', 'Repetibilidade': '± 0.06 mm' }
          }
        ],
        nomenclatureExample: {
          code: 'RA 605 - 710 - GB - 1',
          parts: [
            { label: 'Tipo', value: 'RA', desc: 'Robô Articulado (Articulated Robot)' },
            { label: 'Eixos / Carga', value: '605', desc: '6 Eixos, 5 kg de carga útil' },
            { label: 'Alcance', value: '710', desc: 'Raio máximo de alcance de 710 mm' },
            { label: 'Controlador', value: 'GB', desc: 'Controlador robótico de gabinete padrão' }
          ]
        },
        highlights: [
          { title: 'Controle Integrado HIWIN', desc: 'Software com cinemática inversa, interpolação linear/circular e teach pendant intuitivo.' },
          { title: 'Conectividade Indústria 4.0', desc: 'Suporte a OPC UA, Modbus TCP e integração com sistemas de visão 2D/3D.' }
        ]
      },
      {
        id: 'robos-scara',
        category: 'robotica_industrial',
        categoryLabel: 'Robótica Industrial',
        name: 'Robôs SCARA (Série LU)',
        tagline: 'Manipuladores seletivos de 4 eixos para montagem ultrarrápida (Pick-and-Place)',
        description: 'Robôs SCARA com tempo de ciclo padrão de 0.38 segundos, repetibilidade milimétrica de ±0.01 mm e parafuso de esferas estriado integrado de curso Z de até 400 mm.',
        iconName: 'Workflow',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'series_rs405_410', label: '1. Modelos RS405 & RS410 (Série LU)', badge: 'Série LU' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'tempo_ciclo', label: '3. Tempo de Ciclo & Repetibilidade' },
          { id: 'aplicacoes_montagem', label: '4. Aplicações de Montagem' }
        ],
        seriesList: [
          {
            id: 'RS405',
            name: 'Série RS405 (Série LU) — 5 kg',
            desc: 'Robô SCARA ultrarrápido para montagem de eletrônicos, baterias de lítio e dosagem',
            badge: '5 kg / 0.38s Ciclo',
            features: ['Raio de alcance de 400 a 600 mm', 'Tempo de ciclo padrão 0.38s (25-300-25 mm)', 'Fuso de esferas com eixo estriado (Ball Screw Spline)'],
            specs: { 'Carga Útil': '5 kg', 'Raio de Alcance': '400, 500, 600 mm', 'Curso Eixo Z': '150 a 200 mm', 'Repetibilidade XY': '± 0.01 mm', 'Repetibilidade Z': '± 0.01 mm' }
          },
          {
            id: 'RS410',
            name: 'Série RS410 (Série LU) — 10 kg',
            desc: 'SCARA reforçado para montagem automotiva, parafusamento e embalagem pesada',
            badge: '10 kg Carga Útil',
            features: ['Raio de alcance ampliado de 700 a 1.000 mm', 'Curso Z estendido de até 400 mm', 'Momento de inércia elevado no punho (R)'],
            specs: { 'Carga Útil': '10 kg', 'Raio de Alcance': '700, 800, 1.000 mm', 'Curso Eixo Z': '200 a 400 mm', 'Repetibilidade': '± 0.02 mm' }
          }
        ],
        nomenclatureExample: {
          code: 'RS 405 - 600 - 200 - LU',
          parts: [
            { label: 'Tipo', value: 'RS', desc: 'Robô SCARA' },
            { label: 'Eixos / Carga', value: '405', desc: '4 Eixos, 5 kg de capacidade útil' },
            { label: 'Alcance XY', value: '600', desc: 'Raio de trabalho horizontal de 600 mm' },
            { label: 'Curso Z', value: '200', desc: 'Curso vertical do eixo Z de 200 mm' },
            { label: 'Série', value: 'LU', desc: 'Design leve e rígido Série LU' }
          ]
        },
        highlights: [
          { title: 'Velocidade Extrema de 0.38s', desc: 'Movimento ideal para linhas de montagem de smartphone e circuitos integrados.' },
          { title: 'Repetibilidade de ±0.01 mm', desc: 'Montagem de microconectores e pinos de alta precisão.' }
        ]
      },
      {
        id: 'robos-cartesianos',
        category: 'robotica_industrial',
        categoryLabel: 'Robótica Industrial',
        name: 'Robôs Cartesianos (Linear Stages)',
        tagline: 'Módulos lineares industriais mono-eixo e multi-eixos (XY, XYZ e Pórtico)',
        description: 'Sistemas cartesianos pré-projetados combinando guias lineares e fusos de esferas ou correias dentadas em perfis estruturais de alumínio ou aço com curso de até 3.000 mm.',
        iconName: 'Move3d',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'modulos_kk_sk', label: '1. Módulos Monoeixo (KK, SK, KS, KA)', badge: 'Módulos' },
          { id: 'nomenclatura', label: '2. Nomenclatura' },
          { id: 'combinacoes_xy_xyz', label: '3. Combinações XY, XYZ & Gantry' },
          { id: 'carga_curso', label: '4. Tabela de Cargas & Cursos' }
        ],
        seriesList: [
          {
            id: 'KK',
            name: 'Série KK — Perfil U Integrado',
            desc: 'Módulo linear em perfil de aço em U onde a guia linear e a pista do fuso são usinadas diretamente no corpo',
            badge: 'Perfil em U',
            features: ['Máxima rigidez e menor altura de centro', 'Fuso de esferas retificado ou laminado C7/C5', 'Tamanhos KK40, KK50, KK60, KK86, KK100'],
            specs: { 'Tamanhos': 'KK40, KK50, KK60, KK86, KK100, KK130', 'Curso Útil': '100 a 1.680 mm', 'Repetibilidade C7': '± 0.02 mm', 'Repetibilidade C5': '± 0.003 mm' }
          },
          {
            id: 'KA',
            name: 'Série KA — Perfil de Alumínio Extrudado',
            desc: 'Módulos leves acionados por fuso ou correia para cursos longos de até 3.000 mm',
            badge: 'Alumínio / Longo Curso',
            features: ['Cobertura de proteção em cinta de aço inox contra pó', 'Montagem simples em pórticos cartesianos', 'Suporte a motores de passo e servomotores'],
            specs: { 'Acionamento': 'Fuso de esferas ou Correia sincronizada', 'Curso Útil': '100 a 3.000 mm', 'Velocidade Máxima (Correia)': 'Até 4 m/s' }
          }
        ],
        nomenclatureExample: {
          code: 'KK 60 10 C - 500 A 1 - F 0',
          parts: [
            { label: 'Série', value: 'KK', desc: 'Módulo linear de perfil U em aço' },
            { label: 'Largura', value: '60', desc: 'Largura do corpo de 60 mm' },
            { label: 'Passo do Fuso', value: '10', desc: 'Passo de 10 mm por rotação' },
            { label: 'Precisão', value: 'C', desc: 'Classe normal (P=Precisão)' },
            { label: 'Curso', value: '500', desc: 'Curso útil de movimento de 500 mm' },
            { label: 'Carro', value: 'A1', desc: '1 Bloco deslizante padrão' }
          ]
        },
        highlights: [
          { title: 'Combinações Modulares Multi-Eixos', desc: 'Suportes de fixação padrão para montagens XY, XZ, XYZ e Pórtico Gantry.' },
          { title: 'Fácil Integração com Servomotores', desc: 'Flanges adaptadores prontos para motores HIWIN, Delta, Panasonic e Yaskawa.' }
        ]
      }
    ]
  },
  {
    id: 'estudo_concorrencia',
    title: 'Estudo de Concorrência & De/Para',
    subtitle: 'Equivalência técnica e intercambiabilidade mecânica de marcas',
    iconName: 'GitCompare',
    products: [
      {
        id: 'concorrencia-intercambiabilidade',
        category: 'estudo_concorrencia',
        categoryLabel: 'Estudo de Concorrência',
        name: 'Equivalência & Concorrência',
        tagline: 'Intercambiabilidade dimensional e mecânica frente a SKS, THK, NSK, Bosch Rexroth, TBI e PMI',
        description: 'Módulo de consultoria de engenharia para substituição de componentes da concorrência com validação dimensional (DIN 69051 e DIN 645), comparativo de cargas dinâmicas e laudos de equivalência.',
        iconName: 'GitCompare',
        tabs: [
          { id: 'visao_geral', label: 'Visão Geral' },
          { id: 'consulta_tabela', label: '1. Tabela De/Para & Validação', badge: 'Mapeamento' },
          { id: 'comparador', label: '2. Comparador Lado a Lado' },
          { id: 'consultor_ia', label: '3. Consultor Técnico IA' },
          { id: 'guia_codigos', label: '4. Guia de Códigos de Fabricantes' }
        ],
        seriesList: [
          {
            id: 'SKS_EQUIV',
            name: 'Equivalências SKS / TBI',
            desc: 'Substituição direta de fusos SFU e guias TRH',
            badge: 'Drop-in 100%',
            features: ['Padrão de flange DIN 69051', 'Mesmo diâmetro de alojamento e BCD', 'Ganho de até 21% em carga dinâmica'],
            specs: { 'Marcas': 'SKS, TBI Motion', 'Norma': 'DIN 69051 Forma B', 'Intercambiabilidade': '100% Drop-in' }
          },
          {
            id: 'THK_NSK_EQUIV',
            name: 'Equivalências THK & NSK',
            desc: 'Substituição de castanhas BIF/BLK/DFT e guias HSR/LH',
            badge: 'Alta Rigidez',
            features: ['Opções com retorno interno FSI', 'Opções de alta velocidade FSW', 'Guias auto-alinhantes HG'],
            specs: { 'Marcas': 'THK, NSK', 'Tipo': 'Retorno Interno e End-cap', 'Precisão': 'C5 / C7' }
          },
          {
            id: 'REXROTH_EQUIV',
            name: 'Equivalências Bosch Rexroth',
            desc: 'Substituição de fusos FEM-E-S e blocos Ball Runner',
            badge: 'Norma DIN/ISO',
            features: ['Substituição direta conforme norma europeia', 'Mesmo padrão dimensional de bloco e trilho', 'Disponibilidade nacional'],
            specs: { 'Marcas': 'Bosch Rexroth', 'Norma': 'DIN 645-1 / DIN 69051', 'Intercambiabilidade': 'Drop-in Direto' }
          }
        ],
        nomenclatureExample: {
          code: 'SKS SFU 3210 -> HIWIN FSV 32-10B2',
          parts: [
            { label: 'Original', value: 'SKS SFU 3210', desc: 'Castanha simples padrão DIN com fuso Ø32 passo 10' },
            { label: 'Substituto', value: 'HIWIN FSV 32-10B2', desc: 'Castanha simples com 2 circuitos duplos em arco gótico' },
            { label: 'Ganho C', value: '+21%', desc: 'Capacidade de carga dinâmica C aumentada de 39.8 kN para 48.1 kN' }
          ]
        },
        highlights: [
          { title: 'Substituição Direta sem Retrabalho', desc: 'Mais de 80% dos modelos possuem encaixe 100% drop-in com mesmo BCD e diâmetro de corpo.' },
          { title: 'Laudo Técnico de Engenharia', desc: 'Geração imediata de laudo detalhado para anexar em relatórios de manutenção e projetos.' }
        ]
      }
    ]
  }
];

export function findHiwinProductById(productId: string): HiwinProductDef | undefined {
  for (const cat of HIWIN_PRODUCT_HIERARCHY) {
    const found = cat.products.find(p => p.id === productId);
    if (found) return found;
  }
  return undefined;
}
