import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileSearch,
  HeartHandshake,
  Landmark,
  PhoneCall,
  ShieldCheck,
  Umbrella,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { TranslationBundle } from '../data/translations';
import { PillarId } from '../types/schemes';
import { PageId } from '../utils/pageNavigation';

interface HeroSectionProps {
  t: TranslationBundle;
  activePillar: PillarId;
  onSelectPillar: (p: PillarId) => void;
  onJumpToEligibility: () => void;
  onJumpToInsurance: () => void;
  onJumpToPension: () => void;
  onJumpToStatusTracker: () => void;
  onNavigatePage: (page: PageId) => void;
}

const PILLAR_SPOTLIGHT_META: Record<
  PillarId,
  { schemes: string; highlight: string; portalNote: string }
> = {
  life: {
    schemes: 'PMJJBY · EDLI · LIC & IRDAI Term Plans',
    highlight: '₹2,00,000 term life cover at ₹436/year via any savings bank account.',
    portalNote: 'Age 18–50 entry · Claim paid directly to family nominee',
  },
  health: {
    schemes: 'Ayushman Bharat PM-JAY · ESIC · Arogya Sanjeevani',
    highlight: '₹5,00,000/year cashless hospitalization including universal 70+ senior coverage.',
    portalNote: '29,000+ empanelled hospitals across India',
  },
  accident: {
    schemes: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
    highlight: '₹2,00,000 accidental death & permanent total disability protection at ₹20/year.',
    portalNote: 'Age 18–70 · Auto-debit from bank or post office',
  },
  pension: {
    schemes: 'APY · PM-SYM · PM-KMY · IGNOAPS',
    highlight: 'Guaranteed monthly pension from ₹1,000 to ₹5,000 after age 60.',
    portalNote: '50% central government matching under PM-SYM & PM-KMY',
  },
  retirement: {
    schemes: 'National Pension System (NPS) · NPS-Traders',
    highlight: 'Portable PRAN retirement corpus with lump-sum withdrawal and annuity pension.',
    portalNote: 'Regulated by PFRDA · Open to citizens aged 18–70',
  },
  family: {
    schemes: 'Spouse Pension & Dependent Security Rules',
    highlight: '50% spouse pension continuity under APY/PM-SYM and nominee claim protection.',
    portalNote: 'Verify nominee spelling across bank & e-Shram records',
  },
};

export function HeroSection({
  t,
  activePillar,
  onSelectPillar,
  onJumpToEligibility,
  onJumpToInsurance,
  onJumpToPension,
  onJumpToStatusTracker,
  onNavigatePage,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const pillarCards: {
    id: PillarId;
    title: string;
    subtitle: string;
    icon: typeof ShieldCheck;
  }[] = [
    { id: 'life', ...t.hero.pillars.life, icon: HeartHandshake },
    { id: 'health', ...t.hero.pillars.health, icon: Activity },
    { id: 'accident', ...t.hero.pillars.accident, icon: Umbrella },
    { id: 'pension', ...t.hero.pillars.pension, icon: Landmark },
    { id: 'retirement', ...t.hero.pillars.retirement, icon: Clock },
    { id: 'family', ...t.hero.pillars.family, icon: Users },
  ];

  const portalPages: {
    id: string;
    num: string;
    title: string;
    summary: string;
    icon: typeof ClipboardCheck;
    onClick: () => void;
  }[] = [
    {
      id: 'eligibility',
      num: '01',
      title: t.nav.eligibility,
      summary: '9-question eligibility check across 12 central schemes',
      icon: ClipboardCheck,
      onClick: () => onNavigatePage('eligibility'),
    },
    {
      id: 'compare',
      num: '02',
      title: t.nav.compare,
      summary: 'Compare premiums, pension rules, and exclusions side by side',
      icon: ArrowLeftRight,
      onClick: () => onNavigatePage('compare'),
    },
    {
      id: 'process',
      num: '03',
      title: t.nav.process,
      summary: '6-step enrollment guide and required documents checklist',
      icon: FileCheck2,
      onClick: () => onNavigatePage('process'),
    },
    {
      id: 'status-tracker',
      num: '04',
      title: 'Track Status',
      summary: 'Mock-check application stages using a reference number',
      icon: FileSearch,
      onClick: onJumpToStatusTracker,
    },
    {
      id: 'advisor',
      num: '05',
      title: t.nav.advisor,
      summary: 'Multi-turn chatbot, live voice call & policy verification',
      icon: Bot,
      onClick: () => onNavigatePage('advisor'),
    },
    {
      id: 'initiatives',
      num: '06',
      title: t.nav.initiatives,
      summary: 'National missions, citizen FAQs & toll-free helplines',
      icon: PhoneCall,
      onClick: () => onNavigatePage('initiatives'),
    },
  ];

  const activeCard = pillarCards.find((p) => p.id === activePillar) ?? pillarCards[3];
  const activeMeta = PILLAR_SPOTLIGHT_META[activePillar];

  return (
    <section
      id="home-page"
      className="bg-stone-50 border-b border-stone-200"
    >
      {/* Editorial Broadsheet Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Statement Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-stone-200 rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="space-y-5">
              <div className="pb-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wider uppercase text-ochre-700">
                  {t.hero.kicker}
                </p>
                <span className="font-mono text-xs font-medium text-stone-600 tabular-nums">
                  12 SCHEMES · 15 INSURERS
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-forest-950 leading-[1.12] tracking-tight text-balance">
                {t.hero.title}
              </h1>

              <p className="font-display text-lg sm:text-xl font-semibold text-forest-800 italic">
                {t.hero.tagline}
              </p>

              <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
                {t.hero.description}
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-7 mt-7 border-t border-stone-200 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3">
              <button
                type="button"
                onClick={onJumpToEligibility}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800"
              >
                <span>{t.hero.btnEligibility}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onJumpToInsurance}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-forest-950 bg-stone-50 border border-stone-300 hover:border-forest-800 hover:bg-forest-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.btnInsurance}
              </button>

              <button
                type="button"
                onClick={onJumpToPension}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-forest-900 bg-forest-50 border border-forest-200 hover:bg-forest-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.btnPension}
              </button>
            </div>
          </div>

          {/* Right Archival Dossier Panel (5 cols) */}
          <div className="lg:col-span-5 bg-forest-950 text-stone-50 border border-forest-900 rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="relative h-56 sm:h-60 bg-forest-900 overflow-hidden">
              <img
                src="/src/assets/images/community_worker_family_1795618194492.jpg"
                alt="Indian working family planning household insurance and pension protection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-forest-200">
                    Protection Dossier
                  </p>
                  <p className="font-display text-lg font-bold leading-snug mt-0.5">
                    {activeCard.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Guide</span>
                </span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-forest-300">{activeMeta.schemes}</p>
                <p className="text-sm sm:text-base text-stone-100 leading-relaxed">
                  {activeMeta.highlight}
                </p>
              </div>

              <div className="pt-4 border-t border-forest-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-forest-200">{activeMeta.portalNote}</span>
                <button
                  type="button"
                  onClick={
                    activePillar === 'pension' || activePillar === 'retirement'
                      ? onJumpToPension
                      : onJumpToInsurance
                  }
                  className="font-semibold text-ochre-100 hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Explore schemes →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Protection Pillars Architectural Hairline Grid */}
        <div className="mt-10">
          <div className="flex items-center justify-between gap-4 mb-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              {t.hero.pillarsHeading}
            </p>
            <span className="text-xs text-stone-500 hidden sm:inline">
              Select a pillar to inspect protection details
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-stone-200 border border-stone-200 rounded-xl overflow-hidden">
            {pillarCards.map((card, idx) => {
              const Icon = card.icon;
              const isActive = activePillar === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectPillar(card.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, delay: idx * 0.03 }}
                  className={`text-left p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-forest-800 ${
                    isActive
                      ? 'bg-forest-900 text-white'
                      : 'bg-white text-stone-950 hover:bg-forest-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-ochre-100' : 'text-forest-800'}`}
                    />
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-forest-200' : 'text-stone-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="font-display text-sm font-bold leading-snug">{card.title}</div>
                  <div
                    className={`text-xs mt-1 leading-snug ${
                      isActive ? 'text-forest-100' : 'text-stone-600'
                    }`}
                  >
                    {card.subtitle}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Portal Pages Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-600 mb-4">
            Portal Sections &amp; Interactive Tools
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {portalPages.map((pg) => {
              const Icon = pg.icon;
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={pg.onClick}
                  className="text-left p-4 rounded-xl bg-white border border-stone-200 hover:border-forest-800 hover:bg-forest-50/40 transition-colors cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-xs font-semibold text-ochre-700 tabular-nums">
                        {pg.num}.
                      </span>
                      <Icon className="w-4 h-4 text-forest-800 shrink-0" />
                    </div>
                    <div className="font-display text-base font-bold text-forest-950">
                      {pg.title}
                    </div>
                    <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{pg.summary}</p>
                  </div>
                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-forest-800 group-hover:text-forest-950">
                    <span>Open section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
