import { ExternalLink, X } from 'lucide-react';
import { ALL_GOVERNMENT_SCHEMES } from '../data/schemes';
import { TranslationBundle } from '../data/translations';

interface ComparisonSectionProps {
  t: TranslationBundle;
  compareIds: string[];
  onToggleCompare: (schemeId: string) => void;
}

export function ComparisonSection({ t, compareIds, onToggleCompare }: ComparisonSectionProps) {
  const selectedSchemes = ALL_GOVERNMENT_SCHEMES.filter((s) => compareIds.includes(s.id));

  return (
    <section id="compare-view" className="py-14 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
            {t.compare.heading}
          </h2>
          <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
            {t.compare.subheading}
          </p>
        </div>

        {/* Scheme Selector Chips Bar (interactive functional buttons) */}
        <div className="bg-white border border-stone-200 rounded-2xl p-4 mb-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-stone-700">
              Select 2 to 4 schemes to compare side by side ({selectedSchemes.length} selected):
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_GOVERNMENT_SCHEMES.map((scheme) => {
              const active = compareIds.includes(scheme.id);
              return (
                <button
                  key={scheme.id}
                  type="button"
                  onClick={() => onToggleCompare(scheme.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-forest-900 text-white border-forest-900'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-forest-300 hover:bg-forest-50'
                  }`}
                >
                  {scheme.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {selectedSchemes.length < 2 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center text-sm text-stone-700">
            {t.compare.emptyHint}
          </div>
        ) : (
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-forest-900 text-white">
                    <th className="p-4 text-xs font-semibold w-44 border-r border-forest-800">
                      Comparison Dimension
                    </th>
                    {selectedSchemes.map((s) => (
                      <th key={s.id} className="p-4 text-sm font-bold border-r border-forest-800 last:border-r-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-medium text-forest-100 block">
                              {s.subCategory}
                            </span>
                            <span>{s.name}</span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${s.shortName} from comparison`}
                            onClick={() => onToggleCompare(s.id)}
                            className="p-1 rounded hover:bg-forest-800 text-forest-100 hover:text-white cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-xs sm:text-sm">
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Eligibility
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 text-stone-900 border-r border-stone-100 last:border-r-0 align-top">
                        {s.eligibilitySummary}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Age Requirements
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 font-semibold text-forest-950 border-r border-stone-100 last:border-r-0 align-top tabular-nums">
                        {s.ageDisplay}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Premium / Contribution
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 text-stone-900 border-r border-stone-100 last:border-r-0 align-top">
                        {s.contributionOrPremium}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Insurance Coverage / Pension Amount
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 font-semibold text-forest-700 border-r border-stone-100 last:border-r-0 align-top">
                        {s.coverageOrPension}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Key Benefits
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 text-stone-700 border-r border-stone-100 last:border-r-0 align-top">
                        <ul className="list-disc pl-4 space-y-1">
                          {s.benefits.slice(0, 3).map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Exclusions
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 text-stone-700 border-r border-stone-100 last:border-r-0 align-top">
                        <ul className="list-disc pl-4 space-y-1">
                          {s.exclusions.map((ex) => (
                            <li key={ex}>{ex}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-4 font-semibold text-forest-900 bg-stone-50 border-r border-stone-200 align-top">
                      Application Procedure
                    </th>
                    {selectedSchemes.map((s) => (
                      <td key={s.id} className="p-4 text-stone-700 border-r border-stone-100 last:border-r-0 align-top">
                        <p className="mb-2">{s.applicationProcess.slice(0, 2).join(' ')}</p>
                        <a
                          href={s.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-950 hover:underline"
                        >
                          <span>{s.officialPortalLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
