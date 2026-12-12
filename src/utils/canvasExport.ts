export interface StudioThemeOption {
  id: string;
  label: string;
  bgClass: string;
  textClass: string;
  bgHex: string;
  textHex: string;
  accentHex: string;
}

export const STUDIO_THEMES: StudioThemeOption[] = [
  {
    id: 'emerald',
    label: 'الأخضر التراثي',
    bgClass: 'bg-light-lime text-light-on-lime',
    textClass: 'text-light-on-lime',
    bgHex: '#387016',
    textHex: '#FFFFFF',
    accentHex: '#B9E87C',
  },
  {
    id: 'turquoise',
    label: 'الفيروزي',
    bgClass: 'bg-light-turquoise text-light-on-turquoise',
    textClass: 'text-light-on-turquoise',
    bgHex: '#007D7C',
    textHex: '#FFFFFF',
    accentHex: '#7CE8E1',
  },
  {
    id: 'lavender',
    label: 'الخزامي',
    bgClass: 'bg-light-lavender text-light-on-lavender',
    textClass: 'text-light-on-lavender',
    bgHex: '#5B4CA0',
    textHex: '#FFFFFF',
    accentHex: '#DCD5FA',
  },
  {
    id: 'terracotta',
    label: 'الطيني',
    bgClass: 'bg-light-terracotta text-light-on-terracotta',
    textClass: 'text-light-on-terracotta',
    bgHex: '#AD3E2A',
    textHex: '#FFFFFF',
    accentHex: '#FFDAD2',
  },
  {
    id: 'burgundy',
    label: 'العنابي',
    bgClass: 'bg-light-burgundy text-light-on-burgundy',
    textClass: 'text-light-on-burgundy',
    bgHex: '#951341',
    textHex: '#FFFFFF',
    accentHex: '#F9B8CE',
  },
  {
    id: 'mustard',
    label: 'الخردلي',
    bgClass: 'bg-light-mustard text-light-on-mustard',
    textClass: 'text-light-on-mustard',
    bgHex: '#745714',
    textHex: '#FFFFFF',
    accentHex: '#EBCE7B',
  },
];

function wrapArabicLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      current = testLine;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawTreeEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  accentHex: string
) {
  const half = size / 2;
  ctx.save();
  ctx.translate(cx - half, cy - half);
  const scale = size / 200;
  ctx.scale(scale, scale);

  // Outer green mosaic border matching reference Column 5
  ctx.fillStyle = '#549D2C';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 6, 188, 188, 12);
  ctx.fill();
  ctx.stroke();

  // Inner forest green tree field
  ctx.fillStyle = '#2E6714';
  ctx.strokeStyle = '#B9E87C';
  ctx.lineWidth = 2;
  ctx.fillRect(30, 30, 140, 140);
  ctx.strokeRect(30, 30, 140, 140);

  // Tree silhouette (#B9E87C)
  ctx.fillStyle = '#B9E87C';
  ctx.beginPath();
  ctx.moveTo(68, 160);
  ctx.bezierCurveTo(82, 158, 92, 146, 94, 124);
  ctx.lineTo(95, 86);
  ctx.lineTo(105, 86);
  ctx.lineTo(106, 124);
  ctx.bezierCurveTo(108, 146, 118, 158, 132, 160);
  ctx.closePath();
  ctx.fill();

  // Sweeping symmetrical curved boughs
  const drawPath = (pts: (ctx: CanvasRenderingContext2D) => void) => {
    ctx.beginPath();
    pts(ctx);
    ctx.fill();
  };
  drawPath((c) => {
    c.moveTo(95, 112);
    c.bezierCurveTo(80, 112, 63, 108, 49, 95);
    c.bezierCurveTo(63, 99, 79, 101, 95, 98);
    c.closePath();
  });
  drawPath((c) => {
    c.moveTo(105, 112);
    c.bezierCurveTo(120, 112, 137, 108, 151, 95);
    c.bezierCurveTo(137, 99, 121, 101, 105, 98);
    c.closePath();
  });
  drawPath((c) => {
    c.moveTo(96, 95);
    c.bezierCurveTo(79, 88, 64, 76, 52, 62);
    c.bezierCurveTo(66, 70, 81, 80, 96, 84);
    c.closePath();
  });
  drawPath((c) => {
    c.moveTo(104, 95);
    c.bezierCurveTo(121, 88, 136, 76, 148, 62);
    c.bezierCurveTo(134, 70, 119, 80, 104, 84);
    c.closePath();
  });

  // Crown branches
  ctx.strokeStyle = '#B9E87C';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(97, 86);
  ctx.quadraticCurveTo(91, 68, 76, 50);
  ctx.moveTo(103, 86);
  ctx.quadraticCurveTo(109, 68, 124, 50);
  ctx.moveTo(100, 88);
  ctx.lineTo(100, 52);
  ctx.stroke();

  // Almond leaves around the canopy
  const leaves: [number, number, number, number, number][] = [
    [100, 46, 3.5, 9, 0],
    [89, 49, 3.5, 8.5, -0.4],
    [111, 49, 3.5, 8.5, 0.4],
    [76, 52, 8.5, 3.8, -0.5],
    [124, 52, 8.5, 3.8, 0.5],
    [62, 60, 9.5, 4, -0.35],
    [138, 60, 9.5, 4, 0.35],
    [52, 72, 9.5, 4, -0.2],
    [148, 72, 9.5, 4, 0.2],
    [49, 85, 9.5, 4, 0],
    [151, 85, 9.5, 4, 0],
    [53, 97, 9, 3.8, 0.1],
    [147, 97, 9, 3.8, -0.1],
    [76, 70, 8, 3.8, -0.45],
    [124, 70, 8, 3.8, 0.45],
  ];
  leaves.forEach(([lx, ly, rx, ry, rot]) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

export async function renderGreetingCardCanvas(options: {
  name: string;
  phrase: string;
  theme: StudioThemeOption;
  showNajdiFrame: boolean;
}): Promise<Blob> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Background
  ctx.fillStyle = options.theme.bgHex;
  ctx.fillRect(0, 0, width, height);

  // Outer frame
  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  if (options.showNajdiFrame) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200, 164, 93, 0.72)';
    ctx.lineWidth = 4;
    ctx.setLineDash([16, 12]);
    ctx.strokeRect(64, 64, width - 128, height - 128);
    ctx.restore();

    // Triangular Sawtooth Corners
    ctx.fillStyle = '#C8A45D';
    const corners: [number, number, number, number, number, number][] = [
      [64, 64, 124, 64, 64, 124],
      [width - 64, 64, width - 124, 64, width - 64, 124],
      [64, height - 64, 124, height - 64, 64, height - 124],
      [width - 64, height - 64, width - 124, height - 64, width - 64, height - 124],
    ];
    corners.forEach(([x1, y1, x2, y2, x3, y3]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.closePath();
      ctx.fill();
    });
  }

  // Emblem
  drawTreeEmblem(ctx, width / 2, 270, 210, '#C8A45D');

  // Subheader
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = options.theme.accentHex;
  ctx.font = '700 32px "Tajawal", sans-serif';
  ctx.fillText('22 فبراير — يوم التأسيس السعودي', width / 2, 460);

  // Main Phrase
  ctx.fillStyle = options.theme.textHex;
  ctx.font = '700 54px "IBM Plex Sans Arabic", "Tajawal", sans-serif';
  const lines = wrapArabicLines(ctx, options.phrase, 780);
  let textY = 580;
  for (const line of lines.slice(0, 4)) {
    ctx.fillText(line, width / 2, textY);
    textY += 86;
  }

  // Divider
  ctx.strokeStyle = 'rgba(200, 164, 93, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 180, 930);
  ctx.lineTo(width / 2 + 180, 930);
  ctx.stroke();

  // "باسم" + User Name
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
  ctx.font = '500 28px "Tajawal", sans-serif';
  ctx.fillText('باسم', width / 2, 1005);

  ctx.fillStyle = options.theme.accentHex;
  ctx.font = '700 48px "IBM Plex Sans Arabic", "Tajawal", sans-serif';
  ctx.fillText(options.name.trim() || 'اسمك الكريم', width / 2, 1080);

  // Footer mark
  ctx.fillStyle = 'rgba(255, 249, 238, 0.72)';
  ctx.font = '500 24px "IBM Plex Mono", "Tajawal", sans-serif';
  ctx.fillText('1139هـ — 1727م · يوم بدينا', width / 2, 1230);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to generate PNG blob'));
    }, 'image/png');
  });
}

export async function renderCertificateCanvas(options: {
  name: string;
  score: number;
  total: number;
  rankTitle: string;
  trackTitle?: string;
}): Promise<Blob> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const width = 1400;
  const height = 980;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Cream Parchment Background with Deep Emerald Outer Frame
  ctx.fillStyle = '#002819';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#FFF9EE';
  ctx.fillRect(42, 42, width - 84, height - 84);

  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 8;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.strokeStyle = '#0E6B47';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  drawTreeEmblem(ctx, width / 2, 200, 140, '#C8A45D');

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';

  ctx.fillStyle = '#775A1A';
  ctx.font = '700 26px "Tajawal", sans-serif';
  ctx.fillText('منصة يوم بدينا — يوم التأسيس السعودي 1727م', width / 2, 325);

  ctx.fillStyle = '#002819';
  ctx.font = '700 54px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText('شهادة إنجاز ثقافية', width / 2, 410);

  ctx.fillStyle = '#404943';
  ctx.font = '500 28px "Tajawal", sans-serif';
  ctx.fillText('تُمنح هذه الشهادة تقديراً للمعرفة بتاريخ المملكة وتراثها إلى:', width / 2, 490);

  ctx.fillStyle = '#06402B';
  ctx.font = '700 50px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(options.name.trim() || 'مشارك متميز', width / 2, 575);

  // Rank & Score Pill Box
  ctx.fillStyle = '#002819';
  ctx.beginPath();
  ctx.roundRect(width / 2 - 290, 635, 580, 120, 20);
  ctx.fill();
  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FDD589';
  ctx.font = '700 32px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(options.rankTitle, width / 2, 688);

  const pct = Math.round((options.score / Math.max(options.total, 1)) * 100);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 26px "Tajawal", sans-serif';
  const trackLabel = options.trackTitle ? ` — ${options.trackTitle}` : '';
  ctx.fillText(`النتيجة: ${options.score} من ${options.total} (${pct}%)${trackLabel}`, width / 2, 734);

  ctx.fillStyle = '#775A1A';
  ctx.font = '500 22px "IBM Plex Mono", "Tajawal", sans-serif';
  ctx.fillText('30 جمادى الآخرة 1139هـ — 22 فبراير 1727م', width / 2, 855);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to generate certificate PNG'));
    }, 'image/png');
  });
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
