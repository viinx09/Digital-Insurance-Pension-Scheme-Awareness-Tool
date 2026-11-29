import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { INDIAN_STATES_AND_UTS } from '../data/schemes';
import { TranslationBundle } from '../data/translations';
import {
  EligibilityEvaluationItem,
  EligibilityProfile,
  EligibilityResult,
  EmploymentCategory,
  OccupationType,
  Scheme,
} from '../types/schemes';
import { evaluateEligibility, validateEligibilityProfile } from '../utils/eligibilityEngine';
import { downloadEligibilitySummaryPdf } from '../utils/pdfExport';

interface EligibilityCheckerSectionProps {
  t: TranslationBundle;
  onSelectScheme: (scheme: Scheme) => void;
}

const DEFAULT_PROFILE: EligibilityProfile = {
  age: 32,
  occupation: 'street_vendor',
  monthlyIncome: 12000,
  state: 'Karnataka',
  employmentCategory: 'unorganized',
  isEpfoMember: false,
  isEsicMember: false,
  isIncomeTaxPayer: false,
  hasBankAccount: true,
};

export function EligibilityCheckerSection({ t, onSelectScheme }: EligibilityCheckerSectionProps) {
  const [profile, setProfile] = useState<EligibilityProfile>(DEFAULT_PROFILE);
  const [errors, setErrors] = useState<Partial<Record<keyof EligibilityProfile, string>>>({});
  const [result, setResult] = useState<EligibilityResult>(() => evaluateEligibility(DEFAULT_PROFILE));
  const [activeResultTab, setActiveResultTab] = useState<
    'potentially_eligible' | 'verification_required' | 'not_eligible'
  >('potentially_eligible');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateEligibilityProfile(profile);
    setErrors(validation.errors);
    if (!validation.valid) return;

    const evaluated = evaluateEligibility(profile);
    setResult(evaluated);
    if (evaluated.potentiallyEligible.length > 0) {
      setActiveResultTab('potentially_eligible');
    } else if (evaluated.verificationRequired.length > 0) {
      setActiveResultTab('verification_required');
    } else {
      setActiveResultTab('not_eligible');
    }
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    setErrors({});
    setResult(evaluateEligibility(DEFAULT_PROFILE));
    setActiveResultTab('potentially_eligible');
  };

  const totalCount =
    result.potentiallyEligible.length +
    result.verificationRequired.length +
    result.notEligible.length;

  const eligiblePct = totalCount ? Math.round((result.potentiallyEligible.length / totalCount) * 100) : 0;
  const verifyPct = totalCount ? Math.round((result.verificationRequired.length / totalCount) * 100) : 0;
  const ineligiblePct = Math.max(0, 100 - eligiblePct - verifyPct);

  const visibleItems: EligibilityEvaluationItem[] =
    activeResultTab === 'potentially_eligible'
      ? result.potentiallyEligible
      : activeResultTab === 'verification_required'
        ? result.verificationRequired
        : result.notEligible;

  return (
    <section id="eligibility-view" className="py-14 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
              {t.eligibility.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
              {t.eligibility.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadEligibilitySummaryPdf(result)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-forest-900 bg-white border border-stone-300 hover:border-forest-700 hover:bg-forest-50 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <Download className="w-4 h-4 text-forest-700" />
            <span>Download Assessment PDF</span>
          </button>
        </div>

        {/* Eligibility Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 5 Columns: 9-Field Input Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-base font-bold text-forest-950">Your Profile Details</h3>
              <span className="text-xs text-stone-600">9 Quick Questions</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Age */}
              <div>
                <label htmlFor="elig-age" className="block text-xs font-semibold text-stone-700 mb-1">
                  1. Age (Years)
                </label>
                <input
                  id="elig-age"
                  type="number"
                  min={1}
                  max={110}
                  value={Number.isNaN(profile.age) ? '' : profile.age}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, age: e.target.value === '' ? NaN : Number(e.target.value) }))
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg text-stone-950 focus:outline-none focus:border-forest-700 tabular-nums"
                />
                {errors.age && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.age}
                  </p>
                )}
              </div>

              {/* 2. Monthly Income */}
              <div>
                <label htmlFor="elig-income" className="block text-xs font-semibold text-stone-700 mb-1">
                  2. Monthly Income (₹)
                </label>
                <input
                  id="elig-income"
                  type="number"
                  min={0}
                  step={500}
                  value={Number.isNaN(profile.monthlyIncome) ? '' : profile.monthlyIncome}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      monthlyIncome: e.target.value === '' ? NaN : Number(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg text-stone-950 focus:outline-none focus:border-forest-700 tabular-nums"
                />
                {errors.monthlyIncome && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.monthlyIncome}
                  </p>
                )}
              </div>
            </div>

            {/* 3. Occupation */}
            <div>
              <label htmlFor="elig-occupation" className="block text-xs font-semibold text-stone-700 mb-1">
                3. Primary Occupation
              </label>
              <select
                id="elig-occupation"
                value={profile.occupation}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, occupation: e.target.value as OccupationType }))
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white text-stone-950 focus:outline-none focus:border-forest-700"
              >
                <option value="street_vendor">Street Vendor / Hawker</option>
                <option value="construction_worker">Construction / Building Worker</option>
                <option value="daily_wage_labourer">Daily-Wage Labourer / Domestic Worker</option>
                <option value="farmer">Farmer / Agricultural Worker</option>
                <option value="small_trader">Small Shopkeeper / Retail Trader</option>
                <option value="unorganized_worker">Other Unorganized-Sector Worker</option>
                <option value="self_employed">Self-Employed / Artisan</option>
                <option value="salaried_formal">Salaried Employee (Formal Sector)</option>
                <option value="homemaker_senior_unemployed">Senior Citizen / Homemaker / Not Working</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 4. State */}
              <div>
                <label htmlFor="elig-state" className="block text-xs font-semibold text-stone-700 mb-1">
                  4. State / Union Territory
                </label>
                <select
                  id="elig-state"
                  value={profile.state}
                  onChange={(e) => setProfile((p) => ({ ...p, state: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white text-stone-950 focus:outline-none focus:border-forest-700"
                >
                  {INDIAN_STATES_AND_UTS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.state}
                  </p>
                )}
              </div>

              {/* 5. Employment Category */}
              <div>
                <label htmlFor="elig-emp-cat" className="block text-xs font-semibold text-stone-700 mb-1">
                  5. Employment Category
                </label>
                <select
                  id="elig-emp-cat"
                  value={profile.employmentCategory}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      employmentCategory: e.target.value as EmploymentCategory,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white text-stone-950 focus:outline-none focus:border-forest-700"
                >
                  <option value="unorganized">Unorganized / Informal Sector</option>
                  <option value="agriculture">Agriculture & Allied</option>
                  <option value="self_employed_trade">Self-Employed / Small Trade</option>
                  <option value="organized_private">Organized / Formal Company</option>
                  <option value="not_currently_working">Retired / Not Currently Working</option>
                </select>
              </div>
            </div>

            {/* 6–9 Boolean Status Controls */}
            <div className="pt-2 space-y-3 border-t border-stone-100">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-stone-700">6. Existing EPFO Member?</span>
                <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, isEpfoMember: val }))}
                      aria-pressed={profile.isEpfoMember === val}
                      className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        profile.isEpfoMember === val
                          ? 'bg-forest-900 text-white'
                          : 'text-stone-700 hover:text-forest-900'
                      }`}
                    >
                      {val ? 'Yes' : 'No'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-stone-700">7. Existing ESIC Member?</span>
                <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, isEsicMember: val }))}
                      aria-pressed={profile.isEsicMember === val}
                      className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        profile.isEsicMember === val
                          ? 'bg-forest-900 text-white'
                          : 'text-stone-700 hover:text-forest-900'
                      }`}
                    >
                      {val ? 'Yes' : 'No'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-stone-700">8. Income-Tax Payer?</span>
                <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, isIncomeTaxPayer: val }))}
                      aria-pressed={profile.isIncomeTaxPayer === val}
                      className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        profile.isIncomeTaxPayer === val
                          ? 'bg-forest-900 text-white'
                          : 'text-stone-700 hover:text-forest-900'
                      }`}
                    >
                      {val ? 'Yes' : 'No'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-stone-700">9. Savings Bank / Post Office Account?</span>
                <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, hasBankAccount: val }))}
                      aria-pressed={profile.hasBankAccount === val}
                      className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        profile.hasBankAccount === val
                          ? 'bg-forest-900 text-white'
                          : 'text-stone-700 hover:text-forest-900'
                      }`}
                    >
                      {val ? 'Yes' : 'No'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.eligibility.submitBtn}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-forest-900 bg-stone-100 border border-stone-200 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.eligibility.resetBtn}</span>
              </button>
            </div>
          </form>

          {/* Right 7 Columns: Readiness Summary & Categorized Results */}
          <div className="lg:col-span-7 space-y-5">
            {/* Readiness Summary Bar Card */}
            <div className="rounded-2xl bg-forest-900 text-white p-5 sm:p-6 shadow-md border border-forest-800">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs text-forest-100 font-medium">
                    Evaluated against 12 Central Social Security Schemes
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    Profile Assessment for {profile.state} ({profile.age} yrs)
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs tabular-nums">
                  <span>
                    <strong className="text-emerald-400 text-base">{result.potentiallyEligible.length}</strong>{' '}
                    Eligible
                  </span>
                  <span>
                    <strong className="text-amber-300 text-base">{result.verificationRequired.length}</strong>{' '}
                    Verify
                  </span>
                  <span>
                    <strong className="text-forest-100 text-base">{result.notEligible.length}</strong>{' '}
                    Ineligible
                  </span>
                </div>
              </div>

              {/* Proportional status bar */}
              <div className="h-3.5 w-full rounded-lg overflow-hidden bg-forest-950 flex shadow-inner">
                {eligiblePct > 0 && (
                  <div
                    style={{ width: `${eligiblePct}%` }}
                    className="bg-emerald-500 transition-all duration-300"
                    title={`Potentially Eligible: ${result.potentiallyEligible.length}`}
                  />
                )}
                {verifyPct > 0 && (
                  <div
                    style={{ width: `${verifyPct}%` }}
                    className="bg-amber-400 transition-all duration-300"
                    title={`Verification Required: ${result.verificationRequired.length}`}
                  />
                )}
                {ineligiblePct > 0 && (
                  <div
                    style={{ width: `${ineligiblePct}%` }}
                    className="bg-stone-600 transition-all duration-300"
                    title={`Not Eligible: ${result.notEligible.length}`}
                  />
                )}
              </div>

              {/* Category Tabs */}
              <div className="mt-5 flex flex-wrap xl:flex-nowrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveResultTab('potentially_eligible')}
                  className={`flex-auto flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeResultTab === 'potentially_eligible'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-forest-800/80 text-forest-100 hover:bg-forest-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.eligibility.categories.potentiallyEligible}</span>
                  </span>
                  <span className="tabular-nums ml-2">{result.potentiallyEligible.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveResultTab('verification_required')}
                  className={`flex-auto flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeResultTab === 'verification_required'
                      ? 'bg-amber-600 text-white'
                      : 'bg-forest-800/80 text-forest-100 hover:bg-forest-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    <span>{t.eligibility.categories.verificationRequired}</span>
                  </span>
                  <span className="tabular-nums ml-2">{result.verificationRequired.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveResultTab('not_eligible')}
                  className={`flex-auto flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeResultTab === 'not_eligible'
                      ? 'bg-forest-700 text-white ring-1 ring-forest-300/40'
                      : 'bg-forest-800/80 text-forest-100 hover:bg-forest-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{t.eligibility.categories.notEligible}</span>
                  </span>
                  <span className="tabular-nums ml-2">{result.notEligible.length}</span>
                </button>
              </div>
            </div>

            {/* Authority Disclaimer */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t.eligibility.disclaimer}</p>
            </div>

            {/* Result Cards List */}
            {visibleItems.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center text-stone-600 text-sm">
                No schemes fall under this category for your current inputs. Try switching tabs above.
              </div>
            ) : (
              <div className="space-y-4">
                {visibleItems.map((item) => {
                  const s = item.scheme;
                  return (
                    <article
                      key={s.id}
                      className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs hover:border-forest-300 transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-stone-600">
                            <span>{s.subCategory}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{s.ministryOrRegulator}</span>
                          </p>
                          <h4 className="text-lg font-bold text-forest-950 mt-0.5">{s.name}</h4>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                            item.status === 'potentially_eligible'
                              ? 'text-emerald-700'
                              : item.status === 'verification_required'
                                ? 'text-amber-700'
                                : 'text-stone-600'
                          }`}
                        >
                          {item.status === 'potentially_eligible' && <CheckCircle2 className="w-4 h-4" />}
                          {item.status === 'verification_required' && <AlertCircle className="w-4 h-4" />}
                          {item.status === 'not_eligible' && <XCircle className="w-4 h-4" />}
                          <span>
                            {item.status === 'potentially_eligible'
                              ? 'Potentially Eligible'
                              : item.status === 'verification_required'
                                ? 'Verification Required'
                                : 'Not Eligible'}
                          </span>
                        </span>
                      </div>

                      <p className="text-sm text-stone-700 mt-2.5 leading-relaxed">
                        {item.explanation}
                      </p>

                      {item.verificationNotes && (
                        <p className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200 rounded-lg px-3 py-2 mt-2">
                          Next Check: {item.verificationNotes}
                        </p>
                      )}

                      <div className="mt-4 pt-4 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="font-semibold text-stone-600 block">Contribution / Premium</span>
                          <span className="text-forest-950 font-medium">{s.contributionOrPremium}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-stone-600 block">Coverage / Pension Benefit</span>
                          <span className="text-forest-950 font-medium">{s.coverageOrPension}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-stone-600 block">Required Documents</span>
                          <span className="text-stone-700">{s.documentsRequired.slice(0, 3).join(', ')}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-stone-600 block">How to Apply</span>
                          <span className="text-stone-700">{s.applicationProcess[0]}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => onSelectScheme(s)}
                          className="text-xs font-semibold text-forest-900 hover:text-forest-700 underline underline-offset-4 cursor-pointer"
                        >
                          View Full Scheme Details &amp; Print/PDF
                        </button>

                        <a
                          href={s.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-950"
                        >
                          <span>{s.officialPortalLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
