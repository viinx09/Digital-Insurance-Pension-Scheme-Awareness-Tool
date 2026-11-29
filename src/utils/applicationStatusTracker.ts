export type ApplicationStageState = 'completed' | 'active' | 'pending' | 'action-needed';

export type ApplicationStatusTone = 'approved' | 'in-review' | 'action-required';

export interface ApplicationStage {
  id: string;
  title: string;
  dateLabel: string;
  note: string;
  state: ApplicationStageState;
}

export interface ApplicationStatusRecord {
  referenceNumber: string;
  schemeName: string;
  schemeShortName: string;
  applicantSummary: string;
  submittedOn: string;
  lastUpdated: string;
  currentStatusLabel: string;
  statusTone: ApplicationStatusTone;
  channel: string;
  nextAction: string;
  isExactSample: boolean;
  stages: ApplicationStage[];
}

export type StatusLookupResult =
  | { ok: true; record: ApplicationStatusRecord }
  | { ok: false; error: string };

export interface SampleReferenceOption {
  referenceNumber: string;
  shortLabel: string;
}

export const SAMPLE_REFERENCE_OPTIONS: SampleReferenceOption[] = [
  { referenceNumber: 'APY-2026-481920', shortLabel: 'APY (Activated)' },
  { referenceNumber: 'PMSYM-2026-739104', shortLabel: 'PM-SYM (Under Review)' },
  { referenceNumber: 'PMJAY-2026-105832', shortLabel: 'PM-JAY (Action Needed)' },
  { referenceNumber: 'PMSBY-2026-662019', shortLabel: 'PMSBY (In Progress)' },
];

const CURATED_SAMPLE_RECORDS: Record<string, ApplicationStatusRecord> = {
  'APY-2026-481920': {
    referenceNumber: 'APY-2026-481920',
    schemeName: 'Atal Pension Yojana (APY)',
    schemeShortName: 'APY',
    applicantSummary: 'Unorganized Sector Contributor · Monthly ₹5,000 Pension Slab',
    submittedOn: '14 Oct 2026',
    lastUpdated: '02 Nov 2026',
    currentStatusLabel: 'PRAN Activated',
    statusTone: 'approved',
    channel: 'Savings Bank Branch · Jan Suraksha',
    nextAction:
      'Keep sufficient savings account balance before the monthly auto-debit date and retain your PRAN acknowledgment slip.',
    isExactSample: true,
    stages: [
      {
        id: 'submit',
        title: 'Application Submitted',
        dateLabel: '14 Oct 2026',
        note: 'Enrollment form and nominee details recorded at bank branch.',
        state: 'completed',
      },
      {
        id: 'ekyc',
        title: 'Aadhaar e-KYC & Bank Mandate',
        dateLabel: '18 Oct 2026',
        note: 'Savings account and Aadhaar-linked mobile number verified.',
        state: 'completed',
      },
      {
        id: 'authority',
        title: 'PFRDA Central Recordkeeping',
        dateLabel: '26 Oct 2026',
        note: 'Non-income-tax payer declaration accepted by CRA.',
        state: 'completed',
      },
      {
        id: 'activation',
        title: 'PRAN & Policy Activation',
        dateLabel: '02 Nov 2026',
        note: 'Permanent Retirement Account Number issued and auto-debit active.',
        state: 'completed',
      },
    ],
  },
  'PMSYM-2026-739104': {
    referenceNumber: 'PMSYM-2026-739104',
    schemeName: 'Pradhan Mantri Shram Yogi Maandhan (PM-SYM)',
    schemeShortName: 'PM-SYM',
    applicantSummary: 'e-Shram Unorganized Worker · ₹3,000/Month Pension Plan',
    submittedOn: '04 Nov 2026',
    lastUpdated: '18 Nov 2026',
    currentStatusLabel: 'Under Authority Review',
    statusTone: 'in-review',
    channel: 'Common Service Centre (CSC) · Maandhan Portal',
    nextAction:
      'No action required now. Check back in 5–7 working days or watch for SMS confirmation from LIC / Maandhan.',
    isExactSample: true,
    stages: [
      {
        id: 'submit',
        title: 'Application Submitted',
        dateLabel: '04 Nov 2026',
        note: 'Registered via local CSC with e-Shram UAN linkage.',
        state: 'completed',
      },
      {
        id: 'ekyc',
        title: 'Aadhaar e-KYC & Bank Mandate',
        dateLabel: '09 Nov 2026',
        note: 'Initial contribution receipt generated and mandate queued.',
        state: 'completed',
      },
      {
        id: 'authority',
        title: 'EPFO / ESIC Exclusion Check',
        dateLabel: 'In Progress',
        note: 'Verifying unorganized status and 50% Central Government matching eligibility.',
        state: 'active',
      },
      {
        id: 'activation',
        title: 'Maandhan Card Activation',
        dateLabel: 'Pending',
        note: 'Digital Shram Yogi Pension Card will unlock once review completes.',
        state: 'pending',
      },
    ],
  },
  'PMJAY-2026-105832': {
    referenceNumber: 'PMJAY-2026-105832',
    schemeName: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    schemeShortName: 'AB PM-JAY',
    applicantSummary: 'Household Health Cover · Up to ₹5 Lakh/Year Cashless',
    submittedOn: '29 Oct 2026',
    lastUpdated: '16 Nov 2026',
    currentStatusLabel: 'Verification Action Needed',
    statusTone: 'action-required',
    channel: 'Ayushman Mitra Desk · NHA Portal',
    nextAction:
      'Visit your nearest CSC or Ayushman Mitra with your Ration Card / family ID to resolve a name mismatch in KYC.',
    isExactSample: true,
    stages: [
      {
        id: 'submit',
        title: 'Application Submitted',
        dateLabel: '29 Oct 2026',
        note: 'Family e-KYC request initiated for Ayushman Card.',
        state: 'completed',
      },
      {
        id: 'ekyc',
        title: 'Aadhaar Biometric / OTP e-KYC',
        dateLabel: '03 Nov 2026',
        note: 'Primary member identity authenticated successfully.',
        state: 'completed',
      },
      {
        id: 'authority',
        title: 'State Health Agency Family Match',
        dateLabel: 'Action Needed',
        note: 'Minor spelling mismatch detected between Ration Card and Aadhaar record.',
        state: 'action-needed',
      },
      {
        id: 'activation',
        title: 'Ayushman Golden Card Issued',
        dateLabel: 'Pending',
        note: 'Downloadable e-card will issue after State Health Agency approval.',
        state: 'pending',
      },
    ],
  },
  'PMSBY-2026-662019': {
    referenceNumber: 'PMSBY-2026-662019',
    schemeName: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
    schemeShortName: 'PMSBY',
    applicantSummary: 'Personal Accident Cover · ₹2 Lakh Death & Total Disability',
    submittedOn: '12 Nov 2026',
    lastUpdated: '21 Nov 2026',
    currentStatusLabel: 'Bank Auto-Debit Queued',
    statusTone: 'in-review',
    channel: 'Savings Bank Auto-Debit Consent',
    nextAction:
      'Ensure at least ₹20 is available in your linked savings account for initial annual premium debit.',
    isExactSample: true,
    stages: [
      {
        id: 'submit',
        title: 'Application Submitted',
        dateLabel: '12 Nov 2026',
        note: 'Consent-cum-declaration form submitted at bank.',
        state: 'completed',
      },
      {
        id: 'ekyc',
        title: 'Account & Nominee Verification',
        dateLabel: '16 Nov 2026',
        note: 'Savings account age check (18–70 years) and nominee entry confirmed.',
        state: 'completed',
      },
      {
        id: 'authority',
        title: '₹20 Annual Premium Auto-Debit',
        dateLabel: 'In Progress',
        note: 'Batch debit scheduled with partner public-sector general insurer.',
        state: 'active',
      },
      {
        id: 'activation',
        title: 'Certificate of Insurance',
        dateLabel: 'Pending',
        note: 'SMS acknowledgment and policy certificate issued upon debit confirmation.',
        state: 'pending',
      },
    ],
  },
};

const PREFIX_SCHEME_MAP: { prefix: string; name: string; shortName: string; channel: string }[] = [
  { prefix: 'APY', name: 'Atal Pension Yojana (APY)', shortName: 'APY', channel: 'Savings Bank / PFRDA CRA' },
  { prefix: 'PMSYM', name: 'Pradhan Mantri Shram Yogi Maandhan (PM-SYM)', shortName: 'PM-SYM', channel: 'CSC / Maandhan Portal' },
  { prefix: 'PMKMY', name: 'Pradhan Mantri Kisan Maandhan Yojana (PM-KMY)', shortName: 'PM-KMY', channel: 'CSC / Agriculture Portal' },
  { prefix: 'PMJAY', name: 'Ayushman Bharat PM-JAY', shortName: 'AB PM-JAY', channel: 'NHA / Ayushman Mitra' },
  { prefix: 'PMSBY', name: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', shortName: 'PMSBY', channel: 'Jan Suraksha / Bank Branch' },
  { prefix: 'PMJJBY', name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)', shortName: 'PMJJBY', channel: 'Jan Suraksha / Bank Branch' },
  { prefix: 'NPS', name: 'National Pension System (NPS)', shortName: 'NPS', channel: 'e-NPS / Point of Presence' },
  { prefix: 'ESIC', name: "Employees' State Insurance (ESIC)", shortName: 'ESIC', channel: 'Employer / ESIC Portal' },
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function normalizeReferenceNumber(raw: string): string {
  return raw.trim().toUpperCase();
}

export function lookupApplicationStatus(rawReference: string): StatusLookupResult {
  const normalized = normalizeReferenceNumber(rawReference);

  if (!normalized) {
    return {
      ok: false,
      error: 'Please enter an application or acknowledgment reference number (for example: APY-2026-481920).',
    };
  }

  if (!/^[A-Z0-9][A-Z0-9-]{4,23}$/.test(normalized)) {
    return {
      ok: false,
      error: 'Enter a valid reference number using 5–24 letters, numbers, or hyphens (for example: APY-2026-481920).',
    };
  }

  const exactMatch = CURATED_SAMPLE_RECORDS[normalized];
  if (exactMatch) {
    return { ok: true, record: exactMatch };
  }

  const matchedScheme =
    PREFIX_SCHEME_MAP.find((entry) => normalized.startsWith(entry.prefix)) ?? {
      prefix: 'GEN',
      name: 'Central Social Security Enrollment',
      shortName: 'Scheme Application',
      channel: 'Bank Branch / Common Service Centre (CSC)',
    };

  const hash = hashString(normalized);
  const bucket = hash % 3;

  if (bucket === 0) {
    return {
      ok: true,
      record: {
        referenceNumber: normalized,
        schemeName: matchedScheme.name,
        schemeShortName: matchedScheme.shortName,
        applicantSummary: 'Simulated Reference Check · Standard Enrollment Profile',
        submittedOn: '06 Nov 2026',
        lastUpdated: '22 Nov 2026',
        currentStatusLabel: 'Enrollment Active',
        statusTone: 'approved',
        channel: matchedScheme.channel,
        nextAction:
          'Demo simulation complete. For real applications, confirm your active certificate in your bank passbook or official .gov.in portal.',
        isExactSample: false,
        stages: [
          {
            id: 'submit',
            title: 'Application Submitted',
            dateLabel: '06 Nov 2026',
            note: `Reference ${normalized} logged in intake queue.`,
            state: 'completed',
          },
          {
            id: 'ekyc',
            title: 'Aadhaar e-KYC & Bank Mandate',
            dateLabel: '11 Nov 2026',
            note: 'Identity and bank passbook linkage verified.',
            state: 'completed',
          },
          {
            id: 'authority',
            title: 'Scheme Eligibility Check',
            dateLabel: '17 Nov 2026',
            note: 'Age, category, and nominee details cleared.',
            state: 'completed',
          },
          {
            id: 'activation',
            title: 'Policy / Pension Account Active',
            dateLabel: '22 Nov 2026',
            note: 'Enrollment active in simulated status view.',
            state: 'completed',
          },
        ],
      },
    };
  }

  if (bucket === 1) {
    return {
      ok: true,
      record: {
        referenceNumber: normalized,
        schemeName: matchedScheme.name,
        schemeShortName: matchedScheme.shortName,
        applicantSummary: 'Simulated Reference Check · Under Verification',
        submittedOn: '15 Nov 2026',
        lastUpdated: '23 Nov 2026',
        currentStatusLabel: 'Under Authority Review',
        statusTone: 'in-review',
        channel: matchedScheme.channel,
        nextAction:
          'Application is progressing normally in this simulation. Allow 5–7 working days for central portal acknowledgment.',
        isExactSample: false,
        stages: [
          {
            id: 'submit',
            title: 'Application Submitted',
            dateLabel: '15 Nov 2026',
            note: `Reference ${normalized} received via ${matchedScheme.channel}.`,
            state: 'completed',
          },
          {
            id: 'ekyc',
            title: 'Aadhaar e-KYC & Bank Mandate',
            dateLabel: '19 Nov 2026',
            note: 'Mobile OTP and bank details matched.',
            state: 'completed',
          },
          {
            id: 'authority',
            title: 'Scheme Authority Review',
            dateLabel: 'In Progress',
            note: 'Pending batch verification by nodal officer / insurer.',
            state: 'active',
          },
          {
            id: 'activation',
            title: 'Final Policy / Card Activation',
            dateLabel: 'Pending',
            note: 'Awaiting step 3 completion.',
            state: 'pending',
          },
        ],
      },
    };
  }

  return {
    ok: true,
    record: {
      referenceNumber: normalized,
      schemeName: matchedScheme.name,
      schemeShortName: matchedScheme.shortName,
      applicantSummary: 'Simulated Reference Check · Document Re-verification',
      submittedOn: '10 Nov 2026',
      lastUpdated: '21 Nov 2026',
      currentStatusLabel: 'Verification Action Needed',
      statusTone: 'action-required',
      channel: matchedScheme.channel,
      nextAction:
        'Re-confirm bank passbook IFSC and nominee details at your nearest bank branch or CSC to complete verification.',
      isExactSample: false,
      stages: [
        {
          id: 'submit',
          title: 'Application Submitted',
          dateLabel: '10 Nov 2026',
          note: `Reference ${normalized} submitted.`,
          state: 'completed',
        },
        {
          id: 'ekyc',
          title: 'Aadhaar e-KYC & Bank Mandate',
          dateLabel: '14 Nov 2026',
          note: 'Aadhaar e-KYC completed.',
          state: 'completed',
        },
        {
          id: 'authority',
          title: 'Bank IFSC / Nominee Check',
          dateLabel: 'Action Needed',
          note: 'Updated passbook copy or auto-debit re-authorization requested.',
          state: 'action-needed',
        },
        {
          id: 'activation',
          title: 'Final Policy / Card Activation',
          dateLabel: 'Pending',
          note: 'Resumes after bank branch or CSC update.',
          state: 'pending',
        },
      ],
    },
  };
}
