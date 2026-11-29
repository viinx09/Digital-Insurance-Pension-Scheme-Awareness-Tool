import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileSearch,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  ApplicationStageState,
  ApplicationStatusRecord,
  lookupApplicationStatus,
  SAMPLE_REFERENCE_OPTIONS,
} from '../utils/applicationStatusTracker';

function StageMarker({ index, state }: { index: number; state: ApplicationStageState }) {
  if (state === 'completed') {
    return (
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full bg-forest-900 text-white flex items-center justify-center shrink-0"
      >
        <CheckCircle2 className="w-4 h-4" />
      </span>
    );
  }
  if (state === 'active') {
    return (
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full bg-ochre-700 text-white flex items-center justify-center shrink-0"
      >
        <Clock className="w-4 h-4" />
      </span>
    );
  }
  if (state === 'action-needed') {
    return (
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full bg-amber-700 text-white flex items-center justify-center shrink-0"
      >
        <AlertCircle className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="w-7 h-7 rounded-full bg-stone-200 text-stone-700 font-mono text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums"
    >
      0{index + 1}
    </span>
  );
}

function getStageStateLabel(state: ApplicationStageState): string {
  switch (state) {
    case 'completed':
      return 'Completed';
    case 'active':
      return 'In Progress';
    case 'action-needed':
      return 'Action Required';
    case 'pending':
      return 'Pending';
  }
}

export function ApplicationStatusTracker() {
  const [referenceInput, setReferenceInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [record, setRecord] = useState<ApplicationStatusRecord | null>(null);

  const runLookup = (value: string) => {
    const result = lookupApplicationStatus(value);
    if (result.ok === false) {
      setErrorMessage(result.error);
      setRecord(null);
      return;
    }
    setErrorMessage(null);
    setRecord(result.record);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runLookup(referenceInput);
  };

  const handleSelectSample = (sampleRef: string) => {
    setReferenceInput(sampleRef);
    runLookup(sampleRef);
  };

  const handleReset = () => {
    setReferenceInput('');
    setErrorMessage(null);
    setRecord(null);
  };

  return (
    <div id="status-tracker-tab" className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-ochre-700">
          Mock Application Status Tracker · Awareness Demonstration
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance mt-1">
          Track Application Progress by Reference Number
        </h2>
        <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
          Enter an acknowledgment or sample reference number to preview typical central scheme
          enrollment stages. This is a simulated preview — never enter real Aadhaar or bank account
          numbers.
        </p>
      </div>

      {/* Main Broadsheet Tracker Frame */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1 min-w-0">
              <label
                htmlFor="application-ref-input"
                className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Application / Acknowledgment Reference Number
              </label>
              <input
                id="application-ref-input"
                type="text"
                value={referenceInput}
                onChange={(e) => {
                  setReferenceInput(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="e.g. APY-2026-481920 or PMSYM-2026-739104"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={errorMessage ? 'true' : 'false'}
                aria-describedby={errorMessage ? 'application-ref-error' : 'application-ref-hint'}
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-stone-50 border border-stone-300 rounded-md text-forest-950 placeholder:normal-case placeholder:font-sans placeholder:text-stone-500 focus:outline-none focus:border-forest-800 transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800"
              >
                <FileSearch className="w-4 h-4" />
                <span>Check Status</span>
              </button>

              {(referenceInput || record || errorMessage) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-stone-700 bg-stone-100 border border-stone-300 hover:border-forest-800 hover:text-forest-950 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <p id="application-ref-hint" className="text-xs text-stone-600">
            Accepted format: 5–24 alphanumeric characters or hyphens (such as{' '}
            <span className="font-mono text-forest-950">APY-2026-481920</span> or any custom test
            reference).
          </p>

          {/* Sample Reference Presets */}
          <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-stone-600 mr-1">Try sample ID:</span>
            {SAMPLE_REFERENCE_OPTIONS.map((sample) => {
              const isSelected = record?.referenceNumber === sample.referenceNumber;
              return (
                <button
                  key={sample.referenceNumber}
                  type="button"
                  onClick={() => handleSelectSample(sample.referenceNumber)}
                  aria-pressed={isSelected}
                  className={`px-2.5 py-1.5 text-xs font-mono rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-forest-900 text-white border-forest-900'
                      : 'bg-stone-50 text-forest-900 border-stone-300 hover:border-forest-800 hover:bg-forest-50'
                  }`}
                >
                  {sample.referenceNumber}
                </button>
              );
            })}
          </div>
        </form>

        {/* Inline Validation Error */}
        {errorMessage && (
          <div
            id="application-ref-error"
            role="alert"
            className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm"
          >
            <AlertCircle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Empty Initial Guidance State */}
        {!record && !errorMessage && (
          <div className="pt-4 border-t border-stone-200 flex items-start gap-3 text-xs sm:text-sm text-stone-600">
            <Info className="w-4 h-4 text-forest-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Select one of the sample reference numbers above or type your own reference code to
              inspect each stage from submission and e-KYC verification through final policy or
              PRAN activation.
            </p>
          </div>
        )}

        {/* Mock Status Result View */}
        {record && (
          <div
            data-testid="status-tracker-result"
            className="pt-6 border-t border-stone-200 space-y-6"
          >
            {/* Header Summary */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-5 border-b border-stone-200">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
                  <span className="font-mono font-semibold text-forest-950 tabular-nums">
                    {record.referenceNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{record.isExactSample ? 'Sample Record' : 'Simulated Reference Check'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{record.channel}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-forest-950">
                  {record.schemeName}
                </h3>

                <p className="text-xs sm:text-sm text-stone-700">{record.applicantSummary}</p>
              </div>

              <div className="lg:text-right space-y-1 shrink-0">
                <div
                  className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                    record.statusTone === 'approved'
                      ? 'text-emerald-800'
                      : record.statusTone === 'action-required'
                        ? 'text-amber-800'
                        : 'text-ochre-800'
                  }`}
                >
                  {record.statusTone === 'approved' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : record.statusTone === 'action-required' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" />
                  )}
                  <span>{record.currentStatusLabel}</span>
                </div>
                <p className="text-xs text-stone-600 tabular-nums">
                  Submitted {record.submittedOn} · Updated {record.lastUpdated}
                </p>
              </div>
            </div>

            {/* 4-Stage Progress Timeline */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-600 mb-4">
                Application Progress Stages
              </p>
              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {record.stages.map((stage, idx) => (
                  <li
                    key={stage.id}
                    className={`p-4 rounded-lg border flex flex-col justify-between gap-3 ${
                      stage.state === 'completed'
                        ? 'bg-forest-50/60 border-forest-200'
                        : stage.state === 'active'
                          ? 'bg-ochre-50/70 border-ochre-200'
                          : stage.state === 'action-needed'
                            ? 'bg-amber-50/70 border-amber-300'
                            : 'bg-stone-50 border-stone-200'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <StageMarker index={idx} state={stage.state} />
                        <span className="font-mono text-[11px] font-semibold text-stone-600 tabular-nums">
                          {stage.dateLabel}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-forest-950">{stage.title}</div>
                        <p className="text-xs text-stone-700 mt-1 leading-relaxed">{stage.note}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-stone-200/70 text-[11px] font-semibold text-forest-900">
                      {getStageStateLabel(stage.state)}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Next Step & Mock Notice */}
            <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-xs">
              <div className="space-y-1 max-w-2xl">
                <p className="font-semibold text-forest-950">Recommended Next Step</p>
                <p className="text-stone-700 leading-relaxed">{record.nextAction}</p>
              </div>
              <div className="flex items-start gap-2 text-stone-600 sm:max-w-xs shrink-0">
                <ShieldAlert className="w-4 h-4 text-ochre-700 shrink-0 mt-0.5" />
                <span>
                  Mock demonstration only. Verify real applications solely on official `.gov.in`
                  portals or at your bank/CSC.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
