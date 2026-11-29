import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateEligibility,
  filterInsurers,
  filterSchemes,
  validateEligibilityProfile,
} from './eligibilityEngine';
import { ALL_GOVERNMENT_SCHEMES, PRIVATE_INSURERS, PUBLIC_SECTOR_INSURERS } from '../data/schemes';
import { EligibilityProfile } from '../types/schemes';

test('validateEligibilityProfile rejects invalid age or negative income', () => {
  const bad = validateEligibilityProfile({
    age: 0,
    occupation: 'street_vendor',
    monthlyIncome: -100,
    state: '',
    employmentCategory: 'unorganized',
    isEpfoMember: false,
    isEsicMember: false,
    isIncomeTaxPayer: false,
    hasBankAccount: true,
  });

  assert.equal(bad.valid, false);
  assert.ok(bad.errors.age);
  assert.ok(bad.errors.monthlyIncome);
  assert.ok(bad.errors.state);
});

test('unorganized street vendor (30 yrs, ₹12,000, bank account, non-taxpayer) qualifies for core unorganized schemes', () => {
  const profile: EligibilityProfile = {
    age: 30,
    occupation: 'street_vendor',
    monthlyIncome: 12000,
    state: 'Karnataka',
    employmentCategory: 'unorganized',
    isEpfoMember: false,
    isEsicMember: false,
    isIncomeTaxPayer: false,
    hasBankAccount: true,
  };

  const result = evaluateEligibility(profile);
  const eligibleIds = result.potentiallyEligible.map((i) => i.scheme.id);
  const notEligibleIds = result.notEligible.map((i) => i.scheme.id);

  assert.ok(eligibleIds.includes('apy'));
  assert.ok(eligibleIds.includes('pmsym'));
  assert.ok(eligibleIds.includes('pmjjby'));
  assert.ok(eligibleIds.includes('pmsby'));
  assert.ok(eligibleIds.includes('nps'));

  assert.ok(notEligibleIds.includes('edli'));
  assert.ok(notEligibleIds.includes('esi'));
  assert.ok(notEligibleIds.includes('ignoaps'));
});

test('income-tax paying EPFO formal employee (32 yrs, ₹45,000) is excluded from APY/PM-SYM but eligible for EDLI, PMJJBY, PMSBY', () => {
  const profile: EligibilityProfile = {
    age: 32,
    occupation: 'salaried_formal',
    monthlyIncome: 45000,
    state: 'Maharashtra',
    employmentCategory: 'organized_private',
    isEpfoMember: true,
    isEsicMember: false,
    isIncomeTaxPayer: true,
    hasBankAccount: true,
  };

  const result = evaluateEligibility(profile);
  const eligibleIds = result.potentiallyEligible.map((i) => i.scheme.id);
  const notEligibleIds = result.notEligible.map((i) => i.scheme.id);

  assert.ok(eligibleIds.includes('edli'));
  assert.ok(eligibleIds.includes('pmjjby'));
  assert.ok(eligibleIds.includes('pmsby'));
  assert.ok(eligibleIds.includes('nps'));

  assert.ok(notEligibleIds.includes('apy'));
  assert.ok(notEligibleIds.includes('pmsym'));
  assert.ok(notEligibleIds.includes('pmkmy'));
});

test('senior citizen aged 72 qualifies for AB PM-JAY universal 70+ expansion and IGNOAPS verification', () => {
  const profile: EligibilityProfile = {
    age: 72,
    occupation: 'homemaker_senior_unemployed',
    monthlyIncome: 2500,
    state: 'Tamil Nadu',
    employmentCategory: 'not_currently_working',
    isEpfoMember: false,
    isEsicMember: false,
    isIncomeTaxPayer: false,
    hasBankAccount: true,
  };

  const result = evaluateEligibility(profile);
  const eligibleIds = result.potentiallyEligible.map((i) => i.scheme.id);
  const verifyIds = result.verificationRequired.map((i) => i.scheme.id);
  const notEligibleIds = result.notEligible.map((i) => i.scheme.id);

  assert.ok(eligibleIds.includes('pmjay'));
  assert.ok(verifyIds.includes('ignoaps'));
  assert.ok(notEligibleIds.includes('apy'));
  assert.ok(notEligibleIds.includes('pmsby'));
  assert.ok(notEligibleIds.includes('pmjjby'));
});

test('search filters schemes and insurers accurately', () => {
  const apyMatches = filterSchemes(ALL_GOVERNMENT_SCHEMES, { query: 'Atal', category: 'pension' });
  assert.equal(apyMatches.length, 1);
  assert.equal(apyMatches[0].id, 'apy');

  const combinedInsurers = [...PUBLIC_SECTOR_INSURERS, ...PRIVATE_INSURERS];
  const licMatch = filterInsurers(combinedInsurers, { query: 'LIC', sector: 'public-sector' });
  assert.equal(licMatch.length, 1);
  assert.equal(licMatch[0].id, 'lic');
});
