import type { BackgroundTheme, PosterAspect, PosterConfig } from '../types/shop';

export function getAspectDimensions(
  aspect: PosterAspect,
  mode: 'hd' | 'video' = 'hd'
): { width: number; height: number } {
  if (mode === 'video') {
    if (aspect === '9:16') return { width: 720, height: 1280 };
    if (aspect === '16:9') return { width: 1280, height: 720 };
    return { width: 960, height: 960 };
  }
  if (aspect === '9:16') return { width: 1080, height: 1920 };
  if (aspect === '16:9') return { width: 1920, height: 1080 };
  return { width: 1080, height: 1080 };
}

export function containsUrduScript(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) break;
    }
  }
  if (lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawBackgroundPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: BackgroundTheme
) {
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = theme.textPrimary;
  ctx.fillStyle = theme.textPrimary;

  if (theme.pattern === 'grid') {
    const step = Math.round(Math.min(w, h) / 14);
    ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else if (theme.pattern === 'diagonal') {
    const step = Math.round(Math.min(w, h) / 10);
    ctx.lineWidth = 2;
    for (let i = -h; i < w + h; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.5, h);
      ctx.stroke();
    }
  } else if (theme.pattern === 'dots') {
    const step = Math.round(Math.min(w, h) / 16);
    for (let x = step / 2; x < w; x += step) {
      for (let y = step / 2; y < h; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (theme.pattern === 'arch') {
    ctx.lineWidth = 2.5;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.45, Math.min(w, h) * 0.22 * r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.globalAlpha = 0.14;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.4, 20, w * 0.5, h * 0.4, Math.max(w, h) * 0.6);
    grad.addColorStop(0, theme.accent);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

export interface RenderOptions {
  includeWatermark: boolean;
  animTimeSec?: number; // Defined during video ad animation
  totalVideoSec?: number;
  images?: HTMLImageElement[];
}

export function renderPosterCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: PosterConfig,
  theme: BackgroundTheme,
  options: RenderOptions
): void {
  const { includeWatermark, animTimeSec, totalVideoSec = 10, images = [] } = options;
  const isAnimated = typeof animTimeSec === 'number';
  const t = animTimeSec ?? 0;
  const isPortrait = config.aspect === '9:16';
  const isLandscape = config.aspect === '16:9';

  ctx.save();
  ctx.clearRect(0, 0, width, height);

  // 1. Background Gradient + Pattern
  const bgGrad = ctx.createLinearGradient(0, 0, width * 0.35, height);
  bgGrad.addColorStop(0, theme.bgStart);
  bgGrad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  drawBackgroundPattern(ctx, width, height, theme);

  // Soft Accent Glow behind focal product
  const glowX = isLandscape ? width * 0.72 : width * 0.5;
  const glowY = isPortrait ? height * 0.52 : isLandscape ? height * 0.48 : height * 0.52;
  const glowR = Math.min(width, height) * 0.45;
  const glowGrad = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, glowR);
  glowGrad.addColorStop(0, `${theme.accent}44`);
  glowGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer Frame Accent Border
  ctx.strokeStyle = `${theme.accent}55`;
  ctx.lineWidth = Math.max(3, Math.round(width * 0.005));
  drawRoundedRect(ctx, width * 0.025, height * 0.02, width * 0.95, height * 0.96, width * 0.03);
  ctx.stroke();

  const padX = width * 0.065;

  // Choose active product photo (cycles smoothly across extraPhotos in Video mode)
  let activeImg: HTMLImageElement | undefined = images[0];
  let slidePhase = 0;
  if (isAnimated && images.length > 1) {
    const segDur = totalVideoSec / images.length;
    const idx = Math.min(images.length - 1, Math.floor(t / segDur));
    activeImg = images[idx] ?? images[0];
    slidePhase = (t % segDur) / segDur;
  } else if (isAnimated) {
    slidePhase = (t % 5) / 5;
  }

  // 2. Top Shop Header + Offer Badge
  const shopUrdu = containsUrduScript(config.shopName);
  const topY = isLandscape ? height * 0.095 : height * 0.065;

  // Shop Name Banner
  ctx.save();
  ctx.textBaseline = 'middle';
  const shopFontSize = Math.round(Math.min(width, height) * (shopUrdu ? 0.044 : 0.042));
  ctx.font = `700 ${shopFontSize}px ${
    shopUrdu ? "'Noto Nastaliq Urdu', 'Gulzar', sans-serif" : "'Outfit', sans-serif"
  }`;
  ctx.fillStyle = theme.textPrimary;
  ctx.textAlign = isLandscape ? 'left' : 'center';
  const shopX = isLandscape ? padX : width / 2;
  ctx.fillText(config.shopName || 'My Shop', shopX, topY, width * (isLandscape ? 0.48 : 0.84));
  ctx.restore();

  // Animated / Styled Offer Badge
  const badgeScale = isAnimated ? 1 + 0.045 * Math.sin(t * 5) : 1;
  if (config.badgeText.trim()) {
    ctx.save();
    const badgeUrdu = containsUrduScript(config.badgeText);
    const badgeFontSize = Math.round(Math.min(width, height) * 0.028);
    ctx.font = `800 ${badgeFontSize}px ${
      badgeUrdu ? "'Noto Nastaliq Urdu', sans-serif" : "'Outfit', sans-serif"
    }`;
    const textW = ctx.measureText(config.badgeText).width;
    const pillW = Math.min(width * 0.55, textW + badgeFontSize * 2.4);
    const pillH = badgeFontSize * (badgeUrdu ? 2.1 : 1.75);
    const pillX = isLandscape ? padX : (width - pillW) / 2;
    const pillY = topY + shopFontSize * 1.1;

    ctx.translate(pillX + pillW / 2, pillY + pillH / 2);
    ctx.scale(badgeScale, badgeScale);
    ctx.translate(-(pillX + pillW / 2), -(pillY + pillH / 2));

    if (config.badgeStyle === 'neon') {
      ctx.shadowColor = '#2DD4BF';
      ctx.shadowBlur = isAnimated ? 22 + 8 * Math.sin(t * 6) : 18;
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#5EEAD4';
    } else if (config.badgeStyle === 'crimson') {
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#DC2626';
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#FFFFFF';
    } else {
      // Gold metallic
      const goldGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
      goldGrad.addColorStop(0, '#FDE047');
      goldGrad.addColorStop(0.5, '#F59E0B');
      goldGrad.addColorStop(1, '#D97706');
      ctx.shadowColor = isAnimated ? '#F59E0B88' : 'rgba(0,0,0,0.3)';
      ctx.shadowBlur = isAnimated ? 20 : 12;
      ctx.fillStyle = goldGrad;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#111827';
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(config.badgeText, pillX + pillW / 2, pillY + pillH / 2 + (badgeUrdu ? 2 : 1));
    ctx.restore();
  }

  // 3. Headline & Subheadline
  const headUrdu = containsUrduScript(config.headline);
  const headFontSize = Math.round(
    Math.min(width, height) * (isLandscape ? 0.068 : isPortrait ? 0.064 : 0.06)
  );
  const subUrdu = containsUrduScript(config.subHeadline);
  const subFontSize = Math.round(Math.min(width, height) * 0.027);

  ctx.save();
  ctx.font = `800 ${headFontSize}px ${
    headUrdu ? "'Noto Nastaliq Urdu', 'Gulzar', sans-serif" : "'Outfit', sans-serif"
  }`;
  ctx.fillStyle = theme.textPrimary;
  ctx.textAlign = isLandscape ? 'left' : 'center';
  ctx.textBaseline = 'top';
  const headMaxW = isLandscape ? width * 0.45 : width * 0.86;
  const headLines = wrapTextLines(ctx, config.headline || 'Mega Sale', headMaxW, 2);
  const headStartY = isLandscape ? height * 0.3 : isPortrait ? height * 0.175 : height * 0.19;
  const headLineHeight = headFontSize * (headUrdu ? 1.55 : 1.15);

  // Subtle slide-in during first 0.8s of video
  const headRevealOffset = isAnimated ? Math.max(0, 1 - t / 0.7) * 28 : 0;

  headLines.forEach((line, i) => {
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 12;
    ctx.fillText(
      line,
      (isLandscape ? padX : width / 2) + (isLandscape ? -headRevealOffset : 0),
      headStartY + i * headLineHeight + (!isLandscape ? headRevealOffset : 0)
    );
  });
  ctx.shadowBlur = 0;

  // Subheadline
  ctx.font = `500 ${subFontSize}px ${
    subUrdu ? "'Noto Nastaliq Urdu', sans-serif" : "'Plus Jakarta Sans', sans-serif"
  }`;
  ctx.fillStyle = theme.textSecondary;
  const subMaxW = isLandscape ? width * 0.44 : width * 0.82;
  const subLines = wrapTextLines(ctx, config.subHeadline, subMaxW, 2);
  const subStartY = headStartY + headLines.length * headLineHeight + subFontSize * 0.55;
  subLines.forEach((line, i) => {
    ctx.fillText(line, isLandscape ? padX : width / 2, subStartY + i * subFontSize * (subUrdu ? 1.6 : 1.35));
  });
  ctx.restore();

  // 4. Product Photo Stage with Frame & Ken Burns Motion
  const boxW = isLandscape ? width * 0.38 : isPortrait ? width * 0.74 : width * 0.54;
  const boxH = isLandscape ? height * 0.56 : isPortrait ? height * 0.38 : height * 0.4;
  const boxX = isLandscape ? width * 0.55 : (width - boxW) / 2;
  const boxY = isLandscape ? height * 0.16 : isPortrait ? height * 0.36 : height * 0.37;

  ctx.save();
  // Frame Path
  if (config.frameStyle === 'circle') {
    const r = Math.min(boxW, boxH) / 2;
    const cx = boxX + boxW / 2;
    const cy = boxY + boxH / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = theme.cardSurface;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();
    ctx.clip();
  } else if (config.frameStyle === 'arch') {
    const r = boxW / 2;
    ctx.beginPath();
    ctx.moveTo(boxX, boxY + boxH);
    ctx.lineTo(boxX, boxY + r);
    ctx.arc(boxX + r, boxY + r, r, Math.PI, 0, false);
    ctx.lineTo(boxX + boxW, boxY + boxH);
    ctx.closePath();
    ctx.fillStyle = theme.cardSurface;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();
    ctx.clip();
  } else if (config.frameStyle === 'card') {
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 24;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 4;
    ctx.strokeStyle = `${theme.accent}AA`;
    ctx.stroke();
    ctx.clip();
  } else {
    // Cutout floating mode
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
    ctx.clip();
  }

  if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
    const imgRatio = activeImg.naturalWidth / activeImg.naturalHeight;
    const boxRatio = boxW / boxH;
    let drawW = boxW;
    let drawH = boxH;
    if (config.frameStyle === 'cutout') {
      if (imgRatio > boxRatio) {
        drawW = boxW * 0.94;
        drawH = drawW / imgRatio;
      } else {
        drawH = boxH * 0.94;
        drawW = drawH * imgRatio;
      }
    } else {
      if (imgRatio > boxRatio) {
        drawH = boxH;
        drawW = drawH * imgRatio;
      } else {
        drawW = boxW;
        drawH = drawW / imgRatio;
      }
    }

    // Ken Burns gentle zoom & pan during video playback
    const kbZoom = isAnimated ? 1 + 0.1 * Math.sin(slidePhase * Math.PI) : 1;
    const kbPanX = isAnimated ? Math.sin(t * 1.1) * 12 : 0;
    const drawX = boxX + (boxW - drawW * kbZoom) / 2 + kbPanX;
    const drawY = boxY + (boxH - drawH * kbZoom) / 2;

    if (config.frameStyle === 'cutout') {
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 14;
    }
    ctx.drawImage(activeImg, drawX, drawY, drawW * kbZoom, drawH * kbZoom);
    ctx.shadowBlur = 0;
  }
  ctx.restore();

  // 5. Price Tag Badge (overlapping corner of product stage)
  if (config.priceTag.trim()) {
    ctx.save();
    const priceCx = isLandscape ? boxX + boxW - width * 0.05 : boxX + boxW - width * 0.09;
    const priceCy = isLandscape ? boxY + boxH - height * 0.06 : boxY + boxH - height * 0.03;
    const badgeR = Math.round(Math.min(width, height) * (isLandscape ? 0.105 : 0.092));

    const bounce = isAnimated ? 1 + 0.06 * Math.abs(Math.sin(t * 3.5)) : 1;
    ctx.translate(priceCx, priceCy);
    ctx.scale(bounce, bounce);
    ctx.rotate(-0.08);

    // Outer burst circle
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(0, 0, badgeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, badgeR - 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = theme.accentText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (config.oldPrice.trim()) {
      const oldFs = Math.round(badgeR * 0.24);
      ctx.font = `600 ${oldFs}px 'JetBrains Mono', sans-serif`;
      ctx.globalAlpha = 0.72;
      ctx.fillText(config.oldPrice, 0, -badgeR * 0.28, badgeR * 1.65);
      // Strikethrough line
      const oldW = Math.min(badgeR * 1.5, ctx.measureText(config.oldPrice).width);
      ctx.strokeStyle = theme.accentText;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-oldW / 2, -badgeR * 0.28);
      ctx.lineTo(oldW / 2, -badgeR * 0.28);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const priceFs = Math.round(badgeR * (config.priceTag.length > 9 ? 0.31 : 0.37));
    ctx.font = `800 ${priceFs}px 'Outfit', sans-serif`;
    ctx.fillText(config.priceTag, 0, config.oldPrice.trim() ? badgeR * 0.12 : 0, badgeR * 1.72);
    ctx.restore();
  }

  // 6. Bottom Contact & Shop Address Bar
  const footerH = isLandscape ? height * 0.16 : height * 0.125;
  const footerY = height - footerH - height * 0.04;
  const footerW = isLandscape ? width * 0.45 : width * 0.87;
  const footerX = isLandscape ? padX : (width - footerW) / 2;

  ctx.save();
  drawRoundedRect(ctx, footerX, footerY, footerW, footerH, 24);
  ctx.fillStyle = theme.cardSurface;
  ctx.fill();
  ctx.strokeStyle = `${theme.accent}66`;
  ctx.lineWidth = 2;
  ctx.stroke();

  const phoneFs = Math.round(Math.min(width, height) * (isLandscape ? 0.036 : 0.034));
  ctx.font = `700 ${phoneFs}px 'JetBrains Mono', monospace`;
  ctx.fillStyle = theme.accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const phoneText = config.phone.trim() ? `WhatsApp: ${config.phone}` : 'Order Today';
  ctx.fillText(phoneText, footerX + footerW / 2, footerY + footerH * 0.36, footerW * 0.9);

  const addrUrdu = containsUrduScript(config.address);
  const addrFs = Math.round(Math.min(width, height) * 0.023);
  ctx.font = `500 ${addrFs}px ${
    addrUrdu ? "'Noto Nastaliq Urdu', sans-serif" : "'Plus Jakarta Sans', sans-serif"
  }`;
  ctx.fillStyle = theme.textPrimary;
  ctx.fillText(config.address, footerX + footerW / 2, footerY + footerH * 0.72, footerW * 0.92);
  ctx.restore();

  // 7. Strict Unpaid Preview Watermark (Large Diagonal Repeating Across Center)
  if (includeWatermark) {
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(-Math.PI / 5);

    const wmFs = Math.max(24, Math.round(Math.min(width, height) * 0.052));
    ctx.font = `800 ${wmFs}px 'Outfit', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const label = 'UNPAID PREVIEW - JATT AI SHOP';
    const stepX = Math.round(ctx.measureText(label).width * 1.18);
    const stepY = Math.round(wmFs * 3.1);
    const span = Math.max(width, height) * 1.4;

    for (let y = -span; y <= span; y += stepY) {
      const rowOffset = Math.abs(Math.round(y / stepY)) % 2 === 1 ? stepX * 0.5 : 0;
      for (let x = -span; x <= span; x += stepX) {
        ctx.lineWidth = Math.max(3, Math.round(wmFs * 0.08));
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.38)';
        ctx.strokeText(label, x + rowOffset, y);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.fillText(label, x + rowOffset, y);
      }
    }
    ctx.restore();
  }

  ctx.restore();
}
