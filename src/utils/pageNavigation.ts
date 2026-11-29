import {
  ALL_GOVERNMENT_SCHEMES,
  PRIVATE_INSURERS,
  PUBLIC_SECTOR_INSURERS,
} from '../data/schemes.ts';

export type PageId =
  | 'home'
  | 'eligibility'
  | 'schemes'
  | 'compare'
  | 'process'
  | 'advisor'
  | 'initiatives';

export interface KeywordSuggestion {
  id: string;
  label: string;
  description: string;
  targetPage: PageId;
  searchQuery?: string;
  explorerTab?: 'all' | 'gov-pension' | 'gov-insurance' | 'public-insurers' | 'private-insurers';
  kind: 'page' | 'scheme' | 'insurer';
}

const VALID_PAGES: PageId[] = [
  'home',
  'eligibility',
  'schemes',
  'compare',
  'process',
  'advisor',
  'initiatives',
];

const PAGE_KEYWORD_ROUTES: {
  page: PageId;
  label: string;
  description: string;
  keywords: string[];
  explorerTab?: KeywordSuggestion['explorerTab'];
}[] = [
  {
    page: 'eligibility',
    label: 'Smart Eligibility Checker',
    description: 'Check eligibility across 12 central schemes with 9 profile questions',
    keywords: ['eligibility', 'eligible', 'check', 'checker', 'qualify', 'पात्रता', 'ಅರ್ಹತೆ'],
  },
  {
    page: 'compare',
    label: 'Scheme Comparison Tool',
    description: 'Compare 2 to 4 schemes side by side across contributions and benefits',
    keywords: ['compare', 'comparison', 'difference', 'matrix', 'vs', 'तुलना', 'ಹೋಲಿಕೆ'],
  },
  {
    page: 'process',
    label: 'How to Apply, Status Tracker & Documents',
    description: '6-step application guide, mock status tracker, and required documents checklist',
    keywords: [
      'apply',
      'process',
      'step',
      'steps',
      'document',
      'documents',
      'checklist',
      'benefit',
      'benefits',
      'status',
      'track',
      'tracker',
      'reference',
      'acknowledgement',
      'aadhaar',
      'csc',
      'आवेदन',
      'दस्तावेज',
    ],
  },
  {
    page: 'advisor',
    label: 'AI Advisor & Live Policy Verifier',
    description: 'Ask multi-turn questions, use live voice, or verify rules via Google Search',
    keywords: ['ai', 'advisor', 'sahayak', 'chat', 'chatbot', 'voice', 'ask', 'verify', 'search'],
  },
  {
    page: 'initiatives',
    label: 'Initiatives, FAQs & Official Helplines',
    description: 'National missions, frequently asked questions, and toll-free helplines',
    keywords: ['initiative', 'initiatives', 'faq', 'help', 'helpline', 'contact', 'toll', 'eshram', 'e-shram'],
  },
  {
    page: 'schemes',
    label: 'Government Pension Schemes',
    description: 'Browse APY, PM-SYM, PM-KMY, NPS, NPS-Traders, IGNOAPS, and NSAP',
    keywords: ['pension', 'retirement', 'old age', 'maandhan', 'पेंशन', 'ಪಿಂಚಣಿ'],
    explorerTab: 'gov-pension',
  },
  {
    page: 'schemes',
    label: 'Government & Private Insurance Schemes',
    description: 'Browse PMJJBY, PMSBY, AB PM-JAY, ESIC, EDLI, LIC, and IRDAI insurers',
    keywords: ['insurance', 'life', 'health', 'accident', 'medical', 'insurer', 'बीमा', 'ವಿಮೆ'],
    explorerTab: 'all',
  },
  {
    page: 'home',
    label: 'Home Overview',
    description: 'Portal overview and the six household protection pillars',
    keywords: ['home', 'overview', 'start', 'main'],
  },
];

export function parsePageFromHash(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase() as PageId;
  if (VALID_PAGES.includes(clean)) {
    return clean;
  }
  return 'home';
}

export function resolveProcessTab(rawQuery: string): 'steps' | 'documents' | 'benefits' | 'status' {
  const q = rawQuery.trim().toLowerCase();
  if (
    q.includes('status') ||
    q.includes('track') ||
    q.includes('reference') ||
    q.includes('acknowledgement')
  ) {
    return 'status';
  }
  if (q.includes('doc') || q.includes('checklist') || q.includes('aadhaar') || q.includes('दस्तावेज')) {
    return 'documents';
  }
  if (q.includes('benefit')) {
    return 'benefits';
  }
  return 'steps';
}

export function resolveKeywordNavigation(rawQuery: string): {
  targetPage: PageId;
  explorerTab?: KeywordSuggestion['explorerTab'];
  filterQuery: string;
} {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return { targetPage: 'home', filterQuery: '' };
  }

  for (const route of PAGE_KEYWORD_ROUTES) {
    if (
      route.page !== 'schemes' &&
      route.keywords.some((kw) => q === kw || q.includes(kw))
    ) {
      return {
        targetPage: route.page,
        filterQuery: '',
      };
    }
  }

  if (q === 'pension' || q === 'pensions') {
    return { targetPage: 'schemes', explorerTab: 'gov-pension', filterQuery: '' };
  }
  if (q === 'insurance' || q === 'insurers') {
    return { targetPage: 'schemes', explorerTab: 'gov-insurance', filterQuery: '' };
  }

  return {
    targetPage: 'schemes',
    explorerTab: 'all',
    filterQuery: rawQuery.trim(),
  };
}

export function getKeywordSuggestions(rawQuery: string, limit = 6): KeywordSuggestion[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const suggestions: KeywordSuggestion[] = [];
  const seenIds = new Set<string>();

  for (const route of PAGE_KEYWORD_ROUTES) {
    const matches =
      route.label.toLowerCase().includes(q) ||
      route.keywords.some((kw) => kw.includes(q) || q.includes(kw));
    if (matches) {
      const id = `page-${route.page}-${route.explorerTab ?? 'default'}`;
      if (!seenIds.has(id)) {
        seenIds.add(id);
        suggestions.push({
          id,
          label: route.label,
          description: route.description,
          targetPage: route.page,
          explorerTab: route.explorerTab,
          searchQuery: route.page === 'schemes' && route.explorerTab === 'all' ? rawQuery.trim() : '',
          kind: 'page',
        });
      }
    }
  }

  for (const scheme of ALL_GOVERNMENT_SCHEMES) {
    const haystack = [
      scheme.name,
      scheme.shortName,
      scheme.subCategory,
      scheme.contributionOrPremium,
      scheme.coverageOrPension,
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      const id = `scheme-${scheme.id}`;
      if (!seenIds.has(id)) {
        seenIds.add(id);
        suggestions.push({
          id,
          label: scheme.name,
          description: `${scheme.subCategory} · ${scheme.contributionOrPremium}`,
          targetPage: 'schemes',
          explorerTab: scheme.category === 'pension' ? 'gov-pension' : 'gov-insurance',
          searchQuery: scheme.shortName,
          kind: 'scheme',
        });
      }
    }
  }

  const allInsurers = [...PUBLIC_SECTOR_INSURERS, ...PRIVATE_INSURERS];
  for (const insurer of allInsurers) {
    const haystack = [
      insurer.name,
      insurer.shortCode,
      insurer.insuranceCategory,
      ...insurer.products.map((p) => p.name),
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      const id = `insurer-${insurer.id}`;
      if (!seenIds.has(id)) {
        seenIds.add(id);
        suggestions.push({
          id,
          label: insurer.name,
          description: `${insurer.insuranceCategory} · ${insurer.regulator}`,
          targetPage: 'schemes',
          explorerTab: insurer.sector === 'public-sector' ? 'public-insurers' : 'private-insurers',
          searchQuery: insurer.shortCode,
          kind: 'insurer',
        });
      }
    }
  }

  return suggestions.slice(0, limit);
}

export interface BreadcrumbItem {
  id: string;
  label: string;
  actionType: 'home' | 'page' | 'explorer-tab' | 'process-tab' | 'clear-search' | 'current';
  targetPage?: PageId;
}

export interface BreadcrumbInput {
  currentPage: PageId;
  pageLabels: Record<PageId, string>;
  explorerTab?: KeywordSuggestion['explorerTab'];
  explorerTabLabels?: Record<NonNullable<KeywordSuggestion['explorerTab']>, string>;
  schemeSearchQuery?: string;
  processTab?: 'steps' | 'documents' | 'benefits' | 'status';
  processTabLabels?: Record<'steps' | 'documents' | 'benefits' | 'status', string>;
  activePillarLabel?: string;
}

export function buildBreadcrumbTrail(input: BreadcrumbInput): BreadcrumbItem[] {
  const {
    currentPage,
    pageLabels,
    explorerTab = 'all',
    explorerTabLabels,
    schemeSearchQuery = '',
    processTab = 'steps',
    processTabLabels,
    activePillarLabel,
  } = input;

  if (currentPage === 'home') {
    const items: BreadcrumbItem[] = [
      {
        id: 'crumb-home',
        label: pageLabels.home,
        actionType: activePillarLabel ? 'home' : 'current',
        targetPage: 'home',
      },
    ];
    if (activePillarLabel) {
      items.push({
        id: 'crumb-pillar',
        label: activePillarLabel,
        actionType: 'current',
      });
    }
    return items;
  }
  const items: BreadcrumbItem[] = [
    {
      id: 'crumb-home',
      label: pageLabels.home,
      actionType: 'home',
      targetPage: 'home',
    },
  ];

  const trimmedQuery = schemeSearchQuery.trim();
  const hasExplorerSub =
    currentPage === 'schemes' && (explorerTab !== 'all' || trimmedQuery.length > 0);
  const hasProcessSub = currentPage === 'process' && processTab !== 'steps';

  items.push({
    id: `crumb-page-${currentPage}`,
    label: pageLabels[currentPage],
    actionType: hasExplorerSub || hasProcessSub ? 'page' : 'current',
    targetPage: currentPage,
  });

  if (currentPage === 'schemes') {
    if (explorerTab !== 'all') {
      const tabLabel = explorerTabLabels?.[explorerTab] ?? explorerTab;
      items.push({
        id: `crumb-explorer-${explorerTab}`,
        label: tabLabel,
        actionType: trimmedQuery ? 'explorer-tab' : 'current',
        targetPage: 'schemes',
      });
    }
    if (trimmedQuery) {
      items.push({
        id: 'crumb-search',
        label: `Filter: "${trimmedQuery}"`,
        actionType: 'current',
      });
    }
  } else if (currentPage === 'process' && hasProcessSub) {
    const fallbackLabel =
      processTab === 'documents'
        ? 'Required Documents'
        : processTab === 'status'
          ? 'Track Application Status'
          : 'Household Benefits';
    const subLabel = processTabLabels?.[processTab] ?? fallbackLabel;
    items.push({
      id: `crumb-process-${processTab}`,
      label: subLabel,
      actionType: 'current',
    });
  }

  return items;
}
