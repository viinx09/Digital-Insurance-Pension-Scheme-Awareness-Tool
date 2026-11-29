import { ALL_GOVERNMENT_SCHEMES } from '../data/schemes';
import {
  EligibilityEvaluationItem,
  EligibilityProfile,
  EligibilityResult,
  InsurerCompany,
  Scheme,
  SchemeCategory,
} from '../types/schemes';

export interface ProfileValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EligibilityProfile, string>>;
}

export function validateEligibilityProfile(profile: EligibilityProfile): ProfileValidationResult {
  const errors: Partial<Record<keyof EligibilityProfile, string>> = {};

  if (!Number.isFinite(profile.age) || profile.age < 1 || profile.age > 110) {
    errors.age = 'Please enter a valid age between 1 and 110 years.';
  }
  if (!Number.isFinite(profile.monthlyIncome) || profile.monthlyIncome < 0) {
    errors.monthlyIncome = 'Please enter a valid monthly income (0 or higher).';
  }
  if (!profile.state || profile.state.trim().length === 0) {
    errors.state = 'Please select your State or Union Territory.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function evaluateSingleScheme(scheme: Scheme, profile: EligibilityProfile): EligibilityEvaluationItem {
  const {
    age,
    occupation,
    monthlyIncome,
    employmentCategory,
    isEpfoMember,
    isEsicMember,
    isIncomeTaxPayer,
    hasBankAccount,
    state,
  } = profile;

  switch (scheme.id) {
    case 'apy': {
      if (age < 18 || age > 40) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `Entry age for Atal Pension Yojana is 18 to 40 years (your age: ${age}).`,
        };
      }
      if (isIncomeTaxPayer) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Effective October 1, 2022, income-tax payers are not eligible to join Atal Pension Yojana.',
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You meet the age (18–40) and non-taxpayer rules, but an active savings bank or post office account is required for APY auto-debit.',
          verificationNotes: 'Open a Jan Dhan or zero-balance savings bank account with Aadhaar KYC first.',
        };
      }
      return {
        scheme,
        status: 'potentially_eligible',
        explanation: `You meet the 18–40 age criteria (${age} yrs), non-income-tax payer rule, and bank account requirement.`,
      };
    }

    case 'pmsym': {
      const isUnorganizedOccupation =
        occupation === 'unorganized_worker' ||
        occupation === 'construction_worker' ||
        occupation === 'street_vendor' ||
        occupation === 'daily_wage_labourer' ||
        employmentCategory === 'unorganized';

      if (age < 18 || age > 40) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `PM-SYM requires entry age between 18 and 40 years (your age: ${age}).`,
        };
      }
      if (isEpfoMember || isEsicMember) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Workers covered under EPFO or ESIC are excluded from PM-SYM.',
        };
      }
      if (isIncomeTaxPayer) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Income-tax payers are excluded from PM-SYM.',
        };
      }
      if (monthlyIncome > 15000) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `PM-SYM requires monthly income of ₹15,000 or less (reported: ₹${monthlyIncome.toLocaleString('en-IN')}).`,
        };
      }
      if (!isUnorganizedOccupation) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'Your age, income (≤ ₹15,000), and non-EPFO/ESIC status fit, but PM-SYM specifically requires unorganized-sector occupation status.',
          verificationNotes: 'Verify unorganized worker status via e-Shram UAN at a Common Service Centre.',
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You match PM-SYM worker criteria, but you need a savings bank/Jan Dhan account for auto-debit.',
          verificationNotes: 'Open an Aadhaar-linked savings account before visiting a CSC.',
        };
      }
      return {
        scheme,
        status: 'potentially_eligible',
        explanation: `Matches unorganized worker profile, age 18–40 (${age} yrs), income ≤ ₹15,000, non-taxpayer, and non-EPFO/ESIC status.`,
      };
    }

    case 'pmkmy': {
      if (occupation !== 'farmer' && employmentCategory !== 'agriculture') {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'PM-KMY is dedicated specifically to Small and Marginal Farmers owning cultivable land.',
        };
      }
      if (age < 18 || age > 40) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `PM-KMY entry age must be 18 to 40 years (your age: ${age}).`,
        };
      }
      if (isEpfoMember || isEsicMember || isIncomeTaxPayer) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Farmers covered under EPFO/ESIC or paying income tax fall under PM-KMY exclusion criteria.',
        };
      }
      return {
        scheme,
        status: 'verification_required',
        explanation: `Your age (${age} yrs) and farmer occupation fit PM-KMY, subject to state land-record verification showing cultivable land up to 2 hectares in ${state}.`,
        verificationNotes: 'Carry landholding records (RoR / Khatauni) and bank passbook to your nearest CSC.',
      };
    }

    case 'nps': {
      if (age < 18 || age > 70) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `NPS All Citizens Model accepts subscribers aged 18 to 70 years (your age: ${age}).`,
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You meet the 18–70 age requirement for NPS, but a bank account is required for PRAN registration and contributions.',
          verificationNotes: 'A savings bank account and Aadhaar/PAN are needed to open Tier-I e-NPS.',
        };
      }
      return {
        scheme,
        status: 'potentially_eligible',
        explanation: `Open to all Indian citizens aged 18–70 (${age} yrs) with a bank account and KYC.`,
      };
    }

    case 'nps-traders': {
      const isTraderOrSelfEmployed =
        occupation === 'small_trader' ||
        occupation === 'street_vendor' ||
        occupation === 'self_employed' ||
        employmentCategory === 'self_employed_trade';

      if (!isTraderOrSelfEmployed) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'This scheme is specifically for retail traders, shopkeepers, and self-employed persons.',
        };
      }
      if (age < 18 || age > 40) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `Entry age is 18 to 40 years (your age: ${age}).`,
        };
      }
      if (isEpfoMember || isEsicMember || isIncomeTaxPayer) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Income-tax payers and EPFO/ESIC members are excluded from NPS-Traders.',
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You fit age and trader occupation criteria, but need a savings bank account and turnover ≤ ₹1.5 crore declaration.',
          verificationNotes: 'Open a savings account and verify annual turnover ≤ ₹1.5 crore at a CSC.',
        };
      }
      return {
        scheme,
        status: 'verification_required',
        explanation: `You meet age (${age} yrs) and non-taxpayer criteria; official verification confirms annual business turnover is ≤ ₹1.5 crore.`,
        verificationNotes: 'Self-declare annual turnover ≤ ₹1.5 crore (or GSTIN if above ₹40 lakh) during CSC enrollment.',
      };
    }

    case 'ignoaps': {
      if (age < 60) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `IGNOAPS applies only to senior citizens aged 60 years or older (your age: ${age}).`,
        };
      }
      if (isIncomeTaxPayer || monthlyIncome > 10000) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'IGNOAPS is strictly limited to Below Poverty Line (BPL) households; reported income/tax status indicates non-BPL status.',
        };
      }
      return {
        scheme,
        status: 'verification_required',
        explanation: `You meet the 60+ age requirement (${age} yrs), subject to official State/UT BPL household list verification in ${state}.`,
        verificationNotes: 'Verify BPL Ration Card / SECC inclusion at your Gram Panchayat or Municipal Office.',
      };
    }

    case 'nsap': {
      if (age < 18) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'Adult beneficiary age requirements under NSAP sub-schemes start at 18 years (disability), 40 years (widow), or 60 years (old age).',
        };
      }
      if (isIncomeTaxPayer || monthlyIncome > 10000) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'NSAP assistance is targeted exclusively at Below Poverty Line (BPL) families.',
        };
      }
      return {
        scheme,
        status: 'verification_required',
        explanation: `Eligibility under NSAP sub-schemes (Elderly 60+, Widow 40–79, Severe Disability 18–79, or NFBS) requires BPL household and category verification in ${state}.`,
        verificationNotes: 'Submit BPL status and relevant age, widowhood, or ≥80% disability certificate to local authorities.',
      };
    }

    case 'pmjjby': {
      if (age < 18 || age > 50) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `New enrollment in PMJJBY is permitted for ages 18 to 50 years (your age: ${age}).`,
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You meet the 18–50 age criterion, but an active individual savings bank or post office account is mandatory for the ₹436/year auto-debit.',
          verificationNotes: 'Open a savings account with Aadhaar KYC and submit the PMJJBY consent form.',
        };
      }
      return {
        scheme,
        status: 'potentially_eligible',
        explanation: `You meet the 18–50 entry age (${age} yrs) and have an active bank account for the ₹436/year life cover.`,
      };
    }

    case 'pmsby': {
      if (age < 18 || age > 70) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: `PMSBY accident cover requires age between 18 and 70 years (your age: ${age}).`,
        };
      }
      if (!hasBankAccount) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'You meet the 18–70 age requirement, but a savings bank or post office account is needed for the ₹20/year auto-debit.',
          verificationNotes: 'Open a Jan Dhan or regular savings account to enroll in PMSBY.',
        };
      }
      return {
        scheme,
        status: 'potentially_eligible',
        explanation: `You meet the 18–70 age criterion (${age} yrs) and bank account requirement for ₹20/year ₹2 lakh accident cover.`,
      };
    }

    case 'pmjay': {
      if (age >= 70) {
        return {
          scheme,
          status: 'potentially_eligible',
          explanation: `All senior citizens aged 70 and above (${age} yrs) qualify under the AB PM-JAY Vay Vandana expansion regardless of income, subject to Aadhaar e-KYC.`,
        };
      }
      if (isIncomeTaxPayer && monthlyIncome > 30000) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'AB PM-JAY primarily covers SECC-2011 vulnerable families and state-notified priority households. Verify whether your family appears in State/SECC records.',
          verificationNotes: 'Check family eligibility directly via beneficiary.nha.gov.in using Ration Card / Aadhaar.',
        };
      }
      return {
        scheme,
        status: 'verification_required',
        explanation: `Your household may qualify under SECC-2011 or ${state} State-extended Ration Card criteria; official NHA database verification is required.`,
        verificationNotes: 'Verify your family name at beneficiary.nha.gov.in or an Ayushman Mitra hospital helpdesk.',
      };
    }

    case 'esi': {
      if (age < 18) {
        return {
          scheme,
          status: 'not_eligible',
          explanation: 'ESI applies to working employees (18+ years) in registered establishments.',
        };
      }
      if (isEsicMember) {
        return {
          scheme,
          status: 'potentially_eligible',
          explanation: 'You indicated active ESIC membership, entitling you and your family to full medical care and cash wage protection.',
        };
      }
      if (employmentCategory === 'organized_private' && monthlyIncome <= 21000) {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'Your formal sector wage (≤ ₹21,000/month) fits ESI wage limits, provided your employer’s establishment has 10+ employees under ESIC.',
          verificationNotes: 'Confirm with your employer HR if the establishment is ESIC-registered.',
        };
      }
      return {
        scheme,
        status: 'not_eligible',
        explanation:
          monthlyIncome > 21000
            ? `ESI entry wage ceiling is ₹21,000/month (₹25,000 for PwD); reported income is ₹${monthlyIncome.toLocaleString('en-IN')}.`
            : 'ESI covers formal employees in ESIC-registered establishments, not self-employed or unorganized workers without an ESIC employer.',
      };
    }

    case 'edli': {
      if (isEpfoMember) {
        return {
          scheme,
          status: 'potentially_eligible',
          explanation: 'Active EPFO members are automatically covered under EDLI (₹2.5 lakh to ₹7 lakh life cover) at zero employee cost.',
        };
      }
      if (employmentCategory === 'organized_private') {
        return {
          scheme,
          status: 'verification_required',
          explanation: 'Formal private employees in establishments with 20+ staff are generally covered under EPFO/EDLI; verify UAN activation with your employer.',
          verificationNotes: 'Check your UAN status on epfindia.gov.in.',
        };
      }
      return {
        scheme,
        status: 'not_eligible',
        explanation: 'EDLI life insurance applies exclusively to active EPFO members.',
      };
    }

    default:
      return {
        scheme,
        status: 'verification_required',
        explanation: 'Check official scheme guidelines for detailed eligibility verification.',
      };
  }
}

export function evaluateEligibility(profile: EligibilityProfile): EligibilityResult {
  const potentiallyEligible: EligibilityEvaluationItem[] = [];
  const notEligible: EligibilityEvaluationItem[] = [];
  const verificationRequired: EligibilityEvaluationItem[] = [];

  for (const scheme of ALL_GOVERNMENT_SCHEMES) {
    const result = evaluateSingleScheme(scheme, profile);
    if (result.status === 'potentially_eligible') {
      potentiallyEligible.push(result);
    } else if (result.status === 'not_eligible') {
      notEligible.push(result);
    } else {
      verificationRequired.push(result);
    }
  }

  return {
    potentiallyEligible,
    notEligible,
    verificationRequired,
  };
}

function matchesQuery(haystack: string, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (q.length <= 4 && /^[a-z0-9-]+$/i.test(q)) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}`, 'i').test(haystack);
  }
  return haystack.toLowerCase().includes(q);
}

export function filterSchemes(
  schemes: Scheme[],
  options: {
    query: string;
    category?: SchemeCategory | 'all';
  },
): Scheme[] {
  return schemes.filter((s) => {
    if (options.category && options.category !== 'all' && s.category !== options.category) {
      return false;
    }
    if (!options.query.trim()) return true;
    const haystack = [
      s.name,
      s.shortName,
      s.subCategory,
      s.description,
      s.eligibilitySummary,
      s.contributionOrPremium,
      s.coverageOrPension,
      s.ministryOrRegulator,
      ...s.benefits,
    ].join(' ');
    return matchesQuery(haystack, options.query);
  });
}

export function filterInsurers(
  insurers: InsurerCompany[],
  options: {
    query: string;
    sector?: 'all' | 'public-sector' | 'private';
  },
): InsurerCompany[] {
  return insurers.filter((company) => {
    if (options.sector && options.sector !== 'all' && company.sector !== options.sector) {
      return false;
    }
    if (!options.query.trim()) return true;
    const haystack = [
      company.name,
      company.shortCode,
      company.insuranceCategory,
      company.description,
      ...company.products.map((p) => `${p.name} ${p.type} ${p.coverageNotes}`),
    ].join(' ');
    return matchesQuery(haystack, options.query);
  });
}
