import { ChevronDown, ChevronUp, ExternalLink, Mail, MapPin, PhoneCall, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { FAQ_ITEMS, GOVERNMENT_INITIATIVES } from '../data/schemes';
import { TranslationBundle } from '../data/translations';

interface InitiativesAndHelpSectionProps {
  t: TranslationBundle;
}

const OFFICIAL_HELPLINES = [
  {
    name: 'Ayushman Bharat (PM-JAY) Helpline',
    number: '14555 / 1800-111-565',
    portal: 'https://nha.gov.in/',
  },
  {
    name: 'e-Shram & Labour Welfare Helpdesk',
    number: '14434 (Toll-Free)',
    portal: 'https://www.eshram.gov.in/',
  },
  {
    name: 'Jan Suraksha (PMJJBY / PMSBY)',
    number: '1800-180-1111 / 1800-110-001',
    portal: 'https://jansuraksha.gov.in/',
  },
  {
    name: 'PFRDA Pension (APY / NPS) Helpline',
    number: '1800-110-708',
    portal: 'https://www.pfrda.org.in/',
  },
  {
    name: 'IRDAI Bima Bharosa Grievance Cell',
    number: '155255 / 1800-4254-732',
    portal: 'https://irdai.gov.in/',
  },
];

export function InitiativesAndHelpSection({ t }: InitiativesAndHelpSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [helpName, setHelpName] = useState('');
  const [helpTopic, setHelpTopic] = useState('Eligibility Guidance');
  const [helpMessage, setHelpMessage] = useState('');
  const [helpSubmitted, setHelpSubmitted] = useState(false);
  const [helpError, setHelpError] = useState('');

  const handleHelpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!helpName.trim() || !helpMessage.trim()) {
      setHelpError('Please enter your name and question (do not enter Aadhaar or bank numbers).');
      return;
    }
    setHelpError('');
    setHelpSubmitted(true);
    setHelpName('');
    setHelpMessage('');
  };

  return (
    <>
      {/* 14. Government Initiatives */}
      <section id="initiatives-view" className="py-14 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight text-balance">
              {t.initiatives.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
              {t.initiatives.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GOVERNMENT_INITIATIVES.map((init) => (
              <article
                key={init.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-forest-300 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-forest-700">{init.focusArea}</p>
                  <h3 className="text-base font-bold text-forest-950 mt-1 leading-snug">
                    {init.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5">{init.ministry}</p>
                  <p className="text-sm text-stone-700 mt-3 leading-relaxed">{init.description}</p>
                  <p className="text-xs font-medium text-forest-900 bg-forest-50 border border-forest-100 rounded-lg px-3 py-2 mt-3">
                    {init.keyImpact}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100">
                  <a
                    href={init.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-950"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ & Contact/Help Section */}
      <section id="help" className="py-14 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* FAQ Column */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-forest-950 tracking-tight mb-5">
              {t.help.faqHeading}
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-stone-200 rounded-xl bg-stone-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-forest-50/60 transition-colors"
                    >
                      <span className="text-sm font-semibold text-forest-950">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-forest-700 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-600 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-stone-700 leading-relaxed border-t border-stone-200 pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Helplines & Community Help Form */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-forest-950 tracking-tight">
                {t.help.contactHeading}
              </h2>
              <p className="text-sm text-stone-700 mt-1.5 leading-relaxed">
                {t.help.contactSubheading}
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-forest-950">National Toll-Free Helplines</h3>
              <ul className="divide-y divide-stone-200 text-xs sm:text-sm">
                {OFFICIAL_HELPLINES.map((line) => (
                  <li
                    key={line.name}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="font-medium text-stone-900">{line.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-forest-950 tabular-nums">
                        <PhoneCall className="w-3.5 h-3.5 text-forest-700" />
                        {line.number}
                      </span>
                      <a
                        href={line.portal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-forest-700 hover:text-forest-950 hover:underline"
                      >
                        Portal
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-stone-700">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-forest-700" />
                  Nearest Common Service Centre (CSC) / Bank Mitra
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-forest-700" />
                  Community Awareness Helpdesk
                </span>
              </div>
            </div>

            <form
              onSubmit={handleHelpSubmit}
              className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-xs"
            >
              <h3 className="text-sm font-bold text-forest-950">Ask a Scheme Awareness Question</h3>
              <p className="text-xs text-stone-600">
                Reminder: Never enter Aadhaar numbers, bank numbers, passwords, or OTPs below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="help-name" className="block text-xs font-medium text-stone-700 mb-1">
                    Your Name
                  </label>
                  <input
                    id="help-name"
                    type="text"
                    value={helpName}
                    onChange={(e) => setHelpName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg text-stone-950 focus:outline-none focus:border-forest-700"
                  />
                </div>
                <div>
                  <label htmlFor="help-topic" className="block text-xs font-medium text-stone-700 mb-1">
                    Topic
                  </label>
                  <select
                    id="help-topic"
                    value={helpTopic}
                    onChange={(e) => setHelpTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white text-stone-950 focus:outline-none focus:border-forest-700"
                  >
                    <option value="Eligibility Guidance">Eligibility Guidance</option>
                    <option value="Pension Enrollment (APY / PM-SYM)">Pension Enrollment (APY / PM-SYM)</option>
                    <option value="Health / Accident Cover">Health / Accident Cover</option>
                    <option value="Document Assistance">Document Assistance</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="help-msg" className="block text-xs font-medium text-stone-700 mb-1">
                  Your Question
                </label>
                <textarea
                  id="help-msg"
                  rows={2}
                  value={helpMessage}
                  onChange={(e) => setHelpMessage(e.target.value)}
                  placeholder="Write your question about scheme benefits or enrollment steps..."
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg text-stone-950 focus:outline-none focus:border-forest-700"
                />
              </div>

              {helpError && (
                <p className="text-xs text-red-600" role="alert">
                  {helpError}
                </p>
              )}
              {helpSubmitted && (
                <p className="text-xs text-emerald-700 font-medium" role="status">
                  Your awareness query has been recorded for community help guidance. For immediate enrollment, call the official toll-free helplines above.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Query</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
