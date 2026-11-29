import { ArrowRight, Globe, Search, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { LAST_VERIFIED_DATE } from '../data/schemes';
import { TranslationBundle } from '../data/translations';
import { LanguageCode } from '../types/schemes';
import {
  getKeywordSuggestions,
  KeywordSuggestion,
} from '../utils/pageNavigation';

interface PortalUtilityBarProps {
  t: TranslationBundle;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  onSubmitKeyword: (query: string) => void;
  onSelectSuggestion: (suggestion: KeywordSuggestion) => void;
}

export function PortalUtilityBar({
  t,
  language,
  onLanguageChange,
  searchQuery,
  onSearchQueryChange,
  onSubmitKeyword,
  onSelectSuggestion,
}: PortalUtilityBarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  const suggestions = getKeywordSuggestions(searchQuery, 6);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setDropdownOpen(false);
    onSubmitKeyword(searchQuery);
  };

  return (
    <div className="border-b border-stone-200 bg-stone-100 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        {/* Global Keyword Search & Direct Page Launcher */}
        <div ref={searchBoxRef} className="relative flex-1 max-w-2xl">
          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <label htmlFor="global-scheme-search" className="sr-only">
                Search keywords, schemes, or open any portal page
              </label>
              <input
                id="global-scheme-search"
                type="text"
                role="searchbox"
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  onSearchQueryChange(e.target.value);
                  setDropdownOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setDropdownOpen(false);
                  }
                }}
                placeholder={t.searchBar.placeholder}
                autoComplete="off"
                aria-expanded={dropdownOpen && suggestions.length > 0}
                aria-controls="keyword-navigation-listbox"
                className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-stone-300 rounded-md text-stone-950 placeholder:text-stone-500 focus:outline-none focus:border-forest-800 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => {
                    onSearchQueryChange('');
                    setDropdownOpen(false);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-500 hover:text-forest-950 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {searchQuery.trim().length > 0 && (
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Live Keyword Jump Suggestions */}
          {dropdownOpen && suggestions.length > 0 && (
            <div
              id="keyword-navigation-listbox"
              role="listbox"
              aria-label="Matching pages and schemes"
              className="absolute left-0 right-0 mt-1.5 z-50 bg-white border border-stone-300 rounded-lg shadow-lg overflow-hidden divide-y divide-stone-100"
            >
              {suggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={false}
                  onClick={() => {
                    setDropdownOpen(false);
                    onSelectSuggestion(item);
                  }}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-forest-50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-forest-950 truncate">{item.label}</div>
                    <div className="text-xs text-stone-600 truncate">{item.description}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 whitespace-nowrap shrink-0">
                    <span>
                      {item.kind === 'page'
                        ? 'Open Page'
                        : item.kind === 'scheme'
                          ? 'Scheme'
                          : 'Insurer'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
          <div className="flex items-center gap-2 text-xs text-stone-600">
            <span>{t.searchBar.lastUpdatedLabel}:</span>
            <span className="font-mono font-semibold text-forest-950 tabular-nums">
              {LAST_VERIFIED_DATE}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Globe aria-hidden="true" className="w-4 h-4 text-stone-600" />
            <span className="sr-only">{t.searchBar.languageLabel}</span>
            <div
              role="group"
              aria-label="Language Selector"
              className="inline-flex items-center p-0.5 bg-stone-200/80 border border-stone-300 rounded-md"
            >
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'kn', label: 'ಕನ್ನಡ' },
                ] as { code: LanguageCode; label: string }[]
              ).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={language === lang.code}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === lang.code
                      ? 'bg-forest-900 text-white'
                      : 'text-stone-700 hover:text-forest-950'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
