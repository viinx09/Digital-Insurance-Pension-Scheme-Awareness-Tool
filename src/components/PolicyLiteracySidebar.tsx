import { BookOpen, ChevronRight, Search } from 'lucide-react';
import { useState } from 'react';
import {
  getPolicyTerm,
  POLICY_GLOSSARY_TERMS,
  PolicyTermId,
  searchPolicyTerms,
} from '../utils/policyGlossary';

interface PolicyLiteracySidebarProps {
  activeTermId: PolicyTermId;
  isHoveredFromCard: boolean;
  hoverContextLabel?: string;
  onSelectTerm: (termId: PolicyTermId) => void;
}

export function PolicyLiteracySidebar({
  activeTermId,
  isHoveredFromCard,
  hoverContextLabel,
  onSelectTerm,
}: PolicyLiteracySidebarProps) {
  const [termFilter, setTermFilter] = useState('');
  const activeEntry = getPolicyTerm(activeTermId);
  const visibleTerms = searchPolicyTerms(termFilter);

  return (
    <aside
      id="policy-literacy-sidebar"
      aria-label="Policy Literacy Guide"
      data-testid="policy-literacy-sidebar"
      className="bg-white border border-stone-200 rounded-xl overflow-hidden"
    >
      {/* Top Header */}
      <div className="px-5 py-4 bg-forest-950 text-stone-50 border-b border-forest-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen aria-hidden="true" className="w-4 h-4 text-ochre-100 shrink-0" />
            <h3 className="font-display text-lg font-bold text-white leading-snug">
              Policy Literacy
            </h3>
          </div>
          <span className="font-mono text-[11px] text-forest-200 tabular-nums">
            {POLICY_GLOSSARY_TERMS.length} TERMS
          </span>
        </div>
        <p className="text-xs text-forest-200 mt-1.5 leading-relaxed">
          Hover over dotted terms like <span className="text-white underline decoration-dotted">Premium</span>,{' '}
          <span className="text-white underline decoration-dotted">Coverage</span>, or{' '}
          <span className="text-white underline decoration-dotted">Exclusions</span> in any scheme card
          to read plain-language explanations here.
        </p>
      </div>

      {/* Active Term Explanation Card */}
      <div
        data-testid="policy-literacy-active-card"
        className={`p-5 border-b border-stone-200 transition-colors ${
          isHoveredFromCard ? 'bg-ochre-50/70' : 'bg-stone-50/70'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
          <span className="text-ochre-700">
            {isHoveredFromCard && hoverContextLabel
              ? `Active Card Term · ${hoverContextLabel}`
              : 'Selected Term Guide'}
          </span>
          <span className="text-stone-500">{activeEntry.shortTag}</span>
        </div>

        <h4 className="font-display text-lg font-bold text-forest-950 mt-1.5 leading-snug">
          {activeEntry.term}
        </h4>

        <p className="text-sm text-stone-800 mt-2 leading-relaxed">
          {activeEntry.plainDefinition}
        </p>

        <div className="mt-4 pt-3 border-t border-stone-200/80 space-y-2.5 text-xs">
          <div>
            <span className="font-semibold text-forest-950 block">Indian Scheme Example</span>
            <p className="text-stone-700 mt-0.5 leading-relaxed">
              {activeEntry.indianContextExample}
            </p>
          </div>
          <div>
            <span className="font-semibold text-forest-950 block">What to Check Before Enrolling</span>
            <p className="text-stone-700 mt-0.5 leading-relaxed">{activeEntry.whatToCheck}</p>
          </div>
        </div>
      </div>

      {/* Interactive Glossary Index */}
      <div className="p-5 space-y-3">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="policy-literacy-filter" className="sr-only">
            Filter insurance terms
          </label>
          <input
            id="policy-literacy-filter"
            type="text"
            value={termFilter}
            onChange={(e) => setTermFilter(e.target.value)}
            placeholder="Filter policy terms..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-md text-stone-950 placeholder:text-stone-500 focus:outline-none focus:border-forest-800"
          />
        </div>

        <ul className="divide-y divide-stone-100 border border-stone-200 rounded-lg overflow-hidden bg-white">
          {visibleTerms.map((item) => {
            const isSelected = item.id === activeTermId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => onSelectTerm(item.id)}
                  onFocus={() => onSelectTerm(item.id)}
                  onClick={() => onSelectTerm(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-forest-900 text-white'
                      : 'text-forest-950 hover:bg-forest-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{item.term}</div>
                    <div
                      className={`text-[11px] truncate ${
                        isSelected ? 'text-forest-200' : 'text-stone-500'
                      }`}
                    >
                      {item.shortTag}
                    </div>
                  </div>
                  <ChevronRight
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? 'text-ochre-100' : 'text-stone-400'
                    }`}
                  />
                </button>
              </li>
            );
          })}

          {visibleTerms.length === 0 && (
            <li className="px-3.5 py-3 text-xs text-stone-600 text-center">
              No matching policy terms.
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}
