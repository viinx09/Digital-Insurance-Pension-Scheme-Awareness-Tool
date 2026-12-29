import { LanguageCode } from '../types/schemes';

export interface TranslationBundle {
  brandName: string;
  nav: {
    eligibility: string;
    schemes: string;
    compare: string;
    process: string;
    advisor: string;
    initiatives: string;
    checkEligibilityCta: string;
  };
  install: {
    button: string;
    androidButton: string;
    iosInstructions: string;
    browserInstructions: string;
    dismiss: string;
  };
  hero: {
    kicker: string;
    title: string;
    tagline: string;
    description: string;
    btnEligibility: string;
    btnInsurance: string;
    btnPension: string;
    pillarsHeading: string;
    pillars: {
      life: { title: string; subtitle: string };
      health: { title: string; subtitle: string };
      accident: { title: string; subtitle: string };
      pension: { title: string; subtitle: string };
      retirement: { title: string; subtitle: string };
      family: { title: string; subtitle: string };
    };
  };
  searchBar: {
    placeholder: string;
    languageLabel: string;
    lastUpdatedLabel: string;
  };
  leadership: {
    heading: string;
    subheading: string;
  };
  eligibility: {
    heading: string;
    subheading: string;
    disclaimer: string;
    submitBtn: string;
    resetBtn: string;
    categories: {
      potentiallyEligible: string;
      verificationRequired: string;
      notEligible: string;
    };
  };
  explorer: {
    heading: string;
    subheading: string;
    tabs: {
      all: string;
      govPension: string;
      govInsurance: string;
      publicInsurers: string;
      privateInsurers: string;
    };
    sectorFilter: {
      all: string;
      government: string;
      private: string;
    };
    viewDetails: string;
    compareToggle: string;
    compared: string;
  };
  compare: {
    heading: string;
    subheading: string;
    emptyHint: string;
  };
  benefits: {
    heading: string;
    subheading: string;
  };
  process: {
    heading: string;
    subheading: string;
  };
  documents: {
    heading: string;
    subheading: string;
    privacyAlert: string;
  };
  initiatives: {
    heading: string;
    subheading: string;
  };
  help: {
    faqHeading: string;
    contactHeading: string;
    contactSubheading: string;
  };
  advisor: {
    kicker: string;
    heading: string;
    subheading: string;
    chatTab: string;
    voiceTab: string;
    searchHeading: string;
    searchSubheading: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandName: 'Suraksha Setu India',
    nav: {
      eligibility: 'Eligibility',
      schemes: 'Schemes',
      compare: 'Compare',
      process: 'How to Apply',
      advisor: 'AI Advisor',
      initiatives: 'Initiatives',
      checkEligibilityCta: 'Check Eligibility',
    },
    install: {
      button: 'Install app',
      androidButton: 'Download Android APK',
      iosInstructions: 'In Safari, tap Share, then choose Add to Home Screen.',
      browserInstructions: 'Open your browser menu and choose Install app or Add to Home screen.',
      dismiss: 'Got it',
    },
    hero: {
      kicker: 'Public Citizen Awareness Platform · Verified Government & Regulated Schemes',
      title: 'Digital Insurance & Pension Scheme Awareness Tool',
      tagline: 'Know Your Rights. Secure Your Future. Protect Your Family.',
      description:
        'Discover government insurance and pension schemes, check your eligibility and find the right financial protection for your future.',
      btnEligibility: 'Check Your Eligibility',
      btnInsurance: 'Explore Insurance Schemes',
      btnPension: 'Explore Pension Schemes',
      pillarsHeading: 'Six Pillars of Household Financial Protection',
      pillars: {
        life: { title: 'Life Insurance', subtitle: '₹2L–₹25L family death cover' },
        health: { title: 'Health Insurance', subtitle: '₹5L cashless hospital care' },
        accident: { title: 'Accident Insurance', subtitle: '₹2L cover from ₹20/year' },
        pension: { title: 'Pension Benefits', subtitle: '₹3,000–₹5,000 monthly income' },
        retirement: { title: 'Retirement Security', subtitle: 'Portable PRAN & Govt match' },
        family: { title: 'Family Protection', subtitle: 'Spouse & nominee continuity' },
      },
    },
    searchBar: {
      placeholder: 'Type a keyword or scheme to open its page (e.g. eligibility, compare, documents, APY, LIC)...',
      languageLabel: 'Language',
      lastUpdatedLabel: 'Last verified',
    },
    leadership: {
      heading: 'Leadership of India',
      subheading:
        'Constitutional and executive leadership guiding India’s national financial inclusion, universal social security, and citizen welfare mission.',
    },
    eligibility: {
      heading: 'Smart Eligibility Checker',
      subheading:
        'Answer 9 simple questions about your age, work, and accounts to see which schemes match your profile. No Aadhaar or bank numbers are ever collected.',
      disclaimer:
        'Guidance Only: Results reflect published scheme criteria. Final eligibility verification and enrollment approval are strictly determined by the respective government authority, bank, CSC, or insurer.',
      submitBtn: 'Check Eligibility',
      resetBtn: 'Reset Form',
      categories: {
        potentiallyEligible: 'Potentially Eligible',
        verificationRequired: 'Additional Verification Required',
        notEligible: 'Not Eligible',
      },
    },
    explorer: {
      heading: 'Schemes & Insurance Providers Directory',
      subheading:
        'Browse verified Government Pension Schemes, Government Insurance Schemes, Public-Sector Undertakings, and IRDAI-regulated Private Insurers.',
      tabs: {
        all: 'All Schemes & Insurers',
        govPension: 'Govt Pension (7)',
        govInsurance: 'Govt Insurance (5)',
        publicInsurers: 'Public-Sector Insurers (5)',
        privateInsurers: 'Private Insurers (10)',
      },
      sectorFilter: {
        all: 'All Sectors',
        government: 'Government & PSU',
        private: 'Private Sector',
      },
      viewDetails: 'View Full Details',
      compareToggle: 'Compare',
      compared: 'Added to Compare',
    },
    compare: {
      heading: 'Scheme Comparison Tool',
      subheading:
        'Compare two or more government schemes side by side across age limits, contributions, benefits, exclusions, and enrollment steps.',
      emptyHint: 'Select at least 2 schemes using the Compare toggle or checkboxes below to view a side-by-side matrix.',
    },
    benefits: {
      heading: 'Why Social Security Matters for Every Indian Household',
      subheading:
        'Designed for farmers, street vendors, construction workers, daily-wage earners, and families building lasting financial resilience.',
    },
    process: {
      heading: 'Step-by-Step Application Process',
      subheading:
        'Follow these six clear steps to enroll safely through official government portals, banks, or Common Service Centres (CSCs).',
    },
    documents: {
      heading: 'Required Documents Checklist',
      subheading:
        'Keep these standard documents ready before visiting your bank, post office, or Common Service Centre (CSC).',
      privacyAlert:
        'Safety Rule: Never enter or share actual Aadhaar numbers, bank account numbers, PINs, passwords, or OTPs on awareness websites or with unverified callers.',
    },
    initiatives: {
      heading: 'National Government Initiatives',
      subheading:
        'Key national missions expanding social security, digital health protection, and financial literacy across India.',
    },
    help: {
      faqHeading: 'Frequently Asked Questions',
      contactHeading: 'Community Help & Official Helplines',
      contactSubheading:
        'Need assistance enrolling? Reach verified national toll-free helplines or visit your nearest Common Service Centre (CSC) / Bank Mitra.',
    },
    advisor: {
      kicker: 'AI Voice, Multi-Turn Chat & Live Policy Verification',
      heading: 'Suraksha Setu AI Sahayak & Live Policy Updates',
      subheading:
        'Chat across multiple questions, speak live in real time using Gemini Live voice, or verify the latest official government scheme rules via Google Search grounding.',
      chatTab: 'Multi-Turn Chatbot',
      voiceTab: 'Live Voice Call',
      searchHeading: 'Verify Latest Scheme Updates',
      searchSubheading:
        'Check recent government circulars, age-rule updates, and official portal announcements using live Google Search grounding.',
    },
  },
  hi: {
    brandName: 'सुरक्षा सेतु भारत',
    nav: {
      eligibility: 'पात्रता जांचें',
      schemes: 'योजनाएं',
      compare: 'तुलना करें',
      process: 'आवेदन प्रक्रिया',
      advisor: 'AI सहायक',
      initiatives: 'सरकारी पहल',
      checkEligibilityCta: 'पात्रता जांचें',
    },
    install: {
      button: 'ऐप इंस्टॉल करें',
      androidButton: 'Android ऐप डाउनलोड करें',
      iosInstructions: 'Safari में Share टैप करें, फिर Add to Home Screen चुनें।',
      browserInstructions: 'ब्राउज़र मेनू खोलें और Install app या Add to Home screen चुनें।',
      dismiss: 'ठीक है',
    },
    hero: {
      kicker: 'नागरिक जागरूकता मंच · सत्यापित सरकारी एवं विनियमित योजनाएं',
      title: 'डिजिटल बीमा एवं पेंशन योजना जागरूकता उपकरण',
      tagline: 'अपने अधिकार जानें। अपना भविष्य सुरक्षित करें। अपने परिवार की रक्षा करें।',
      description:
        'सरकारी बीमा और पेंशन योजनाओं की जानकारी पाएं, अपनी पात्रता जांचें और अपने परिवार के भविष्य के लिए सही वित्तीय सुरक्षा चुनें।',
      btnEligibility: 'अपनी पात्रता जांचें',
      btnInsurance: 'बीमा योजनाएं देखें',
      btnPension: 'पेंशन योजनाएं देखें',
      pillarsHeading: 'परिवार की वित्तीय सुरक्षा के छह स्तंभ',
      pillars: {
        life: { title: 'जीवन बीमा', subtitle: '₹2 लाख–₹25 लाख जीवन सुरक्षा' },
        health: { title: 'स्वास्थ्य बीमा', subtitle: '₹5 लाख कैशलेस अस्पताल उपचार' },
        accident: { title: 'दुर्घटना बीमा', subtitle: '₹20/वर्ष में ₹2 लाख सुरक्षा' },
        pension: { title: 'पेंशन लाभ', subtitle: '₹3,000–₹5,000 मासिक पेंशन' },
        retirement: { title: 'सेवानिवृत्ति सुरक्षा', subtitle: 'सरकारी योगदान और PRAN खाता' },
        family: { title: 'परिवार सुरक्षा', subtitle: 'जीवनसाथी व नॉमिनी सुरक्षा' },
      },
    },
    searchBar: {
      placeholder: 'पेज या योजना खोलने के लिए शब्द लिखें (जैसे eligibility, compare, APY, PM-SYM, आयुष्मान, LIC)...',
      languageLabel: 'भाषा',
      lastUpdatedLabel: 'अंतिम सत्यापन',
    },
    leadership: {
      heading: 'भारत का नेतृत्व',
      subheading:
        'देश में वित्तीय समावेशन, सार्वभौमिक सामाजिक सुरक्षा और जन-कल्याण योजनाओं का मार्गदर्शन करने वाला राष्ट्रीय नेतृत्व।',
    },
    eligibility: {
      heading: 'स्मार्ट पात्रता जांच (Eligibility Checker)',
      subheading:
        'अपनी आयु, व्यवसाय और बैंक खाते से जुड़े 9 आसान प्रश्न भरें। यहाँ कभी भी आधार या बैंक खाता संख्या नहीं मांगी जाती।',
      disclaimer:
        'केवल मार्गदर्शन: यह परिणाम प्रकाशित सरकारी नियमों पर आधारित हैं। अंतिम पात्रता और स्वीकृति संबंधित सरकारी प्राधिकरण, बैंक या बीमा कंपनी द्वारा तय की जाती है।',
      submitBtn: 'पात्रता जांचें',
      resetBtn: 'फ़ॉर्म रीसेट करें',
      categories: {
        potentiallyEligible: 'संभावित रूप से पात्र',
        verificationRequired: 'अतिरिक्त दस्तावेज़ सत्यापन आवश्यक',
        notEligible: 'पात्र नहीं',
      },
    },
    explorer: {
      heading: 'सरकारी योजनाएं एवं बीमा कंपनियां',
      subheading:
        'सरकारी पेंशन योजनाएं, सरकारी बीमा योजनाएं, सार्वजनिक क्षेत्र की कंपनियां और IRDAI द्वारा विनियमित निजी बीमा कंपनियां देखें।',
      tabs: {
        all: 'सभी योजनाएं एवं कंपनियां',
        govPension: 'सरकारी पेंशन (7)',
        govInsurance: 'सरकारी बीमा (5)',
        publicInsurers: 'सार्वजनिक क्षेत्र (5)',
        privateInsurers: 'निजी बीमा कंपनियां (10)',
      },
      sectorFilter: {
        all: 'सभी क्षेत्र',
        government: 'सरकारी एवं PSU',
        private: 'निजी क्षेत्र',
      },
      viewDetails: 'पूरा विवरण देखें',
      compareToggle: 'तुलना में जोड़ें',
      compared: 'तुलना में जोड़ा गया',
    },
    compare: {
      heading: 'योजना तुलना उपकरण',
      subheading:
        'दो या अधिक योजनाओं की आयु सीमा, अंशदान, पेंशन/बीमा लाभ, अपवाद और आवेदन प्रक्रिया की सीधी तुलना करें।',
      emptyHint: 'तुलना तालिका देखने के लिए कम से कम 2 योजनाएं चुनें।',
    },
    benefits: {
      heading: 'हर भारतीय परिवार के लिए सामाजिक सुरक्षा क्यों आवश्यक है',
      subheading:
        'किसानों, रेहड़ी-पटरी विक्रेताओं, निर्माण श्रमिकों, दिहाड़ी मजदूरों और कम आय वाले परिवारों के सुरक्षित भविष्य के लिए।',
    },
    process: {
      heading: 'चरण-दर-चरण आवेदन प्रक्रिया',
      subheading:
        'अधिकृत सरकारी पोर्टल, बैंक या कॉमन सर्विस सेंटर (CSC) के माध्यम से सुरक्षित नामांकन के 6 सरल चरण।',
    },
    documents: {
      heading: 'आवश्यक दस्तावेज़ सूची',
      subheading:
        'बैंक, डाकघर या नजदीकी CSC केंद्र जाने से पहले ये आवश्यक दस्तावेज़ तैयार रखें।',
      privacyAlert:
        'सुरक्षा नियम: जागरूकता वेबसाइट या किसी अनजान व्यक्ति के साथ कभी भी आधार नंबर, बैंक खाता संख्या, पासवर्ड या OTP साझा न करें।',
    },
    initiatives: {
      heading: 'प्रमुख सरकारी पहल',
      subheading:
        'असंगठित श्रमिकों, स्वास्थ्य सुरक्षा और पेंशन जागरूकता को बढ़ाने वाले राष्ट्रीय मिशन।',
    },
    help: {
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      contactHeading: 'सहायता एवं आधिकारिक हेल्पलाइन',
      contactSubheading:
        'नामांकन में सहायता के लिए आधिकारिक टोल-फ्री हेल्पलाइन पर संपर्क करें या नजदीकी CSC / बैंक मित्र से मिलें।',
    },
    advisor: {
      kicker: 'AI वॉइस कॉल, चैटबॉट और लाइव सरकारी अपडेट',
      heading: 'सुरक्षा सेतु AI सहायक एवं ताज़ा योजना अपडेट',
      subheading:
        'बीमा और पेंशन से जुड़े सवाल पूछें, Gemini Live से सीधी बातचीत करें, या Google Search से ताज़ा सरकारी नियम सत्यापित करें।',
      chatTab: 'AI चैटबॉट',
      voiceTab: 'लाइव वॉइस कॉल',
      searchHeading: 'ताज़ा योजना अपडेट सत्यापित करें',
      searchSubheading:
        'Google Search के माध्यम से नवीनतम सरकारी परिपत्र, आयु नियम और आधिकारिक पोर्टल जानकारी जांचें।',
    },
  },
  kn: {
    brandName: 'ಸುರಕ್ಷಾ ಸೇತು ಭಾರತ',
    nav: {
      eligibility: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
      schemes: 'ಯೋಜನೆಗಳು',
      compare: 'ಹೋಲಿಕೆ',
      process: 'ಅರ್ಜಿ ವಿಧಾನ',
      advisor: 'AI ಸಹಾಯಕ',
      initiatives: 'ಉಪಕ್ರಮಗಳು',
      checkEligibilityCta: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    },
    install: {
      button: 'ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಿ',
      androidButton: 'Android ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      iosInstructions: 'Safari ನಲ್ಲಿ Share ಒತ್ತಿ, ನಂತರ Add to Home Screen ಆಯ್ಕೆಮಾಡಿ.',
      browserInstructions: 'ಬ್ರೌಸರ್ ಮೆನು ತೆರೆಯಿರಿ ಮತ್ತು Install app ಅಥವಾ Add to Home screen ಆಯ್ಕೆಮಾಡಿ.',
      dismiss: 'ಸರಿ',
    },
    hero: {
      kicker: 'ನಾಗರಿಕ ಜಾಗೃತಿ ವೇದಿಕೆ · ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಮತ್ತು ನಿಯಂತ್ರಿತ ಯೋಜನೆಗಳು',
      title: 'ಡಿಜಿಟಲ್ ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಯೋಜನೆ ಜಾಗೃತಿ ಸಾಧನ',
      tagline: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ. ಭವಿಷ್ಯವನ್ನು ಭದ್ರಪಡಿಸಿ. ಕುಟುಂಬವನ್ನು ರಕ್ಷಿಸಿ.',
      description:
        'ಸರ್ಕಾರಿ ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ, ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಭವಿಷ್ಯಕ್ಕೆ ಸರಿಯಾದ ಆರ್ಥಿಕ ರಕ್ಷಣೆಯನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
      btnEligibility: 'ನಿಮ್ಮ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
      btnInsurance: 'ವಿಮಾ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
      btnPension: 'ಪಿಂಚಣಿ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
      pillarsHeading: 'ಕುಟುಂಬದ ಆರ್ಥಿಕ ಭದ್ರತೆಯ ಆರು ಸ್ತಂಭಗಳು',
      pillars: {
        life: { title: 'ಜೀವ ವಿಮೆ', subtitle: '₹2L–₹25L ಕುಟುಂಬ ಜೀವ ರಕ್ಷಣೆ' },
        health: { title: 'ಆರೋಗ್ಯ ವಿಮೆ', subtitle: '₹5L ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ' },
        accident: { title: 'ಅಪಘಾತ ವಿಮೆ', subtitle: 'ವರ್ಷಕ್ಕೆ ₹20 ರಲ್ಲಿ ₹2L ರಕ್ಷಣೆ' },
        pension: { title: 'ಪಿಂಚಣಿ ಸೌಲಭ್ಯ', subtitle: 'ತಿಂಗಳಿಗೆ ₹3,000–₹5,000 ಪಿಂಚಣಿ' },
        retirement: { title: 'ನಿವೃತ್ತಿ ಭದ್ರತೆ', subtitle: 'ಸರ್ಕಾರಿ ಕೊಡುಗೆ ಮತ್ತು PRAN ಖಾತೆ' },
        family: { title: 'ಕುಟುಂಬ ರಕ್ಷಣೆ', subtitle: 'ಸಂಗಾತಿ ಮತ್ತು ನಾಮಿನಿ ಭದ್ರತೆ' },
      },
    },
    searchBar: {
      placeholder: 'ಪುಟ ಅಥವಾ ಯೋಜನೆ ತೆರೆಯಲು ಪದ ಟೈಪ್ ಮಾಡಿ (ಉದಾ. eligibility, compare, APY, PM-SYM, LIC)...',
      languageLabel: 'ಭಾಷೆ',
      lastUpdatedLabel: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
    },
    leadership: {
      heading: 'ಭಾರತದ ನಾಯಕತ್ವ',
      subheading:
        'ಭಾರತದ ಆರ್ಥಿಕ ಸೇರ್ಪಡೆ, ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ನಾಗರಿಕ ಕಲ್ಯಾಣ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ರಾಷ್ಟ್ರೀಯ ನಾಯಕತ್ವ.',
    },
    eligibility: {
      heading: 'ಸ್ಮಾರ್ಟ್ ಅರ್ಹತೆ ಪರಿಶೀಲಕ',
      subheading:
        'ನಿಮ್ಮ ವಯಸ್ಸು, ವೃತ್ತಿ ಮತ್ತು ಖಾತೆಗಳ ಕುರಿತು 9 ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ಇಲ್ಲಿ ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      disclaimer:
        'ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ: ಫಲಿತಾಂಶಗಳು ಪ್ರಕಟಿತ ಸರ್ಕಾರಿ ನಿಯಮಗಳನ್ನು ಆಧರಿಸಿವೆ. ಅಂತಿಮ ಅನುಮೋದನೆಯನ್ನು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರ, ಬ್ಯಾಂಕ್ ಅಥವಾ ವಿಮಾ ಸಂಸ್ಥೆ ನಿರ್ಧರಿಸುತ್ತದೆ.',
      submitBtn: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
      resetBtn: 'ಮರುಹೊಂದಿಸಿ',
      categories: {
        potentiallyEligible: 'ಸಂಭಾವ್ಯ ಅರ್ಹತೆ ಇದೆ',
        verificationRequired: 'ಹೆಚ್ಚುವರಿ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
        notEligible: 'ಅರ್ಹತೆ ಇಲ್ಲ',
      },
    },
    explorer: {
      heading: 'ಯೋಜನೆಗಳು ಮತ್ತು ವಿಮಾ ಸಂಸ್ಥೆಗಳ ಕೈಪಿಡಿ',
      subheading:
        'ಸರ್ಕಾರಿ ಪಿಂಚಣಿ ಯೋಜನೆಗಳು, ಸರ್ಕಾರಿ ವಿಮಾ ಯೋಜನೆಗಳು, ಸಾರ್ವಜನಿಕ ವಲಯದ ಮತ್ತು IRDAI ನಿಯಂತ್ರಿತ ಖಾಸಗಿ ವಿಮಾ ಕಂಪನಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
      tabs: {
        all: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು ಮತ್ತು ಸಂಸ್ಥೆಗಳು',
        govPension: 'ಸರ್ಕಾರಿ ಪಿಂಚಣಿ (7)',
        govInsurance: 'ಸರ್ಕಾರಿ ವಿಮೆ (5)',
        publicInsurers: 'ಸಾರ್ವಜನಿಕ ವಲಯ (5)',
        privateInsurers: 'ಖಾಸಗಿ ವಿಮೆ (10)',
      },
      sectorFilter: {
        all: 'ಎಲ್ಲಾ ವಲಯಗಳು',
        government: 'ಸರ್ಕಾರಿ ಮತ್ತು PSU',
        private: 'ಖಾಸಗಿ ವಲಯ',
      },
      viewDetails: 'ಪೂರ್ಣ ವಿವರ ನೋಡಿ',
      compareToggle: 'ಹೋಲಿಕೆಗೆ ಸೇರಿಸಿ',
      compared: 'ಹೋಲಿಕೆಗೆ ಸೇರಿಸಲಾಗಿದೆ',
    },
    compare: {
      heading: 'ಯೋಜನೆ ಹೋಲಿಕೆ ಸಾಧನ',
      subheading:
        'ಎರಡು ಅಥವಾ ಹೆಚ್ಚಿನ ಯೋಜನೆಗಳ ವಯೋಮಿತಿ, ವಂತಿಗೆ, ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಅರ್ಜಿ ವಿಧಾನವನ್ನು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಹೋಲಿಸಿ.',
      emptyHint: 'ಹೋಲಿಕೆ ಪಟ್ಟಿಯನ್ನು ನೋಡಲು ಕನಿಷ್ಠ 2 ಯೋಜನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    },
    benefits: {
      heading: 'ಪ್ರತಿ ಭಾರತೀಯ ಕುಟುಂಬಕ್ಕೂ ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಏಕೆ ಮುಖ್ಯ',
      subheading:
        'ರೈತರು, ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು, ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು, ದಿನಗೂಲಿ ನೌಕರರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಆರ್ಥಿಕ ಸ್ವಾವಲಂಬನೆಗಾಗಿ.',
    },
    process: {
      heading: 'ಹಂತ-ಹಂತದ ಅರ್ಜಿ ವಿಧಾನ',
      subheading:
        'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು, ಬ್ಯಾಂಕ್‌ಗಳು ಅಥವಾ ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರಗಳ (CSC) ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ನೋಂದಾಯಿಸಲು 6 ಸರಳ ಹಂತಗಳು.',
    },
    documents: {
      heading: 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
      subheading:
        'ಬ್ಯಾಂಕ್, ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಹತ್ತಿರದ CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಈ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ.',
      privacyAlert:
        'ಸುರಕ್ಷತಾ ನಿಯಮ: ಜಾಗೃತಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಅಥವಾ ಅಪರಿಚಿತ ಕರೆಗಳಲ್ಲಿ ಎಂದಿಗೂ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    initiatives: {
      heading: 'ರಾಷ್ಟ್ರೀಯ ಸರ್ಕಾರಿ ಉಪಕ್ರಮಗಳು',
      subheading:
        'ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರ ಕಲ್ಯಾಣ, ಆರೋಗ್ಯ ರಕ್ಷಣೆ ಮತ್ತು ಆರ್ಥಿಕ ಸೇರ್ಪಡೆಯನ್ನು ವಿಸ್ತರಿಸುವ ಪ್ರಮುಖ ರಾಷ್ಟ್ರೀಯ ಅಭಿಯಾನಗಳು.',
    },
    help: {
      faqHeading: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
      contactHeading: 'ಸಹಾಯ ಮತ್ತು ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ',
      contactSubheading:
        'ನೋಂದಣಿಗೆ ಸಹಾಯ ಬೇಕಿದ್ದರೆ ಅಧಿಕೃತ ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ CSC / ಬ್ಯಾಂಕ್ ಮಿತ್ರರನ್ನು ಭೇಟಿ ಮಾಡಿ.',
    },
    advisor: {
      kicker: 'AI ಧ್ವನಿ ಕರೆ, ಚಾಟ್‌ಬಾಟ್ ಮತ್ತು ಲೈವ್ ಸರ್ಕಾರಿ ನವೀಕರಣಗಳು',
      heading: 'ಸುರಕ್ಷಾ ಸೇತು AI ಸಹಾಯಕ ಮತ್ತು ಇತ್ತೀಚಿನ ಯೋಜನೆ ಮಾಹಿತಿ',
      subheading:
        'ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಬಹು-ಹಂತದ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ, Gemini Live ಮೂಲಕ ನೇರವಾಗಿ ಮಾತನಾಡಿ, ಅಥವಾ Google Search ಮೂಲಕ ಇತ್ತೀಚಿನ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      chatTab: 'AI ಚಾಟ್‌ಬಾಟ್',
      voiceTab: 'ಲೈವ್ ಧ್ವನಿ ಕರೆ',
      searchHeading: 'ಇತ್ತೀಚಿನ ಯೋಜನೆ ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
      searchSubheading:
        'Google Search ಬಳಸಿ ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ಸುತ್ತೋಲೆಗಳು, ವಯೋಮಿತಿ ನಿಯಮಗಳು ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    },
  },
};
