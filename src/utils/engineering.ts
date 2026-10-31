import { BallScrewNut, EngineeringCalculationInput, EngineeringCalculationResult, MountSupportType } from '../types';

export const MOUNT_FACTORS: Record<MountSupportType, { nf: number; mf: number; label: string; labelPt: string }> = {
  'fixed-fixed': {
    nf: 1.0,
    mf: 1.0,
    label: 'Fixed - Fixed (Fixo - Fixo)',
    labelPt: 'Fixo - Fixo'
  },
  'fixed-supported': {
    nf: 0.5,
    mf: 0.689,
    label: 'Fixed - Supported (Fixo - Suportado)',
    labelPt: 'Fixo - Suportado'
  },
  'supported-supported': {
    nf: 0.25,
    mf: 0.441,
    label: 'Supported - Supported (Suportado - Suportado)',
    labelPt: 'Suportado - Suportado'
  },
  'fixed-free': {
    nf: 0.0625,
    mf: 0.157,
    label: 'Fixed - Free (Fixo - Livre)',
    labelPt: 'Fixo - Livre'
  }
};

/**
 * Calculates mechanical performance according to HIWIN Technical Manual Formulas
 */
export function calculateBallscrewPerformance(
  nut: BallScrewNut,
  inputs: EngineeringCalculationInput
): EngineeringCalculationResult {
  const dr = parseFloat(nut.RD) || parseFloat(nut.Nominal) * 0.85;
  const lead = parseFloat(nut.Passo) || 5;
  const pcd = parseFloat(nut.PCD) || parseFloat(nut.Nominal);
  const C = parseFloat(nut.Carga_Din_C) || 1000;
  const Lt = Math.max(inputs.totalLengthMm, 100);
  const N = Math.max(inputs.rpm, 10);
  const Fa_operating = Math.max(inputs.axialLoadKgf, 10);

  const mount = MOUNT_FACTORS[inputs.mountType];

  // 1. Buckling Load Fk & Fp (HIWIN Formula M29, M30)
  // Fk = 40720 * Nf * dr^4 / Lt^2
  const bucklingLoadKgf = 40720 * ((mount.nf * Math.pow(dr, 4)) / Math.pow(Lt, 2));
  const maxAllowableBucklingKgf = 0.5 * bucklingLoadKgf;

  // 2. Critical Speed Nc & Np (HIWIN Formula M31, M32)
  // Nc = 2.71 * 10^8 * (Mf * dr) / Lt^2
  const criticalSpeedRpm = (2.71e8 * (mount.mf * dr)) / Math.pow(Lt, 2);
  const maxAllowableSpeedRpm = 0.8 * criticalSpeedRpm;

  // 3. Dm-N Value (HIWIN Formula M33)
  // Dm * N <= 70,000 (Standard) or up to 180,000 (reinforced)
  const dmNValue = pcd * N;

  // 4. Lead Angle α (Degrees)
  // tan(alpha) = lead / (PI * Dm)
  const tanAlpha = lead / (Math.PI * pcd);
  const leadAngleRad = Math.atan(tanAlpha);
  const leadAngleDeg = (leadAngleRad * 180) / Math.PI;

  // 5. Mechanical Efficiency η1 (HIWIN Formula M3)
  // mu = 0.005, beta = 0.286 deg
  const mu = 0.005;
  const betaRad = (0.286 * Math.PI) / 180;
  const mechanicalEfficiency = Math.min(
    0.96,
    Math.max(0.85, Math.tan(leadAngleRad) / Math.tan(leadAngleRad + betaRad))
  );

  // 6. Preload calculation (Fa including preload)
  const preloadKgf = (inputs.preloadPercentage / 100) * C;
  const totalFa = Fa_operating + preloadKgf;

  // 7. Nominal Life Revolutions (HIWIN Formula M13)
  // L = (C / totalFa)^3 * 10^6
  const nominalLifeRevs = Math.pow(C / totalFa, 3) * 1e6;

  // 8. Nominal Life Hours (HIWIN Formula M15)
  // Lh = L / (N * 60)
  const nominalLifeHours = nominalLifeRevs / (N * 60);

  // 9. Drive Torque Ta (HIWIN Formula M19)
  // Ta = (Fb * lead) / (2 * PI * eta1)  [kgf-mm]
  const driveTorqueKgfMm = (totalFa * lead) / (2 * Math.PI * mechanicalEfficiency);
  const driveTorqueNm = driveTorqueKgfMm * 0.00980665;

  return {
    criticalSpeedRpm: Math.round(criticalSpeedRpm),
    maxAllowableSpeedRpm: Math.round(maxAllowableSpeedRpm),
    bucklingLoadKgf: Math.round(bucklingLoadKgf),
    maxAllowableBucklingKgf: Math.round(maxAllowableBucklingKgf),
    dmNValue: Math.round(dmNValue),
    nominalLifeHours: Math.round(nominalLifeHours),
    nominalLifeRevs: Math.round(nominalLifeRevs),
    leadAngleDeg: Number(leadAngleDeg.toFixed(2)),
    mechanicalEfficiency: Number(mechanicalEfficiency.toFixed(3)),
    driveTorqueKgfMm: Number(driveTorqueKgfMm.toFixed(1)),
    driveTorqueNm: Number(driveTorqueNm.toFixed(2)),
    isSpeedSafe: N <= maxAllowableSpeedRpm,
    isBucklingSafe: totalFa <= maxAllowableBucklingKgf,
    isDmNSafe: dmNValue <= 70000
  };
}

/**
 * Generates CAD Parametric Design Table compatible CSV formatted string
 */
export function generateCadDesignTable(nuts: BallScrewNut[]): string {
  const headers = [
    '"$CONFIGURATION@Part"',
    '"D1@Corpo_Nut@@Castanha"', // D (diâmetro corpo)
    '"D2@Comprimento@@Castanha"', // L (comprimento total)
    '"D3@Flange_Dia@@Castanha"', // F (diâmetro flange)
    '"D4@Flange_Esp@@Castanha"', // T (espessura flange)
    '"D5@Furos_PCD@@Castanha"', // BCD_E (furação)
    '"D6@Eixo_Nominal@@Castanha"', // Nominal
    '"D7@Passo@@Castanha"', // Passo
    '"D8@Furo_X@@Castanha"', // X (furo fixação)
    '"$PRP@Descricao"',
    '"$PRP@Carga_Din_kgf"',
    '"$PRP@Rigidez_kgf_um"'
  ];

  const rows = nuts.map(n => {
    return [
      `"${n.Modelo}"`,
      n.D,
      n.L,
      n.F,
      n.T,
      n.BCD_E,
      n.Nominal,
      n.Passo,
      n.X || '6.6',
      `"Castanha HIWIN ${n.Series || 'FSV'} ${n.Modelo} ${n.Nominal}x${n.Passo}"`,
      n.Carga_Din_C,
      n.Rigidez_K
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\r\n');
}

export const generateSolidWorksDesignTable = generateCadDesignTable;

/**
 * Generates CAD Parametric .SCR script text for parametric geometry drawing
 */
export function generateCadParametricScript(nut: BallScrewNut): string {
  const d = parseFloat(nut.D) || 40;
  const l = parseFloat(nut.L) || 60;
  const f = parseFloat(nut.F) || 64;
  const t = parseFloat(nut.T) || 12;
  const bcd = parseFloat(nut.BCD_E) || 52;
  const nom = parseFloat(nut.Nominal) || 25;
  const xHole = parseFloat(nut.X || '5.5') || 5.5;

  return `; ========================================================
; SCRIPT CAD PARAMÉTRICO 2D/3D - CASTANHA HIWIN ${nut.Modelo}
; Diâmetro Nominal: ${nom}mm | Passo: ${nut.Passo}mm | PCD: ${nut.PCD}mm
; ========================================================
_UNITS 2 4 1 2 0 N
_LIMITS 0,0 500,500
_ZOOM E

; 1. Flange Externa (Perfil Frontal)
_CIRCLE 0,0 ${f / 2}

; 2. Corpo Cilindrico Central
_CIRCLE 0,0 ${d / 2}

; 3. Furo de Passagem do Fuso (Nominal)
_CIRCLE 0,0 ${nom / 2}

; 4. Círculo Primitivo de Furação BCD (Linha de Centro)
_CIRCLE 0,0 ${bcd / 2}

; 5. Furos de Montagem (4 furos padrão a 30° / 150° / 210° / 330°)
_CIRCLE ${(bcd / 2) * Math.cos(Math.PI / 6)},${(bcd / 2) * Math.sin(Math.PI / 6)} ${xHole / 2}
_CIRCLE ${-(bcd / 2) * Math.cos(Math.PI / 6)},${(bcd / 2) * Math.sin(Math.PI / 6)} ${xHole / 2}
_CIRCLE ${-(bcd / 2) * Math.cos(Math.PI / 6)},${-(bcd / 2) * Math.sin(Math.PI / 6)} ${xHole / 2}
_CIRCLE ${(bcd / 2) * Math.cos(Math.PI / 6)},${-(bcd / 2) * Math.sin(Math.PI / 6)} ${xHole / 2}

; 6. Perfil Longitudinal (Vista Lateral)
_RECTANG 100,0 @${t},${f}
_RECTANG ${100 + t},${(f - d) / 2} @${l - t},${d}

_ZOOM E
; Script concluído para modelo HIWIN ${nut.Modelo}
`;
}
