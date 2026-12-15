import React, { useState } from 'react';
import { Columns2, Eye, Grid2x2, Maximize2, SlidersHorizontal } from 'lucide-react';
import { COMPARISON_PAIRS, type ComparisonPair } from '../data/showcaseData';
import { FigmaMockupFrame } from './FigmaMockupFrame';
import { ScreenshotImage } from './ScreenshotImage';

type ViewMode = 'side-by-side' | 'split-slider' | 'figma-only';

interface SideBySideStudioProps {
  selectedId: ComparisonPair['id'];
  onSelectId: (id: ComparisonPair['id']) => void;
  onInspectScreenshot: (imagePath: string) => void;
}

export const SideBySideStudio: React.FC<SideBySideStudioProps> = ({
  selectedId,
  onSelectId,
  onInspectScreenshot,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('side-by-side');
  const [showRedlines, setShowRedlines] = useState<boolean>(true);
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [altIndex, setAltIndex] = useState<number>(0);

  const activePair =
    COMPARISON_PAIRS.find((pair) => pair.id === selectedId) ?? COMPARISON_PAIRS[0];

  const activeScreenshotPath =
    activePair.alternateScreenshots && activePair.alternateScreenshots[altIndex]
      ? activePair.alternateScreenshots[altIndex].path
      : activePair.primaryScreenshotPath;

  const activeAltCaption =
    activePair.alternateScreenshots && activePair.alternateScreenshots[altIndex]
      ? activePair.alternateScreenshots[altIndex].caption
      : null;

  const handleFlowChange = (id: ComparisonPair['id']) => {
    onSelectId(id);
    setAltIndex(0);
  };

  return (
    <section id="comparison" className="py-20 border-t border-[#E1E5E2]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[#526057] tracking-wide">
              01. Design-to-Build Fidelity · 6 Core Flows
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#111914]">
              Exported Figma frames alongside the running Android build
            </h2>
          </div>

          {/* Workspace View Mode & Redline Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Comparison view mode"
              className="inline-flex items-center p-1 bg-[#EAEFEA] rounded-lg border border-[#DCE2DD]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'side-by-side'}
                onClick={() => setViewMode('side-by-side')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'side-by-side'
                    ? 'bg-white text-[#111914] shadow-xs'
                    : 'text-[#526057] hover:text-[#111914]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Side-by-Side</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'split-slider'}
                onClick={() => setViewMode('split-slider')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'split-slider'
                    ? 'bg-white text-[#111914] shadow-xs'
                    : 'text-[#526057] hover:text-[#111914]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Split Slider</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'figma-only'}
                onClick={() => setViewMode('figma-only')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'figma-only'
                    ? 'bg-white text-[#111914] shadow-xs'
                    : 'text-[#526057] hover:text-[#111914]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Figma Spec</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowRedlines((prev) => !prev)}
              aria-pressed={showRedlines}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                showRedlines
                  ? 'bg-[#195A36] text-white border-[#195A36]'
                  : 'bg-white text-[#2E3A32] border-[#D7DDD8] hover:border-[#195A36]'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span>{showRedlines ? 'Redlines On' : 'Show Redlines'}</span>
            </button>
          </div>
        </div>

        {/* 6-Screen Flow Selector Bar */}
        <div
          role="tablist"
          aria-label="Android app flows"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {COMPARISON_PAIRS.map((pair) => {
            const isSelected = pair.id === activePair.id;
            return (
              <button
                key={pair.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFlowChange(pair.id)}
                className={`px-4 py-2.5 rounded-lg text-left transition-colors border whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-[#111914] text-white border-[#111914]'
                    : 'bg-white text-[#39463E] border-[#E1E5E2] hover:border-[#195A36]/50'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-[#4ADE80]' : 'text-[#6A786F]'
                  }`}
                >
                  {pair.indexLabel}
                </span>
                <span className="text-sm font-medium">{pair.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Main Studio Comparison Stage */}
        <div className="mt-6 bg-white rounded-2xl border border-[#E1E5E2] p-6 sm:p-8">
          {/* Active Frame Meta Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#ECEFEC]">
            <div>
              <h3 className="text-xl font-semibold text-[#111914]">{activePair.fullTitle}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#59685E] font-mono tabular-nums">
                <span>{activePair.figmaFrameName}</span>
                <span aria-hidden="true">·</span>
                <span>{activePair.dimensions}</span>
                <span aria-hidden="true">·</span>
                <span>{activePair.gridSpec}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activePair.alternateScreenshots && (
                <div className="inline-flex items-center p-1 bg-[#F2F5F3] rounded-lg border border-[#E1E5E2]">
                  {activePair.alternateScreenshots.map((alt, idx) => (
                    <button
                      key={alt.label}
                      type="button"
                      onClick={() => setAltIndex(idx)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        altIndex === idx
                          ? 'bg-white text-[#111914] shadow-xs'
                          : 'text-[#59685E] hover:text-[#111914]'
                      }`}
                    >
                      {alt.label}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => onInspectScreenshot(activeScreenshotPath)}
                className="px-3 py-1.5 text-xs font-medium text-[#195A36] hover:text-[#111914] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom Capture</span>
              </button>
            </div>
          </div>

          {/* Viewport Stage: Side-by-Side / Split Slider / Figma Only */}
          {viewMode === 'side-by-side' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left Column: Exported Figma Mockup Frame */}
              <div className="flex flex-col items-center">
                <div className="w-full max-w-[332px] flex items-center justify-between text-xs text-[#59685E] mb-3">
                  <span className="font-semibold text-[#111914]">Figma Mockup Artboard</span>
                  <span className="font-mono tabular-nums">Vector Spec · 1:1</span>
                </div>
                <div className="w-full max-w-[332px] aspect-[9/16] rounded-[30px] p-2 bg-[#161E19] shadow-lg">
                  <div className="w-full h-full rounded-[22px] overflow-hidden border border-[#243229]">
                    <FigmaMockupFrame
                      screenId={activePair.id}
                      showRedlines={showRedlines}
                      frameTitle={activePair.figmaFrameName}
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Actual Android App Screenshot */}
              <div className="flex flex-col items-center">
                <div className="w-full max-w-[332px] flex items-center justify-between text-xs text-[#59685E] mb-3">
                  <span className="font-semibold text-[#111914]">Running Android Capture</span>
                  <span className="font-mono tabular-nums">Actual Device Build</span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectScreenshot(activeScreenshotPath)}
                  aria-label={`Open full resolution capture for ${activePair.fullTitle}`}
                  className="group relative w-full max-w-[332px] aspect-[9/16] rounded-[30px] p-2 bg-[#161E19] shadow-lg text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#195A36]"
                >
                  <div className="w-full h-full rounded-[22px] overflow-hidden border border-[#243229] bg-[#0B110D]">
                    <ScreenshotImage
                      src={activeScreenshotPath}
                      alt={`Running Android screenshot for ${activePair.fullTitle}`}
                      fallbackTitle={activePair.fullTitle}
                      className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
                    />
                  </div>
                </button>
              </div>
            </div>
          )}

          {viewMode === 'split-slider' && (
            <div className="mt-8 flex flex-col items-center">
              <div className="w-full max-w-[360px] flex items-center justify-between text-xs text-[#59685E] mb-3">
                <span className="font-semibold text-[#111914]">Left: Figma Frame</span>
                <span className="font-mono tabular-nums">{splitPercent}% Split</span>
                <span className="font-semibold text-[#111914]">Right: Android Build</span>
              </div>

              <div className="relative w-full max-w-[360px] aspect-[9/16] rounded-[32px] p-2.5 bg-[#161E19] shadow-lg">
                <div className="relative w-full h-full rounded-[22px] overflow-hidden border border-[#243229] bg-[#0B110D]">
                  {/* Bottom Layer: Running Android Capture */}
                  <div className="absolute inset-0">
                    <ScreenshotImage
                      src={activeScreenshotPath}
                      alt={`Running Android screenshot for ${activePair.fullTitle}`}
                      fallbackTitle={activePair.fullTitle}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Top Clipped Layer: Exported Figma Frame */}
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <FigmaMockupFrame
                      screenId={activePair.id}
                      showRedlines={showRedlines}
                      frameTitle={activePair.figmaFrameName}
                    />
                  </div>

                  {/* Vertical Comparison Hairline */}
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#4ADE80] z-30 shadow-[0_0_12px_rgba(74,222,128,0.65)]"
                    style={{ left: `${splitPercent}%` }}
                  />

                  {/* Accessible Drag Slider */}
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label="Drag to compare Figma mockup frame against running Android screenshot"
                    className="showcase-slider absolute inset-0 w-full h-full opacity-0 hover:opacity-100 focus-visible:opacity-100 z-40 cursor-ew-resize"
                  />
                </div>
              </div>

              <div className="mt-4 w-full max-w-[360px]">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  aria-label="Comparison split slider"
                  className="w-full accent-[#195A36] cursor-pointer"
                />
              </div>
            </div>
          )}

          {viewMode === 'figma-only' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[332px] aspect-[9/16] rounded-[30px] p-2 bg-[#161E19] shadow-lg">
                  <div className="w-full h-full rounded-[22px] overflow-hidden border border-[#243229]">
                    <FigmaMockupFrame
                      screenId={activePair.id}
                      showRedlines={showRedlines}
                      frameTitle={activePair.figmaFrameName}
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="text-xs font-medium text-[#526057]">Artboard Specifications</div>
                  <h4 className="mt-1 text-2xl font-semibold text-[#111914]">
                    {activePair.figmaFrameName}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#46544B]">{activePair.uxGoal}</p>
                </div>

                <div className="border-t border-[#ECEFEC] pt-5 space-y-4">
                  {activePair.annotations.map((note) => (
                    <div
                      key={note.label}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-2 border-b border-[#F2F5F3]"
                    >
                      <span className="text-sm font-semibold text-[#111914]">{note.label}</span>
                      <span className="text-xs font-mono text-[#195A36] tabular-nums">
                        {note.spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeAltCaption && (
            <p className="mt-6 text-center text-xs text-[#59685E]">{activeAltCaption}</p>
          )}

          {/* Design-to-Implementation Editorial Notes */}
          <div className="mt-10 pt-8 border-t border-[#ECEFEC] grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-[#111914]">UX Objective</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5950]">{activePair.uxGoal}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111914]">Jetpack Compose Mapping</h4>
              <p className="mt-2 text-xs font-mono leading-relaxed text-[#2D3D34]">
                {activePair.composeMapping}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111914]">Implementation Fidelity</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5950]">
                {activePair.fidelityNotes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
