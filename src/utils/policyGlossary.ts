export type PolicyTermId =
  | 'eligibility'
  | 'premium'
  | 'coverage'
  | 'exclusions'
  | 'documents'
  | 'nominee';

export interface PolicyTermEntry {
  id: PolicyTermId;
  term: string;
  shortTag: string;
  plainDefinition: string;
  indianContextExample: string;
  whatToCheck: string;
}

export const POLICY_GLOSSARY_TERMS: PolicyTermEntry[] = [
  {
    id: 'premium',
    term: 'Premium / Monthly Contribution',
    shortTag: 'Cost you pay',
    plainDefinition:
      'The fixed amount you pay monthly or once a year to keep your insurance policy or pension account active.',
    indianContextExample:
      'PMSBY costs just ₹20/year; PM-SYM starts at ₹55/month at age 18 with an equal ₹55/month added by the Central Government.',
    whatToCheck:
      'Verify whether the fee is annual auto-debit (like PMJJBY ₹436/yr) or monthly until age 60, and keep bank balance ready before the debit date.',
  },
  {
    id: 'coverage',
    term: 'Coverage / Pension Benefit',
    shortTag: 'Payout or care',
    plainDefinition:
      'The financial protection or guaranteed monthly income you or your family receive when a covered medical emergency, accident, or retirement milestone occurs.',
    indianContextExample:
      'AB PM-JAY provides up to ₹5 lakh/year cashless hospital care; Atal Pension Yojana guarantees ₹1,000 to ₹5,000/month after age 60.',
    whatToCheck:
      'Check if the benefit is a one-time lump sum to your nominee, cashless hospital treatment, or a lifelong monthly pension.',
  },
  {
    id: 'exclusions',
    term: 'Key Exclusions & Waiting Period',
    shortTag: 'Not covered',
    plainDefinition:
      'Specific situations, time windows, or member categories where a scheme will not pay a claim or approve enrollment.',
    indianContextExample:
      'PMJJBY has an initial 30-day waiting period for non-accidental death; APY excludes citizens who pay income tax (effective Oct 1, 2022).',
    whatToCheck:
      'Always read waiting-period rules and EPFO/ESIC/taxpayer exclusions before submitting an application so your claim is never rejected later.',
  },
  {
    id: 'eligibility',
    term: 'Eligibility Criteria',
    shortTag: 'Who can join',
    plainDefinition:
      'The official entry rules—including minimum and maximum age, occupation type, and bank account requirements—needed to qualify for a scheme.',
    indianContextExample:
      'PM-SYM covers unorganized workers aged 18–40 earning up to ₹15,000/month; AB PM-JAY 70+ covers all senior citizens aged 70 and above.',
    whatToCheck:
      'Confirm your age bracket and check whether existing EPFO, ESIC, or NPS membership disqualifies you from a subsidized unorganized scheme.',
  },
  {
    id: 'documents',
    term: 'Documents & Auto-Debit Mandate',
    shortTag: 'KYC & renewal',
    plainDefinition:
      'The identity papers (like Aadhaar and savings bank passbook) and standing bank permission used to verify you and renew contributions automatically.',
    indianContextExample:
      'Jan Suraksha schemes link to your Aadhaar-seeded savings account so ₹20 or ₹436 renews automatically every May–June.',
    whatToCheck:
      'Ensure your mobile number is linked to Aadhaar for e-KYC and ask the bank or CSC for your PRAN, UAN, or policy acknowledgment receipt.',
  },
  {
    id: 'nominee',
    term: 'Nominee & Spouse Continuity',
    shortTag: 'Family protection',
    plainDefinition:
      'The family member recorded on your policy or pension account who receives claim payouts or ongoing spouse pension if something happens to you.',
    indianContextExample:
      'Under APY and PM-SYM, if the subscriber passes away after age 60, the spouse continues receiving 50% of the monthly pension.',
    whatToCheck:
      'Match your nominee’s name spelling and date of birth exactly with their Aadhaar and bank passbook to avoid claim delays.',
  },
];

const TERM_MAP: Record<PolicyTermId, PolicyTermEntry> = POLICY_GLOSSARY_TERMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<PolicyTermId, PolicyTermEntry>,
);

export function getPolicyTerm(id: PolicyTermId): PolicyTermEntry {
  return TERM_MAP[id];
}

export function searchPolicyTerms(rawQuery: string): PolicyTermEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return POLICY_GLOSSARY_TERMS;
  return POLICY_GLOSSARY_TERMS.filter((entry) =>
    [entry.term, entry.shortTag, entry.plainDefinition, entry.indianContextExample]
      .join(' ')
      .toLowerCase()
      .includes(q),
  );
}
