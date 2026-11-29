import { CheckSquare, ExternalLink, ShieldAlert, Square } from 'lucide-react';
import { useState } from 'react';
import { DOCUMENT_CHECKLIST } from '../data/schemes';
import { TranslationBundle } from '../data/translations';
import { ApplicationStatusTracker } from './ApplicationStatusTracker';

export type ProcessSubTab = 'steps' | 'documents' | 'benefits' | 'status';

interface BenefitsProcessDocsSectionProps {
  t: TranslationBundle;
  activeSubTab: ProcessSubTab;
  onSubTabChange: (tab: ProcessSubTab) => void;
  onJumpToEligibility: () => void;
  onJumpToSchemes: () => void;
}

const COMMUNITY_STORIES = [
  {
    id: 'worker-family',
    image: '/src/assets/images/community_worker_family_1795618194492.jpg',
    alt: 'Indian construction worker and spouse reviewing household savings and insurance documents at home',
    title: 'Financial Security & Family Protection',
    description:
      'Affordable term life and accident policies such as PMJJBY (₹436/year) and PMSBY (₹20/year) ensure families do not lose economic stability during an unforeseen tragedy.',
  },
  {
    id: 'farmer-vendor',
    image: '/src/assets/images/community_farmer_vendor_1795618195149.jpg',
    alt: 'Indian farmer and street vegetable vendor in a sunlit local market',
    title: 'Social Security for Unorganized Workers',
    description:
      'Street vendors, construction workers, daily-wage earners, and small farmers gain hospital protection (AB PM-JAY ₹5 lakh/year), accident cover, and co-matched pensions (PM-SYM / PM-KMY).',
  },
  {
    id: 'elderly-couple',
    image: '/src/assets/images/community_elderly_security_1795618195250.jpg',
    alt: 'Elderly Indian couple smiling together on a sunlit veranda in dignified retirement',
    title: 'Retirement Income & Elderly Independence',
    description:
      'Regular monthly pensions from APY, PM-SYM, NPS, and IGNOAPS combined with universal 70+ AB PM-JAY health coverage give senior citizens dignity and self-reliance.',
  },
];

const BENEFIT_PILLARS = [
  {
    title: '01. Financial Security',
    detail: 'Structured low-cost protection replaces emergency borrowing and high-interest informal loans.',
  },
  {
    title: '02. Family Protection',
    detail: 'Direct lump-sum payouts and spouse pension continuity safeguard dependents.',
  },
  {
    title: '03. Medical Protection',
    detail: 'Cashless secondary and tertiary hospitalization up to ₹5 lakh/year under AB PM-JAY & ESIC.',
  },
  {
    title: '04. Accident Coverage',
    detail: '₹2 lakh accidental death and permanent disability protection starting at ₹20/year under PMSBY.',
  },
  {
    title: '05. Retirement Income',
    detail: 'Guaranteed ₹1,000–₹5,000/month under APY and ₹3,000/month under PM-SYM/PM-KMY from age 60.',
  },
  {
    title: '06. Unorganized Worker Welfare',
    detail: 'Portable e-Shram UAN registration links construction, domestic, and street-vending workers nationwide.',
  },
  {
    title: '07. Independence for Elderly Citizens',
    detail: 'Non-contributory BPL pensions (IGNOAPS) and 70+ health assurance support aging parents.',
  },
];

const APPLICATION_STEPS = [
  {
    step: 'Step 1',
    title: 'Select a Suitable Scheme',
    detail:
      'Explore pension, life, accident, or health schemes based on whether you need monthly old-age income, hospitalization cover, or family life protection.',
    linkLabel: 'Browse Schemes Directory',
    actionType: 'schemes' as const,
  },
  {
    step: 'Step 2',
    title: 'Check Eligibility',
    detail:
      'Verify age brackets, occupation rules, income ceilings, and EPFO/ESIC/taxpayer exclusions using the Smart Eligibility Checker.',
    linkLabel: 'Open Eligibility Checker',
    actionType: 'eligibility' as const,
  },
  {
    step: 'Step 3',
    title: 'Prepare Required Documents',
    detail:
      'Gather your Aadhaar card, updated bank or post office passbook, mobile phone linked to Aadhaar, and any occupation/land/BPL certificate.',
    linkLabel: 'View Document Checklist',
    actionType: 'documents' as const,
  },
  {
    step: 'Step 4',
    title: 'Visit Official Portal, Bank, or Authorized CSC',
    detail:
      'Enroll online on official .gov.in portals, through your savings bank branch / Bank Mitra, or at a nearby Common Service Centre (CSC).',
    linkLabel: 'Jan Suraksha Portal',
    href: 'https://jansuraksha.gov.in/',
    external: true,
  },
  {
    step: 'Step 5',
    title: 'Complete the Application',
    detail:
      'Complete Aadhaar e-KYC, verify nominee spelling, authorize auto-debit where required, and collect your official PRAN, UAN, or policy acknowledgment receipt.',
    linkLabel: 'Maandhan / e-Shram',
    href: 'https://maandhan.in/',
    external: true,
  },
  {
    step: 'Step 6',
    title: 'Verify Application Status Through Official Channel',
    detail:
      'Confirm enrollment via official SMS alerts, bank passbook auto-debit entry, or official beneficiary status portals.',
    linkLabel: 'NHA Beneficiary Check',
    href: 'https://nha.gov.in/',
    external: true,
  },
];

export function BenefitsProcessDocsSection({
  t,
  activeSubTab,
  onSubTabChange,
  onJumpToEligibility,
  onJumpToSchemes,
}: BenefitsProcessDocsSectionProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = DOCUMENT_CHECKLIST.filter((d) => checkedDocs[d.id]).length;

  return (
    <section id="process-page" className="py-12 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Sub-page Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-stone-200 rounded-xl w-fit shadow-xs">
          {(
            [
              { id: 'steps', label: '6-Step Application Process' },
              { id: 'status', label: 'Application Status Tracker' },
              { id: 'documents', label: `Required Documents (${DOCUMENT_CHECKLIST.length})` },
              { id: 'benefits', label: 'Household Benefits & Stories' },
            ] as { id: ProcessSubTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubTabChange(tab.id)}
              aria-pressed={activeSubTab === tab.id}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-forest-900 text-white shadow-xs'
                  : 'text-stone-700 hover:text-forest-900 hover:bg-forest-50/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mock Application Status Tracker */}
        {activeSubTab === 'status' && <ApplicationStatusTracker />}

        {/* 11. Benefits Section */}
        {activeSubTab === 'benefits' && (
          <div id="benefits-tab">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
              {t.benefits.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
              {t.benefits.subheading}
            </p>
          </div>

          {/* 3 Realistic Community Illustrations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {COMMUNITY_STORIES.map((story) => (
              <article
                key={story.id}
                className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden shadow-sm flex flex-col hover:border-forest-300 transition-colors"
              >
                <div className="aspect-[4/3] bg-stone-200 overflow-hidden">
                  {!imgErrors[story.id] ? (
                    <img
                      src={story.image}
                      alt={story.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((p) => ({ ...p, [story.id]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-forest-900 text-white p-6 text-center text-sm font-semibold">
                      {story.title}
                    </div>
                  )}
                </div>
                <div className="p-5 bg-white flex-1 border-t border-stone-100">
                  <h3 className="text-base font-bold text-forest-950">{story.title}</h3>
                  <p className="text-sm text-stone-700 mt-2 leading-relaxed">{story.description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* 7 Key Benefits Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BENEFIT_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl border border-stone-200 bg-stone-50"
              >
                <h3 className="text-sm font-bold text-forest-950">{item.title}</h3>
                <p className="text-xs sm:text-sm text-stone-700 mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* 12. Step-by-Step Application Process */}
        {activeSubTab === 'steps' && (
          <div id="process-tab">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
              {t.process.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
              {t.process.subheading}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {APPLICATION_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-forest-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-forest-700 tabular-nums">
                      {item.step} of 6
                    </span>
                    <span className="w-7 h-7 rounded-full bg-forest-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-forest-950">{item.title}</h3>
                  <p className="text-sm text-stone-700 mt-2 leading-relaxed">{item.detail}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100">
                  {item.actionType === 'schemes' ? (
                    <button
                      type="button"
                      onClick={onJumpToSchemes}
                      className="text-xs font-semibold text-forest-700 hover:text-forest-950 cursor-pointer"
                    >
                      {item.linkLabel} →
                    </button>
                  ) : item.actionType === 'eligibility' ? (
                    <button
                      type="button"
                      onClick={onJumpToEligibility}
                      className="text-xs font-semibold text-forest-700 hover:text-forest-950 cursor-pointer"
                    >
                      {item.linkLabel} →
                    </button>
                  ) : item.actionType === 'documents' ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSubTabChange('documents');
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }}
                      className="text-xs font-semibold text-forest-700 hover:text-forest-950 cursor-pointer"
                    >
                      {item.linkLabel} →
                    </button>
                  ) : item.external ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-950"
                      >
                        <span>{item.linkLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {idx === 5 && (
                        <button
                          type="button"
                          onClick={() => {
                            onSubTabChange('status');
                            window.scrollTo({ top: 0, behavior: 'instant' });
                          }}
                          className="text-xs font-semibold text-ochre-700 hover:text-forest-950 cursor-pointer"
                        >
                          Mock Status Tracker →
                        </button>
                      )}
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          {/* Quick Official Enrollment Links Bar */}
          <div className="mt-8 bg-forest-900 border border-forest-800 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold">Direct Official Enrollment Portals</h3>
              <p className="text-xs text-forest-100 mt-0.5">
                Always verify the `.gov.in` or `.nic.in` domain before entering personal details.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              {[
                { label: 'e-Shram', url: 'https://www.eshram.gov.in/' },
                { label: 'Jan Suraksha', url: 'https://jansuraksha.gov.in/' },
                { label: 'Maandhan (PM-SYM / PM-KMY)', url: 'https://maandhan.in/' },
                { label: 'NHA (PM-JAY)', url: 'https://nha.gov.in/' },
                { label: 'PFRDA (APY / NPS)', url: 'https://www.pfrda.org.in/' },
              ].map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 border border-forest-700 text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
        )}

        {/* 13. Required Documents Checklist */}
        {activeSubTab === 'documents' && (
          <div id="documents-tab">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
                {t.documents.heading}
              </h2>
              <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
                {t.documents.subheading}
              </p>
            </div>
            <div className="text-xs font-semibold text-forest-900 tabular-nums">
              Prepared: {completedCount} / {DOCUMENT_CHECKLIST.length} documents
            </div>
          </div>

          {/* Mandatory Privacy / Safety Banner */}
          <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-forest-50 border border-forest-300/60 text-forest-950">
            <ShieldAlert className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-medium leading-relaxed">
              {t.documents.privacyAlert}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DOCUMENT_CHECKLIST.map((doc) => {
              const checked = !!checkedDocs[doc.id];
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => toggleDoc(doc.id)}
                  aria-pressed={checked}
                  className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                    checked
                      ? 'bg-emerald-50/60 border-emerald-300'
                      : 'bg-stone-50 border-stone-200 hover:border-forest-300'
                  }`}
                >
                  <div className="pt-0.5 text-forest-700 shrink-0">
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-stone-400" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-forest-950">{doc.name}</div>
                    <p className="text-xs text-stone-700 mt-1 leading-relaxed">{doc.purpose}</p>
                    <p className="text-[11px] text-stone-600 mt-1.5">
                      Used for: <span className="font-medium text-forest-900">{doc.mandatoryFor}</span>
                    </p>
                    <p className="text-[11px] text-amber-800 mt-1">{doc.safetyNote}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
