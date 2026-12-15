import { jsPDF } from 'jspdf';
import {
  ALL_SCREENSHOTS,
  COLOR_TOKENS,
  COMPARISON_PAIRS,
  TYPE_SPECS,
  type MockupScreenId,
} from '../data/showcaseData';

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

const FIGMA_STORAGE_KEY = 'insearchto_figma_design_url';

function loadImageAsDataUrl(src: string): Promise<LoadedImage | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 420;
        canvas.height = img.naturalHeight || 740;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function drawPageFooter(doc: jsPDF, pageNum: number, totalPages: number) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setDrawColor(225, 229, 226);
  doc.setLineWidth(0.3);
  doc.line(16, pageHeight - 14, pageWidth - 16, pageHeight - 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(89, 104, 94);
  doc.text('INSEARCHTO · UI/UX Design Showcase (Figma Specs + Running Android Captures)', 16, pageHeight - 9);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - 16, pageHeight - 9, { align: 'right' });
}

/**
 * Draws a crisp vector Figma artboard schematic directly in the PDF so every Android
 * screenshot sits beside its corresponding Figma wireframe/mockup frame.
 */
function drawVectorFigmaFrame(
  doc: jsPDF,
  screenId: MockupScreenId,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Outer phone frame
  doc.setFillColor(22, 30, 25);
  doc.roundedRect(x, y, w, h, 4.5, 4.5, 'F');

  // Inner dark canvas
  const pad = 1.6;
  const ix = x + pad;
  const iy = y + pad;
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  doc.setFillColor(11, 17, 13);
  doc.roundedRect(ix, iy, iw, ih, 3.2, 3.2, 'F');

  // Subtle 4-column Figma grid guides
  doc.setDrawColor(56, 189, 248);
  doc.setLineWidth(0.1);
  const colW = (iw - 6) / 4;
  for (let c = 0; c < 4; c++) {
    const cx = ix + 3 + c * colW;
    doc.line(cx, iy + 4, cx, iy + ih - 8);
  }

  // Top status bar
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5);
  doc.setTextColor(139, 157, 145);
  doc.text('22:26', ix + 3, iy + 4);
  doc.text('5G', ix + iw - 3, iy + 4, { align: 'right' });

  const contentX = ix + 3;
  const contentW = iw - 6;

  if (screenId === 'home-hero') {
    // Top bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.setTextColor(243, 246, 244);
    doc.text('INSEARCHTO', contentX, iy + 9.5);
    doc.setFillColor(24, 90, 55);
    doc.roundedRect(contentX + contentW - 12, iy + 6.5, 12, 4.2, 1.2, 1.2, 'F');
    doc.setFontSize(4.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Scan', contentX + contentW - 6, iy + 9.4, { align: 'center' });

    // Greeting
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(255, 255, 255);
    doc.text('INSEARCHTO', contentX, iy + 16.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5);
    doc.setTextColor(139, 157, 145);
    doc.text('Signed in as chona', contentX, iy + 19.8);

    // Botanical Hero Card
    doc.setFillColor(18, 61, 36);
    doc.roundedRect(contentX, iy + 23, contentW, ih - 35, 3, 3, 'F');
    doc.setFontSize(4.8);
    doc.setTextColor(169, 214, 185);
    doc.text('Gemini Vision · Dead or Alive', contentX + 3, iy + 28.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Scan or upload any', contentX + 3, iy + 34.5);
    doc.text('insect, dead or alive.', contentX + 3, iy + 39);

    // Primary White CTA
    const btnY = iy + ih - 28;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(contentX + 3, btnY, contentW - 6, 6.5, 1.8, 1.8, 'F');
    doc.setFontSize(5.5);
    doc.setTextColor(11, 17, 13);
    doc.text('Scan Camera', contentX + contentW / 2, btnY + 4.3, { align: 'center' });

    // Secondary Outlined CTA
    doc.setDrawColor(169, 214, 185);
    doc.setLineWidth(0.25);
    doc.roundedRect(contentX + 3, btnY + 8.5, contentW - 6, 6.5, 1.8, 1.8, 'S');
    doc.setTextColor(255, 255, 255);
    doc.text('Upload Photo', contentX + contentW / 2, btnY + 12.8, { align: 'center' });
  } else if (screenId === 'home-dashboard') {
    const gap = 2.2;
    const cardW = (contentW - gap) / 2;
    const cardH = 16;
    const stats = [
      { label: 'Total Logged', val: '1', sub: 'Synced', danger: false },
      { label: 'Hazard Alerts', val: '0', sub: 'Venomous', danger: true },
      { label: 'Dead / Molt', val: '0', sub: 'Deceased', danger: false },
      { label: 'Bookmarked', val: '0', sub: 'Favorites', danger: false },
    ];
    stats.forEach((st, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = contentX + col * (cardW + gap);
      const cy = iy + 8 + row * (cardH + gap);
      doc.setFillColor(17, 26, 20);
      doc.roundedRect(cx, cy, cardW, cardH, 2.2, 2.2, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4.5);
      doc.setTextColor(149, 168, 156);
      doc.text(st.label, cx + 2.2, cy + 4.5);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      if (st.danger) doc.setTextColor(248, 113, 113);
      else doc.setTextColor(255, 255, 255);
      doc.text(st.val, cx + 2.2, cy + 10.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4);
      doc.setTextColor(121, 141, 128);
      doc.text(st.sub, cx + 2.2, cy + 14);
    });

    // Recent Identifications
    const recY = iy + 46;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.setTextColor(255, 255, 255);
    doc.text('Recent Identifications', contentX, recY);
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, recY + 3, contentW, 17, 2.2, 2.2, 'F');
    doc.setFillColor(24, 36, 28);
    doc.roundedRect(contentX + 2.5, recY + 5.5, 11, 12, 1.5, 1.5, 'F');
    doc.setFontSize(5.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Peleides Blue Morpho', contentX + 15.5, recY + 9.5);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(4.6);
    doc.setTextColor(149, 168, 156);
    doc.text('Morpho peleides', contentX + 15.5, recY + 13);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(74, 222, 128);
    doc.text('Harmless · Alive · 7h ago', contentX + 15.5, recY + 16.8);
  } else if (screenId === 'scan-camera') {
    // Segmented switcher
    doc.setFillColor(20, 31, 24);
    doc.roundedRect(contentX, iy + 8, 28, 6.5, 1.8, 1.8, 'F');
    doc.setFillColor(31, 49, 38);
    doc.roundedRect(contentX + 0.8, iy + 8.8, 13.5, 4.9, 1.3, 1.3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Back', contentX + 7.5, iy + 12.2, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(139, 157, 145);
    doc.text('Front', contentX + 21, iy + 12.2, { align: 'center' });

    // Fallback card
    doc.setFillColor(14, 22, 17);
    doc.roundedRect(contentX, iy + 17.5, contentW, ih - 29, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.setTextColor(255, 255, 255);
    doc.text('Take a Photo or Upload', contentX + contentW / 2, iy + 31, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.6);
    doc.setTextColor(139, 157, 145);
    doc.text('Camera permission fallback', contentX + contentW / 2, iy + 35.5, { align: 'center' });

    const btnBase = iy + 43;
    ['Back Camera', 'Front Camera', 'Upload from Gallery'].forEach((label, idx) => {
      const by = btnBase + idx * 9;
      if (idx === 2) {
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(contentX + 3, by, contentW - 6, 6.8, 1.8, 1.8, 'F');
        doc.setTextColor(11, 17, 13);
      } else {
        doc.setFillColor(24, 90, 55);
        doc.roundedRect(contentX + 3, by, contentW - 6, 6.8, 1.8, 1.8, 'F');
        doc.setTextColor(255, 255, 255);
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(5);
      doc.text(label, contentX + contentW / 2, by + 4.4, { align: 'center' });
    });
  } else if (screenId === 'field-history') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Field Log & History', contentX, iy + 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.6);
    doc.setTextColor(139, 157, 145);
    doc.text('Stored locally · 0 specimens', contentX, iy + 15.5);

    // Search field
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 18.5, contentW, 7, 1.8, 1.8, 'F');
    doc.text('Search insect name...', contentX + 3, iy + 23);

    // Filter chips
    const chips = ['All', 'Dangerous', 'Alive'];
    let chipX = contentX;
    chips.forEach((chip, idx) => {
      const cw = idx === 0 ? 9 : idx === 1 ? 16 : 11;
      if (idx === 0) doc.setFillColor(24, 90, 55);
      else doc.setFillColor(18, 28, 22);
      doc.roundedRect(chipX, iy + 28, cw, 5.5, 1.4, 1.4, 'F');
      doc.setTextColor(idx === 0 ? 255 : 159, idx === 0 ? 255 : 176, idx === 0 ? 255 : 165);
      doc.setFontSize(4.4);
      doc.text(chip, chipX + cw / 2, iy + 31.6, { align: 'center' });
      chipX += cw + 1.8;
    });

    // Empty state
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 37, contentW, 28, 2.5, 2.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.setTextColor(255, 255, 255);
    doc.text('No matching specimens', contentX + contentW / 2, iy + 47, { align: 'center' });
    doc.setFillColor(24, 90, 55);
    doc.roundedRect(contentX + 8, iy + 52, contentW - 16, 6.8, 1.8, 1.8, 'F');
    doc.setFontSize(5);
    doc.text('Open Scanner', contentX + contentW / 2, iy + 56.4, { align: 'center' });
  } else if (screenId === 'profile-avatars') {
    doc.setFillColor(23, 74, 45);
    doc.circle(contentX + 7, iy + 15, 6.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(255, 255, 255);
    doc.text('chona', contentX, iy + 26.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.8);
    doc.setTextColor(74, 222, 128);
    doc.text('Verified', contentX + 12, iy + 26.5);
    doc.setTextColor(139, 157, 145);
    doc.setFontSize(4.3);
    doc.text('mamparochonamarie1@gmail.com', contentX, iy + 30);

    doc.setFillColor(24, 38, 29);
    doc.roundedRect(contentX, iy + 33, contentW - 10, 6.2, 1.5, 1.5, 'F');
    doc.setTextColor(230, 239, 233);
    doc.setFontSize(4.6);
    doc.text('Upload Profile Pic', contentX + (contentW - 10) / 2, iy + 37, { align: 'center' });

    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 41, contentW - 10, 6.2, 1.5, 1.5, 'F');
    doc.text('Use Google Photo', contentX + (contentW - 10) / 2, iy + 45, { align: 'center' });

    doc.setTextColor(203, 213, 207);
    doc.text('Quick field avatars', contentX, iy + 53.5);
    const avatars = ['Emblem', 'Beetle', 'Mantis', 'Cicada'];
    avatars.forEach((av, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const ax = contentX + col * ((contentW - 2) / 2 + 2);
      const ay = iy + 56 + row * 8;
      if (idx === 0) doc.setFillColor(18, 48, 30);
      else doc.setFillColor(17, 26, 20);
      doc.roundedRect(ax, ay, (contentW - 2) / 2, 6.2, 3, 3, 'F');
      doc.setTextColor(idx === 0 ? 74 : 203, idx === 0 ? 222 : 213, idx === 0 ? 128 : 207);
      doc.text(av, ax + (contentW - 2) / 4, ay + 4, { align: 'center' });
    });
  } else {
    // field-settings
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 8, contentW, 25, 2.2, 2.2, 'F');
    doc.setFontSize(4.5);
    doc.setTextColor(214, 224, 217);
    doc.text('Display Name: chona', contentX + 2.5, iy + 13.5);
    doc.text('Location: prk gamhanan', contentX + 2.5, iy + 19.5);
    doc.setFillColor(24, 90, 55);
    doc.roundedRect(contentX + 2.5, iy + 24, (contentW - 7) * 0.58, 6, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text('Save Profile', contentX + 2.5 + ((contentW - 7) * 0.58) / 2, iy + 28, { align: 'center' });
    doc.setFillColor(35, 20, 18);
    doc.roundedRect(contentX + 4.5 + (contentW - 7) * 0.58, iy + 24, (contentW - 7) * 0.42, 6, 1.5, 1.5, 'F');
    doc.setTextColor(248, 113, 113);
    doc.text('Log Out', contentX + 4.5 + (contentW - 7) * 0.79, iy + 28, { align: 'center' });

    // Toggles
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 36, contentW, 18, 2.2, 2.2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text('Offline Demo Mode', contentX + 2.5, iy + 42.5);
    doc.setFillColor(36, 51, 41);
    doc.roundedRect(contentX + contentW - 10, iy + 39.2, 7.5, 3.8, 1.9, 1.9, 'F');

    doc.text('Night Field Dark Mode', contentX + 2.5, iy + 50.5);
    doc.setFillColor(24, 90, 55);
    doc.roundedRect(contentX + contentW - 10, iy + 47.2, 7.5, 3.8, 1.9, 1.9, 'F');

    // Export row
    doc.setFillColor(17, 26, 20);
    doc.roundedRect(contentX, iy + 57, contentW, 12, 2.2, 2.2, 'F');
    doc.setTextColor(74, 222, 128);
    doc.text('Kotlin + Compose (.zip)', contentX + 2.5, iy + 64);
  }

  // Bottom Navigation Bar
  const navY = iy + ih - 7.5;
  doc.setFillColor(11, 18, 14);
  doc.rect(ix, navY, iw, 7.5, 'F');
  doc.setDrawColor(30, 43, 34);
  doc.setLineWidth(0.2);
  doc.line(ix, navY, ix + iw, navY);

  const tabs = ['Home', 'Scan', 'History', 'Settings'];
  const activeTab =
    screenId === 'home-hero' || screenId === 'home-dashboard'
      ? 0
      : screenId === 'scan-camera'
      ? 1
      : screenId === 'field-history'
      ? 2
      : 3;

  tabs.forEach((tab, idx) => {
    const tx = ix + (iw / 4) * (idx + 0.5);
    doc.setFont('helvetica', idx === activeTab ? 'bold' : 'normal');
    doc.setFontSize(4.2);
    if (idx === activeTab) doc.setTextColor(74, 222, 128);
    else doc.setTextColor(139, 157, 145);
    doc.text(tab, tx, navY + 4.8, { align: 'center' });
  });
}

function drawCroppedScreenshot(
  doc: jsPDF,
  img: LoadedImage | null,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Phone frame border
  doc.setFillColor(22, 30, 25);
  doc.roundedRect(x, y, w, h, 4.5, 4.5, 'F');

  const pad = 1.6;
  const ix = x + pad;
  const iy = y + pad;
  const iw = w - pad * 2;
  const ih = h - pad * 2;

  doc.setFillColor(11, 17, 13);
  doc.roundedRect(ix, iy, iw, ih, 3.2, 3.2, 'F');

  if (!img) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(139, 157, 145);
    doc.text('Android Capture', ix + iw / 2, iy + ih / 2, { align: 'center' });
    return;
  }

  // Fit preserving aspect ratio inside inner box
  const imgRatio = img.width / img.height;
  const boxRatio = iw / ih;
  let drawW = iw;
  let drawH = ih;
  let drawX = ix;
  let drawY = iy;

  if (imgRatio > boxRatio) {
    drawH = iw / imgRatio;
    drawY = iy + (ih - drawH) / 2;
  } else {
    drawW = ih * imgRatio;
    drawX = ix + (iw - drawW) / 2;
  }

  doc.addImage(img.dataUrl, 'PNG', drawX, drawY, drawW, drawH, undefined, 'FAST');
}

export async function exportShowcasePdf(): Promise<void> {
  // Preload all 8 actual Android screenshots in parallel
  const uniquePaths = Array.from(new Set(ALL_SCREENSHOTS.map((s) => s.imagePath)));
  const loadedEntries = await Promise.all(
    uniquePaths.map(async (path) => [path, await loadImageAsDataUrl(path)] as const)
  );
  const imageMap = new Map<string, LoadedImage | null>(loadedEntries);

  let savedFigmaUrl = '';
  try {
    savedFigmaUrl = window.localStorage.getItem(FIGMA_STORAGE_KEY) || '';
  } catch {
    savedFigmaUrl = '';
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const totalPages = 6;
  const pageWidth = doc.internal.pageSize.getWidth();

  // ============================================================================
  // PAGE 1: COVER & OVERVIEW
  // ============================================================================
  doc.setFillColor(246, 247, 246);
  doc.rect(0, 0, pageWidth, 297, 'F');

  // Header Accent Line
  doc.setFillColor(25, 90, 54);
  doc.rect(16, 16, 26, 1.5, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(82, 96, 87);
  doc.text('UI/UX DESIGN SHOWCASE  ·  ANDROID KOTLIN & JETPACK COMPOSE  ·  MATERIAL 3', 16, 24);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(17, 25, 20);
  doc.text('INSEARCHTO', 16, 36);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.setTextColor(70, 84, 75);
  doc.text('Exported Figma Design Frames & Running Android App Captures', 16, 44);

  const introLines = doc.splitTextToSize(
    'This design showcase pairs six structured Figma mobile artboards (390 × 844 dp, 8dp baseline grid) directly alongside eight actual screenshots captured from the running INSEARCHTO Android application in Night Field Dark Mode.',
    pageWidth - 32
  );
  doc.setFontSize(10);
  doc.setTextColor(70, 84, 75);
  doc.text(introLines, 16, 53);

  // Figma Source Box
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(225, 229, 226);
  doc.roundedRect(16, 67, pageWidth - 32, 16, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(25, 90, 54);
  doc.text('FIGMA DESIGN REFERENCE', 21, 73.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(17, 25, 20);
  doc.text(
    savedFigmaUrl || 'All 6 Exported Figma Artboard Specs Included in Pages 2–4',
    21,
    79
  );

  // 4-Column Metric Strip
  const kpis = [
    { val: '6', label: 'Exported Figma Frames' },
    { val: '8', label: 'Running Android Captures' },
    { val: '390 × 844', label: 'dp Mobile Baseline Grid' },
    { val: '17.4:1', label: 'Peak Night Field Contrast' },
  ];
  const kpiW = (pageWidth - 32 - 9) / 4;
  kpis.forEach((k, idx) => {
    const kx = 16 + idx * (kpiW + 3);
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(225, 229, 226);
    doc.roundedRect(kx, 88, kpiW, 20, 2.5, 2.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(idx === 3 ? 25 : 17, idx === 3 ? 90 : 25, idx === 3 ? 54 : 20);
    doc.text(k.val, kx + 4, 97.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(82, 96, 87);
    doc.text(k.label, kx + 4, 103.5);
  });

  // Featured Side-by-Side Hero Pair on Cover
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(225, 229, 226);
  doc.roundedRect(16, 114, pageWidth - 32, 128, 3.5, 3.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(17, 25, 20);
  doc.text('Featured Pair: Home Scanner Entry (Figma Artboard vs. Running Android Build)', 22, 123);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(89, 104, 94);
  doc.text('01. Exported Figma Frame (01_Home_Hero_NightField)', 28, 131);
  doc.text('02. Running Android App Screenshot (22:26:08)', 112, 131);

  drawVectorFigmaFrame(doc, 'home-hero', 30, 135, 56, 99);
  drawCroppedScreenshot(
    doc,
    imageMap.get('/assets/aistudio/Screenshot_2026-12-14_222608_d1009ac0.png') ?? null,
    114,
    135,
    56,
    99
  );

  // Android Stack Summary
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(225, 229, 226);
  doc.roundedRect(16, 248, pageWidth - 32, 30, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(17, 25, 20);
  doc.text('Native Android Implementation Stack', 21, 256);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(70, 84, 75);
  doc.text(
    'UI Toolkit: Kotlin · Jetpack Compose · Material 3      |      Camera Pipeline: CameraX · EXIF & 1280px JPEG Optimizer',
    21,
    263
  );
  doc.text(
    'Offline Storage: Room SQLite Field History      |      Scanner Engine: Gemini Vision Dead or Alive Identification',
    21,
    270
  );

  drawPageFooter(doc, 1, totalPages);

  // ============================================================================
  // PAGES 2–4: ALL 6 SIDE-BY-SIDE FIGMA VS. ANDROID COMPARISONS (2 PER PAGE)
  // ============================================================================
  for (let pageIdx = 0; pageIdx < 3; pageIdx++) {
    doc.addPage();
    doc.setFillColor(246, 247, 246);
    doc.rect(0, 0, pageWidth, 297, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(17, 25, 20);
    doc.text(
      `Side-by-Side Comparison: Figma Frames vs. Running Android Build (${pageIdx * 2 + 1}–${pageIdx * 2 + 2} of 6)`,
      16,
      20
    );

    const pairSlice = COMPARISON_PAIRS.slice(pageIdx * 2, pageIdx * 2 + 2);

    pairSlice.forEach((pair, slotIdx) => {
      const cardY = 27 + slotIdx * 124;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(225, 229, 226);
      doc.roundedRect(16, cardY, pageWidth - 32, 117, 3.5, 3.5, 'FD');

      // Card Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(17, 25, 20);
      doc.text(`${pair.indexLabel}. ${pair.fullTitle}`, 21, cardY + 8.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(25, 90, 54);
      doc.text(
        `${pair.figmaFrameName}  ·  ${pair.dimensions}  ·  ${pair.gridSpec}`,
        21,
        cardY + 13.5
      );

      // Column Labels
      doc.setFontSize(7);
      doc.setTextColor(89, 104, 94);
      doc.text('Figma Mockup Frame', 21, cardY + 20);
      doc.text('Running Android Capture', 74, cardY + 20);

      // Left: Vector Figma Mockup
      drawVectorFigmaFrame(doc, pair.id, 21, cardY + 22, 48, 86);

      // Middle: Real Android Capture
      drawCroppedScreenshot(
        doc,
        imageMap.get(pair.primaryScreenshotPath) ?? null,
        74,
        cardY + 22,
        48,
        86
      );

      // Right: Editorial UX & Compose Specs
      const textX = 128;
      const textW = pageWidth - 16 - textX - 4;
      let cursorY = cardY + 25;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(17, 25, 20);
      doc.text('UX Objective', textX, cursorY);
      cursorY += 4.2;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(70, 84, 75);
      const goalLines = doc.splitTextToSize(pair.uxGoal, textW);
      doc.text(goalLines, textX, cursorY);
      cursorY += goalLines.length * 3.6 + 4;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(17, 25, 20);
      doc.text('Jetpack Compose Mapping', textX, cursorY);
      cursorY += 4.2;
      doc.setFont('courier', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(25, 90, 54);
      const mapLines = doc.splitTextToSize(pair.composeMapping, textW);
      doc.text(mapLines, textX, cursorY);
      cursorY += mapLines.length * 3.5 + 4;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(17, 25, 20);
      doc.text('Implementation Fidelity', textX, cursorY);
      cursorY += 4.2;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(70, 84, 75);
      const fidLines = doc.splitTextToSize(pair.fidelityNotes, textW);
      doc.text(fidLines, textX, cursorY);
    });

    drawPageFooter(doc, pageIdx + 2, totalPages);
  }

  // ============================================================================
  // PAGE 5: COMPLETE 8-SCREENSHOT RUNNING ANDROID CONTACT SHEET
  // ============================================================================
  doc.addPage();
  doc.setFillColor(246, 247, 246);
  doc.rect(0, 0, pageWidth, 297, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(17, 25, 20);
  doc.text('Complete Running Android App Captures (All 8 Screens)', 16, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(82, 96, 87);
  doc.text(
    'Unedited screenshots captured directly from the live INSEARCHTO Android application across Home, Scan, History, and Settings.',
    16,
    26.5
  );

  const cols = 4;
  const gapX = 5;
  const gapY = 8;
  const tileW = (pageWidth - 32 - gapX * (cols - 1)) / cols;
  const tileH = 114;

  ALL_SCREENSHOTS.forEach((shot, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const tx = 16 + col * (tileW + gapX);
    const ty = 34 + row * (tileH + gapY);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(225, 229, 226);
    doc.roundedRect(tx, ty, tileW, tileH, 2.5, 2.5, 'FD');

    drawCroppedScreenshot(doc, imageMap.get(shot.imagePath) ?? null, tx + 2.5, ty + 2.5, tileW - 5, 82);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(25, 90, 54);
    doc.text(`${shot.category} · ${shot.captureTime}`, tx + 3, ty + 90);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(17, 25, 20);
    const titleLines = doc.splitTextToSize(shot.title, tileW - 6);
    doc.text(titleLines, tx + 3, ty + 95);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(89, 104, 94);
    doc.text(shot.route, tx + 3, ty + 109.5);
  });

  drawPageFooter(doc, 5, totalPages);

  // ============================================================================
  // PAGE 6: NIGHT FIELD MATERIAL 3 DESIGN SYSTEM
  // ============================================================================
  doc.addPage();
  doc.setFillColor(246, 247, 246);
  doc.rect(0, 0, pageWidth, 297, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(17, 25, 20);
  doc.text('INSEARCHTO Design System: Night Field Color & Typography', 16, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(82, 96, 87);
  doc.text(
    'Design tokens shared across the Figma variable library and Material 3 Jetpack Compose theme.',
    16,
    26.5
  );

  // Color Swatches (3x2 grid)
  const swW = (pageWidth - 32 - 10) / 3;
  const swH = 44;
  COLOR_TOKENS.forEach((swatch, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const sx = 16 + col * (swW + 5);
    const sy = 34 + row * (swH + 5);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(225, 229, 226);
    doc.roundedRect(sx, sy, swW, swH, 2.5, 2.5, 'FD');

    const [r, g, b] = hexToRgb(swatch.hex);
    doc.setFillColor(r, g, b);
    doc.roundedRect(sx + 1, sy + 1, swW - 2, 16, 2, 2, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(8);
    if (swatch.isLight) doc.setTextColor(17, 25, 20);
    else doc.setTextColor(255, 255, 255);
    doc.text(swatch.hex, sx + 4, sy + 13);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 25, 20);
    doc.text(swatch.name, sx + 3.5, sy + 23);

    doc.setFont('courier', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(25, 90, 54);
    doc.text(`${swatch.token} · ${swatch.contrastNote}`, sx + 3.5, sy + 27.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(82, 96, 87);
    const roleLines = doc.splitTextToSize(swatch.role, swW - 7);
    doc.text(roleLines, sx + 3.5, sy + 32.5);
  });

  // Mobile Type Scale Table
  const tableY = 140;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(225, 229, 226);
  doc.roundedRect(16, tableY, pageWidth - 32, 118, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(17, 25, 20);
  doc.text('Mobile Typography Scale (Material 3 · sp Units)', 22, tableY + 10);

  // Table Headers
  const headerY = tableY + 19;
  doc.setDrawColor(225, 229, 226);
  doc.line(22, headerY + 2, pageWidth - 22, headerY + 2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(89, 104, 94);
  doc.text('ROLE', 22, headerY);
  doc.text('FIGMA STYLE', 58, headerY);
  doc.text('SIZE & WEIGHT', 98, headerY);
  doc.text('SCREEN USAGE', 135, headerY);

  TYPE_SPECS.forEach((row, idx) => {
    const ry = headerY + 11 + idx * 17;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 25, 20);
    doc.text(row.role, 22, ry);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(25, 90, 54);
    doc.text(row.figmaStyle, 58, ry);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(70, 84, 75);
    doc.text(row.sizeWeight, 98, ry);

    const usageLines = doc.splitTextToSize(row.usage, pageWidth - 22 - 135);
    doc.text(usageLines, 135, ry);

    if (idx < TYPE_SPECS.length - 1) {
      doc.setDrawColor(240, 243, 241);
      doc.line(22, ry + 8.5, pageWidth - 22, ry + 8.5);
    }
  });

  drawPageFooter(doc, 6, totalPages);

  doc.save('INSEARCHTO-UI-UX-Design-Showcase.pdf');
}
