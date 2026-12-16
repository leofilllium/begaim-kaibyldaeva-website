export interface CustomTabItem {
  id: string;
  heading: string;
  meta?: string;
  body: string;
}

export type BlockType = 'text' | 'cards' | 'timeline' | 'callout' | 'image';

export interface PageBlock {
  id: string;
  type: BlockType;
  title: string;
  subtitle?: string;
  body?: string;
  badge?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  imageUrl?: string;
  imageCaption?: string;
  entries?: {
    id: string;
    heading: string;
    meta?: string;
    description: string;
    linkUrl?: string;
  }[];
}

export interface CustomTab {
  id: string;
  label: string;
  subtitle: string;
  visible?: boolean;
  items: CustomTabItem[];
  blocks?: PageBlock[];
}

export interface AppointmentYear {
  year: string;
  cases: {
    role: string;
    institution: string;
    count: string;
  }[];
}

export interface ExperienceRole {
  period: string;
  organization: string;
  location?: string;
  role: string;
  highlights?: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  focus?: string;
}

export interface DocumentAttachment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fileUrl: string;
  fileName: string;
  meta: string;
}

export interface ProfileData {
  media?: {
    heroPortrait: string;
    aboutPortrait: string;
  };
  name: {
    first: string;
    middle: string;
    last: string;
    full: string;
    credential: string;
  };
  headline: string;
  rolesLine: string[];
  affiliationsHighlight: string[];
  heroSummary: string;
  bioParagraphs: string[];
  stats: {
    value: string;
    label: string;
  }[];
  contact: {
    email: string;
    phones: { number: string; region: string }[];
    locations: string;
    social: {
      linkedin: string;
      instagram: string;
      orcid: string;
    };
  };
  corePracticeAreas: {
    title: string;
    category: 'LegalTech & IT' | 'Arbitration & ADR' | 'Corporate & Cross-Border';
  }[];
  executiveEducation: {
    title: string;
    institution: string;
    year: string;
    topics: string[];
  };
  arbitrationInstitutions: string[];
  memberships: string[];
  appointmentsSummary: {
    total: number;
    periodLabel: string;
    subtitle: string;
    byYear: AppointmentYear[];
  };
  legalExperienceHighlights: string[];
  mediationHighlights: string[];
  trainingHighlights: string[];
  academicHighlights: string[];
  workHistory: ExperienceRole[];
  education: EducationItem[];
  certification: string;
  speakingEngagements: string[];
  mootJudging: string[];
  publications: string[];
  languages: { language: string; level: string }[];
  documents: DocumentAttachment[];
  customTabs: CustomTab[];
}

export const defaultProfileData: ProfileData = {
  "media": {
    "heroPortrait": "/images/portrait-hero.jpg",
    "aboutPortrait": "/images/portrait-about.jpg"
  },
  "name": {
    "first": "Begaim",
    "middle": "Mukhitovna",
    "last": "Kaibyldaeva",
    "full": "Begaim Mukhitovna Kaibyldaeva",
    "credential": "MCIArb"
  },
  "headline": "International Arbitrator, LegalTech & IT Law Expert",
  "rolesLine": [
    "Dispute Resolution Lawyer",
    "Arbitrator",
    "Mediation & ADR Trainer",
    "International Speaker & Guest Lecturer"
  ],
  "affiliationsHighlight": [
    "PhD Candidate, Tashkent State University of Law",
    "Fellow, Oxford–UNESCO AI, Justice and the Rule of Law (2026)"
  ],
  "heroSummary": "Independent arbitrator and legal advisor specializing in international commercial arbitration, LegalTech, AI regulation, and cybersecurity across Central Asia and global jurisdictions.",
  "bioParagraphs": [
    "Legal consultant and dispute resolution practitioner with extensive experience in LegalTech, cybersecurity, IT law, artificial intelligence regulation, and digital transformation. Advises businesses on technology-driven projects, contractual risk management, data protection, cybersecurity compliance, and cross-border disputes.",
    "Professional experience includes legal advisory for IT infrastructure projects, SaaS and software licensing arrangements, and Fintech and innovation-related transactions, alongside active participation in international forums, executive programs, and academic events as a speaker and guest lecturer.",
    "Serving since 2018 as an arbitrator under major institutional arbitration frameworks, with parallel experience in legal analysis, contractual advisory, and dispute support dating back to 2012."
  ],
  "stats": [
    {
      "value": "35",
      "label": "Arbitral Appointments (Past 5 Years)"
    },
    {
      "value": "14+",
      "label": "Years in Legal Advisory & Dispute Support"
    },
    {
      "value": "9",
      "label": "International Arbitration Panels"
    },
    {
      "value": "2",
      "label": "Jurisdictions (Uzbekistan & Kyrgyzstan)"
    }
  ],
  "contact": {
    "email": "begaimkaibyldaeva@gmail.com",
    "phones": [
      {
        "number": "+996 552 708701",
        "region": "Kyrgyzstan"
      },
      {
        "number": "+998 90 8104289",
        "region": "Uzbekistan"
      }
    ],
    "locations": "Tashkent, Uzbekistan & Bishkek, Kyrgyzstan",
    "social": {
      "linkedin": "https://www.linkedin.com/search/results/all/?keywords=Begaim%20Kaibyldaeva",
      "instagram": "https://www.instagram.com/",
      "orcid": "https://orcid.org/0009-0003-0178-7677"
    }
  },
  "corePracticeAreas": [
    {
      "title": "Strategic Legal Consulting for Technology-Driven Businesses",
      "category": "LegalTech & IT"
    },
    {
      "title": "LegalTech, AI Regulation & Digital Transformation Advisory",
      "category": "LegalTech & IT"
    },
    {
      "title": "Cybersecurity, Information Security & Data Protection Advisory",
      "category": "LegalTech & IT"
    },
    {
      "title": "IT Law, SaaS Agreements & Technology Transactions",
      "category": "LegalTech & IT"
    },
    {
      "title": "Fintech & Innovation Sector Consulting",
      "category": "LegalTech & IT"
    },
    {
      "title": "Contractual Structuring, Risk Allocation & Regulatory Compliance",
      "category": "Corporate & Cross-Border"
    },
    {
      "title": "Cross-Border Commercial Advisory & Corporate Legal Support",
      "category": "Corporate & Cross-Border"
    },
    {
      "title": "International Commercial Arbitration & Dispute Resolution",
      "category": "Arbitration & ADR"
    },
    {
      "title": "Mediation Development & Access to Justice",
      "category": "Arbitration & ADR"
    }
  ],
  "executiveEducation": {
    "title": "Oxford–UNESCO Programme: AI, Justice, and the Rule of Law",
    "institution": "Oxford Saïd Business School & UNESCO",
    "year": "2026",
    "topics": [
      "AI Governance",
      "AI Literacy",
      "Academic Integrity",
      "Human Rights",
      "Algorithmic Accountability",
      "Transparency & Fairness",
      "Judicial Governance",
      "Access to Justice",
      "Responsible Use of Generative AI"
    ]
  },
  "arbitrationInstitutions": [
    "International Commercial Arbitration Court at the Chamber of Commerce and Industry of Uzbekistan (ICAC CCI Uzbekistan)",
    "London Court of International Arbitration (LCIA)",
    "SCC Arbitration Institute (Stockholm)",
    "HKIAC (Hong Kong International Arbitration Center)",
    "MICADR (Musaliha International Center for Arbitration and Dispute Resolution)",
    "International Commercial Arbitration at the CCI of the Republic of Tajikistan",
    "Kazakhstan International Arbitration",
    "Arbitration Centre at the Russian Union of Industrialists and Entrepreneurs",
    "Kovise Foundation Conflict Resolution International (KFCRI)"
  ],
  "memberships": [
    "MCIArb (Chartered Institute of Arbitrators)",
    "ArbitralWomen",
    "LCIA Users' Councils",
    "International Bar Association (IBA)",
    "American Bar Association (ABA)",
    "Dutch Arbitration Association",
    "Resident of the Central Asian Association for Artificial Intelligence, AI Woman & AI Ambassador",
    "IT-PARK Uzbekistan",
    "Group Advisor, Young ICCA (2026–2027)",
    "Country Coordinator (Kyrgyzstan), World Atlas of Arbitration (2026)",
    "Baku Arbitration Centre, Expert Directory – Technology and Innovation"
  ],
  "appointmentsSummary": {
    "total": 35,
    "periodLabel": "Past 5 Years (2020–2025)",
    "subtitle": "International Arbitrator | CIArb Membership Application Record",
    "byYear": [
      {
        "year": "2025",
        "cases": [
          {
            "role": "Sole Arbitrator",
            "institution": "International Commercial Arbitration Court at the CCI of Uzbekistan",
            "count": "1 case"
          }
        ]
      },
      {
        "year": "2024",
        "cases": [
          {
            "role": "Presiding Arbitrator",
            "institution": "International Commercial Arbitration Court at the CCI of Uzbekistan",
            "count": "1 case"
          },
          {
            "role": "Sole Arbitrator",
            "institution": "International Commercial Arbitration Court at the CCI of Uzbekistan",
            "count": "1 case"
          }
        ]
      },
      {
        "year": "2023",
        "cases": [
          {
            "role": "Sole Arbitrator",
            "institution": "Central Asian International Arbitration Court (CACIA)",
            "count": "1 case"
          },
          {
            "role": "Presiding Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          },
          {
            "role": "Sole Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          }
        ]
      },
      {
        "year": "2022",
        "cases": [
          {
            "role": "Sole Arbitrator",
            "institution": "Central Asian International Arbitration Court (CACIA)",
            "count": "1 case"
          },
          {
            "role": "Presiding Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          },
          {
            "role": "Sole Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          }
        ]
      },
      {
        "year": "2021",
        "cases": [
          {
            "role": "Sole Arbitrator",
            "institution": "Central Asian International Arbitration Court (CACIA)",
            "count": "1 case"
          },
          {
            "role": "Sole Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          },
          {
            "role": "Presiding Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          }
        ]
      },
      {
        "year": "2020",
        "cases": [
          {
            "role": "Sole Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          },
          {
            "role": "Presiding Arbitrator",
            "institution": "International Court of Arbitration at the CCI of the Kyrgyz Republic",
            "count": "1 case"
          }
        ]
      }
    ]
  },
  "legalExperienceHighlights": [
    "Strategic legal consulting for technology-driven businesses and innovative projects",
    "Legal consulting on cybersecurity, information security, and data protection matters",
    "Contract drafting, review, and risk assessment for technology and commercial transactions",
    "Legal support for SaaS, software licensing, and digital service agreements",
    "Regulatory and compliance advisory for IT, fintech, and innovation sectors",
    "Cross-border legal coordination and international commercial advisory",
    "Dispute prevention strategies, contractual risk management, and legal assessment",
    "Preparation and analysis of legal opinions, compliance documentation, and contractual frameworks"
  ],
  "mediationHighlights": [
    "Development and promotion of Alternative Dispute Resolution (ADR) mechanisms across Central Asia",
    "Delivery of professional trainings, lectures, and educational sessions on mediation, arbitration, and access to justice",
    "Participation in regional discussions dedicated to strengthening ADR ecosystems and judicial capacity building",
    "Promoting mediation as a complementary mechanism to improve access to justice and reduce court workload"
  ],
  "trainingHighlights": [
    "Conducted training at the Chamber of Commerce and Industry of Tajikistan on ADR mechanisms for CCI members",
    "Delivered lectures and professional sessions on arbitration, mediation, and access to justice for international audiences",
    "Speaker in international ADR programmes and webinars organised by leading institutions"
  ],
  "academicHighlights": [
    "Academic research and legal analysis in LegalTech, AI regulation, and cybersecurity law",
    "Preparation of scholarly articles and professional publications",
    "Evidence-based writing, argumentation, and literature review",
    "Critical assessment of AI-generated content and responsible use of generative AI tools"
  ],
  "workHistory": [
    {
      "period": "2024 – Present",
      "organization": "ICLOUD",
      "location": "Uzbekistan",
      "role": "Founder & CEO",
      "highlights": [
        "Lead cross-border IT, LegalTech, AI, and digital consulting activities across Uzbekistan and international jurisdictions.",
        "Advise on commercial contracts, technology services, software licensing, SaaS arrangements, data protection, and cybersecurity.",
        "Coordinate legal, commercial, and technical aspects of digital platform projects and deliver lectures on AI governance and technology law."
      ]
    },
    {
      "period": "2024 – Present",
      "organization": "Bekem Soft",
      "location": "Kyrgyzstan",
      "role": "Founder"
    },
    {
      "period": "2017 – Present",
      "organization": "Business Soft",
      "location": "Kyrgyzstan",
      "role": "Founder & CEO",
      "highlights": [
        "Lead strategic, contractual, and operational management of a technology company delivering software, SaaS, and digital automation solutions.",
        "Coordinate multidisciplinary teams of software developers, analysts, implementation specialists, and legal advisers.",
        "Participate in design and implementation of healthcare information systems, SLA structuring, risk allocation, and client training."
      ]
    },
    {
      "period": "2015 – 2017",
      "organization": "Mobile Service Group",
      "role": "Managing Director & Consultant"
    },
    {
      "period": "2014 – 2015",
      "organization": "Baidamar",
      "role": "Lawyer & Interpreter"
    },
    {
      "period": "2012 – 2014",
      "organization": "Honorary Consulate of Norway",
      "role": "Assistant to the Honorary Consul"
    },
    {
      "period": "2011 – 2014",
      "organization": "Law Firm \"Partner\"",
      "role": "Lawyer & Interpreter"
    },
    {
      "period": "2010 – 2011",
      "organization": "UniCredit Bank",
      "role": "Translator / Interpreter"
    },
    {
      "period": "2008 – 2010",
      "organization": "Translation and Consulting Company",
      "role": "Translator & Consultant"
    },
    {
      "period": "2007 – 2008",
      "organization": "Swimming Federation",
      "role": "Assistant to the President & Translator"
    },
    {
      "period": "2004 – 2008",
      "organization": "State and International Organizations",
      "role": "Legal & Institutional Practice"
    }
  ],
  "education": [
    {
      "period": "2025 – Present",
      "institution": "Tashkent State University of Law",
      "degree": "PhD Candidate (in progress)",
      "focus": "Research focus: International Commercial Arbitration, LegalTech and Cybersecurity Law"
    },
    {
      "period": "2009 – 2012",
      "institution": "Academy of the Ministry of Internal Affairs named after Major General E. A. Aliev",
      "degree": "Master's Degree in Law"
    },
    {
      "period": "2003 – 2008",
      "institution": "Kyrgyz National University named after Zh. Balasagyn",
      "degree": "Master's Degree in Linguistics and New Information Technologies"
    }
  ],
  "certification": "Specialization in Arbitration and Mediation — Advanced training in international arbitration and alternative dispute resolution (ADR).",
  "speakingEngagements": [
    "Tashkent Law Spring",
    "Webinar \"Beyond Human Limits: How AI is Redefining Efficiency in ADR\", Global South ADR Thirunaal/Day",
    "Webinar \"Resolving Cross-Border Construction Disputes: The Evolving Role of ADR\"",
    "Round table series on ADR Development in Central Asia",
    "Lagos Multi-Door Courthouse (LMDC) ADR Conference",
    "2nd Annual Multi-Door Courthouse & ADR Stakeholders Summit",
    "SAAROSH ADR Center Webinars and Trainings",
    "TIAC, Arbitration Week"
  ],
  "mootJudging": [
    "TIAC Nikonov International Tech Moot 2025 — Arbitrator and Assessor",
    "The 34th Willem C. Vis International Commercial Arbitration Moot — Arbitrator",
    "The 2025 IntLaw Cup"
  ],
  "publications": [
    "KFCRI Monthly Newsletter — Red Flags and Ethical Challenges of AI in International Arbitration",
    "AIADR Newsletter — Dissenting Opinion of an Arbitrator in the Context of Artificial Intelligence",
    "International Almanac – Soft Law — Article on Artificial Intelligence",
    "Jurisdictional Contribution to the World Atlas of Arbitration 2025 Survey",
    "Asian Institute of Alternative Dispute Resolution — ADR CENTURION",
    "Annual Collection of Articles of the ICA CCI KR",
    "Lagos Court of Arbitration",
    "Tashkent International Arbitration Court",
    "Commercial Magazines of Kyrgyzstan",
    "Guest lecturer at universities on LegalTech and Artificial Intelligence"
  ],
  "languages": [
    {
      "language": "English",
      "level": "Professional Working Proficiency"
    },
    {
      "language": "Russian",
      "level": "Native / Fluent"
    }
  ],
  "documents": [
    {
      "id": "cv",
      "title": "Curriculum Vitae (Full)",
      "subtitle": "Complete Academic, LegalTech & Arbitration Profile",
      "description": "Comprehensive 5-page CV detailing core practice areas, institutional arbitration panels, executive education, work experience, speaking engagements, and publications.",
      "fileUrl": "/documents/Begaim_Kaibyldaeva_CV.pdf",
      "fileName": "Begaim_Kaibyldaeva_CV.pdf",
      "meta": "PDF Document · 5 Pages"
    }
  ],
  "customTabs": []
};
