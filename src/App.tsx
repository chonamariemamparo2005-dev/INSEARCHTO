/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowDownRight, Download, Loader2 } from 'lucide-react';
import {
  ALL_SCREENSHOTS,
  type MockupScreenId,
  type ScreenshotItem,
} from './data/showcaseData';
import { DesignSystemSection } from './components/DesignSystemSection';
import { FigmaLinkBar } from './components/FigmaLinkBar';
import { FigmaMockupFrame } from './components/FigmaMockupFrame';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { ScreenshotImage } from './components/ScreenshotImage';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import { SideBySideStudio } from './components/SideBySideStudio';
import { exportShowcasePdf } from './utils/exportShowcasePdf';

export default function App() {
  const [selectedComparisonId, setSelectedComparisonId] =
    useState<MockupScreenId>('home-hero');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  const handleOpenLightboxByItem = (item: ScreenshotItem) => {
    const idx = ALL_SCREENSHOTS.findIndex((s) => s.id === item.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  const handleOpenLightboxByPath = (imagePath: string) => {
    const idx = ALL_SCREENSHOTS.findIndex((s) => s.imagePath === imagePath);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  const handleJumpToComparison = (mockupId: MockupScreenId) => {
    setSelectedComparisonId(mockupId);
    const el = document.getElementById('comparison');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      await exportShowcasePdf();
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handlePrintShowcase = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F6F7F6] text-[#111914] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#F6F7F6]/95 backdrop-blur-xs border-b border-[#E1E5E2] no-print">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-[#111914] whitespace-nowrap shrink-0"
          >
            INSEARCHTO
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5950]"
          >
            <a
              href="#overview"
              className="hover:text-[#111914] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#comparison"
              className="hover:text-[#111914] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Figma vs. Build
            </a>
            <a
              href="#screenshots"
              className="hover:text-[#111914] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Screenshots
            </a>
            <a
              href="#design-system"
              className="hover:text-[#111914] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Design System
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#195A36] rounded-lg hover:bg-[#14492B] disabled:opacity-70 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isExportingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isExportingPdf ? 'Building PDF...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Split-Screen Editorial Hero */}
        <section id="overview" className="pt-14 pb-16 sm:pt-18 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Hierarchy + Figma Link Bar */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#526057] flex flex-wrap items-center gap-2">
                    <span>UI/UX Design Showcase</span>
                    <span aria-hidden="true">·</span>
                    <span>Android Kotlin &amp; Jetpack Compose</span>
                    <span aria-hidden="true">·</span>
                    <span>Material 3</span>
                  </div>

                  <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-[#111914] leading-[1.08]">
                    INSEARCHTO: Figma design frames to Android build
                  </h1>

                  <p className="mt-5 text-base leading-relaxed text-[#46544B] max-w-xl">
                    A side-by-side design and engineering showcase for INSEARCHTO, an offline-ready
                    Android field entomology scanner. Inspect all six exported Figma artboards with
                    8dp redlines directly alongside eight actual screenshots captured from the
                    running Android application.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#comparison"
                      className="px-5 py-3 rounded-lg bg-[#111914] text-white text-sm font-semibold hover:bg-[#195A36] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Compare Figma &amp; Android</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#screenshots"
                      className="px-4 py-3 text-sm font-semibold text-[#195A36] hover:text-[#111914] transition-colors whitespace-nowrap shrink-0"
                    >
                      Browse All 8 Captures
                    </a>
                  </div>
                </div>

                <FigmaLinkBar />
              </div>

              {/* Right Column: Immediate Proof — Paired Figma Frame + Running Android Capture */}
              <div className="lg:col-span-6">
                <div className="h-full bg-white rounded-2xl border border-[#E1E5E2] p-6 sm:p-7 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#ECEFEC] text-xs text-[#59685E]">
                    <span className="font-semibold text-[#111914]">
                      Featured Pair: Home Scanner Entry
                    </span>
                    <span className="font-mono tabular-nums">Figma Artboard vs. Running APK</span>
                  </div>

                  <div className="my-6 grid grid-cols-2 gap-4 sm:gap-5 items-center">
                    {/* Hero Mini Figma Frame */}
                    <div className="flex flex-col">
                      <span className="text-[11px] font-mono text-[#59685E] mb-2">
                        01. Figma Frame
                      </span>
                      <div className="w-full aspect-[9/16] rounded-[22px] p-1.5 bg-[#161E19] shadow-md">
                        <div className="w-full h-full rounded-[16px] overflow-hidden border border-[#243229]">
                          <FigmaMockupFrame
                            screenId="home-hero"
                            showRedlines={false}
                            frameTitle="01_Home_Hero"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Hero Live Android Screenshot */}
                    <div className="flex flex-col">
                      <span className="text-[11px] font-mono text-[#195A36] font-medium mb-2">
                        02. Android Capture
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenLightboxByPath(
                            '/assets/aistudio/Screenshot_2026-12-14_222608_d1009ac0.png'
                          )
                        }
                        aria-label="Inspect Home Scanner Android capture in fullscreen"
                        className="w-full aspect-[9/16] rounded-[22px] p-1.5 bg-[#161E19] shadow-md cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#195A36]"
                      >
                        <div className="w-full h-full rounded-[16px] overflow-hidden border border-[#243229] bg-[#0B110D]">
                          <ScreenshotImage
                            src="/assets/aistudio/Screenshot_2026-12-14_222608_d1009ac0.png"
                            alt="INSEARCHTO running Android Home Scanner screenshot"
                            fallbackTitle="INSEARCHTO Home Hero"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#ECEFEC] flex items-center justify-between text-xs text-[#59685E]">
                    <span>Night Field Dark Mode · Verified on physical Android build</span>
                    <button
                      type="button"
                      onClick={() => handleJumpToComparison('home-hero')}
                      className="font-semibold text-[#195A36] hover:text-[#111914] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Inspect Redlines
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip below the Hero Split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E1E5E2] divide-y lg:divide-y-0 lg:divide-x divide-[#E1E5E2]">
              <div className="py-6 pr-6">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[#111914]">6</div>
                <div className="mt-1 text-xs font-medium text-[#526057]">
                  Exported Figma Mockup Frames
                </div>
              </div>
              <div className="py-6 lg:px-6">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[#111914]">8</div>
                <div className="mt-1 text-xs font-medium text-[#526057]">
                  Running Android App Captures
                </div>
              </div>
              <div className="py-6 pr-6 lg:px-6">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[#111914]">
                  390 × 844
                </div>
                <div className="mt-1 text-xs font-medium text-[#526057]">
                  dp Mobile Layout Baseline Grid
                </div>
              </div>
              <div className="py-6 lg:pl-6">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[#195A36]">
                  17.4:1
                </div>
                <div className="mt-1 text-xs font-medium text-[#526057]">
                  Peak Night Field Contrast Ratio
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: Interactive Side-by-Side Figma vs. Android Studio */}
        <SideBySideStudio
          selectedId={selectedComparisonId}
          onSelectId={setSelectedComparisonId}
          onInspectScreenshot={handleOpenLightboxByPath}
        />

        {/* Section 02: All 8 Actual Android App Screenshots */}
        <ScreenshotGallery
          onOpenLightbox={handleOpenLightboxByItem}
          onJumpToComparison={handleJumpToComparison}
        />

        {/* Section 03: Design System & Android Build Mapping */}
        <DesignSystemSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E1E5E2] bg-white py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#59685E]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#111914]">INSEARCHTO</span>
            <span aria-hidden="true">·</span>
            <span>UI/UX Design Showcase</span>
            <span aria-hidden="true">·</span>
            <span>Android Material 3 &amp; Jetpack Compose</span>
          </div>
          <div className="flex items-center gap-6 no-print">
            <a href="#overview" className="hover:text-[#111914] transition-colors">
              Top
            </a>
            <a href="#comparison" className="hover:text-[#111914] transition-colors">
              Figma vs. Build
            </a>
            <a href="#screenshots" className="hover:text-[#111914] transition-colors">
              Screenshots
            </a>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              className="font-semibold text-[#195A36] hover:text-[#111914] disabled:opacity-70 transition-colors cursor-pointer"
            >
              {isExportingPdf ? 'Building PDF...' : 'Download PDF'}
            </button>
            <button
              type="button"
              onClick={handlePrintShowcase}
              className="hover:text-[#111914] transition-colors cursor-pointer"
            >
              Print Page
            </button>
          </div>
        </div>
      </footer>

      {/* Fullscreen High-Resolution Screenshot Lightbox */}
      <ScreenshotLightbox
        screenshots={ALL_SCREENSHOTS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
