import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Columns2, Image as ImageIcon, X } from 'lucide-react';
import type { ScreenshotItem } from '../data/showcaseData';
import { FigmaMockupFrame } from './FigmaMockupFrame';
import { ScreenshotImage } from './ScreenshotImage';

interface ScreenshotLightboxProps {
  screenshots: ScreenshotItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  screenshots,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const [compareMode, setCompareMode] = useState(false);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % screenshots.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, screenshots.length, onClose, onNavigate]);

  if (activeIndex === null) return null;
  const item = screenshots[activeIndex];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot inspection: ${item.title}`}
      className="fixed inset-0 z-50 bg-[#0A100C]/92 backdrop-blur-xs flex flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 text-white">
        <div className="min-w-0">
          <div className="text-base font-semibold truncate">{item.title}</div>
          <div className="text-xs text-[#9AB0A2] font-mono tabular-nums flex items-center gap-2">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.route}</span>
            <span aria-hidden="true">·</span>
            <span>Captured {item.captureTime}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setCompareMode((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer border ${
              compareMode
                ? 'bg-[#195A36] text-white border-[#34C77B]/40'
                : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
            }`}
          >
            {compareMode ? <ImageIcon className="w-3.5 h-3.5" /> : <Columns2 className="w-3.5 h-3.5" />}
            <span>{compareMode ? 'Screenshot Only' : 'Compare with Figma'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Media Area */}
      <div className="flex-1 overflow-y-auto px-6 py-8 flex items-center justify-center">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`${
              compareMode ? 'lg:col-span-8' : 'lg:col-span-7'
            } flex flex-wrap items-center justify-center gap-6`}
          >
            {compareMode && (
              <div className="w-[270px] sm:w-[295px] aspect-[9/16] rounded-[26px] p-2 bg-[#161F19] border border-white/15">
                <div className="w-full h-full rounded-[19px] overflow-hidden">
                  <FigmaMockupFrame screenId={item.pairedMockupId} showRedlines={false} />
                </div>
              </div>
            )}

            <div className="w-[270px] sm:w-[310px] aspect-[9/16] rounded-[26px] p-2 bg-[#161F19] border border-white/15">
              <div className="w-full h-full rounded-[19px] overflow-hidden bg-[#0B110D]">
                <ScreenshotImage
                  src={item.imagePath}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-contain bg-[#0B110D]"
                />
              </div>
            </div>
          </div>

          {/* Editorial Description Column */}
          <div
            className={`${
              compareMode ? 'lg:col-span-4' : 'lg:col-span-5'
            } text-white space-y-5`}
          >
            <div className="text-xs font-mono text-[#4ADE80] tabular-nums">
              Capture {String(activeIndex + 1).padStart(2, '0')} of{' '}
              {String(screenshots.length).padStart(2, '0')}
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
            <p className="text-sm leading-relaxed text-[#C4D3C9]">{item.summary}</p>

            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <div className="text-xs font-semibold text-[#9AB0A2]">Key Interface Details</div>
              <ul className="space-y-2 text-sm text-[#E4EDE7]">
                {item.uiHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="text-[#4ADE80] font-mono text-xs mt-0.5">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % screenshots.length)}
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
