import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Link2, Pencil } from 'lucide-react';

const STORAGE_KEY = 'insearchto_figma_design_url';

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const FigmaLinkBar: React.FC = () => {
  const [savedUrl, setSavedUrl] = useState<string>('');
  const [draftUrl, setDraftUrl] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && isSafeHttpUrl(stored)) {
        setSavedUrl(stored);
        setDraftUrl(stored);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      setSavedUrl('');
      setError(null);
      setIsEditing(false);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      return;
    }

    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    if (!isSafeHttpUrl(normalized)) {
      setError('Enter a valid https:// Figma share link.');
      return;
    }

    setSavedUrl(normalized);
    setDraftUrl(normalized);
    setError(null);
    setIsEditing(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore
    }
  };

  const handleCopy = async () => {
    if (!savedUrl) return;
    try {
      await navigator.clipboard.writeText(savedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="mt-8 pt-6 border-t border-[#E1E5E2]">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold text-[#111914] flex items-center gap-1.5">
          <Link2 className="w-3.5 h-3.5 text-[#195A36]" />
          <span>Figma Source File</span>
        </div>
        {!isEditing && (
          <button
            type="button"
            onClick={() => {
              setDraftUrl(savedUrl);
              setError(null);
              setIsEditing(true);
            }}
            className="text-xs font-medium text-[#195A36] hover:text-[#111914] transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-3 h-3" />
            <span>{savedUrl ? 'Edit Link' : 'Attach Figma URL'}</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="mt-3 space-y-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="https://www.figma.com/design/..."
              aria-label="Figma design share URL"
              className="flex-1 h-10 px-3 rounded-lg bg-white border border-[#CED6D0] text-sm text-[#111914] placeholder:text-[#7D8C83] focus:outline-none focus:border-[#195A36]"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="h-10 px-4 rounded-lg bg-[#195A36] text-white text-xs font-semibold hover:bg-[#144A2C] transition-colors cursor-pointer whitespace-nowrap"
              >
                Save Link
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setError(null);
                }}
                className="h-10 px-3 rounded-lg bg-white border border-[#D7DDD8] text-xs font-medium text-[#4A5950] hover:text-[#111914] transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          </div>
          {error && <p className="text-xs text-[#C62828]">{error}</p>}
        </form>
      ) : savedUrl ? (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 bg-white rounded-lg border border-[#E1E5E2] px-3.5 py-2.5">
          <a
            href={savedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[#195A36] hover:underline truncate max-w-[280px] sm:max-w-[340px]"
          >
            {savedUrl}
          </a>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="text-xs font-medium text-[#4A5950] hover:text-[#111914] flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#195A36]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <a
              href={savedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#111914] hover:text-[#195A36] flex items-center gap-1 whitespace-nowrap"
            >
              <span>Open</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <p className="mt-2 text-xs text-[#59685E] leading-relaxed">
          All 6 exported Figma mockup artboards are embedded interactively below with toggleable 8dp
          redline grids. Attach an optional external <span className="font-mono">figma.com</span>{' '}
          file link above for presentation handoff.
        </p>
      )}
    </div>
  );
};
