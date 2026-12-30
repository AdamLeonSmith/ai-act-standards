// Configuration: Define which articles map to which standards
const mappings = [
    { article: 'art9', standards: ['prEN18228'] },
    { article: 'art10', standards: ['prEN18229-1', 'prEN18229-2'] },
    { article: 'art11', standards: ['prEN18286'] },
    { article: 'art12', standards: ['prEN18229-3'] },
    { article: 'art13', standards: ['prEN18229-4'] },
    { article: 'art14', standards: ['prEN18229-5'] },
    { article: 'art15', standards: ['prEN18229-6', 'prEN18229-7', 'prEN18229-8'] },
    { article: 'art17', standards: ['prEN18286'] }
];

// AI Act articles configuration
const articles = [
    {
        id: 'art9',
        title: 'Art 9 - Risk Management System',
        icon: 'fa-triangle-exclamation',
        color: '#dc2626',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-9/',
        substackLinks: []
    },
    {
        id: 'art10',
        title: 'Art 10 - Data and Data Governance',
        icon: 'fa-database',
        color: '#7c3aed',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-10/',
        substackLinks: []
    },
    {
        id: 'art11',
        title: 'Art 11 – Technical Documentation',
        icon: 'fa-file-lines',
        color: '#0e7490',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-11/',
        substackLinks: []
    },
    {
        id: 'art12',
        title: 'Art 12 - Record-Keeping',
        icon: 'fa-folder-open',
        color: '#0891b2',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12/',
        substackLinks: []
    },
    {
        id: 'art13',
        title: 'Art 13 - Transparency and Provision of Information to Deployers',
        icon: 'fa-eye',
        color: '#2563eb',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-13/',
        substackLinks: [{ label: 'Related standard analysis', url: 'https://adamleonsmith.substack.com/p/using-en-isoiec-12792-to-help-with?r=5t4jd8' }]
    },
    {
        id: 'art14',
        title: 'Art 14 - Human Oversight',
        icon: 'fa-user-shield',
        color: '#7c2d12',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14/',
        substackLinks: []
    },
    {
        id: 'art15',
        title: 'Art 15 – Accuracy, Robustness and Cybersecurity',
        icon: 'fa-shield-halved',
        color: '#059669',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-15/',
        substackLinks: [
            { label: 'Cybersecurity standards comparison', url: 'https://adamleonsmith.substack.com/p/which-standard-to-use-for-the-cybersecurity?r=5t4jd8' },
            { label: 'Task-level assurance', url: 'https://adamleonsmith.substack.com/p/task-level-ai-assurance?r=5t4jd8' }
        ]
    },
    {
        id: 'art17',
        title: 'Art 17 – Quality Management System',
        icon: 'fa-award',
        color: '#d97706',
        aiActUrl: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-17/',
        substackLinks: []
    }
];

// Harmonised standards configuration
const standards = [
    {
        id: 'prEN18228',
        code: 'prEN 18228',
        title: 'AI Risk Management',
        stage: 40,
        scope: 'This document specifies requirements and provides guidance for risk management of AI systems. It specifies terminology, principles and a process for risk management. The process described in this document intends to assist providers of AI systems to identify the hazards associated with the AI systems, to estimate and evaluate the associated risks, to control these risks, and to monitor the effectiveness of the controls. The process described in this document applies to risks to health, safety and fundamental rights associated with an AI system. The process described in this document is applied throughout the life cycle of the AI system. This document requires providers to establish objective criteria for risk acceptability but does not specify acceptable risk levels. This document is intended for use by organizations providing AI systems, regardless of their size, nature or location. This document is not intended for managing risk faced by organizations. This document is intended to support the organization in meeting applicable regulatory requirements.',
        substackLinks: [{ label: 'Analysis', url: 'https://adamleonsmith.substack.com/p/pren-18228-heads-to-enquiry-the-product' }],
    },
    {
        id: 'prEN18229-1',
        code: 'prEN 18229-1',
        formerly: 'prEN 18284',
        title: 'AI system requirements – Part 1: Quality and governance of data sets in AI',
        stage: 40,
        scope: 'This document provides guidance and requirements for the creation and management of datasets in the context of AI, including design choices, data collection and preparation. It defines metrics and methodology to assess dataset quality characteristics such as representativeness, relevance, completeness and correctness. This encompasses consideration of any data, including training data, validation data and test data, and to be used in conjunction with any AI technology.',
        substackLinks: [{label:'Analysis', url:'https://adamleonsmith.substack.com/p/your-test-data-is-your-evidence-inside'}]
    },
    {
        id: 'prEN18229-2',
        code: 'prEN 18229-2',
        formerly: 'prEN 18283',
        title: 'AI system requirements – Part 2: Concepts, measures and requirements for managing bias in AI systems',
        referencedBy: ['prEN18229-1'],
        stage: 40,
        scope: 'This document defines concepts, measures and requirements for assessment and treatment of bias in AI systems. This includes bias unwanted by the AI Provider and AI Deployer according to their specification of the AI system, in the context of the AI Act. This encompasses consideration of data bias including any data used to build or assess the AI system, but also system or model bias that can result from algorithmic factors, such as algorithm design choices.',
        substackLinks: [{label:'Analysis', url:'https://adamleonsmith.substack.com/p/the-cenclc-standard-pren-18283-artificial'}]
    },
    {
        id: 'prEN18229-3',
        code: 'prEN 18229-3',
        formerly: 'prEN 18229-1',
        title: 'AI system requirements – Part 3: Logging',
        stage: 40,
        scope: 'This document provides terminology, concepts, requirements, and guidance for logging of AI systems. It is primarily intended for organizations placing on the market or putting into service AI systems and is not specific to any particular sector.',
        substackLinks: [{label:'Analysis', url:'https://open.substack.com/pub/adamleonsmith/p/two-standards-one-architecture-fpren'}]
    },
    {
        id: 'prEN18229-4',
        code: 'prEN 18229-4',
        formerly: 'prEN 18229-2',
        title: 'AI system requirements – Part 4: Transparency',
        stage: 40,
        scope: 'This document provides terminology, concepts, requirements, and guidance for the transparency AI systems. It is primarily intended for organizations placing on the market or putting into service AI systems and is not specific to any particular sector.',
        substackLinks: [{label:'Video', url:'https://lnkd.in/p/ec9jvbqe'}]
    },
    {
        id: 'prEN18229-5',
        code: 'prEN 18229-5',
        formerly: 'prEN 18229-3',
        title: 'AI system requirements – Part 5: Human oversight',
        stage: 40,
        scope: 'This document provides terminology, concepts, requirements, and guidance for human oversight of AI systems. It is primarily intended for organizations placing on the market or putting into service AI systems and is not specific to any particular sector.',
        substackLinks: [{label:'Analysis', url:'https://adamleonsmith.substack.com/p/pren-18229-3-reaches-enquiry?r=5t4jd8'}]
    },
    {
        id: 'prEN18229-6',
        code: 'prEN 18229-6',
        formerly: 'prEN 18229-4',
        title: 'AI system requirements – Part 6: Accuracy',
        stage: 20,
        scope: 'This document provides terminology, concepts, requirements, and guidance for accuracy of AI systems. It is primarily intended for organizations placing on the market or putting into service AI systems and is not specific to any particular sector.',
        substackLinks: []
    },
    {
        id: 'prEN18229-7',
        code: 'prEN 18229-7',
        formerly: 'prEN 18229-5',
        title: 'AI system requirements – Part 7: Robustness',
        stage: 20,
        scope: 'This document provides terminology, concepts, requirements, and guidance for robustness of AI systems. It is primarily intended for organizations placing on the market or putting into service AI systems and is not specific to any particular sector.',
        substackLinks: []
    },
    {
        id: 'prEN18229-8',
        code: 'prEN 18229-8',
        formerly: 'prEN 18282',
        title: 'AI system requirements – Part 8: Cybersecurity specifications for AI systems',
        stage: 40,
        scope: 'This document addresses organizational and technical solutions aimed at ensuring the cybersecurity of AI systems over their life cycle, appropriate to the relevant circumstances and the risks. The document addresses cybersecurity specifically for AI systems and not conventional cybersecurity. This document is intended to support organizations in meeting applicable product regulatory requirements. It is primarily intended for organizations placing on the market or putting into service high-risk AI systems and is not specific to any particular sector.',
        substackLinks: [{ label: 'Analysis', url: 'https://open.substack.com/pub/adamleonsmith/p/pren-18282-heads-to-enquiry-cybersecurity' }],
    },
    {
        id: 'prEN18286',
        code: 'EN 18286',
        title: 'Quality management system for EU AI Act regulatory purposes',
        stage: 60,
        cited: true,
        citationUrl: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202602274',
        scope: 'This document specifies the requirements and provides guidance for the definition, implementation and maintenance of a quality management system for organizations that provide AI systems. This document is intended to support the organization in meeting applicable regulatory requirements. It is primarily intended for organizations placing on the market or putting into service high-risk AI systems and is not specific to any particular sector.',
        substackLinks: [
            { label: 'Structural analysis', url: 'https://adamleonsmith.substack.com/p/the-distinctive-structure-of-pren' },
            { label: 'Quick overview', url: 'https://adamleonsmith.substack.com/p/pren-18286' }
        ]
    }
];

// Normative references: which standards reference which external/internal documents
const normativeReferences = [
    
    {
        id: 'ISO-IEC-24970',
        code: 'EN ISO/IEC 24970:2026',
        title: 'Artificial intelligence — AI system logging',
        referencedBy: ['prEN18229-3'],
        tag: 'Parallel development',
        scope: 'This document describes common capabilities, requirements and a supporting information model for logging of events in AI systems. This document is designed to be used with a risk management system.',
        substackLinks: [{label:'Analysis', url:'https://open.substack.com/pub/adamleonsmith/p/two-standards-one-architecture-fpren'}],
        stage: 60
    },
        {
        id: 'ISO-IEC-4213',
        code: 'ISO/IEC DIS 4213:— (2nd edition)',
        title: 'Artificial intelligence — Performance measurement for AI classification, regression, clustering and recommendation tasks',
        referencedBy: ['prEN18229-6'],
        tag: 'ISO/IEC only',
        scope: 'This document specifies methodologies for measuring the performance of AI models for classification, regression, clustering and recommendation tasks.',
        substackLinks: [{label:'Analysis', url:'https://adamleonsmith.substack.com/p/isoiec-4213-2nd-edition-reaches-draft'}],
        stage: 40
    },
    {
        id: 'ISO-IEC-23282',
        code: 'prEN ISO/IEC DIS 23282:—',
        title: 'Artificial Intelligence — Evaluation methods for accurate natural language processing systems',
        scope: 'This document specifies the evaluation of natural language processing systems, in the sense of measuring the quality of a system’s results to assess its functional suitability. It provides a definition of evaluation methods for those systems, together with guidance on how to select, implement and interpret those evaluation methods. This document covers quantitative metrics as well as other evaluation methods. It includes requirements on the implementation of the described metrics, and further requirements on the technical resources involved in the evaluation process.',
        referencedBy: ['prEN18229-6'],
        tag: 'Parallel development',
        substackLinks: [{label: 'Analysis', url:'https://adamleonsmith.substack.com/p/pren-isoiec-dis-23282-how-to-measure?r=5t4jd8'}],
        stage: 40
    },

    {
        id: 'EN-18281',
        code: 'prEN 18281:—',
        title: 'Artificial Intelligence — Evaluation methods for accurate computer vision systems',
        referencedBy: ['prEN18229-6'],
        scope: 'This document specifies the evaluation of computer vision systems, in the sense of measuring the quality of a system’s results to assess its functional suitability. It provides a definition of evaluation methods for those systems, together with guidance on how to select, implement and interpret those evaluation methods. This document covers quantitative metrics as well as other evaluation methods. It includes requirements on the implementation of the described metrics, and further requirements on the technical resources involved in the evaluation process.',
        tag: 'CEN-CENELEC only',
        substackLinks: [{ label: 'Analysis', url: 'https://open.substack.com/pub/adamleonsmith/p/pren-18281-europes-new-standard-for?r=5t4jd8&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true' }],
        stage: 40
    },
    {
        id: 'ISO-IEC-24029-2',
        code: 'EN ISO/IEC 24029-2:2023',
        title: 'Artificial intelligence (AI) — Assessment of the robustness of neural networks — Part 2: Methodology for the use of formal methods',
        referencedBy: ['prEN18229-7'],
        tag: 'Parallel development',
        substackLinks: [],
        stage: 60
    },
    {
        id: 'ISO-IEC-24029-3',
        code: 'ISO/IEC DIS 24029-3:—',
        title: 'Artificial intelligence (AI) — Assessment of the robustness of neural networks — Part 3: Methodology for the use of statistical methods',
        referencedBy: ['prEN18229-7'],
        scope: 'This document provides methodology for the use of formal methods to assess robustness properties of neural networks. The document focuses on how to select, apply and manage formal methods to prove robustness properties.',
        tag: 'ISO/IEC only',
        substackLinks: [{ label: 'Analysis', url: 'https://adamleonsmith.substack.com/p/pren-18229-3-reaches-enquiry'}],
        stage: 40
    },

];

// Internal normative references between standards in the middle column
const internalReferences = [
    { source: 'prEN18283', target: 'prEN18284' },
    { source: 'prEN18228', target: 'prEN18229-3' },
    { source: 'prEN18229-1', target: 'prEN18229-1' },
      { source: 'prEN18229-3', target: 'prEN18228' },
      { source: 'prEN18229-4', target: 'prEN18286' },
      { source: 'prEN18229-4', target: 'prEN18228' },
      { source: 'prEN18229-4', target: 'prEN18229-3' },
      { source: 'prEN18229-4', target: 'prEN18229-5' },
      { source: 'prEN18229-4', target: 'prEN18229-6' },
      { source: 'prEN18229-4', target: 'prEN18229-7' },
      { source: 'prEN18229-4', target: 'prEN18229-8' },
      { source: 'prEN18229-4', target: 'prEN18229-2' },
      { source: 'prEN18229-4', target: 'prEN18229-1' },
      { source: 'prEN18229-6', target: 'prEN18286' },
      { source: 'prEN18229-6', target: 'prEN18228' },
      { source: 'prEN18229-6', target: 'prEN18229-2' },
      { source: 'prEN18229-6', target: 'prEN18229-4' },

];

// Changelog entries (newest first)
const changelog = [
      {
        date: '2026-12-29',
        standard: 'prEN 18229-1',
        type: 'Stage progression',
        description: 'Enquiry ballot started'
    },
    {
        date: '2026-11-19',
        standard: 'prEN 18229-4',
        type: 'Stage progression',
        description: 'Enquiry ballot started'
    },

    {
        date: '2026-11-15',
        standard: 'ISO/IEC 24970',
        type: 'Stage progression',
        description: 'FDIS ballot approved; moved to Stage 60.'
    },
    {
        date: '2026-11-13',
        standard: 'EN 18229 series',
        type: 'Renumbering',
        description: 'BT endorsed JTC 21 Decision 1/2026: Art 10 and Art 12–15 standards regrouped as EN 18229 "AI system requirements" Parts 1–8 (18284 → -1, 18283 → -2, 18229-1 → -3, 18229-2 → -4, 18229-3 → -5, 18229-4 → -6, 18229-5 → -7, 18282 → -8). Earlier changelog entries use the old numbers.'
    },
            {
date: '2026-10-14',
standard: 'EN 18286',
type: 'Citation',
description: 'Standard cited in the OJEU.'
},
        {
date: '2026-10-02',
standard: 'prEN 18283',
type: 'Stage progression',
description: 'Standard reaches Enquiry stage.'
},
{
date: '2026-10-02',
standard: 'prEN 18282',
type: 'Scope change',
description: 'Scope updated.'
},
        {
date: '2026-10-02',
standard: 'prEN 18284',
type: 'Stage progression',
description: 'Standard reaches Working Draft stage.'
},
        {
date: '2026-07-30',
standard: 'prEN 18229-3',
type: 'Stage progression',
description: 'Standard reaches Enquiry stage.'
},
    {
date: '2026-06-30',
standard: 'prEN 18283',
type: 'Normative references',
description: 'Removed outdated ref to 12791.'
},
{
date: '2026-06-30',
standard: 'prEN ISO/IEC 23282',
type: 'Stage progression',
description: 'Project moves to DIS/Enquiry'
},
          {
        date: '2026-06-25',
        standard: 'EN 18229',
        type: 'Scope split',
        description: 'Split of 18229 into five parts'
    },
      {
        date: '2026-06-25',
        standard: 'EN 18229',
        type: 'Scope split',
        description: 'Split of 18229 into five parts'
    },
    {
        date: '2026-06-12',
        standard: 'EN 18286',
        type: 'Stage Progression',
        description: 'Successful completion of FV'
    },
    {
        date: '2026-05-30',
        standard: 'Multiple',
        type: 'Articles',
        description: 'Added Article 11 based on latest draft ZAs'
    }, 

    {
        date: '2026-05-30',
        standard: 'ISO/IEC 4213 (2nd edition)',
        type: 'Stage Progression',
        description: 'Start of DIS'
    }, 
    {
        date: '2026-05-19',
        standard: 'ISO/IEC 24970',
        type: 'Stage Progression',
        description: 'Start of FDIS/Formal Vote'
    }, 
    {
        date: '2026-05-19',
        standard: 'prEN 18229-1',
        type: 'Stage Progression',
        description: 'Start of Enquiry'
    },
    {
        date: '2026-05-13',
        standard: 'prEN 18228',
        type: 'Internal references',
        description: 'Added internal normative reference from 18228 to 18229-1 per Enquiry text'
    },
    {
        date: '2026-05-07',
        standard: 'prEN 18228, 18282, 18286',
        type: 'Stage Progression',
        description: 'Moved prEN 18228 and 18282 to Stage 40 and 18286 to 50.'
    },
    
    {
        date: '2026-05-05',
        standard: 'prEN 18229',
        type: 'Enhancement',
        description: 'Added on-hover scopes for normative references'
    },
    {
        date: '2026-04-27',
        standard: 'prEN 18229',
        type: 'Project split',
        description: 'Reflecting the split of 18229-1 into two parts, now -1 and -3'
    },
    {
        date: '2026-03-26',
        standard: 'prEN 18283',
        type: 'Stage progression',
        description: 'Updated status of prEN 18283 to Stage 20'
    },
    {
        date: '2026-03-24',
        standard: 'prEN 18281',
        type: 'Scope amendments',
        description: 'Updated scopes of prEN 18288 and 18286.'
    },
    {
        date: '2026-03-24',
        standard: 'prEN 18281',
        type: 'Stage progression',
        description: 'Updated status of prEN 18281 to Stage 40'
    },
    {
        date: '2026-02-22',
        standard: 'Normative references',
        type: 'Additional information',
        description: 'Corrected location of prEN 18283 based on the latest information'
    },
    {
        date: '2026-02-13',
        standard: 'Normative references',
        type: 'Additional information',
        description: 'Added normative references based on the JTC 21 Inclusiveness newsletter'
    },
    {
        date: '2026-01-08',
        standard: 'FAQ',
        type: 'Additional information',
        description: 'Added FAQ section'
    },
    {
        date: '2025-12-09',
        standard: 'prEN 18229-2',
        type: 'Stage progression',
        description: 'prEN 18229-2 launched for working draft consultation with national bodies'
    },
    {
        date: '2025-12-01',
        standard: 'All',
        type: 'Mapping',
        description: 'Initial publication of interactive standards mapping based on prEN 18286, Annex B, and CEN-CENELEC website project scopes.'
    }
];
