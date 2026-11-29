import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { InsurerCompany, Scheme } from '../types/schemes';
import { downloadSchemePdf } from '../utils/pdfExport';

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  insurer: InsurerCompany | null;
  onClose: () => void;
}

export function SchemeDetailModal({ scheme, insurer, onClose }: SchemeDetailModalProps) {
  useEffect(() => {
    if (!scheme && !insurer) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scheme, insurer, onClose]);

  if (!scheme && !insurer) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-stone-200 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-forest-900 border-b border-forest-800 text-white px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-forest-100">
              {scheme
                ? `${scheme.subCategory} · ${scheme.ministryOrRegulator}`
                : `${insurer?.insuranceCategory} · ${insurer?.regulator}`}
            </p>
            <h3 id="modal-title" className="text-xl font-bold mt-0.5">
              {scheme ? scheme.name : insurer?.name}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close details modal"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {scheme && (
            <>
              <p className="text-sm text-stone-700 leading-relaxed">{scheme.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm">
                <div>
                  <span className="text-xs font-semibold text-stone-600 block">Age Requirement</span>
                  <span className="font-semibold text-forest-950">{scheme.ageDisplay}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-stone-600 block">Contribution / Premium</span>
                  <span className="font-semibold text-forest-950">{scheme.contributionOrPremium}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-stone-600 block">Pension / Insurance Coverage</span>
                  <span className="font-semibold text-forest-700">{scheme.coverageOrPension}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-2">Eligibility Criteria</h4>
                <p className="text-sm text-stone-700 leading-relaxed">{scheme.eligibilitySummary}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-2">Key Benefits</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                  {scheme.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-2">Exclusions &amp; Conditions</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                  {scheme.exclusions.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-2">Required Documents</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-stone-700">
                  {scheme.documentsRequired.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-2">Step-by-Step Application Process</h4>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm text-stone-700">
                  {scheme.applicationProcess.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 no-print">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest-900 bg-stone-100 border border-stone-200 hover:bg-stone-200 rounded-lg cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSchemePdf(scheme)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-700 hover:bg-forest-800 rounded-lg"
                >
                  <span>Visit {scheme.officialPortalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          )}

          {insurer && (
            <>
              <p className="text-sm text-stone-700 leading-relaxed">{insurer.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm">
                <div>
                  <span className="text-xs font-semibold text-stone-600 block">Headquarters</span>
                  <span className="font-semibold text-forest-950">{insurer.headquarters}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-stone-600 block">Last Verified</span>
                  <span className="font-semibold text-forest-950">{insurer.lastUpdated}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-3">Verified Insurance Products</h4>
                <div className="space-y-3">
                  {insurer.products.map((prod) => (
                    <div
                      key={prod.name}
                      className="border border-stone-200 rounded-xl p-3.5 bg-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-forest-950">{prod.name}</span>
                        <span className="text-xs text-forest-700 font-medium">{prod.type}</span>
                      </div>
                      <p className="text-xs text-stone-700 mt-1">{prod.coverageNotes}</p>
                      <p className="text-xs text-stone-600 mt-1">Premium note: {prod.premiumNotes}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-1.5">Eligibility</h4>
                <p className="text-sm text-stone-700">{insurer.eligibilitySummary}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-1.5">Key Benefits</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-stone-700">
                  {insurer.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-forest-950 mb-1.5">Standard Exclusions</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-stone-700">
                  {insurer.exclusions.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest-900 bg-stone-100 border border-stone-200 hover:bg-stone-200 rounded-lg cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Details</span>
                </button>
                <a
                  href={insurer.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-700 hover:bg-forest-800 rounded-lg"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
