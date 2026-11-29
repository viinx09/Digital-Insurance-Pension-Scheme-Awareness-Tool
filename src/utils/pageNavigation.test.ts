import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBreadcrumbTrail,
  getKeywordSuggestions,
  parsePageFromHash,
  resolveKeywordNavigation,
  resolveProcessTab,
} from './pageNavigation.ts';

test('parsePageFromHash resolves valid page hashes and falls back to home', () => {
  assert.equal(parsePageFromHash('#eligibility'), 'eligibility');
  assert.equal(parsePageFromHash('#/schemes'), 'schemes');
  assert.equal(parsePageFromHash('#ADVISOR'), 'advisor');
  assert.equal(parsePageFromHash('#unknown-section'), 'home');
  assert.equal(parsePageFromHash(''), 'home');
});

test('resolveKeywordNavigation maps section keywords to dedicated pages', () => {
  assert.deepEqual(resolveKeywordNavigation('eligibility'), {
    targetPage: 'eligibility',
    filterQuery: '',
  });
  assert.deepEqual(resolveKeywordNavigation('compare schemes'), {
    targetPage: 'compare',
    filterQuery: '',
  });
  assert.deepEqual(resolveKeywordNavigation('documents'), {
    targetPage: 'process',
    filterQuery: '',
  });
  assert.deepEqual(resolveKeywordNavigation('ai advisor'), {
    targetPage: 'advisor',
    filterQuery: '',
  });
  assert.deepEqual(resolveKeywordNavigation('helpline'), {
    targetPage: 'initiatives',
    filterQuery: '',
  });
});

test('resolveKeywordNavigation maps scheme keywords to filtered schemes directory page', () => {
  const res = resolveKeywordNavigation('APY');
  assert.equal(res.targetPage, 'schemes');
  assert.equal(res.explorerTab, 'all');
  assert.equal(res.filterQuery, 'APY');
});

test('getKeywordSuggestions returns matching pages and scheme destinations', () => {
  const eligMatches = getKeywordSuggestions('elig');
  assert.ok(eligMatches.some((s) => s.targetPage === 'eligibility'));

  const apyMatches = getKeywordSuggestions('apy');
  assert.ok(apyMatches.some((s) => s.kind === 'scheme' && s.label.includes('Atal Pension')));
});

test('resolveProcessTab routes document, benefit, and status tracking keywords to the right sub-tab', () => {
  assert.equal(resolveProcessTab('documents'), 'documents');
  assert.equal(resolveProcessTab('checklist'), 'documents');
  assert.equal(resolveProcessTab('household benefits'), 'benefits');
  assert.equal(resolveProcessTab('track application status'), 'status');
  assert.equal(resolveProcessTab('reference number'), 'status');
  assert.equal(resolveProcessTab('how to apply'), 'steps');
});

test('buildBreadcrumbTrail constructs hierarchical items for home, schemes, and process sub-views', () => {
  const labels = {
    home: 'Home',
    eligibility: 'Eligibility',
    schemes: 'Schemes',
    compare: 'Compare',
    process: 'How to Apply',
    advisor: 'AI Advisor',
    initiatives: 'Initiatives',
  };

  const homeTrail = buildBreadcrumbTrail({
    currentPage: 'home',
    pageLabels: labels,
    activePillarLabel: 'Pension Benefits',
  });
  assert.deepEqual(
    homeTrail.map((i) => [i.label, i.actionType]),
    [
      ['Home', 'home'],
      ['Pension Benefits', 'current'],
    ],
  );

  const schemesFilteredTrail = buildBreadcrumbTrail({
    currentPage: 'schemes',
    pageLabels: labels,
    explorerTab: 'gov-pension',
    explorerTabLabels: {
      all: 'All',
      'gov-pension': 'Govt Pension (7)',
      'gov-insurance': 'Govt Insurance (5)',
      'public-insurers': 'Public-Sector Insurers (5)',
      'private-insurers': 'Private Insurers (10)',
    },
    schemeSearchQuery: 'APY',
  });
  assert.deepEqual(
    schemesFilteredTrail.map((i) => [i.label, i.actionType]),
    [
      ['Home', 'home'],
      ['Schemes', 'page'],
      ['Govt Pension (7)', 'explorer-tab'],
      ['Filter: "APY"', 'current'],
    ],
  );

  const docsTrail = buildBreadcrumbTrail({
    currentPage: 'process',
    pageLabels: labels,
    processTab: 'documents',
  });
  assert.deepEqual(
    docsTrail.map((i) => [i.label, i.actionType]),
    [
      ['Home', 'home'],
      ['How to Apply', 'page'],
      ['Required Documents', 'current'],
    ],
  );

  const statusTrail = buildBreadcrumbTrail({
    currentPage: 'process',
    pageLabels: labels,
    processTab: 'status',
  });
  assert.deepEqual(
    statusTrail.map((i) => [i.label, i.actionType]),
    [
      ['Home', 'home'],
      ['How to Apply', 'page'],
      ['Track Application Status', 'current'],
    ],
  );
});
