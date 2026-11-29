import { ArrowLeftRight, BookOpen, Check, Download, ExternalLink, FileText } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_GOVERNMENT_SCHEMES,
  GOVERNMENT_INSURANCE_SCHEMES,
  GOVERNMENT_PENSION_SCHEMES,
  PRIVATE_INSURERS,
  PUBLIC_SECTOR_INSURERS,
} from '../data/schemes';
import { TranslationBundle } from '../data/translations';
import { InsurerCompany, Scheme } from '../types/schemes';
import { filterInsurers, filterSchemes } from '../utils/eligibilityEngine';
import { downloadSchemePdf } from '../utils/pdfExport';
import { PolicyTermId } from '../utils/policyGlossary';
import { PolicyLiteracySidebar } from './PolicyLiteracySidebar';
import { PolicyLiteracyTerm } from './PolicyLiteracyTerm';

export type ExplorerTab = 'all' | 'gov-pension' | 'gov-insurance' | 'public-insurers' | 'private-insurers';
export type SectorFilter = 'all' | 'government' | 'private';

interface SchemesExplorerSectionProps {
  t: TranslationBundle;
  searchQuery: string;
  onClearSearch?: () => void;
  activeTab: ExplorerTab;
  onTabChange: (tab: ExplorerTab) => void;
  sectorFilter: SectorFilter;
  onSectorFilterChange: (sector: SectorFilter) => void;
  compareIds: string[];
  onToggleCompare: (schemeId: string) => void;
  onSelectScheme: (scheme: Scheme) => void;
  onSelectInsurer: (insurer: InsurerCompany) => void;
}

function InsurerEmblem({ code, color }: { code: string; color: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: color }}
      className="w-11 h-11 rounded-xl text-white flex items-center justify-center font-bold text-[11px] tracking-tight text-center leading-tight px-1 shrink-0 shadow-xs"
    >
      {code.slice(0, 6)}
    </div>
  );
}

export function SchemesExplorerSection({
  t,
  searchQuery,
  onClearSearch,
  activeTab,
  onTabChange,
  sectorFilter,
  onSectorFilterChange,
  compareIds,
  onToggleCompare,
  onSelectScheme,
  onSelectInsurer,
}: SchemesExplorerSectionProps) {
  const [activeLiteracyTerm, setActiveLiteracyTerm] = useState<PolicyTermId>('premium');
  const [isHoveredFromCard, setIsHoveredFromCard] = useState(false);
  const [hoverContextLabel, setHoverContextLabel] = useState<string | undefined>(undefined);

  const handleInspectCardTerm = (termId: PolicyTermId, sourceContext?: string) => {
    setActiveLiteracyTerm(termId);
    setIsHoveredFromCard(true);
    setHoverContextLabel(sourceContext);
  };

  const handleClearCardHover = () => {
    setIsHoveredFromCard(false);
  };

  const handleSidebarSelectTerm = (termId: PolicyTermId) => {
    setActiveLiteracyTerm(termId);
    setIsHoveredFromCard(false);
    setHoverContextLabel(undefined);
  };
  const showGovPension =
    (activeTab === 'all' || activeTab === 'gov-pension') &&
    (sectorFilter === 'all' || sectorFilter === 'government');

  const showGovInsurance =
    (activeTab === 'all' || activeTab === 'gov-insurance') &&
    (sectorFilter === 'all' || sectorFilter === 'government');

  const showPublicInsurers =
    (activeTab === 'all' || activeTab === 'public-insurers') &&
    (sectorFilter === 'all' || sectorFilter === 'government');

  const showPrivateInsurers =
    (activeTab === 'all' || activeTab === 'private-insurers') &&
    (sectorFilter === 'all' || sectorFilter === 'private');

  const pensionMatches = showGovPension
    ? filterSchemes(GOVERNMENT_PENSION_SCHEMES, { query: searchQuery, category: 'pension' })
    : [];

  const insuranceMatches = showGovInsurance
    ? filterSchemes(GOVERNMENT_INSURANCE_SCHEMES, { query: searchQuery, category: 'insurance' })
    : [];

  const publicInsurerMatches = showPublicInsurers
    ? filterInsurers(PUBLIC_SECTOR_INSURERS, { query: searchQuery, sector: 'public-sector' })
    : [];

  const privateInsurerMatches = showPrivateInsurers
    ? filterInsurers(PRIVATE_INSURERS, { query: searchQuery, sector: 'private' })
    : [];

  const privateLifeMatches = privateInsurerMatches.filter(
    (c) => c.insuranceCategory === 'Life Insurance',
  );
  const privateHealthMatches = privateInsurerMatches.filter(
    (c) => c.insuranceCategory !== 'Life Insurance',
  );

  const totalVisible =
    pensionMatches.length +
    insuranceMatches.length +
    publicInsurerMatches.length +
    privateInsurerMatches.length;

  const renderSchemeCard = (scheme: Scheme) => {
    const isCompared = compareIds.includes(scheme.id);
    return (
      <article
        key={scheme.id}
        className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:border-forest-300 transition-colors"
      >
        <div>
          <p className="text-xs text-stone-600 flex flex-wrap items-center gap-1.5">
            <span>{scheme.subCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.ageDisplay}</span>
          </p>

          <h4 className="text-lg font-bold text-forest-950 mt-1 leading-snug">{scheme.name}</h4>
          <p className="text-xs text-forest-700 font-medium mt-0.5">{scheme.ministryOrRegulator}</p>

          <p className="text-sm text-stone-700 mt-3 leading-relaxed">{scheme.description}</p>

          <dl className="mt-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
            <div>
              <dt>
                <PolicyLiteracyTerm
                  termId="eligibility"
                  label="Eligibility"
                  onInspectTerm={handleInspectCardTerm}
                  onClearHover={handleClearCardHover}
                />
              </dt>
              <dd className="text-stone-900 mt-0.5">{scheme.eligibilitySummary}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div>
                <dt>
                  <PolicyLiteracyTerm
                    termId="premium"
                    label={scheme.category === 'pension' ? 'Monthly Contribution' : 'Premium'}
                    onInspectTerm={handleInspectCardTerm}
                    onClearHover={handleClearCardHover}
                  />
                </dt>
                <dd className="text-forest-950 font-medium mt-0.5">{scheme.contributionOrPremium}</dd>
              </div>
              <div>
                <dt>
                  <PolicyLiteracyTerm
                    termId="coverage"
                    label={scheme.category === 'pension' ? 'Pension Benefit' : 'Coverage Benefit'}
                    onInspectTerm={handleInspectCardTerm}
                    onClearHover={handleClearCardHover}
                  />
                </dt>
                <dd className="text-forest-950 font-semibold mt-0.5">{scheme.coverageOrPension}</dd>
              </div>
            </div>
            <div>
              <dt>
                <PolicyLiteracyTerm
                  termId="documents"
                  label="Documents & Process"
                  onInspectTerm={handleInspectCardTerm}
                  onClearHover={handleClearCardHover}
                />
              </dt>
              <dd className="text-stone-700 mt-0.5">
                {scheme.documentsRequired.slice(0, 3).join(', ')} — {scheme.applicationProcess[0]}
              </dd>
            </div>
            {scheme.category === 'insurance' ? (
              <div>
                <dt>
                  <PolicyLiteracyTerm
                    termId="exclusions"
                    label="Key Exclusions"
                    onInspectTerm={handleInspectCardTerm}
                    onClearHover={handleClearCardHover}
                  />
                </dt>
                <dd className="text-stone-700 mt-0.5">{scheme.exclusions[0]}</dd>
              </div>
            ) : (
              <div>
                <dt>
                  <PolicyLiteracyTerm
                    termId="exclusions"
                    label="Exclusions & Spouse Rule"
                    onInspectTerm={handleInspectCardTerm}
                    onClearHover={handleClearCardHover}
                  />
                </dt>
                <dd className="text-stone-700 mt-0.5">{scheme.exclusions[0]}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-5 pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectScheme(scheme)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-900 text-white hover:bg-forest-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t.explorer.viewDetails}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(scheme.id)}
              aria-pressed={isCompared}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                isCompared
                  ? 'bg-forest-50 border-forest-700 text-forest-900'
                  : 'bg-white border-stone-300 text-stone-700 hover:border-forest-700 hover:bg-forest-50'
              }`}
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <ArrowLeftRight className="w-3.5 h-3.5" />}
              <span>{isCompared ? t.explorer.compared : t.explorer.compareToggle}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={`Download ${scheme.shortName} PDF`}
              onClick={() => downloadSchemePdf(scheme)}
              className="p-1.5 rounded-lg text-stone-600 hover:text-forest-900 hover:bg-stone-100 cursor-pointer"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </button>
            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-950 whitespace-nowrap"
            >
              <span>Official Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    );
  };

  const renderInsurerCard = (company: InsurerCompany) => (
    <article
      key={company.id}
      className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:border-forest-300 transition-colors"
    >
      <div>
        <div className="flex items-start gap-3.5">
          <InsurerEmblem code={company.shortCode} color={company.accentColor} />
          <div>
            <p className="text-xs text-stone-600">
              <span>{company.insuranceCategory}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{company.headquarters}</span>
            </p>
            <h4 className="text-base font-bold text-forest-950 mt-0.5 leading-snug">
              {company.name}
            </h4>
          </div>
        </div>

        <p className="text-sm text-stone-700 mt-3 leading-relaxed">{company.description}</p>

        <div className="mt-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
          <div>
            <span className="block">
              <PolicyLiteracyTerm
                termId="coverage"
                label="Key Policies & Coverage"
                onInspectTerm={handleInspectCardTerm}
                onClearHover={handleClearCardHover}
              />
            </span>
            <ul className="mt-1 space-y-1 text-stone-900">
              {company.products.map((prod) => (
                <li key={prod.name}>
                  <strong className="font-semibold text-forest-950">{prod.name}:</strong>{' '}
                  {prod.coverageNotes}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="block">
              <PolicyLiteracyTerm
                termId="premium"
                label="Eligibility & Premium Note"
                onInspectTerm={handleInspectCardTerm}
                onClearHover={handleClearCardHover}
              />
            </span>
            <span className="text-stone-700 mt-0.5 block">{company.eligibilitySummary}</span>
          </div>
          <div>
            <span className="block">
              <PolicyLiteracyTerm
                termId="exclusions"
                label="Key Exclusion"
                onInspectTerm={handleInspectCardTerm}
                onClearHover={handleClearCardHover}
              />
            </span>
            <span className="text-stone-700 mt-0.5 block">{company.exclusions[0]}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectInsurer(company)}
          className="text-xs font-semibold text-forest-900 hover:text-forest-700 underline underline-offset-4 cursor-pointer"
        >
          View Policy Details
        </button>

        <a
          href={company.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-950 whitespace-nowrap"
        >
          <span>Official Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );

  return (
    <section id="schemes-view" className="py-14 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
              {t.explorer.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
              {t.explorer.subheading}
            </p>
          </div>

          <a
            href="#policy-literacy-sidebar"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900 hover:text-forest-950 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-ochre-700" />
            <span>Policy Literacy Guide ↓</span>
          </a>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-6 mb-8 border-b border-stone-200">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 border border-stone-200 rounded-xl">
            {(
              [
                { id: 'all', label: t.explorer.tabs.all },
                { id: 'gov-pension', label: t.explorer.tabs.govPension },
                { id: 'gov-insurance', label: t.explorer.tabs.govInsurance },
                { id: 'public-insurers', label: t.explorer.tabs.publicInsurers },
                { id: 'private-insurers', label: t.explorer.tabs.privateInsurers },
              ] as { id: ExplorerTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-forest-900 text-white shadow-xs'
                    : 'text-stone-700 hover:text-forest-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Government vs Private Filter */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center p-1 bg-stone-100 border border-stone-200 rounded-xl">
              {(
                [
                  { id: 'all', label: t.explorer.sectorFilter.all },
                  { id: 'government', label: t.explorer.sectorFilter.government },
                  { id: 'private', label: t.explorer.sectorFilter.private },
                ] as { id: SectorFilter; label: string }[]
              ).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSectorFilterChange(sec.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sectorFilter === sec.id
                      ? 'bg-forest-700 text-white shadow-xs'
                      : 'text-stone-700 hover:text-forest-900'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {searchQuery.trim().length > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-forest-50 border border-forest-200 text-xs">
            <span className="text-forest-950 font-medium">
              Showing {totalVisible} result{totalVisible === 1 ? '' : 's'} matching{' '}
              <strong className="font-bold">"{searchQuery.trim()}"</strong>
            </span>
            {onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="font-semibold text-forest-700 hover:text-forest-950 underline underline-offset-2 cursor-pointer"
              >
                Show all schemes &amp; insurers
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-12">
            {totalVisible === 0 && (
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-10 text-center">
                <p className="text-base font-semibold text-forest-950">
                  No matching schemes or insurers found
                </p>
                <p className="text-sm text-stone-700 mt-1">
                  Try clearing your search query or switching the sector/category filter above.
                </p>
              </div>
            )}
            {/* 1. Government Pension Schemes */}
            {pensionMatches.length > 0 && (
              <div id="pension-schemes">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-forest-950">
                    Government Pension Schemes ({pensionMatches.length})
                  </h3>
                  <span className="text-xs text-stone-600">
                    Verified from PFRDA, Maandhan, NSAP &amp; e-Shram
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {pensionMatches.map(renderSchemeCard)}
                </div>
              </div>
            )}

            {/* 2. Government Insurance Schemes */}
            {insuranceMatches.length > 0 && (
              <div id="insurance-schemes">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-forest-950">
                    Government Insurance Schemes ({insuranceMatches.length})
                  </h3>
                  <span className="text-xs text-stone-600">
                    Verified from Jan Suraksha, NHA, ESIC &amp; EPFO
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {insuranceMatches.map(renderSchemeCard)}
                </div>
              </div>
            )}

            {/* 3. Public-Sector & Semi-Government Insurance Companies */}
            {publicInsurerMatches.length > 0 && (
              <div id="public-sector-insurers">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-forest-950">
                    Public-Sector &amp; Semi-Government Insurance Companies ({publicInsurerMatches.length})
                  </h3>
                  <span className="text-xs text-stone-600">
                    Government of India Enterprises regulated by IRDAI
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {publicInsurerMatches.map(renderInsurerCard)}
                </div>
              </div>
            )}

            {/* 4. Private Insurance Companies */}
            {privateInsurerMatches.length > 0 && (
              <div id="private-insurers" className="space-y-8">
                {privateLifeMatches.length > 0 && (
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <h3 className="text-xl font-bold text-forest-950">
                        Private Life Insurance Companies ({privateLifeMatches.length})
                      </h3>
                      <span className="text-xs text-stone-600">
                        IRDAI-regulated life &amp; Saral Jeevan Bima providers
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {privateLifeMatches.map(renderInsurerCard)}
                    </div>
                  </div>
                )}

                {privateHealthMatches.length > 0 && (
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <h3 className="text-xl font-bold text-forest-950">
                        Private Health &amp; General Insurance Companies ({privateHealthMatches.length})
                      </h3>
                      <span className="text-xs text-stone-600">
                        IRDAI-regulated Arogya Sanjeevani &amp; accident providers
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {privateHealthMatches.map(renderInsurerCard)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <PolicyLiteracySidebar
              activeTermId={activeLiteracyTerm}
              isHoveredFromCard={isHoveredFromCard}
              hoverContextLabel={hoverContextLabel}
              onSelectTerm={handleSidebarSelectTerm}
            />
          </div>
        </div>

        {/* Helpful count reference for tests */}
        <p className="sr-only">
          Total catalogued central schemes: {ALL_GOVERNMENT_SCHEMES.length}
        </p>
      </div>
    </section>
  );
}
