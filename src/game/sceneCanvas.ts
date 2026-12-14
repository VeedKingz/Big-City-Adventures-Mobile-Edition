import { DistrictTheme, HiddenObjectSpec, SCENE_HEIGHT, SCENE_WIDTH } from './catalog';

export function drawDistrictScene(ctx: CanvasRenderingContext2D, theme: DistrictTheme) {
  switch (theme) {
    case 'HARBOUR_SAILS':
      drawHarbourSails(ctx);
      break;
    case 'BOTANIC_CONSERVATORY':
      drawBotanicConservatory(ctx);
      break;
    case 'HERITAGE_CLOCKTOWER':
      drawHeritageClocktower(ctx);
      break;
    case 'LANTERN_PIER':
      drawLanternPier(ctx);
      break;
  }
}

function drawHarbourSails(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#BAE6FD');
  sky.addColorStop(0.65, '#E0F2FE');
  sky.addColorStop(1, '#FEF3C7');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE_WIDTH, 470);

  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(980, 130, 64, 0, Math.PI * 2);
  ctx.fill();

  drawCloud(ctx, 180, 115, 1, 'rgba(255,255,255,0.85)');
  drawCloud(ctx, 560, 95, 1.25, 'rgba(255,255,255,0.75)');

  const skyline: Array<[number, number]> = [
    [40, 160],
    [110, 210],
    [195, 140],
    [270, 190],
    [920, 150],
    [1010, 220],
    [1090, 170],
  ];
  ctx.fillStyle = 'rgba(148,163,184,0.55)';
  for (const [x, h] of skyline) {
    ctx.fillRect(x, 380 - h, 64, h);
  }

  drawSailRoof(ctx, 320, 380, 155, 145, '#F8FAFC', '#E2E8F0');
  drawSailRoof(ctx, 445, 380, 190, 185, '#FFFFFF', '#CBD5E1');
  drawSailRoof(ctx, 610, 380, 140, 130, '#F1F5F9', '#CBD5E1');

  ctx.strokeStyle = 'rgba(71,85,105,0.45)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(950, 340, 165, Math.PI, 0);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(770, 340);
  ctx.lineTo(1130, 340);
  ctx.stroke();

  const water = ctx.createLinearGradient(0, 380, 0, 580);
  water.addColorStop(0, '#0284C7');
  water.addColorStop(1, '#0369A1');
  ctx.fillStyle = water;
  ctx.fillRect(0, 380, SCENE_WIDTH, 200);

  ctx.strokeStyle = 'rgba(125,211,252,0.45)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i <= 8; i++) {
    const rx = 80 + i * 135;
    const ry = 425 + (i % 3) * 32;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 65, ry);
    ctx.stroke();
  }

  drawSailboat(ctx, 170, 435, 0.9);
  drawSailboat(ctx, 860, 455, 1.05);

  const deck = ctx.createLinearGradient(0, 540, 0, SCENE_HEIGHT);
  deck.addColorStop(0, '#D6B48A');
  deck.addColorStop(1, '#B0895A');
  ctx.fillStyle = deck;
  ctx.fillRect(0, 540, SCENE_WIDTH, 260);

  ctx.strokeStyle = 'rgba(120,85,43,0.35)';
  ctx.lineWidth = 2;
  for (let y = 565; y <= 780; y += 35) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_WIDTH, y);
    ctx.stroke();
  }

  for (const bx of [120, 410, 700, 1020]) {
    ctx.fillStyle = '#334155';
    roundRect(ctx, bx - 14, 520, 28, 44, 6);
    ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.ellipse(bx, 520, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Waterfront cafe umbrella & table
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(1055, 340);
  ctx.lineTo(1055, 580);
  ctx.stroke();

  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.moveTo(960, 385);
  ctx.quadraticCurveTo(1055, 305, 1150, 385);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.arc(1040, 575, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#92400E';
  roundRect(ctx, 165, 610, 95, 72, 6);
  ctx.fill();
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(165, 645);
  ctx.lineTo(260, 645);
  ctx.stroke();
  ctx.fillStyle = '#78350F';
  roundRect(ctx, 590, 635, 135, 56, 6);
  ctx.fill();
}

function drawBotanicConservatory(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, '#CCFBF1');
  sky.addColorStop(1, '#ECFDF5');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE_WIDTH, 500);

  ctx.strokeStyle = 'rgba(15,118,110,0.28)';
  ctx.lineWidth = 6;
  for (const ax of [240, 500, 760, 1020]) {
    ctx.beginPath();
    ctx.ellipse(ax, 280, 120, 220, 0, Math.PI, 0);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 280);
  ctx.lineTo(SCENE_WIDTH, 280);
  ctx.stroke();

  for (const fx of [90, 280, 520, 770, 1020, 1130]) {
    ctx.fillStyle = 'rgba(21,128,61,0.38)';
    ctx.beginPath();
    ctx.arc(fx, 430, 115, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(22,163,74,0.45)';
    ctx.beginPath();
    ctx.arc(fx + 35, 465, 78, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(74,222,128,0.32)';
  ctx.fillRect(0, 480, SCENE_WIDTH, 110);

  const stone = ctx.createLinearGradient(0, 560, 0, SCENE_HEIGHT);
  stone.addColorStop(0, '#E7E5E4');
  stone.addColorStop(1, '#D6D3D1');
  ctx.fillStyle = stone;
  ctx.fillRect(0, 560, SCENE_WIDTH, 240);

  ctx.fillStyle = 'rgba(14,165,233,0.65)';
  ctx.beginPath();
  ctx.ellipse(600, 647, 210, 72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#78716C';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#16A34A';
  ctx.beginPath();
  ctx.arc(490, 640, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22C55E';
  ctx.beginPath();
  ctx.arc(695, 625, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0F766E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(580, 615, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#C2410C';
  roundRect(ctx, 185, 600, 85, 80, 10);
  ctx.fill();
  roundRect(ctx, 940, 600, 90, 82, 10);
  ctx.fill();
  ctx.fillStyle = '#78350F';
  roundRect(ctx, 780, 665, 120, 52, 6);
  ctx.fill();
}

function drawHeritageClocktower(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, 490);
  sky.addColorStop(0, '#93C5FD');
  sky.addColorStop(1, '#FDE68A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE_WIDTH, 490);

  drawCloud(ctx, 250, 105, 1.1, 'rgba(255,255,255,0.78)');
  drawCloud(ctx, 910, 120, 0.95, 'rgba(255,255,255,0.78)');

  ctx.fillStyle = '#D6B98D';
  ctx.fillRect(40, 260, 300, 280);
  ctx.fillStyle = '#E7D3B1';
  ctx.fillRect(490, 110, 220, 430);

  ctx.fillStyle = '#0F766E';
  ctx.beginPath();
  ctx.moveTo(490, 110);
  ctx.quadraticCurveTo(600, 15, 710, 110);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFFBEB';
  ctx.beginPath();
  ctx.arc(600, 225, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(600, 225);
  ctx.lineTo(600, 195);
  ctx.moveTo(600, 225);
  ctx.lineTo(622, 232);
  ctx.stroke();

  ctx.fillStyle = '#CBB089';
  ctx.fillRect(790, 235, 360, 305);
  ctx.fillStyle = '#475569';
  for (const ax of [840, 955, 1070]) {
    roundRect(ctx, ax, 385, 58, 145, 28);
    ctx.fill();
  }

  const cobble = ctx.createLinearGradient(0, 520, 0, SCENE_HEIGHT);
  cobble.addColorStop(0, '#A8A29E');
  cobble.addColorStop(1, '#78716C');
  ctx.fillStyle = cobble;
  ctx.fillRect(0, 520, SCENE_WIDTH, 280);

  ctx.strokeStyle = 'rgba(87,83,78,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row <= 4; row++) {
    const cy = 545 + row * 48;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(SCENE_WIDTH, cy);
    ctx.stroke();
  }

  for (const lx of [230, 875]) {
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(lx, 360);
    ctx.lineTo(lx, 540);
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(lx, 355, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#78350F';
  roundRect(ctx, 240, 595, 190, 56, 8);
  ctx.fill();
  ctx.fillStyle = '#92400E';
  roundRect(ctx, 700, 625, 135, 65, 8);
  ctx.fill();
}

function drawLanternPier(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#0F172A');
  sky.addColorStop(0.55, '#312E81');
  sky.addColorStop(1, '#9D174D');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE_WIDTH, 470);

  ctx.fillStyle = '#FEF9C3';
  ctx.beginPath();
  ctx.arc(1010, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(1024, 102, 29, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [sx, sy] of [[140, 85], [320, 65], [510, 115], [720, 75], [855, 145]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(245,158,11,0.65)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(820, 290, 125, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(56,189,248,0.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(820, 290, 85, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    const gx = 820 + Math.cos(a) * 125;
    const gy = 290 + Math.sin(a) * 125;
    ctx.strokeStyle = 'rgba(251,191,36,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(820, 290);
    ctx.lineTo(gx, gy);
    ctx.stroke();
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(gx, gy, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const water = ctx.createLinearGradient(0, 410, 0, 570);
  water.addColorStop(0, '#1E1B4B');
  water.addColorStop(1, '#0F172A');
  ctx.fillStyle = water;
  ctx.fillRect(0, 410, SCENE_WIDTH, 160);

  ctx.strokeStyle = 'rgba(244,63,94,0.35)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 7; i++) {
    const x = 120 + i * 140;
    const y = 445 + (i % 2) * 28;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 70, y);
    ctx.stroke();
  }

  const deck = ctx.createLinearGradient(0, 540, 0, SCENE_HEIGHT);
  deck.addColorStop(0, '#44403C');
  deck.addColorStop(1, '#292524');
  ctx.fillStyle = deck;
  ctx.fillRect(0, 540, SCENE_WIDTH, 260);

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 220);
  ctx.lineTo(1160, 250);
  ctx.stroke();

  for (let i = 0; i <= 6; i++) {
    const lx = 130 + i * 155;
    const ly = 248 + (i % 2) * 12;
    ctx.fillStyle = 'rgba(249,115,22,0.25)';
    ctx.beginPath();
    ctx.arc(lx, ly, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? '#EF4444' : '#F59E0B';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 14, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#7C2D12';
  ctx.fillRect(180, 380, 230, 165);
  ctx.fillStyle = '#EA580C';
  ctx.fillRect(165, 365, 260, 38);
  ctx.fillStyle = '#57534E';
  roundRect(ctx, 640, 565, 165, 65, 6);
  ctx.fill();
  ctx.fillStyle = '#78350F';
  roundRect(ctx, 940, 560, 140, 75, 6);
  ctx.fill();
}

export function drawHiddenItemCanvas(
  ctx: CanvasRenderingContext2D,
  item: HiddenObjectSpec,
  isFound: boolean,
  isHinted: boolean,
  pulsePhase: number
) {
  const alpha = isFound ? 0.22 : 0.96;

  if (isHinted && !isFound) {
    ctx.save();
    ctx.strokeStyle = 'rgba(245,158,11,0.9)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(item.x, item.y, 34 + pulsePhase * 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(250,204,21,${0.25 * (1 - pulsePhase)})`;
    ctx.beginPath();
    ctx.arc(item.x, item.y, 38 + pulsePhase * 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(item.x, item.y);
  ctx.rotate(((item.rotationDeg ?? 0) * Math.PI) / 180);
  const s = item.scale ?? 1;
  ctx.scale(s, s);

  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 15, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const fill = item.tintHex;
  const stroke = 'rgba(15,23,42,0.8)';

  switch (item.shape) {
    case 'COMPASS': {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(4, 0);
      ctx.lineTo(0, 10);
      ctx.lineTo(-4, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'KEY': {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-11, 0, 7.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(17, 0);
      ctx.moveTo(10, 0);
      ctx.lineTo(10, 7);
      ctx.moveTo(15, 0);
      ctx.lineTo(15, 6);
      ctx.stroke();
      break;
    }
    case 'TEACUP': {
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.ellipse(0, 12, 18, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 4, 13, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(14, 1, 5, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'SEASHELL': {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(-16, -4);
      ctx.quadraticCurveTo(-8, -16, 0, -15);
      ctx.quadraticCurveTo(8, -16, 16, -4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      break;
    }
    case 'ORIGAMI_CRANE': {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(-18, 4);
      ctx.lineTo(-2, -15);
      ctx.lineTo(7, 2);
      ctx.lineTo(19, -9);
      ctx.lineTo(15, 8);
      ctx.lineTo(-4, 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      break;
    }
    case 'POCKET_WATCH': {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, -19, 6, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -8);
      ctx.moveTo(0, 0);
      ctx.lineTo(6, 2);
      ctx.stroke();
      break;
    }
    case 'CAMERA': {
      ctx.fillStyle = fill;
      roundRect(ctx, -18, -11, 36, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-18, -11, 36, 6);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(2, 1, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(56,189,248,0.75)';
      ctx.beginPath();
      ctx.arc(2, 1, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'BINOCULARS': {
      ctx.fillStyle = fill;
      roundRect(ctx, -16, -12, 12, 24, 3);
      ctx.fill();
      roundRect(ctx, 4, -12, 12, 24, 3);
      ctx.fill();
      ctx.fillStyle = stroke;
      ctx.fillRect(-5, -3, 10, 5);
      ctx.fillStyle = 'rgba(56,189,248,0.75)';
      ctx.beginPath();
      ctx.arc(-10, 8, 4, 0, Math.PI * 2);
      ctx.arc(10, 8, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'FOUNTAIN_PEN': {
      ctx.fillStyle = fill;
      roundRect(ctx, -18, -4, 28, 8, 3);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(10, -4);
      ctx.lineTo(20, 0);
      ctx.lineTo(10, 4);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'LANTERN': {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -17, 6, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = fill;
      roundRect(ctx, -12, -14, 24, 26, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(254,240,138,0.85)';
      ctx.beginPath();
      ctx.arc(0, -1, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'ANCHOR': {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, -15, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(0, 14);
      ctx.moveTo(-10, -6);
      ctx.lineTo(10, -6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 7, 13, 0.25, Math.PI - 0.25);
      ctx.stroke();
      break;
    }
    case 'POSTCARD_STAMP': {
      ctx.fillStyle = '#FEF9C3';
      roundRect(ctx, -17, -13, 34, 26, 3);
      ctx.fill();
      ctx.strokeStyle = fill;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 9 : 4;
        const angle = ((-90 + i * 36) * Math.PI) / 180;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'SUNGLASSES': {
      ctx.fillStyle = fill;
      roundRect(ctx, -17, -7, 14, 11, 3);
      ctx.fill();
      roundRect(ctx, 3, -7, 14, 11, 3);
      ctx.fill();
      ctx.strokeStyle = fill;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, -4);
      ctx.stroke();
      break;
    }
    case 'MAGNIFIER': {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(6, 6);
      ctx.lineTo(17, 17);
      ctx.stroke();
      ctx.fillStyle = 'rgba(224,242,254,0.75)';
      ctx.beginPath();
      ctx.arc(-3, -3, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3.2;
      ctx.stroke();
      break;
    }
    case 'BELL': {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.quadraticCurveTo(11, -12, 12, 5);
      ctx.lineTo(15, 10);
      ctx.lineTo(-15, 10);
      ctx.lineTo(-12, 5);
      ctx.quadraticCurveTo(-11, -12, 0, -14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      break;
    }
    case 'MAP_SCROLL': {
      ctx.fillStyle = fill;
      roundRect(ctx, -15, -11, 30, 22, 4);
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, 3);
      ctx.lineTo(6, -4);
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 28 * s, 0, Math.PI * 2);
  ctx.arc(x - 24 * s, y + 6 * s, 22 * s, 0, Math.PI * 2);
  ctx.arc(x + 24 * s, y + 6 * s, 22 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawSailRoof(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  light: string,
  shade: string
) {
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w * 0.2, y - h * 0.85, x + w * 0.55, y - h);
  ctx.lineTo(x + w * 0.55, y);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.55, y - h);
  ctx.quadraticCurveTo(x + w * 0.9, y - h * 0.6, x + w, y);
  ctx.lineTo(x + w * 0.55, y);
  ctx.closePath();
  ctx.fill();
}

function drawSailboat(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.moveTo(x - 28 * s, y);
  ctx.lineTo(x + 28 * s, y);
  ctx.lineTo(x + 18 * s, y + 12 * s);
  ctx.lineTo(x - 18 * s, y + 12 * s);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(x, y - 4 * s);
  ctx.lineTo(x, y - 54 * s);
  ctx.lineTo(x + 24 * s, y - 8 * s);
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
