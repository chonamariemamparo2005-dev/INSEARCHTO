import React, { useState } from 'react';
import { Columns2, Maximize2 } from 'lucide-react';
import {
  ALL_SCREENSHOTS,
  type FlowCategory,
  type MockupScreenId,
  type ScreenshotItem,
} from '../data/showcaseData';
import { ScreenshotImage } from './ScreenshotImage';

type FilterOption = 'All' | FlowCategory;

interface ScreenshotGalleryProps {
  onOpenLightbox: (screenshot: ScreenshotItem) => void;
  onJumpToComparison: (mockupId: MockupScreenId) => void;
}

const FILTER_OPTIONS: FilterOption[] = ['All', 'Home', 'Scan', 'History', 'Settings'];

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({
  onOpenLightbox,
  onJumpToComparison,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredScreenshots =
    activeFilter === 'All'
      ? ALL_SCREENSHOTS
      : ALL_SCREENSHOTS.filter((item) => item.category === activeFilter);

  return (
    <section id="screenshots" className="py-20 border-t border-[#E1E5E2]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[#526057] tracking-wide">
              02. Captured Production Screens · 8 Live Android Captures
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#111914]">
              Actual screenshots from the running Android app
            </h2>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter screenshots by flow"
            className="inline-flex items-center p-1 bg-[#EAEFEA] rounded-lg border border-[#DCE2DD] self-start md:self-auto overflow-x-auto max-w-full"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              const count =
                option === 'All'
                  ? ALL_SCREENSHOTS.length
                  : ALL_SCREENSHOTS.filter((s) => s.category === option).length;

              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-white text-[#111914] shadow-xs'
                      : 'text-[#526057] hover:text-[#111914]'
                  }`}
                >
                  <span>{option}</span>
                  <span className="font-mono text-[11px] opacity-70 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated 4-column Screenshot Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredScreenshots.map((shot) => (
            <article
              key={shot.id}
              className="group bg-white rounded-2xl border border-[#E1E5E2] overflow-hidden flex flex-col hover:border-[#195A36]/60 transition-colors"
            >
              {/* Screenshot Thumbnail */}
              <button
                type="button"
                onClick={() => onOpenLightbox(shot)}
                aria-label={`Inspect full screenshot: ${shot.title}`}
                className="relative aspect-[9/15] w-full bg-[#0B110D] overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#195A36]"
              >
                <ScreenshotImage
                  src={shot.imagePath}
                  alt={shot.title}
                  fallbackTitle={shot.title}
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                  <span className="text-xs font-medium text-white flex items-center gap-1">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </span>
                </div>
              </button>

              {/* Unboxed Metadata & Actions */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono text-[#59685E] tabular-nums flex items-center gap-1.5">
                    <span>{shot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{shot.captureTime}</span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[#111914] leading-snug">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F5E55] line-clamp-3">
                    {shot.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0F3F1] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(shot)}
                    className="text-xs font-semibold text-[#111914] hover:text-[#195A36] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Full View
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToComparison(shot.pairedMockupId)}
                    className="text-xs font-medium text-[#195A36] hover:text-[#111914] transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                    <span>Figma Pair</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
