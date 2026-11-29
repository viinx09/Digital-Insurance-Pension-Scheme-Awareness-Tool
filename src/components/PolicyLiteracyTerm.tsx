import { HelpCircle } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { getPolicyTerm, PolicyTermId } from '../utils/policyGlossary';

interface PolicyLiteracyTermProps {
  termId: PolicyTermId;
  label: string;
  onInspectTerm: (termId: PolicyTermId, sourceContext?: string) => void;
  onClearHover?: () => void;
}

export function PolicyLiteracyTerm({
  termId,
  label,
  onInspectTerm,
  onClearHover,
}: PolicyLiteracyTermProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const tooltipId = useId();
  const entry = getPolicyTerm(termId);

  useEffect(() => {
    if (!isPinned) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsPinned(false);
        setIsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPinned(false);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isPinned]);

  const showTooltip = () => {
    setIsOpen(true);
    onInspectTerm(termId, label);
  };

  const hideTooltip = () => {
    if (!isPinned) {
      setIsOpen(false);
      onClearHover?.();
    }
  };

  return (
    <span ref={wrapperRef} className="relative inline-flex items-center">
      <button
        type="button"
        aria-describedby={isOpen ? tooltipId : undefined}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onClick={() => {
          const nextPinned = !isPinned;
          setIsPinned(nextPinned);
          setIsOpen(nextPinned);
          onInspectTerm(termId, label);
        }}
        className="inline-flex items-center gap-1 font-semibold text-stone-700 hover:text-forest-950 underline decoration-dotted decoration-ochre-700 underline-offset-4 transition-colors cursor-help focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800 rounded"
      >
        <span>{label}</span>
        <HelpCircle aria-hidden="true" className="w-3 h-3 text-ochre-700 shrink-0" />
      </button>

      {isOpen && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute left-0 bottom-full mb-2 z-30 w-64 max-w-[calc(100vw-3rem)] p-3 rounded-lg bg-forest-950 text-stone-50 border border-forest-800 shadow-lg text-left pointer-events-none"
        >
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ochre-100">
            {entry.term}
          </span>
          <span className="block text-xs text-stone-100 mt-1 leading-relaxed font-normal">
            {entry.plainDefinition}
          </span>
          <span className="block text-[11px] text-forest-200 mt-1.5 font-normal">
            Full guide in Policy Literacy sidebar →
          </span>
        </span>
      )}
    </span>
  );
}
