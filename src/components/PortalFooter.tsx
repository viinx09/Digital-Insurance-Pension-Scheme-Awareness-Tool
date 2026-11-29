import { ExternalLink } from 'lucide-react';
import { LAST_VERIFIED_DATE } from '../data/schemes';
import { TranslationBundle } from '../data/translations';

interface PortalFooterProps {
  t: TranslationBundle;
}

const OFFICIAL_SOURCES = [
  { label: 'National Portal of India', url: 'https://www.india.gov.in/' },
  { label: 'e-Shram Portal', url: 'https://www.eshram.gov.in/' },
  { label: 'Jan Suraksha', url: 'https://jansuraksha.gov.in/' },
  { label: 'PFRDA', url: 'https://www.pfrda.org.in/' },
  { label: 'Ministry of Labour', url: 'https://labour.gov.in/' },
  { label: 'National Health Authority', url: 'https://nha.gov.in/' },
  { label: 'IRDAI', url: 'https://irdai.gov.in/' },
  { label: 'Prime Minister of India', url: 'https://www.pmindia.gov.in/' },
  { label: 'President of India', url: 'https://presidentofindia.nic.in/' },
];

export function PortalFooter({ t }: PortalFooterProps) {
  return (
    <footer className="bg-forest-950 text-stone-200 py-10 border-t border-forest-900 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-forest-800 pb-6">
          <div>
            <p className="font-display text-lg font-bold text-white">{t.brandName}</p>
            <p className="text-xs text-forest-200 mt-1">
              Community Service Project · Digital Insurance &amp; Pension Scheme Awareness Tool
            </p>
          </div>
          <p className="text-xs text-forest-200">
            Information last verified:{' '}
            <span className="font-mono font-semibold text-white tabular-nums">
              {LAST_VERIFIED_DATE}
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-forest-300 mb-3">
            Verified Official Government &amp; Regulatory Sources
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-200 hover:text-white inline-flex items-center gap-1"
              >
                <span>{src.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        <p className="text-xs text-stone-300 leading-relaxed pt-2 border-t border-forest-800">
          Public Awareness Disclaimer: This portal provides simplified educational guidance based on
          published Indian government and IRDAI scheme rules. It does not guarantee scheme
          eligibility, policy pricing, or enrollment approval; final verification is strictly
          conducted by the authorized government authority, bank, CSC, or insurer.
        </p>
      </div>
    </footer>
  );
}
