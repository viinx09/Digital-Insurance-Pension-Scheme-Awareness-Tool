import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getPolicyTerm,
  POLICY_GLOSSARY_TERMS,
  PolicyTermId,
  searchPolicyTerms,
} from './policyGlossary';

test('getPolicyTerm resolves every core scheme card term with plain explanation and example', () => {
  const requiredTerms: PolicyTermId[] = [
    'eligibility',
    'premium',
    'coverage',
    'exclusions',
    'documents',
    'nominee',
  ];

  for (const id of requiredTerms) {
    const entry = getPolicyTerm(id);
    assert.equal(entry.id, id);
    assert.ok(entry.term.length > 0);
    assert.ok(entry.plainDefinition.length > 20);
    assert.ok(entry.indianContextExample.length > 10);
    assert.ok(entry.whatToCheck.length > 10);
  }
});

test('searchPolicyTerms filters glossary entries cleanly and returns all on empty query', () => {
  assert.equal(searchPolicyTerms('').length, POLICY_GLOSSARY_TERMS.length);

  const exclusionMatches = searchPolicyTerms('waiting period');
  assert.ok(exclusionMatches.some((item) => item.id === 'exclusions'));

  const premiumMatches = searchPolicyTerms('premium');
  assert.ok(premiumMatches.some((item) => item.id === 'premium'));
});
