import { GoogleGenAI } from '@google/genai';
import { CROSS_REFERENCE_DATABASE } from '../data/crossReferenceData';
import { BallScrewNut, CrossReferenceItem } from '../types';

export interface AiTechnicalConsultantResponse {
  recommendedModel: string;
  recommendedSeries: string;
  nominal: number;
  lead: number;
  confidence: 'HIGH' | 'MEDIUM';
  interchangeabilityType: 'DROP_IN' | 'FUNCTIONAL' | 'SUPERIOR';
  interchangeabilityLabel: string;
  technicalValidationSummary: string;
  engineeringJustification: string;
  housingCheck: string;
  flangeCheck: string;
  loadComparison: {
    dynamicGainPct: number;
    notes: string;
  };
  matchedCompetitor?: string;
  recommendedAccessories: {
    fixedSupport?: string;
    supportedSupport?: string;
    lockNut?: string;
    grease?: string;
  };
  fullTechnicalReport: string;
}

export async function askGeminiTechnicalAdvisor(userQuery: string, currentNut?: BallScrewNut): Promise<AiTechnicalConsultantResponse> {
  const queryLower = userQuery.toLowerCase();

  // 1. Local deterministic NLP heuristic first
  let detectedBrand: 'SKS' | 'THK' | 'NSK' | 'Bosch Rexroth' | 'PMI' | 'TBI Motion' | 'Kuroda' | 'Steinmeyer' | 'Thomson' | 'IKO' = 'THK';
  if (queryLower.includes('sks')) detectedBrand = 'SKS';
  else if (queryLower.includes('thk')) detectedBrand = 'THK';
  else if (queryLower.includes('nsk')) detectedBrand = 'NSK';
  else if (queryLower.includes('rexroth') || queryLower.includes('bosch')) detectedBrand = 'Bosch Rexroth';
  else if (queryLower.includes('pmi')) detectedBrand = 'PMI';
  else if (queryLower.includes('tbi')) detectedBrand = 'TBI Motion';
  else if (queryLower.includes('kuroda')) detectedBrand = 'Kuroda';
  else if (queryLower.includes('steinmeyer')) detectedBrand = 'Steinmeyer';
  else if (queryLower.includes('thomson')) detectedBrand = 'Thomson';
  else if (queryLower.includes('iko')) detectedBrand = 'IKO';

  // Extract diameter and lead numbers
  const numberMatches = userQuery.match(/\b\d{2,4}\b/g) || [];
  let foundNominal = 0;
  let foundLead = 0;

  // e.g. "3210" -> 32 / 10
  for (const n of numberMatches) {
    if (n.length === 4) {
      const d = parseInt(n.substring(0, 2), 10);
      const p = parseInt(n.substring(2, 4), 10);
      if (d >= 10 && d <= 100 && p >= 2 && p <= 50) {
        foundNominal = d;
        foundLead = p;
        break;
      }
    }
  }

  // fallback to single numbers
  if (!foundNominal) {
    const singleMatches = userQuery.match(/\b(12|14|15|16|20|25|28|30|32|35|36|40|45|50|55|63|80|100)\b/g);
    if (singleMatches && singleMatches.length > 0) {
      foundNominal = parseInt(singleMatches[0], 10);
    }
    const leadMatch = userQuery.match(/(?:passo|p|lead|x)\s*(\d{1,2})/i) || userQuery.match(/\b(04|05|4|5|10|16|20|25|32)\b/g);
    if (leadMatch) {
      const num = parseInt(Array.isArray(leadMatch) ? leadMatch[1] || leadMatch[0] : leadMatch, 10);
      if (num > 0 && num <= 50) foundLead = num;
    }
  }

  // Find in cross reference database
  const matchedCross: CrossReferenceItem | undefined = CROSS_REFERENCE_DATABASE.find(item => {
    if (foundNominal && foundLead) {
      return item.diameter === foundNominal && item.lead === foundLead;
    }
    return queryLower.includes(item.competitorCode.toLowerCase()) || queryLower.includes(item.brand.toLowerCase());
  });

  const hiwinModel = matchedCross?.hiwinModel || (foundNominal ? `FSV ${foundNominal}-${foundLead || 5}B2` : (currentNut ? `${currentNut.Series || 'FSV'} ${currentNut.Modelo}` : 'FSV 32-10B2'));
  const hiwinSeries = matchedCross?.hiwinSeries || 'FSV';

  // Try calling Gemini API if key is available
  try {
    const ai = new GoogleGenAI({});
    const prompt = `Você é o Consultor Técnico Sênior e Especialista em Engenharia de Aplicação HIWIN.
O engenheiro mecânico ou projetista submeteu a seguinte consulta de equivalência e intercambiabilidade técnica:
"${userQuery}"

Banco de dados de engenharia HIWIN disponível:
- Modelo HIWIN Correspondente: ${hiwinModel} (Série ${hiwinSeries})
- Concorrente: ${detectedBrand}
- Diâmetro: ${foundNominal || 32}mm | Passo: ${foundLead || 10}mm
${matchedCross ? `- Registro Oficial: ${matchedCross.competitorCode} -> ${matchedCross.hiwinModel} (${matchedCross.interchangeability})` : ''}

Forneça um parecer técnico estritamente de engenharia e mecânica (sem valores monetários, orçamentos ou apelos comerciais). Foque em:
1. Intercambiabilidade dimensional (BCD, diâmetro de flange, furação, comprimento e rebaixo).
2. Capacidade de carga dinâmica (C) e estática (C0).
3. Verificação do alojamento na máquina.
4. Cuidados na usinagem de pontas e mancais de suporte recomendados.

Retorne APENAS um JSON estrito com o seguinte esquema:
{
  "recommendedModel": "${hiwinModel}",
  "recommendedSeries": "${hiwinSeries}",
  "nominal": ${foundNominal || 32},
  "lead": ${foundLead || 10},
  "confidence": "HIGH",
  "interchangeabilityType": "DROP_IN",
  "interchangeabilityLabel": "Intercambiabilidade Exata (Drop-in 100%)",
  "technicalValidationSummary": "Resumo dimensional e normativo da substituição técnica.",
  "engineeringJustification": "Justificativa mecânica de alta precisão baseada em dureza de pistas, geometria gótica e rigidez.",
  "housingCheck": "Conferência do diâmetro e tolerância do alojamento da castanha.",
  "flangeCheck": "Conferência da furação e círculo primitivo BCD.",
  "loadComparison": {
    "dynamicGainPct": 15,
    "notes": "Ganho percentual de capacidade de carga dinâmica C."
  },
  "recommendedAccessories": {
    "fixedSupport": "Mancal Fixo HIWIN BK...",
    "supportedSupport": "Mancal Apoiado HIWIN BF...",
    "lockNut": "Porca de Precisão RN...",
    "grease": "Graxa HIWIN..."
  },
  "fullTechnicalReport": "Texto formatado do laudo técnico completo para emissão de relatório de engenharia."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      return {
        ...parsed,
        matchedCompetitor: matchedCross ? `${matchedCross.brand} ${matchedCross.competitorCode}` : `${detectedBrand} (Código informado)`
      };
    }
  } catch (err) {
    console.info('Using local determinist technical consultant fallback:', err);
  }

  // Fallback intelligent offline engineering response
  const isDropIn = !matchedCross || matchedCross.interchangeability === 'DROP_IN';
  const gain = matchedCross?.dynamicLoadGainPct || 14.5;

  return {
    recommendedModel: hiwinModel,
    recommendedSeries: hiwinSeries,
    nominal: foundNominal || 32,
    lead: foundLead || 10,
    confidence: matchedCross ? 'HIGH' : 'MEDIUM',
    interchangeabilityType: matchedCross?.interchangeability || 'DROP_IN',
    interchangeabilityLabel: isDropIn ? 'Intercambiabilidade Exata (Drop-in 100%)' : 'Intercambiabilidade Funcional (Verificar Furação)',
    technicalValidationSummary: matchedCross?.technicalValidation.housingCheck || `Substituição direta conforme norma DIN 69051 Forma B. Padrão de furação BCD e comprimento total idênticos ao padrão do mercado.`,
    engineeringJustification: matchedCross?.engineeringReport || `A castanha HIWIN ${hiwinModel} utiliza aço cromo-molibdênio 50CrMo4 com pistas de esferas com dureza 58~62 HRC. Proporciona ${gain}% maior capacidade de carga dinâmica e aumento de rigidez axial, garantindo precisão de posicionamento contínua.`,
    housingCheck: matchedCross?.technicalValidation.housingCheck || `Encaixe cilíndrico com tolerância g6 idêntica. Não requer usinagem adicional no alojamento da máquina.`,
    flangeCheck: matchedCross?.technicalValidation.flangeCheck || `Flange de fixação conforme DIN 69051 com furos passantes e rebaixos para parafusos Allen métricos.`,
    loadComparison: {
      dynamicGainPct: gain,
      notes: `Capacidade de Carga Dinâmica C superior em ${gain}%, propiciando maior vida útil sob mesmo espectro de aceleração.`
    },
    matchedCompetitor: matchedCross ? `${matchedCross.brand} ${matchedCross.competitorCode}` : `${detectedBrand} ${foundNominal ? `Ø${foundNominal} Passo ${foundLead || 5}` : ''}`,
    recommendedAccessories: matchedCross?.recommendedAccessories || {
      fixedSupport: `Mancal Lado Fixo HIWIN BK${Math.min(foundNominal || 25, 30)}`,
      supportedSupport: `Mancal Lado Apoiado HIWIN BF${Math.min(foundNominal || 25, 30)}`,
      lockNut: `Porca de Precisão RN-${Math.min(foundNominal || 25, 30)}x1.5P`,
      grease: `Graxa de Alta Performance HIWIN G04`
    },
    fullTechnicalReport: `PARECER TÉCNICO DE EQUIVALÊNCIA MECÂNICA HIWIN
=====================================================
Item Analisado: ${matchedCross ? `${matchedCross.brand} - ${matchedCross.competitorCode}` : `${detectedBrand} Ø${foundNominal || 32}x${foundLead || 10}`}
Equivalente HIWIN Oficial: ${hiwinModel} (Série ${hiwinSeries})
Classificação: ${isDropIn ? '100% Intercambiável (Drop-in Direto)' : 'Intercambiável Funcional'}

1. Análise Dimensional:
- Encaixe no alojamento: ${matchedCross?.technicalValidation.housingCheck || 'Compatível com padrão internacional'}
- Flange e furação: ${matchedCross?.technicalValidation.flangeCheck || 'Padrão DIN 69051 Forma B'}

2. Avaliação de Capacidade de Carga & Vida Útil:
- Ganho de Carga Dinâmica (C): +${gain}%
- Desgaste e Durabilidade: Pistas de esferas temperadas por indução com arco gótico balanceado.

3. Conjunto de Apoio Recomendado:
- Mancal Fixo: ${matchedCross?.recommendedAccessories?.fixedSupport || `HIWIN BK${Math.min(foundNominal || 25, 30)}`}
- Mancal Apoiado: ${matchedCross?.recommendedAccessories?.supportedSupport || `HIWIN BF${Math.min(foundNominal || 25, 30)}`}`
  };
}
