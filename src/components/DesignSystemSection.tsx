import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COLOR_TOKENS, TYPE_SPECS } from '../data/showcaseData';

export const DesignSystemSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <section id="design-system" className="py-20 border-t border-[#E1E5E2]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-[#526057] tracking-wide">
            03. Visual Language &amp; Material 3 Tokens
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#111914]">
            Night Field Dark Palette &amp; Type System
          </h2>
          <p className="mt-3 text-base text-[#4A5950] leading-relaxed">
            Extracted directly from the Figma variables and Jetpack Compose Material 3 theme powering
            INSEARCHTO for dusk and nighttime field scouting.
          </p>
        </div>

        {/* Color Tokens Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLOR_TOKENS.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.token}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group text-left bg-white rounded-xl border border-[#E1E5E2] overflow-hidden hover:border-[#195A36] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#195A36]"
              >
                <div
                  className="h-24 w-full px-4 py-3 flex items-end justify-between border-b border-[#E8ECE9]"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      swatch.isLight ? 'text-[#111914]' : 'text-white'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                  <span
                    className={`text-xs font-medium flex items-center gap-1 ${
                      swatch.isLight ? 'text-[#111914]/80' : 'text-white/85'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111914]">{swatch.name}</span>
                    <span className="font-mono text-[11px] text-[#59685E]">{swatch.token}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F5E55]">{swatch.role}</p>
                  <div className="mt-3 text-[11px] font-mono text-[#195A36] tabular-nums">
                    {swatch.contrastNote}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Typography & Android Architecture Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Type Scale Table */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E1E5E2] p-6">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#ECEFEC]">
              <h3 className="text-lg font-semibold text-[#111914]">Mobile Type Scale</h3>
              <span className="text-xs font-mono text-[#59685E]">Material 3 · sp units</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#ECEFEC] text-xs text-[#59685E]">
                    <th className="py-3 pr-4 font-medium">Role</th>
                    <th className="py-3 pr-4 font-medium">Figma Style</th>
                    <th className="py-3 pr-4 font-medium">Spec</th>
                    <th className="py-3 font-medium">Screen Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F5F3] text-sm">
                  {TYPE_SPECS.map((row) => (
                    <tr key={row.role}>
                      <td className="py-3.5 pr-4 font-semibold text-[#111914] whitespace-nowrap">
                        {row.role}
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-xs text-[#195A36] whitespace-nowrap">
                        {row.figmaStyle}
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-xs text-[#46544B] tabular-nums whitespace-nowrap">
                        {row.sizeWeight}
                      </td>
                      <td className="py-3.5 text-xs text-[#526057] leading-relaxed">{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Native Android Stack Breakdown */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E1E5E2] p-6">
            <h3 className="text-lg font-semibold text-[#111914]">Android Build Stack</h3>
            <p className="mt-1.5 text-xs text-[#526057] leading-relaxed">
              Verified against the exported Kotlin + Jetpack Compose project configuration shown in
              Settings.
            </p>
            <dl className="mt-5 divide-y divide-[#F2F5F3] text-sm">
              {[
                { label: 'UI Toolkit', value: 'Kotlin · Jetpack Compose · Material 3' },
                { label: 'Camera Pipeline', value: 'CameraX · EXIF & 1280px JPEG optimizer' },
                { label: 'Local Storage', value: 'Room SQLite (offline field history)' },
                { label: 'AI Identification', value: 'Gemini Vision Dead or Alive Scanner' },
                { label: 'Touch & Ergonomics', value: '48–52dp tap targets · Night Field theme' },
              ].map((item) => (
                <div key={item.label} className="py-3">
                  <dt className="text-xs text-[#59685E]">{item.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#111914]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
