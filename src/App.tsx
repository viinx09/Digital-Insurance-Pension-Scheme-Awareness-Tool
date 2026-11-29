import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AiAdvisorSection } from './components/AiAdvisorSection';
import {
  BenefitsProcessDocsSection,
  ProcessSubTab,
} from './components/BenefitsProcessDocsSection';
import { BreadcrumbBar } from './components/BreadcrumbBar';
import { ComparisonSection } from './components/ComparisonSection';
import { EligibilityCheckerSection } from './components/EligibilityCheckerSection';
import { HeroSection } from './components/HeroSection';
import { InitiativesAndHelpSection } from './components/InitiativesAndHelpSection';
import { Navbar } from './components/Navbar';
import { PortalFooter } from './components/PortalFooter';
import { PortalUtilityBar } from './components/PortalUtilityBar';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import {
  ExplorerTab,
  SchemesExplorerSection,
  SectorFilter,
} from './components/SchemesExplorerSection';
import { TRANSLATIONS } from './data/translations';
import { InsurerCompany, LanguageCode, PillarId, Scheme } from './types/schemes';
import {
  BreadcrumbItem,
  buildBreadcrumbTrail,
  KeywordSuggestion,
  PageId,
  parsePageFromHash,
  resolveKeywordNavigation,
  resolveProcessTab,
} from './utils/pageNavigation';

interface NavigateOptions {
  tab?: ExplorerTab;
  sector?: SectorFilter;
  filterQuery?: string;
  processTab?: ProcessSubTab;
  skipHistory?: boolean;
  skipPreviousPush?: boolean;
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home',
  );
  const [previousStack, setPreviousStack] = useState<PageId[]>([]);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [searchInput, setSearchInput] = useState('');
  const [schemeFilterQuery, setSchemeFilterQuery] = useState('');
  const [activePillar, setActivePillar] = useState<PillarId>('pension');
  const [explorerTab, setExplorerTab] = useState<ExplorerTab>('all');
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>('all');
  const [processTab, setProcessTab] = useState<ProcessSubTab>('steps');
  const [compareIds, setCompareIds] = useState<string[]>(['apy', 'pmsym']);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [selectedInsurer, setSelectedInsurer] = useState<InsurerCompany | null>(null);

  const t = TRANSLATIONS[language];

  const pageLabels: Record<PageId, string> = {
    home: 'Home',
    eligibility: t.nav.eligibility,
    schemes: t.nav.schemes,
    compare: t.nav.compare,
    process: t.nav.process,
    advisor: t.nav.advisor,
    initiatives: t.nav.initiatives,
  };

  const navigateTo = useCallback(
    (page: PageId, opts: NavigateOptions = {}) => {
      if (opts.tab !== undefined) setExplorerTab(opts.tab);
      if (opts.sector !== undefined) setSectorFilter(opts.sector);
      if (opts.processTab !== undefined) setProcessTab(opts.processTab);

      if (opts.filterQuery !== undefined) {
        setSchemeFilterQuery(opts.filterQuery);
        setSearchInput(opts.filterQuery);
      } else if (page !== 'schemes') {
        setSearchInput('');
        setSchemeFilterQuery('');
      }

      if (!opts.skipPreviousPush) {
        setPreviousStack((prev) => {
          if (currentPage === page) return prev;
          return [...prev.slice(-7), currentPage];
        });
      }

      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'instant' });

      if (!opts.skipHistory) {
        const targetHash = page === 'home' ? '#home' : `#${page}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState({ page }, '', targetHash);
        }
      }
    },
    [currentPage],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parsePageFromHash(window.location.hash);
      setCurrentPage(parsed);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const handleSearchInputChange = (q: string) => {
    setSearchInput(q);
    if (currentPage === 'schemes') {
      setSchemeFilterQuery(q);
      if (q.trim().length > 0 && explorerTab !== 'all') {
        setExplorerTab('all');
      }
    }
  };

  const handleSubmitKeyword = (query: string) => {
    const resolution = resolveKeywordNavigation(query);
    if (resolution.targetPage === 'process') {
      navigateTo('process', {
        processTab: resolveProcessTab(query),
        filterQuery: '',
      });
      return;
    }
    if (resolution.targetPage === 'schemes') {
      navigateTo('schemes', {
        tab: resolution.explorerTab ?? 'all',
        sector: 'all',
        filterQuery: resolution.filterQuery,
      });
      return;
    }
    navigateTo(resolution.targetPage, { filterQuery: '' });
  };

  const handleSelectSuggestion = (item: KeywordSuggestion) => {
    if (item.targetPage === 'process') {
      navigateTo('process', {
        processTab: resolveProcessTab(item.label),
        filterQuery: '',
      });
      return;
    }
    if (item.targetPage === 'schemes') {
      navigateTo('schemes', {
        tab: item.explorerTab ?? 'all',
        sector: 'all',
        filterQuery: item.searchQuery ?? '',
      });
      return;
    }
    navigateTo(item.targetPage, { filterQuery: '' });
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSchemeFilterQuery('');
  };

  const handleToggleCompare = (schemeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(schemeId)) {
        return prev.filter((id) => id !== schemeId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), schemeId];
      }
      return [...prev, schemeId];
    });
  };

  const breadcrumbItems = buildBreadcrumbTrail({
    currentPage,
    pageLabels,
    explorerTab,
    explorerTabLabels: {
      all: t.explorer.tabs.all,
      'gov-pension': t.explorer.tabs.govPension,
      'gov-insurance': t.explorer.tabs.govInsurance,
      'public-insurers': t.explorer.tabs.publicInsurers,
      'private-insurers': t.explorer.tabs.privateInsurers,
    },
    schemeSearchQuery: schemeFilterQuery,
    processTab,
    processTabLabels: {
      steps: '6-Step Process',
      documents: 'Required Documents',
      benefits: 'Household Benefits',
      status: 'Track Application Status',
    },
    activePillarLabel: currentPage === 'home' ? t.hero.pillars[activePillar].title : undefined,
  });

  const lastVisitedPage =
    previousStack.length > 0 ? previousStack[previousStack.length - 1] : null;
  const previousPageInfo =
    lastVisitedPage && lastVisitedPage !== currentPage
      ? { page: lastVisitedPage, label: pageLabels[lastVisitedPage] }
      : null;

  const handleSelectBreadcrumb = (item: BreadcrumbItem) => {
    if (item.actionType === 'home') {
      navigateTo('home', { filterQuery: '' });
      return;
    }
    if (item.actionType === 'page' && item.targetPage) {
      if (item.targetPage === 'schemes') {
        setExplorerTab('all');
        setSectorFilter('all');
        setSearchInput('');
        setSchemeFilterQuery('');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (item.targetPage === 'process') {
        setProcessTab('steps');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        navigateTo(item.targetPage);
      }
      return;
    }
    if (item.actionType === 'explorer-tab') {
      setSearchInput('');
      setSchemeFilterQuery('');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleReturnPrevious = () => {
    if (!lastVisitedPage) return;
    setPreviousStack((prev) => prev.slice(0, -1));
    navigateTo(lastVisitedPage, { skipPreviousPush: true });
  };

  const pageTransition = prefersReducedMotion
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.16, ease: 'easeOut' as const },
      };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-950">
      <Navbar
        t={t}
        activePage={currentPage}
        onNavigate={(page) =>
          navigateTo(
            page,
            page === 'schemes'
              ? { filterQuery: '' }
              : page === 'process'
                ? { processTab: 'steps', filterQuery: '' }
                : undefined,
          )
        }
      />

      <PortalUtilityBar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        searchQuery={searchInput}
        onSearchQueryChange={handleSearchInputChange}
        onSubmitKeyword={handleSubmitKeyword}
        onSelectSuggestion={handleSelectSuggestion}
      />

      <BreadcrumbBar
        items={breadcrumbItems}
        previousPage={previousPageInfo}
        onSelectBreadcrumb={handleSelectBreadcrumb}
        onReturnPrevious={handleReturnPrevious}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
          >
            {currentPage === 'home' && (
              <HeroSection
                t={t}
                activePillar={activePillar}
                onSelectPillar={setActivePillar}
                onJumpToEligibility={() => navigateTo('eligibility')}
                onJumpToInsurance={() =>
                  navigateTo('schemes', { tab: 'gov-insurance', sector: 'all', filterQuery: '' })
                }
                onJumpToPension={() =>
                  navigateTo('schemes', { tab: 'gov-pension', sector: 'all', filterQuery: '' })
                }
                onJumpToStatusTracker={() =>
                  navigateTo('process', { processTab: 'status', filterQuery: '' })
                }
                onNavigatePage={(page) =>
                  navigateTo(
                    page,
                    page === 'schemes'
                      ? { filterQuery: '' }
                      : page === 'process'
                        ? { processTab: 'steps', filterQuery: '' }
                        : undefined,
                  )
                }
              />
            )}

            {currentPage === 'eligibility' && (
              <EligibilityCheckerSection
                t={t}
                onSelectScheme={(scheme) => {
                  setSelectedInsurer(null);
                  setSelectedScheme(scheme);
                }}
              />
            )}

            {currentPage === 'schemes' && (
              <SchemesExplorerSection
                t={t}
                searchQuery={schemeFilterQuery}
                onClearSearch={handleClearSearch}
                activeTab={explorerTab}
                onTabChange={setExplorerTab}
                sectorFilter={sectorFilter}
                onSectorFilterChange={setSectorFilter}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onSelectScheme={(scheme) => {
                  setSelectedInsurer(null);
                  setSelectedScheme(scheme);
                }}
                onSelectInsurer={(insurer) => {
                  setSelectedScheme(null);
                  setSelectedInsurer(insurer);
                }}
              />
            )}

            {currentPage === 'compare' && (
              <ComparisonSection
                t={t}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
              />
            )}

            {currentPage === 'process' && (
              <BenefitsProcessDocsSection
                t={t}
                activeSubTab={processTab}
                onSubTabChange={setProcessTab}
                onJumpToEligibility={() => navigateTo('eligibility')}
                onJumpToSchemes={() =>
                  navigateTo('schemes', { tab: 'all', sector: 'all', filterQuery: '' })
                }
              />
            )}

            {currentPage === 'advisor' && <AiAdvisorSection t={t} language={language} />}

            {currentPage === 'initiatives' && <InitiativesAndHelpSection t={t} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <PortalFooter t={t} />

      <SchemeDetailModal
        scheme={selectedScheme}
        insurer={selectedInsurer}
        onClose={() => {
          setSelectedScheme(null);
          setSelectedInsurer(null);
        }}
      />
    </div>
  );
}
