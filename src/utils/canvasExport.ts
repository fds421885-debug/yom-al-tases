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
    label: 'الزمردي',
    bgClass: 'bg-light-primary-container text-light-on-primary',
    textClass: 'text-light-on-primary',
    bgHex: '#06402B',
    textHex: '#FFFFFF',
    accentHex: '#C8A45D',
  },
  {
    id: 'turquoise',
    label: 'الفيروزي',
    bgClass: 'bg-light-turquoise text-light-on-turquoise',
    textClass: 'text-light-on-turquoise',
    bgHex: '#00696C',
    textHex: '#FFFFFF',
    accentHex: '#FDD589',
  },
  {
    id: 'lavender',
    label: 'الخزامي',
    bgClass: 'bg-light-lavender text-light-on-lavender',
    textClass: 'text-light-on-lavender',
    bgHex: '#6450A5',
    textHex: '#FFFFFF',
    accentHex: '#FDD589',
  },
  {
    id: 'terracotta',
    label: 'الطيني',
    bgClass: 'bg-light-terracotta text-light-on-terracotta',
    textClass: 'text-light-on-terracotta',
    bgHex: '#A23E26',
    textHex: '#FFFFFF',
    accentHex: '#FDD589',
  },
  {
    id: 'burgundy',
    label: 'العنابي',
    bgClass: 'bg-light-burgundy text-light-on-burgundy',
    textClass: 'text-light-on-burgundy',
    bgHex: '#AA2F56',
    textHex: '#FFFFFF',
    accentHex: '#FDD589',
  },
  {
    id: 'mustard',
    label: 'الخردلي',
    bgClass: 'bg-light-mustard text-light-on-mustard',
    textClass: 'text-light-on-mustard',
    bgHex: '#775A00',
    textHex: '#FFFFFF',
    accentHex: '#FDD589',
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

  ctx.fillStyle = '#002819';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(8, 8, 184, 184, 20);
  ctx.fill();
  ctx.stroke();

  // Trunk
  ctx.fillStyle = '#77AC90';
  ctx.beginPath();
  ctx.moveTo(74, 162);
  ctx.quadraticCurveTo(92, 160, 96, 128);
  ctx.lineTo(96, 54);
  ctx.lineTo(104, 54);
  ctx.lineTo(104, 128);
  ctx.quadraticCurveTo(108, 160, 126, 162);
  ctx.closePath();
  ctx.fill();

  // Branches
  ctx.strokeStyle = '#77AC90';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  const branches: [number, number, number, number][] = [
    [96, 132, 58, 104],
    [104, 132, 142, 104],
    [96, 102, 60, 72],
    [104, 102, 140, 72],
    [96, 74, 74, 48],
    [104, 74, 126, 48],
  ];
  branches.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, y1 - 2, x2, y2);
    ctx.stroke();
  });

  // Crown & Leaves
  ctx.fillStyle = accentHex;
  const leaves: [number, number][] = [
    [100, 34],
    [48, 96],
    [152, 96],
    [52, 64],
    [148, 64],
    [70, 42],
    [130, 42],
  ];
  leaves.forEach(([lx, ly]) => {
    ctx.beginPath();
    ctx.arc(lx, ly, 7, 0, Math.PI * 2);
    ctx.fill();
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
