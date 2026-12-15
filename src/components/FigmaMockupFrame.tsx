import React from 'react';
import {
  Bookmark,
  Bug,
  Camera,
  CheckCircle2,
  ChevronRight,
  Download,
  History,
  Home,
  ImagePlus,
  LogOut,
  Moon,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Skull,
  Smartphone,
  Trash2,
  Upload,
  WifiOff,
} from 'lucide-react';
import type { MockupScreenId } from '../data/showcaseData';

interface FigmaMockupFrameProps {
  screenId: MockupScreenId;
  showRedlines: boolean;
  frameTitle?: string;
}

/**
 * Custom crisp vector recreation of the INSEARCHTO beetle reticle emblem seen in the Android captures.
 */
function InsearchtoEmblem({ size = 28 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-lg bg-[#1A4E31] flex items-center justify-center shrink-0 border border-[#34C77B]/25"
    >
      <Bug className="text-[#DDF7E7]" style={{ width: size * 0.58, height: size * 0.58 }} />
    </div>
  );
}

function BottomNavBar({ active }: { active: 'Home' | 'Scan' | 'History' | 'Settings' }) {
  const items: { label: 'Home' | 'Scan' | 'History' | 'Settings'; icon: React.ReactNode }[] = [
    { label: 'Home', icon: <Home className="w-4 h-4" /> },
    { label: 'Scan', icon: <Camera className="w-4 h-4" /> },
    { label: 'History', icon: <History className="w-4 h-4" /> },
    { label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="mt-auto border-t border-[#1E2B22] bg-[#0B120E] px-3 py-2 flex items-center justify-between">
      {items.map((item) => {
        const isActive = item.label === active;
        return (
          <div key={item.label} className="flex flex-col items-center gap-0.5 min-w-[54px]">
            <div
              className={`px-3.5 py-1 rounded-full flex items-center justify-center ${
                isActive ? 'bg-[#173A26] text-[#4ADE80]' : 'text-[#8B9D91]'
              }`}
            >
              {item.icon}
            </div>
            <span
              className={`text-[10px] font-medium ${
                isActive ? 'text-[#4ADE80]' : 'text-[#8B9D91]'
              }`}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function AppTopHeader() {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1A261E] bg-[#0B110D]">
      <div className="flex items-center gap-2">
        <InsearchtoEmblem size={24} />
        <span className="text-[13px] font-bold tracking-wide text-[#F3F6F4]">INSEARCHTO</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="px-2.5 py-1 rounded-lg bg-[#185A37] text-white text-[11px] font-semibold flex items-center gap-1">
          <Camera className="w-3 h-3" />
          <span>Scan</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-[#19462C] border border-[#34C77B]/30 flex items-center justify-center">
          <Bug className="w-3.5 h-3.5 text-[#DDF7E7]" />
        </div>
      </div>
    </div>
  );
}

export const FigmaMockupFrame: React.FC<FigmaMockupFrameProps> = ({
  screenId,
  showRedlines,
  frameTitle,
}) => {
  return (
    <div className="relative w-full h-full flex flex-col bg-[#0B110D] text-[#F3F6F4] overflow-hidden select-none">
      {/* Subtle Figma 4-column layout grid & redline spec overlay */}
      {showRedlines && (
        <div
          className="pointer-events-none absolute inset-0 z-20"
          aria-hidden="true"
        >
          {/* 4-column 16dp margin grid */}
          <div className="absolute inset-0 px-4 grid grid-cols-4 gap-2.5">
            <div className="h-full bg-[#38BDF8]/[0.07] border-x border-[#38BDF8]/20" />
            <div className="h-full bg-[#38BDF8]/[0.07] border-x border-[#38BDF8]/20" />
            <div className="h-full bg-[#38BDF8]/[0.07] border-x border-[#38BDF8]/20" />
            <div className="h-full bg-[#38BDF8]/[0.07] border-x border-[#38BDF8]/20" />
          </div>
          {/* Top margin callout */}
          <div className="absolute top-2 right-2 bg-[#0F172A]/90 text-[#38BDF8] font-mono text-[9px] px-1.5 py-0.5 rounded border border-[#38BDF8]/40">
            {frameTitle || '390×844'} · 8dp grid
          </div>
          {/* Left gutter measurement */}
          <div className="absolute top-1/2 left-0 w-4 h-px bg-[#F43F5E]" />
          <div className="absolute top-[calc(50%-14px)] left-1 bg-[#F43F5E] text-white font-mono text-[8px] px-1 rounded-xs">
            16dp
          </div>
          {/* Bottom bar height callout */}
          <div className="absolute bottom-0 right-2 h-14 border-l border-[#F43F5E] flex items-center pl-1">
            <span className="bg-[#F43F5E] text-white font-mono text-[8px] px-1 rounded-xs">
              68dp
            </span>
          </div>
        </div>
      )}

      {/* Android Status Bar inside Figma frame */}
      <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[10px] font-mono text-[#8B9D91] bg-[#0B110D]">
        <span>22:26</span>
        <div className="flex items-center gap-1.5">
          <span>5G</span>
          <div className="w-4 h-2 rounded-[2px] border border-[#8B9D91] p-[1px]">
            <div className="w-2.5 h-full bg-[#4ADE80]" />
          </div>
        </div>
      </div>

      {/* Screen-specific Figma Artboard Content */}
      {screenId === 'home-hero' && (
        <div className="flex-1 flex flex-col">
          <AppTopHeader />
          <div className="px-4 pt-4 pb-3 flex items-center justify-between">
            <div>
              <div className="text-[19px] font-bold tracking-tight text-white leading-tight">
                INSEARCHTO
              </div>
              <div className="text-[11px] text-[#8B9D91] mt-0.5">Signed in as chona</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#15281C] border border-[#244431] flex items-center justify-center">
              <InsearchtoEmblem size={26} />
            </div>
          </div>

          <div className="px-4 pb-4 flex-1 flex flex-col">
            <div className="relative rounded-[22px] bg-[#123D24] border border-[#1E5B37] p-5 flex flex-col justify-between flex-1">
              {showRedlines && (
                <span className="absolute -top-2.5 left-4 bg-[#195A36] text-[#DDF7E7] font-mono text-[8px] px-1.5 py-0.5 rounded border border-[#4ADE80]/40">
                  Card r=24dp · pad=24dp
                </span>
              )}
              <div>
                <div className="text-[10.5px] font-medium text-[#A9D6B9] tracking-wide">
                  Gemini Vision · Dead or Alive Scanner
                </div>
                <div className="mt-2.5 text-[22px] font-bold leading-[1.15] text-white tracking-tight">
                  Scan or upload any insect, dead or alive.
                </div>
                <p className="mt-2.5 text-[11.5px] leading-[1.55] text-[#C5DFCE]">
                  Point your camera or upload a photo to reveal the insect&apos;s name, description,
                  background history, danger rating, and listen to it read aloud.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="h-11 rounded-xl bg-white text-[#0B110D] font-semibold text-[12.5px] flex items-center justify-center gap-2">
                  <Camera className="w-4 h-4" />
                  <span>Scan Camera</span>
                </div>
                <div className="h-11 rounded-xl bg-[#164A2C] border border-white/20 text-white font-semibold text-[12.5px] flex items-center justify-center gap-2">
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload Photo</span>
                </div>
              </div>
            </div>
          </div>
          <BottomNavBar active="Home" />
        </div>
      )}

      {screenId === 'home-dashboard' && (
        <div className="flex-1 flex flex-col">
          <div className="px-4 pt-3 pb-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-[18px] bg-[#111A14] border border-[#1F2D24] p-3.5">
              <div className="text-[11px] text-[#95A89C]">Total Logged</div>
              <div className="mt-1.5 text-[24px] font-bold tabular-nums text-white leading-none">1</div>
              <div className="mt-2 text-[10px] text-[#798D80]">Synced to account</div>
            </div>
            <div className="rounded-[18px] bg-[#111A14] border border-[#1F2D24] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#95A89C]">Hazard Alerts</span>
                <ShieldAlert className="w-3.5 h-3.5 text-[#F87171]" />
              </div>
              <div className="mt-1.5 text-[24px] font-bold tabular-nums text-[#F87171] leading-none">
                0
              </div>
              <div className="mt-2 text-[10px] text-[#798D80]">Caution or venomous</div>
            </div>
            <div className="rounded-[18px] bg-[#111A14] border border-[#1F2D24] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#95A89C]">Dead / Molt</span>
                <Skull className="w-3.5 h-3.5 text-[#95A89C]" />
              </div>
              <div className="mt-1.5 text-[24px] font-bold tabular-nums text-white leading-none">0</div>
              <div className="mt-2 text-[10px] text-[#798D80]">Deceased specimens</div>
            </div>
            <div className="rounded-[18px] bg-[#111A14] border border-[#1F2D24] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#95A89C]">Bookmarked</span>
                <Bookmark className="w-3.5 h-3.5 text-[#4ADE80]" />
              </div>
              <div className="mt-1.5 text-[24px] font-bold tabular-nums text-white leading-none">0</div>
              <div className="mt-2 text-[10px] text-[#798D80]">Field favorites</div>
            </div>
          </div>

          <div className="px-4 pt-2 flex-1">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[15px] font-bold text-white">Recent Identifications</span>
              <span className="text-[11px] font-medium text-[#4ADE80] flex items-center gap-0.5">
                View all <ChevronRight className="w-3 h-3" />
              </span>
            </div>

            <div className="rounded-[18px] bg-[#111A14] border border-[#1F2D24] p-3 flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-[#18241C] flex flex-col items-center justify-center shrink-0">
                <Bug className="w-5 h-5 text-[#8B9D91]" />
                <span className="text-[8px] text-[#8B9D91] mt-1">Peleid...</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold text-white truncate">
                  Peleides Blue Morpho ...
                </div>
                <div className="text-[11px] italic text-[#95A89C]">Morpho peleides</div>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px]">
                  <ShieldCheck className="w-3 h-3 text-[#4ADE80]" />
                  <span className="text-[#4ADE80] font-medium">Harmless</span>
                  <span className="text-[#64786B]">·</span>
                  <span className="text-[#CBD5CF]">Alive</span>
                  <span className="text-[#64786B]">·</span>
                  <span className="text-[#8B9D91]">7h ago</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#64786B] shrink-0" />
            </div>
          </div>

          <BottomNavBar active="Home" />
        </div>
      )}

      {screenId === 'scan-camera' && (
        <div className="flex-1 flex flex-col">
          <div className="px-4 pt-3 pb-3">
            <div className="inline-flex items-center p-1 rounded-xl bg-[#141F18] border border-[#1E2E24]">
              <div className="px-3.5 py-1.5 rounded-lg bg-[#1F3126] text-white text-[11px] font-semibold">
                Back Cam
              </div>
              <div className="px-3.5 py-1.5 rounded-lg text-[#8B9D91] text-[11px] font-medium">
                Front Cam
              </div>
            </div>
          </div>

          <div className="px-4 pb-4 flex-1 flex flex-col">
            <div className="flex-1 rounded-[22px] bg-[#0E1611] border border-[#1C2A21] p-5 flex flex-col items-center justify-center text-center">
              <div className="w-11 h-11 rounded-xl bg-[#1B251E] flex items-center justify-center text-[#9FB0A5]">
                <Camera className="w-5 h-5" />
              </div>
              <div className="mt-3.5 text-[15px] font-bold text-white">
                Take a Photo or Upload from Gallery
              </div>
              <p className="mt-2 text-[11px] leading-[1.5] text-[#8B9D91] max-w-[240px]">
                Live browser camera permission was blocked. Allow camera access or tap Back Cam,
                Front Cam, or Upload Photo below.
              </p>

              <div className="mt-5 w-full space-y-2.5">
                <div className="h-10 rounded-xl bg-[#185A37] text-white text-[12px] font-semibold flex items-center justify-center gap-2">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Back Camera</span>
                </div>
                <div className="h-10 rounded-xl bg-[#185A37] text-white text-[12px] font-semibold flex items-center justify-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Front Camera</span>
                </div>
                <div className="h-10 rounded-xl bg-white text-[#0B110D] text-[12px] font-semibold flex items-center justify-center gap-2">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo from Gallery</span>
                </div>
              </div>
            </div>
          </div>

          <BottomNavBar active="Scan" />
        </div>
      )}

      {screenId === 'field-history' && (
        <div className="flex-1 flex flex-col">
          <AppTopHeader />
          <div className="px-4 pt-3.5">
            <div className="text-[18px] font-bold text-white leading-tight">Field Log &amp; History</div>
            <div className="text-[11px] text-[#8B9D91] mt-0.5">
              Stored locally on your device · 0 specimens
            </div>

            <div className="mt-3.5 h-10 rounded-xl bg-[#111A14] border border-[#1E2D23] px-3 flex items-center gap-2 text-[#7B8E82] text-[11px]">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Search by insect name, local name, or ...</span>
            </div>

            <div className="mt-3 flex items-center gap-1.5 overflow-hidden">
              <div className="px-3 py-1.5 rounded-xl bg-[#185A37] text-white text-[11px] font-semibold shrink-0">
                All
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#121C16] border border-[#1E2D23] text-[#9FB0A5] text-[11px] shrink-0">
                Dangerous
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#121C16] border border-[#1E2D23] text-[#9FB0A5] text-[11px] shrink-0">
                Alive
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#121C16] border border-[#1E2D23] text-[#9FB0A5] text-[11px] shrink-0">
                Dead / Molt
              </div>
            </div>
          </div>

          <div className="px-4 py-4 flex-1 flex flex-col">
            <div className="flex-1 rounded-[20px] bg-[#111A14] border border-[#1E2D23] p-5 flex flex-col items-center justify-center text-center">
              <div className="text-[14px] font-bold text-white">No matching specimens</div>
              <p className="mt-1.5 text-[11px] text-[#8B9D91] max-w-[210px] leading-relaxed">
                Capture a new photo to add an insect to this category.
              </p>
              <div className="mt-4 px-5 py-2.5 rounded-xl bg-[#185A37] text-white text-[12px] font-semibold">
                Open Scanner
              </div>
            </div>
          </div>

          <BottomNavBar active="History" />
        </div>
      )}

      {screenId === 'profile-avatars' && (
        <div className="flex-1 flex flex-col">
          <div className="px-4 pt-4 pb-3 flex-1 flex flex-col">
            <div className="relative w-16 h-16">
              <div className="w-16 h-16 rounded-full bg-[#174A2D] border border-[#2C6E48] flex items-center justify-center">
                <Bug className="w-8 h-8 text-[#DDF7E7]" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-[#185A37] border-2 border-[#0B110D] flex items-center justify-center">
                <Camera className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-[17px] font-bold text-white">chona</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4ADE80]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>
            <div className="text-[11px] text-[#8B9D91] mt-0.5">mamparochonamarie1@gmail.com</div>

            <div className="mt-3.5 space-y-2 max-w-[190px]">
              <div className="h-9 rounded-xl bg-[#18261D] border border-[#23372A] text-[#E6EFE9] text-[11px] font-semibold flex items-center justify-center gap-1.5">
                <Camera className="w-3.5 h-3.5" />
                <span>Upload Profile Pic</span>
              </div>
              <div className="h-9 rounded-xl bg-[#111A14] border border-[#1F2D24] text-[#CBD5CF] text-[11px] font-medium flex items-center justify-center">
                Use Google Photo
              </div>
            </div>

            <div className="my-4 h-px bg-[#1C2A21]" />

            <div className="text-[11.5px] font-medium text-[#CBD5CF] mb-2.5">
              Or choose a quick field avatar
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Emblem', active: true },
                { label: 'Beetle', active: false },
                { label: 'Mantis', active: false },
                { label: 'Cicada', active: false },
              ].map((avatar) => (
                <div
                  key={avatar.label}
                  className={`px-2.5 py-2 rounded-full flex items-center gap-2 border text-[11px] font-medium ${
                    avatar.active
                      ? 'bg-[#12301E] border-[#2C7B4B] text-[#4ADE80]'
                      : 'bg-[#111A14] border-[#1F2D24] text-[#CBD5CF]'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-[#19462C] flex items-center justify-center shrink-0">
                    <Bug className="w-3.5 h-3.5 text-[#DDF7E7]" />
                  </div>
                  <span>{avatar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <BottomNavBar active="Settings" />
        </div>
      )}

      {screenId === 'field-settings' && (
        <div className="flex-1 flex flex-col">
          <div className="px-4 pt-3 pb-3 flex-1 space-y-3 overflow-hidden">
            {/* Profile Edit Block */}
            <div className="rounded-[18px] bg-[#111A14] border border-[#1E2D23] p-3.5 space-y-2.5">
              <div>
                <div className="text-[10.5px] font-semibold text-[#D6E0D9] mb-1">Display Name</div>
                <div className="h-8 rounded-lg bg-[#0B120E] border border-[#1F2E24] px-2.5 flex items-center text-[11.5px] text-white">
                  chona
                </div>
              </div>
              <div>
                <div className="text-[10.5px] font-semibold text-[#D6E0D9] mb-1">
                  Field Bio / Location
                </div>
                <div className="h-8 rounded-lg bg-[#0B120E] border border-[#1F2E24] px-2.5 flex items-center text-[11.5px] text-white">
                  prk gamhanan
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 h-8 rounded-lg bg-[#185A37] text-white text-[11px] font-semibold flex items-center justify-center gap-1.5">
                  <Save className="w-3 h-3" />
                  <span>Save Profile</span>
                </div>
                <div className="px-3 h-8 rounded-lg bg-[#231412] border border-[#5B2622] text-[#F87171] text-[11px] font-semibold flex items-center justify-center gap-1">
                  <LogOut className="w-3 h-3" />
                  <span>Log Out</span>
                </div>
              </div>
            </div>

            {/* Mode Switches */}
            <div className="rounded-[18px] bg-[#111A14] border border-[#1E2D23] divide-y divide-[#1D2B22]">
              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-white">
                    <WifiOff className="w-3 h-3 text-[#8B9D91]" />
                    <span>Offline Demo Mode</span>
                  </div>
                  <div className="text-[9.5px] text-[#8B9D91] mt-0.5 leading-snug">
                    Curated offline specimens when signal is weak.
                  </div>
                </div>
                <div className="w-9 h-5 rounded-full bg-[#243329] p-0.5 flex items-center shrink-0">
                  <div className="w-4 h-4 rounded-full bg-white" />
                </div>
              </div>

              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-white">
                    <Moon className="w-3 h-3 text-[#4ADE80]" />
                    <span>Night Field Dark Mode</span>
                  </div>
                  <div className="text-[9.5px] text-[#8B9D91] mt-0.5 leading-snug">
                    Low-glare dark theme for dusk spotting.
                  </div>
                </div>
                <div className="w-9 h-5 rounded-full bg-[#185A37] p-0.5 flex items-center justify-end shrink-0">
                  <div className="w-4 h-4 rounded-full bg-white" />
                </div>
              </div>
            </div>

            {/* Android Project & Storage Preview */}
            <div className="rounded-[18px] bg-[#111A14] border border-[#1E2D23] p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <div className="truncate text-[11px] font-semibold text-white">
                  Android Studio (.zip)
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="px-2 py-1 rounded-md bg-[#185A37] text-white text-[9.5px] font-semibold flex items-center gap-1">
                  <Download className="w-2.5 h-2.5" />
                  <span>Export</span>
                </div>
                <div className="p-1 rounded-md bg-[#231412] border border-[#5B2622] text-[#F87171]">
                  <Trash2 className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>

          <BottomNavBar active="Settings" />
        </div>
      )}
    </div>
  );
};
