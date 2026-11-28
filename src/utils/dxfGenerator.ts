import { BallScrewNut } from '../types';

/**
 * Generates valid ASCII AutoCAD DXF (Release 12/2000 format)
 * Contains real 2D geometry: Nut Outer Body, Flange Outer Contour, Center Shaft, Bolt Circle, and Mounting Holes.
 */
export function generateNativeDxfString(nut: BallScrewNut): string {
  const d = parseFloat(nut.D) || 40;
  const l = parseFloat(nut.L) || 60;
  const f = parseFloat(nut.F) || (d * 1.5);
  const t = parseFloat(nut.T) || 12;
  const bcd = parseFloat(nut.BCD_E) || ((d + f) / 2);
  const nom = parseFloat(nut.Nominal) || 25;
  const xHole = parseFloat(nut.X || '6.6') || 6.6;

  const halfD = d / 2;
  const halfF = f / 2;
  const halfNom = nom / 2;
  const halfBcd = bcd / 2;
  const rHole = xHole / 2;

  // Build DXF R12 text
  let dxf = '';

  const addHeader = () => {
    dxf += `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n`;
  };

  const addTables = () => {
    dxf += `0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n3\n`;
    // Layer 0
    dxf += `0\nLAYER\n2\n0\n70\n0\n62\n7\n6\nCONTINUOUS\n`;
    // Layer GEOMETRIA
    dxf += `0\nLAYER\n2\nGEOMETRIA_HIWIN\n70\n0\n62\n4\n6\nCONTINUOUS\n`; // Cyan
    // Layer FUROS
    dxf += `0\nLAYER\n2\nFUROS_FIXACAO\n70\n0\n62\n1\n6\nCONTINUOUS\n`; // Red
    // Layer LINHA_CENTRO
    dxf += `0\nLAYER\n2\nLINHA_CENTRO\n70\n0\n62\n3\n6\nCENTER\n`; // Green
    dxf += `0\nENDTAB\n0\nENDSEC\n`;
  };

  const addLine = (layer: string, x1: number, y1: number, x2: number, y2: number) => {
    dxf += `0\nLINE\n8\n${layer}\n10\n${x1.toFixed(3)}\n20\n${y1.toFixed(3)}\n30\n0.0\n11\n${x2.toFixed(3)}\n21\n${y2.toFixed(3)}\n31\n0.0\n`;
  };

  const addCircle = (layer: string, cx: number, cy: number, r: number) => {
    dxf += `0\nCIRCLE\n8\n${layer}\n10\n${cx.toFixed(3)}\n20\n${cy.toFixed(3)}\n30\n0.0\n40\n${r.toFixed(3)}\n`;
  };

  const addText = (layer: string, x: number, y: number, height: number, text: string) => {
    dxf += `0\nTEXT\n8\n${layer}\n10\n${x.toFixed(3)}\n20\n${y.toFixed(3)}\n30\n0.0\n40\n${height.toFixed(3)}\n1\n${text}\n`;
  };

  addHeader();
  addTables();

  dxf += `0\nSECTION\n2\nENTITIES\n`;

  // 1. Centerline
  addLine('LINHA_CENTRO', -20, 0, l + 20, 0);

  // 2. Nut Flange & Body Side View Outline (Cross-section)
  // Flange: X from 0 to T, Y from -halfF to +halfF
  addLine('GEOMETRIA_HIWIN', 0, -halfF, 0, halfF);
  addLine('GEOMETRIA_HIWIN', 0, halfF, t, halfF);
  addLine('GEOMETRIA_HIWIN', t, halfF, t, halfD);
  addLine('GEOMETRIA_HIWIN', t, halfD, l, halfD);
  addLine('GEOMETRIA_HIWIN', l, halfD, l, -halfD);
  addLine('GEOMETRIA_HIWIN', l, -halfD, t, -halfD);
  addLine('GEOMETRIA_HIWIN', t, -halfD, t, -halfF);
  addLine('GEOMETRIA_HIWIN', t, -halfF, 0, -halfF);

  // Screw Shaft Bore (Hollow Center): Y from -halfNom to +halfNom
  addLine('GEOMETRIA_HIWIN', 0, halfNom, l, halfNom);
  addLine('GEOMETRIA_HIWIN', 0, -halfNom, l, -halfNom);

  // Mounting Holes in Flange (Side View hidden/cut lines)
  addLine('FUROS_FIXACAO', 0, halfBcd - rHole, t, halfBcd - rHole);
  addLine('FUROS_FIXACAO', 0, halfBcd + rHole, t, halfBcd + rHole);
  addLine('FUROS_FIXACAO', 0, -halfBcd - rHole, t, -halfBcd - rHole);
  addLine('FUROS_FIXACAO', 0, -halfBcd + rHole, t, -halfBcd + rHole);

  // 3. Front Face Flange View (Positioned offset to the right at X = l + halfF + 40)
  const frontX = l + halfF + 50;
  const frontY = 0;

  // Center lines for front view
  addLine('LINHA_CENTRO', frontX - halfF - 10, frontY, frontX + halfF + 10, frontY);
  addLine('LINHA_CENTRO', frontX, frontY - halfF - 10, frontX, frontY + halfF + 10);

  // Circles
  addCircle('GEOMETRIA_HIWIN', frontX, frontY, halfNom); // Bore
  addCircle('GEOMETRIA_HIWIN', frontX, frontY, halfD); // Nut Body
  addCircle('GEOMETRIA_HIWIN', frontX, frontY, halfF); // Flange Outer
  addCircle('LINHA_CENTRO', frontX, frontY, halfBcd); // BCD Bolt Circle

  // 4 or 6 Mounting Holes
  const numHoles = 4;
  for (let i = 0; i < numHoles; i++) {
    const angle = (Math.PI / 4) + (i * Math.PI / 2); // 45, 135, 225, 315 deg
    const hx = frontX + halfBcd * Math.cos(angle);
    const hy = frontY + halfBcd * Math.sin(angle);
    addCircle('FUROS_FIXACAO', hx, hy, rHole);
  }

  // Annotation text
  addText('GEOMETRIA_HIWIN', 0, halfF + 10, 4, `HIWIN ${nut.Series || 'FSV'} ${nut.Modelo} (D=${d}, L=${l}, F=${f}, BCD=${bcd})`);
  addText('GEOMETRIA_HIWIN', frontX - 30, -halfF - 15, 3.5, `VISTA FRONTAL FLANGE DIN 69051`);

  dxf += `0\nENDSEC\n0\nEOF\n`;

  return dxf;
}

export function downloadDxfFile(nut: BallScrewNut) {
  const dxfContent = generateNativeDxfString(nut);
  const blob = new Blob([dxfContent], { type: 'application/dxf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `HIWIN_${nut.Series || 'FSV'}_${nut.Modelo}_2D_Geometry.dxf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
