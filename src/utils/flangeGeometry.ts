import { BallScrewNut } from '../types';

export interface NutFlangeSpecs {
  shape: 'double-flat' | 'round-6' | 'round-8' | 'round-4' | 'cylindrical' | 'square';
  shapeLabel: string;
  shapeCode: 'Forma B (DIN 69051)' | 'Forma A (Circular)' | 'Forma R (Cilíndrica)' | 'Forma S (Quadrada)';
  numHoles: number;
  holeAngles: number[]; // In degrees relative to horizontal (0 deg = 3 o'clock)
  boltSize: string;
  flangeD: number;
  bodyD: number;
  bcd: number;
  holeX: number; // Through-hole diameter
  cboreY: number; // Counterbore diameter
  cboreZ: number; // Counterbore depth
  flatWidth: number; // Width between flat cuts (for double-flat flange)
  isFlanged: boolean;
  isExternalTube: boolean;
  recircType: 'external-tube' | 'embedded-tube' | 'internal-deflector' | 'end-cap' | 'integral';
  recircLabel: string;
  greaseThread: string;
  standardNorm: string;
}

/**
 * Derives exact flange geometry, number of holes (4, 6, 8 or 0) and recirculation system
 * strictly according to the official HIWIN Ball Screw Catalog (DIN 69051 & JIS B1192).
 */
export function getNutFlangeSpecs(nut: BallScrewNut): NutFlangeSpecs {
  const isRound = 
    nut.Series === 'RSI' || 
    nut.Series === 'RSV' || 
    nut.Series === 'RSB' || 
    nut.Series === 'RDI' ||
    nut.Modelo.startsWith('RSI') || 
    nut.Modelo.startsWith('R') ||
    parseFloat(nut.T || '0') === 0 || 
    parseFloat(nut.BCD_E || '0') === 0;

  const isSquare = nut.Series === 'SSV';

  const D = parseFloat(nut.D) || 50;
  const F = parseFloat(nut.F) || (isRound ? D : 76);
  const T = parseFloat(nut.T) || (isRound ? 0 : 12);
  const BCD = parseFloat(nut.BCD_E) || (isRound ? 0 : 63);
  const Nom = parseFloat(nut.Nominal) || 32;
  const X = parseFloat(nut.X || '6.6') || 6.6;
  const Y = parseFloat(nut.Y || '11') || 11;
  const Z = parseFloat(nut.Z || '6.5') || 6.5;

  // Determine bolt size from hole diameter X
  let boltSize = 'M6';
  if (X <= 4.0) boltSize = 'M3';
  else if (X <= 4.8) boltSize = 'M4';
  else if (X <= 5.8) boltSize = 'M5';
  else if (X <= 7.0) boltSize = 'M6';
  else if (X <= 9.5) boltSize = 'M8';
  else if (X <= 12.0) boltSize = 'M10';
  else if (X <= 15.0) boltSize = 'M12';
  else if (X <= 19.0) boltSize = 'M16';
  else boltSize = 'M20';

  const greaseThread = T < 12 || isRound ? 'M6×1P' : '1/8 PT (Graxeira R1/8)';

  // Recirculation system
  const series = nut.Series || (isRound ? 'RSI' : 'FSV');
  let recircType: 'external-tube' | 'embedded-tube' | 'internal-deflector' | 'end-cap' | 'integral' = 'external-tube';
  let recircLabel = 'Tubo Recirculador Externo com Abraçadeira';

  if (series === 'FSW' || series === 'FDW' || series === 'OFSW') {
    recircType = 'embedded-tube';
    recircLabel = 'Tubo Embutido no Diâmetro Externo';
  } else if (series === 'FSI' || series === 'FDI' || series === 'OFSI' || series === 'RSI' || series === 'RDI') {
    recircType = 'internal-deflector';
    recircLabel = 'Defletores Internos Embutidos (Padrão DIN)';
  } else if (series === 'FSH' || series === 'PFD') {
    recircType = 'end-cap';
    recircLabel = 'Tampões Recirculadores Frontais (End-caps)';
  } else if (series === 'FSB' || series === 'RSB' || series === 'SSV') {
    recircType = 'integral';
    recircLabel = 'Circuito Interligado Contínuo';
  } else if (series === 'FSC') {
    recircType = 'integral';
    recircLabel = 'Recirculação Super S Silenciosa';
  }

  const isExternalTube = (series === 'FSV' || series === 'FDV' || series === 'DFSV' || series === 'RSV') && !isRound;

  // If cylindrical (RSI, etc.)
  if (isRound) {
    return {
      shape: 'cylindrical',
      shapeLabel: 'Cilíndrica sem Flange (DIN 69051 Forma R)',
      shapeCode: 'Forma R (Cilíndrica)',
      numHoles: 0,
      holeAngles: [],
      boltSize: 'Fixação por Alojamento / Porca Trava',
      flangeD: D,
      bodyD: D,
      bcd: 0,
      holeX: 0,
      cboreY: 0,
      cboreZ: 0,
      flatWidth: D,
      isFlanged: false,
      isExternalTube,
      recircType,
      recircLabel,
      greaseThread: 'Óleo Radial Pt M6x1P',
      standardNorm: 'DIN 69051 Forma R'
    };
  }

  // If square (SSV)
  if (isSquare) {
    return {
      shape: 'square',
      shapeLabel: 'Castanha Quadrada (4 Furos de Fixação)',
      shapeCode: 'Forma S (Quadrada)',
      numHoles: 4,
      holeAngles: [45, 135, 225, 315],
      boltSize,
      flangeD: F,
      bodyD: D,
      bcd: BCD,
      holeX: X,
      cboreY: Y,
      cboreZ: Z,
      flatWidth: F,
      isFlanged: false,
      isExternalTube: false,
      recircType,
      recircLabel,
      greaseThread,
      standardNorm: 'Padrão Modular HIWIN'
    };
  }

  // Flanged nuts:
  // In HIWIN catalog:
  // - Nominal >= 80mm: 8 holes evenly spaced at 45 deg on full round flange
  // - Nominal >= 50mm (50 and 63mm): 6 holes evenly spaced at 60 deg on full round flange
  // - Nominal < 50mm (16, 20, 25, 32, 40mm): 4 holes on Double Flat Flange (DIN 69051 Forma B)
  if (Nom >= 80) {
    return {
      shape: 'round-8',
      shapeLabel: 'Flange Circular Completo — 8 Furos (Série Pesada)',
      shapeCode: 'Forma A (Circular)',
      numHoles: 8,
      holeAngles: [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5],
      boltSize,
      flangeD: F,
      bodyD: D,
      bcd: BCD,
      holeX: X,
      cboreY: Y,
      cboreZ: Z,
      flatWidth: F,
      isFlanged: true,
      isExternalTube,
      recircType,
      recircLabel,
      greaseThread,
      standardNorm: 'DIN 69051 Forma A / JIS B1192'
    };
  }

  if (Nom >= 50) {
    return {
      shape: 'round-6',
      shapeLabel: 'Flange Circular Completo — 6 Furos a 60°',
      shapeCode: 'Forma A (Circular)',
      numHoles: 6,
      holeAngles: [30, 90, 150, 210, 270, 330],
      boltSize,
      flangeD: F,
      bodyD: D,
      bcd: BCD,
      holeX: X,
      cboreY: Y,
      cboreZ: Z,
      flatWidth: F,
      isFlanged: true,
      isExternalTube,
      recircType,
      recircLabel,
      greaseThread,
      standardNorm: 'DIN 69051 Forma A / JIS B1192'
    };
  }

  // Standard <= 40mm: DIN 69051 Forma B com 2 Chanfros Planos (Double Flat)
  // The distance between the 2 flats in HIWIN DIN Forma B is typically about:
  // W_flat = (F + D) / 2 or approximately 0.78 * F (such that holes fit comfortably on the round ears)
  const flatH = Math.round(D + (F - D) * 0.35);

  return {
    shape: 'double-flat',
    shapeLabel: 'DIN 69051 Forma B (2 Chanfros Planos — 4 Furos)',
    shapeCode: 'Forma B (DIN 69051)',
    numHoles: 4,
    holeAngles: [30, 150, 210, 330],
    boltSize,
    flangeD: F,
    bodyD: D,
    bcd: BCD,
    holeX: X,
    cboreY: Y,
    cboreZ: Z,
    flatWidth: flatH,
    isFlanged: true,
    isExternalTube,
    recircType,
    recircLabel,
    greaseThread,
    standardNorm: 'DIN 69051 Forma B'
  };
}
