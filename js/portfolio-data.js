/**
 * =========================================================================
 * PERSONAL RESEARCH PORTFOLIO - MASTER DATA SPECIFICATION
 * =========================================================================
 * Centralized research data, documented empirical results, experience,
 * and academic credentials for Harshith Reddy Madireddy.
 * Aligned with latest Academic CV & Zenodo Preprint (DOI: 10.5281/zenodo.24361829).
 * =========================================================================
 */

const PORTFOLIO_DATA = {
  // -----------------------------------------------------------------------
  // 01. PERSONAL IDENTITY & HERO
  // -----------------------------------------------------------------------
  personal: {
    name: "Harshith Reddy Madireddy",
    initials: "HR",
    role: "AI/ML Researcher",
    descriptor: "AI/ML RESEARCHER · FALL 2027 MS/PHD APPLICANT",
    headline: "Engineering mathematically grounded, reliable intelligent systems.",
    intro: "AI/ML researcher and engineer investigating reliable and explainable machine learning, distribution shift, dynamical systems, and multi-agent LLM reasoning.",
    summary: "First-author of a 2026 Zenodo preprint auditing a dual-pillar DDoS detection framework across CICDDoS2019, INEX 2024 International Silver Medalist for 2D Haar wavelet intrusion detection, and conference presenter at IIT (ISM) Dhanbad and FTCCI IITEX 2025. Experienced in production adversarial multi-agent LLM pipelines at Pulsenow Platform, Inc. and enterprise regulatory RAG at Thermo Fisher Scientific Pvt. Ltd.—preparing for Fall 2027 MS/PhD study.",
    statusLine: "Preparing for Fall 2027 MS/PhD Applications · Member, ACM",
    email: "harshithreddymadireddy1@gmail.com",
    phone: "+91 81256 69589",
    location: "Hyderabad, India",
    affiliation: "Member, Association for Computing Machinery (ACM)",
    cvPath: "assets/documents/Harshith_Reddy_Madireddy_Academic_CV.pdf",
    photo: "assets/images/PF.jpg",
    photoFallback: "assets/images/profile.svg",

    // Core Research Interests (aligned with CV)
    interests: [
      "Reliable & Explainable ML",
      "Distribution Shift",
      "Dynamical Systems",
      "LLM Reasoning"
    ],

    // Core Links
    links: {
      email: "mailto:harshithreddymadireddy1@gmail.com",
      phone: "tel:+918125669589",
      portfolio: "https://harshithreddymadireddy.github.io/portfolio/",
      github: "https://github.com/harshithreddymadireddy",
      linkedin: "https://www.linkedin.com/in/harshith-reddy-madireddy",
      doi: "https://doi.org/10.5281/zenodo.24361829",
      preprint: "https://doi.org/10.5281/zenodo.24361829",
      cv: "assets/documents/Harshith_Reddy_Madireddy_Academic_CV.pdf"
    }
  },

  // -----------------------------------------------------------------------
  // 02. SELECTED RESEARCH RESULTS (Two Core Empirical Findings from Preprint)
  // -----------------------------------------------------------------------
  selectedResults: [
    {
      value: "99.68%",
      label: "Cross-Day Flow Classification (0.51% FPR)",
      context: "Pruned 87 features to 58 and trained 12 classifiers on 399,997 Training-Day flows (plus fused Level-1 2D Haar) tested on 4 shared-benign Testing-Day views: 2D Haar + ET led recall (99.970–99.996%), while raw Min-Max SVM (99.680%) & 12-feature Lasso (99.652%) cut False Positives by 65.8% & 62.7%—with projected 0.1% prevalence precision of 15.28% (Lasso) vs. 6.31% (Haar)."
    },
    {
      value: "1.37% FPR",
      label: "Causal EWS & Temporal Ordering Audit",
      context: "Audited a CICDDoS2019 ODE-inspired residual monitor (N = 12,224): replacing label-concatenated central differences with chronological backward differencing traced early alerts to benign bursts & one-step look-ahead (lowest-tier FPR: 12.69% → 22.43%) and exposed +0.1315 ROC-AUC inflation from pre-abs calibration-mean subtraction. Compared monitor (61–67% recall, 12.19–22.43% FPR) vs. z-score (3.82%) & resetting CUSUM (1.37% FPR) at 41–45% recall (unmatched operating points)."
    }
  ],

  // -----------------------------------------------------------------------
  // 03. RESEARCH THEMES & FUTURE DIRECTIONS (Section 02)
  // -----------------------------------------------------------------------
  researchThemes: [
    {
      id: "theme-1",
      title: "Reliable & Explainable ML under Distribution Shift",
      tagline: "MS/PhD Direction",
      description: "Investigating operational reliability under realistic base rates (≤0.1% attack prevalence) and cross-day distribution shift, combining prevalence-adjusted precision, false-positive control, compact feature selection, and interpretable attribution."
    },
    {
      id: "theme-2",
      title: "Dynamical Systems & Causal Time-Series Monitoring",
      tagline: "MS/PhD Direction",
      description: "Examining how continuous-time differential formulations and causal change-point detectors (CUSUM, EWMA, adaptive z-scoring) separate structural shifts from heavy-tailed benign bursts without temporal look-ahead or scoring artifacts."
    },
    {
      id: "theme-3",
      title: "Adversarial LLM Reasoning & Verification Safeguards",
      tagline: "MS/PhD Direction",
      description: "Designing multi-agent adversarial LLM reasoning, automated conflict circuit breakers, and hybrid Graph-Vector RAG retrieval architectures that enforce grounding, abstain under unresolved contradiction, and bound inference cost."
    }
  ],

  futureResearchDirections: [
    {
      area: "Reliability, Distribution Shift & Base-Rate Control",
      question: "How can classifiers maintain high precision under 0.1% prevalence and cross-day distribution shift without relying on balanced-slice accuracy illusions?",
      context: "Exploring compact regularized selectors (Lasso), stage/permutation ablations, per-class unseen-attack recall (e.g., Portmap), and deduplicated cross-dataset validation."
    },
    {
      area: "Causal Dynamical & Change-Point Monitoring",
      question: "How can causal differential-equation and statistical change-point monitors isolate true anomalies from heavy-tailed benign bursts on uniform 1 s traces?",
      context: "Investigating uniform 1 s causal EWS refitting with explicit mixed-interval flow-timestamp labeling, Neural ODEs, and matched-recall operating-point comparisons."
    },
    {
      area: "Adversarial Multi-Agent LLM Reasoning & Safeguards",
      question: "How can adversarial multi-agent debate and automated circuit-breaker gates detect unresolved reasoning conflicts before hallucinated outputs reach users?",
      context: "Building on PulseSignals (Bull Analyst, Bear Auditor, Consensus Arbitrator + automated Circuit Breaker) and CypherDocs multi-hop GraphRAG retrieval."
    }
  ],

  // -----------------------------------------------------------------------
  // 04. FEATURED RESEARCH: DUAL-PILLAR EMPIRICAL EVALUATION (Section 03)
  // -----------------------------------------------------------------------
  researchProjects: [
    {
      id: "investigation-1",
      number: "01",
      title: "Pillar 1 · ODE-Inspired EWS & Temporal Causality Audit",
      recognition: "First-Author Zenodo Preprint (2026) · Presented at IIT (ISM) Dhanbad (DPANS 2025) & FTCCI IITEX 2025",
      tagline: "Auditing a CICDDoS2019 second-order ODE-inspired residual monitor for temporal causality, one-step look-ahead, calibration-mean ROC-AUC inflation, and unmatched-recall reference trade-offs.",
      question: "How do label concatenation, non-causal central differencing, and pre-absolute calibration-mean subtraction distort apparent EWS lead times, ROC-AUC, and operational false-positive rates?",
      approach: "Operates on aggregated flow-initiation packet rate (p_t) and byte rate (b_t) over N = 12,224 Testing-Day CICDDoS2019 observations (5,242 BENIGN, 6,982 DDOS; 09:18–17:36). Replacing label-concatenated central differences with chronological order and causal backward differencing (t ≥ 3, without Δt division) traces early alerts to 2.09–2.80 GB/s benign bursts and one-step look-ahead (raising lowest-tier FPR from 12.69% → 22.43%). Diagnosed +0.1315 concatenated (+0.0562 chronological) ROC-AUC inflation from pre-abs non-zero μ_CR subtraction (shifting quiet CR_t ≈ 0 attack rows to |z_t| ≈ 0.227 without reducing active-cutoff FPR). Benchmarked residual transfer (61–67% recall [exact 60.78–67.09%], 12.19–22.43% FPR) against z-score (3.82% FPR) and resetting CUSUM (1.37% FPR) at 41–45% recall (unmatched operating points).",
      mathFormulation: {
        equation: "δ²p_t + a₁δp_t + b₁p_t = f_{1,t},   CR_t = f_{1,t}/a₁ + f_{2,t}/a₂,   z_t = (CR_t − μ_CR) / σ_CR",
        interpretation: "where (p_t, b_t) are populated-row packet and byte rates, frozen Training-Day parameters give byte multiplier 1/a₂ ≈ 72.27 × (1/a₁), and chronological evaluation substitutes causal backward differences (δ_b p_t = p_t − p_{t-1}, δ_b² p_t = p_t − 2p_{t-1} + p_{t-2}).",
        caveat: "Group 1 residual transfer operates at 61–67% recall while Group 2 exploratory monitors (calibrated on first 1,000 benign rows B₁₀₀₀) operate at 41–45% recall (unmatched operating points). Uniform 1 s refitting from raw flow timestamps is scoped for future work."
      },
      modelsExplored: null,
      documentedResult: "Causality & Scoring Audit: Restoring chronological backward differences drops accuracy (75.86% → 71.58%) and raises lowest-tier FPR (12.69% → 22.43%). Pre-abs μ_CR subtraction induces +0.1315 ROC-AUC inflation with no active-cutoff FPR drop. Compared monitor (61–67% recall, 12.19–22.43% FPR) vs. volume z-score (3.82% FPR) and resetting CUSUM (1.37% FPR) at 41–45% recall (unmatched operating points).",
      liveDemoUrl: "https://ddos-ews.onrender.com",
      chronology: "Pillar 1 · Temporal Causality & Scoring Diagnostics",
      status: "First-Author Zenodo Preprint (DOI: 10.5281/zenodo.24361829) · DPANS & IITEX 2025",
      evidence: [
        { label: "Causality", desc: "Label-concat central → chronological backward diff (FPR 12.69% → 22.43%)" },
        { label: "AUC Artifact", desc: "+0.1315 ROC-AUC inflation from pre-abs μ_CR subtraction (no active FPR drop)" },
        { label: "Ref Monitors", desc: "Residual (61–67% rec, 12.19–22.43% FPR) vs. Z-Score (3.82%) & CUSUM (1.37%)" },
        { label: "Caveat", desc: "41–45% vs. 61–67% recall (unmatched operating points); B₁₀₀₀ exploratory" }
      ]
    },
    {
      id: "investigation-2",
      number: "02",
      title: "Pillar 2 · Cross-Day Classification, 2D Haar & Base-Rate Analysis",
      recognition: "First-Author Zenodo Preprint (2026) · INEX 2024 International Silver Medal (2nd Place)",
      tagline: "Pruning 87 features to 58 across CICDDoS2019, evaluating a fused Level-1 2D Haar pipeline (6-feature duplication, [0, 255] rescaling, CSV-order 8×8 reshape) against 12 classifiers, 3 normalizers, and 7 selectors across 4 shared-benign Testing-Day views.",
      question: "How does a fused Level-1 2D Haar pipeline compare against matched raw classifiers and compact 12-feature Lasso selection under realistic 0.1% attack prevalence?",
      approach: "Pruned 87 CICFlowMeter columns to 58 continuous attributes across 50.06M Training-Day and 20.36M Testing-Day CICDDoS2019 flows (including unseen Portmap and NetBIOS-2). Trained 12 classifiers × 3 normalizers × 7 feature selectors on 399,997 Training-Day flows (343,134 attack / 56,863 benign), including a fused Level-1 2D Haar pipeline (6-feature duplication, [0, 255] rescaling, CSV-order row-major 8×8 reshape, 2D Haar LL/LH/HL/HH DWT, Min-Max scaling), tested across four 50/50 shared-benign Testing-Day views (D1–D4, 112,611 flows each)—motivating controlled stage and column-permutation ablations.",
      evaluation: "Cross-day CICDDoS2019 evaluation across 4 shared-benign Testing-Day views (D1–D4, 112,611 flows each): 12 classifiers × 3 normalizers × 7 feature selectors vs. fused Level-1 2D Haar pipelines.",
      modelsExplored: [
        { name: "Raw SVM (Min-Max, 58 raw)", status: "99.680% D1 Acc · 0.508% FPR · 99.869% Recall (−65.8% FP vs. Haar+ET)" },
        { name: "Lasso + Logistic Regression (12 selected)", status: "99.652% D3/D4 Acc · 0.554% FPR · 99.858% Recall (−62.7% FP, 15.28% PPV @ 0.1%)" },
        { name: "Raw Random Forest (Min-Max, 58 raw)", status: "99.433% D1 Acc (99.403–99.433% across D1–D4)" },
        { name: "Fused 2D Haar + Extra Trees (64 wavelet)", status: "99.255% D1 Acc · 99.970–99.996% Recall (Highest Recall) · 1.487% FPR" },
        { name: "Raw Extra Trees (Min-Max, 58 raw)", status: "99.212% D1 Acc (99.200–99.212% across D1–D4)" },
        { name: "Fused 2D Haar + MLP (64 wavelet)", status: "99.163% D4 Acc · 99.833% Recall · 1.506% FPR (+0.28–0.52 pp vs. Raw MM)" },
        { name: "Raw XGBoost (Z-Score, 58 raw)", status: "99.026% D1 Acc (Exceeds Min-Max Haar XGBoost 98.845%)" },
        { name: "Fused 2D Haar + XGBoost (64 wavelet)", status: "98.845% D1 Acc · 99.966% D4 Recall · 2.302% FPR (+0.59–0.61 pp vs. Raw MM)" },
        { name: "Raw MLP (Z-Score, 58 raw)", status: "98.831% D1 Acc (vs. 98.659% Min-Max)" },
        { name: "Raw KNN (Min-Max, 58 raw)", status: "98.791% D1 Acc (98.765–98.791% across D1–D4)" },
        { name: "Raw Logistic Regression (Min-Max, 58 raw)", status: "98.680% D1 Acc" },
        { name: "Raw AdaBoost / Decision Tree / LDA / NB / QDA", status: "98.489% / 97.450% / 97.355% / 96.092% / 96.113% (Peak D1–D4, Best Norm)" }
      ],
      documentedResult: "Recall vs. Base-Rate Precision Trade-Off: 2D Haar + Extra Trees led attack recall (99.970–99.996%, 99.242–99.255% acc), while raw Min-Max SVM (99.680%) and 12-feature Lasso LR (99.652%) cut False Positives by 65.8% and 62.7% at default cutoffs. At 0.1% attack prevalence, Haar precision fell from 98.53% (50/50) to a projected 6.31% vs. 15.28% for Lasso.",
      liveDemoUrl: "https://detect-ddos.onrender.com",
      chronology: "Pillar 2 · Cross-Day Representation & Base-Rate Trade-Off",
      status: "First-Author Zenodo Preprint (DOI: 10.5281/zenodo.24361829) · INEX 2024 Silver Medal",
      evidence: [
        { label: "Pruning", desc: "87 → 58 features; 399,997 Train flows; 4 shared-benign Testing-Day views" },
        { label: "Fused Haar", desc: "6-feature duplication, [0, 255] rescaling, CSV-order 8×8 reshape → 2D Haar DWT" },
        { label: "High Recall", desc: "2D Haar + ET led recall (99.970–99.996%, 99.242–99.255% acc, 1.487% FPR)" },
        { label: "Base Rate", desc: "SVM (−65.8% FP) & Lasso (−62.7% FP); 0.1% prevalence: 6.31% Haar vs. 15.28% Lasso" }
      ]
    }
  ],

  // Synthesis: Dual-Pillar Operational Architecture & Key Takeaways
  researchSynthesis: {
    headline: "Dual-Pillar Operational Synthesis",
    title: "Integrating causal volumetric monitoring with low-FPR flow classification",
    sublabel: "empirical takeaways from cross-day CICDDoS2019 evaluation",
    summary: "Evaluating both defense layers together shows that disciplined chronological evaluation, normalization and feature-selection choices, stage/permutation ablations, and low-FPR operating points matter far more for deployable DDoS defense than complex feature reshapings or headline balanced-test accuracy.",
    flowSteps: [
      { step: "01 TEMPORAL CAUSALITY", title: "Causal EWS Auditing", desc: "Replaced label-concatenated central differences with chronological backward differencing (lowest-tier FPR: 12.69% → 22.43%)." },
      { step: "02 CHANGE-POINT MONITORS", title: "CUSUM & Volume Z-Score", desc: "Resetting CUSUM (1.37% FPR) & z-score (3.82% FPR) at 41–45% recall vs. residual monitor (61–67% rec, 12.19–22.43% FPR; unmatched)." },
      { step: "03 FUSED 2D HAAR", title: "Recall & Ablation Motivation", desc: "CSV-order 8×8 + Level-1 2D Haar + ET led recall (99.970–99.996%), motivating stage & permutation ablations." },
      { step: "04 BASE-RATE PRECISION", title: "Low-FPR Deployment", desc: "SVM (0.508% FPR) & 12-feat Lasso (0.554% FPR) cut FP by 65.8% & 62.7%; at 0.1% prevalence Lasso projects 15.28% vs. 6.31%." }
    ]
  },

  // -----------------------------------------------------------------------
  // 05. FEATURED RECOGNITION & PRESENTATIONS
  // -----------------------------------------------------------------------
  recognition: {
    headline: "Silver Medal (2nd Place) — India International Innovation and Invention Expo (INEX 2024)",
    project: "2D Haar Wavelet Network-Traffic Classifier",
    documentedResult: "99.970–99.996% Attack Recall · 99.255% D1 Accuracy · Cross-Day CICDDoS2019",
    scope: "Awarded 2nd place (Silver Medal) among 150+ innovators from 15+ countries by the Indian Innovators Association (IIA) for a 2D Haar wavelet network-traffic classifier method to enhance network traffic security.",
    description: "Recognized at INEX 2024 for transforming pruned CICFlowMeter attributes via 2D Haar wavelet spatial-frequency subbands with Extra Trees classification.",
    presentations: [
      {
        venue: "IIT (ISM) Dhanbad",
        conference: "Conference Lecture, National Conference on Data Predictive Analytics and Numerical Simulations (DPANS 2025), Indian Institute of Technology (ISM) Dhanbad (23–25 Apr 2025)",
        topic: "“ODE+ML=EWS: Early Warning Signals for Cyber Attacks”",
        status: "Conference Lecture",
        importance: "National technical conference bringing together applied mathematicians, computational scientists, and machine learning researchers."
      },
      {
        venue: "FTCCI IITEX 2025",
        conference: "Technical Presentation, Industrial Innovation and Technology Expo (IITEX 2025), Federation of Telangana Chambers of Commerce and Industry (FTCCI), Hyderabad",
        topic: "“EWS-DDoSNet”",
        status: "Technical Presentation",
        importance: "Organized by FTCCI in Hyderabad to bridge academic research with cyber, defense, and industrial infrastructure leaders."
      }
    ],
    olympiads: [
      { title: "INEX 2024", ranking: "Silver Medal (2nd Place)", context: "150+ innovators from 15+ countries · IIA · 2D Haar network-traffic classifier" },
      { title: "SIPHO Physics Olympiad", ranking: "National Rank 190", context: "National-level recognition in physics" },
      { title: "SIMO Mathematics Olympiad", ranking: "National Rank 235", context: "National-level recognition in mathematics" },
      { title: "Inter-College Badminton Doubles", ranking: "1st Place (Gold Medal)", context: "Inter-college athletics championship" },
      { title: "Inter-School Kabaddi", ranking: "1st Place (Gold Medal & Captain)", context: "Inter-school championship · Team Captain" },
      { title: "Excellence in Community Service Award (2026)", ranking: "Hussaini Welfare Association", context: "6+ years of educational mentorship and local healthcare outreach" }
    ]
  },

  // -----------------------------------------------------------------------
  // 06. PROFESSIONAL & INDUSTRY EXPERIENCE (Section 05 — Reverse Chronological)
  // -----------------------------------------------------------------------
  experience: [
    {
      id: "pulse-platform",
      organization: "Pulsenow Platform, Inc.",
      role: "AI/ML Engineer (Part-Time → Full-Time)",
      period: "August 2025 – Present",
      location: "Seattle, Washington, USA (Remote)",
      context: "Seattle, Washington, USA (Remote)",
      subheading: "PULSESIGNALS · 3-AGENT ADVERSARIAL LLM PIPELINE",
      description: "Architected PulseSignals, a 3-agent adversarial LLM pipeline (Bull Analyst, Bear Auditor, Consensus Arbitrator) over real-time financial, news, and social streams for 200+ early-access users across 100+ tracked assets.",
      hasArchitectureDiagram: true,
      metrics: [
        { label: "Early-Access Reach", value: "200+ Users · 100+ Assets" },
        { label: "Pipeline Architecture", value: "3-Agent + Circuit Breaker" },
        { label: "Operational LLM Cost", value: "~$70 / month" }
      ],
      contributions: [
        "Architected PulseSignals, a 3-agent adversarial LLM pipeline (Bull Analyst, Bear Auditor, Consensus Arbitrator) over real-time financial, news, and social streams for 200+ early-access users across 100+ tracked assets.",
        "Built an automated Circuit Breaker to halt automated output under unresolved inter-agent conflict and RSI-delta caching to suppress redundant API calls, reducing operational LLM cost to ~$70/month."
      ],
      scope: [
        "3-agent adversarial LLM",
        "Automated conflict Circuit Breaker",
        "RSI-delta caching (~$70/month)"
      ],
      impact: "200+ early-access users • 100+ tracked assets • Automated Circuit Breaker & RSI-delta caching (~$70/mo)",
      bridgeToPhD: ""
    },
    {
      organization: "Thermo Fisher Scientific Pvt. Ltd.",
      role: "Software Engineering Intern",
      period: "April 2025 – March 2026",
      location: "Hyderabad, India",
      context: "Hyderabad, India",
      subheading: "REGULATORY INTELLIGENCE RAG & MEDICAL-DEVICE CYBERSECURITY",
      description: "Engineered and deployed a LangChain and Azure OpenAI RAG tool to automate regulatory intelligence, using hierarchical chunking and cross-jurisdiction conflict checks to reduce manual effort by 90% and accelerate medical-device registration requirements gathering across 40+ countries.",
      contributions: [
        "Engineered and deployed a LangChain and Azure OpenAI RAG tool to automate regulatory intelligence, using hierarchical chunking and cross-jurisdiction conflict checks to reduce manual effort by 90% and accelerate medical-device registration requirements gathering across 40+ countries.",
        "Strengthened medical-device cybersecurity by conducting systematic threat modeling and hazard analysis, and authored new Standard Operating Procedures (SOPs) to ensure alignment with international regulatory standards."
      ],
      scope: [
        "40+ countries",
        "90% manual effort reduction",
        "Threat modeling, hazard analysis & SOPs"
      ],
      metrics: [
        { label: "Regulatory Reach", value: "40+ Countries" },
        { label: "Manual Effort Saved", value: "90% Reduction" },
        { label: "Security & Governance", value: "Threat Modeling & SOPs" }
      ],
      impact: "40+ countries • 90% manual effort reduction • Medical-device cybersecurity & new SOPs",
      bridgeToPhD: ""
    }
  ],

  // -----------------------------------------------------------------------
  // 07. EDUCATION (Section 06)
  // -----------------------------------------------------------------------
  education: {
    institution: "VNR Vignana Jyothi Institute of Engineering and Technology",
    degree: "B. Tech, Information Technology",
    period: "Nov 2021 – May 2025",
    location: "Hyderabad, India",
    metrics: "GPA: 8.22 / 10.0 (Scholaro: 3.53 / 4.0)",
    gpa: "8.22 / 10.0 (Scholaro: 3.53 / 4.0)",
    researchInterests: "Reliable & Explainable ML, Distribution Shift, Dynamical Systems, LLM Reasoning",
    affiliation: "Member, Association for Computing Machinery (ACM)",
    graduationDate: "Graduated May 2025",
    selectedCredentialsNote: "Full CV details in Academic CV →"
  },

  // -----------------------------------------------------------------------
  // 08. CERTIFICATIONS & TECHNICAL TRAININGS
  // -----------------------------------------------------------------------
  certifications: [
    {
      title: "Web Developer Intern",
      issuer: "IBM SkillsBuild",
      year: "June 2023 – July 2023",
      location: "Hyderabad, India (Remote)",
      domain: "Full-Stack Web Engineering · Technical Training",
      summary: "Developed responsive full-stack web applications using React.js, Node.js, JavaScript, and relational databases in an agile Git workflow."
    },
    {
      title: "Cyber Security Engineering Intern",
      issuer: "Cisco Networking Academy",
      year: "April 2023 – May 2023",
      location: "Hyderabad, India (Remote)",
      domain: "Security Engineering · Technical Training",
      summary: "Conducted attack-surface analysis, threat modeling, vulnerability assessment, and incident-response simulations in virtualized networks."
    }
  ],

  // -----------------------------------------------------------------------
  // 09. LEADERSHIP, SERVICE & AFFILIATIONS (Section 07)
  // -----------------------------------------------------------------------
  leadership: {
    organization: "Hussaini Welfare Association",
    role: "Education and Outreach Lead (Pro Bono)",
    period: "June 2020 – Present",
    tenure: "6+ Years Continuous Service",
    location: "Nagaram, India",
    affiliation: "Member, Association for Computing Machinery (ACM)",
    description: "Mentored 15 students from low-income households over four consecutive years in mathematics, science, and exam preparation; organized free medical camps serving 200+ local residents and coordinated community environmental drives with 30+ volunteers.",
    contributions: [
      "Mentored 15 students from low-income households over four consecutive years in mathematics, science, and exam preparation.",
      "Organized free medical camps serving 200+ local residents and coordinated community environmental drives with 30+ volunteers."
    ],
    scope: [
      "15 students (4 yrs)",
      "200+ residents (medical camps)",
      "30+ volunteers"
    ],
    reflection: ""
  },

  // -----------------------------------------------------------------------
  // 10. SELECTED OPEN-SOURCE SYSTEMS & TECHNICAL STACK (Section 05)
  // -----------------------------------------------------------------------
  appliedProjects: [
    {
      id: "app-proj-1",
      title: "CypherDocs",
      category: "Selected Open-Source System · Hybrid Graph-Vector RAG",
      subtitle: "Multi-Hop Knowledge Retrieval & Multi-Model Fallback",
      problem: "Dense vector retrieval misses multi-hop relational dependencies and structural entity paths across complex documents.",
      approach: "Engineered a multi-hop GraphRAG system combining Neo4j knowledge graphs with vector embeddings and multi-model fallback routing for relationship-aware document retrieval.",
      technology: ["FastAPI", "Neo4j", "Cypher", "Gemini API", "Docker"],
      result: "Relationship-aware multi-hop document retrieval with fallback routing.",
      github: "https://github.com/harshithreddymadireddy/CypherDocs-GraphRAG"
    },
    {
      id: "app-proj-2",
      title: "Social Media Intelligence Hub",
      category: "Open-Source Repository · NLP Microservices",
      subtitle: "Concurrent Sentiment Extraction & Content Synthesis",
      problem: "High-volume unstructured text streams require concurrent sentiment classification and automated summarization.",
      approach: "Built a modular FastAPI microservice pairing DistilBERT for sentiment classification with GPT-2 for automated content synthesis.",
      technology: ["Python", "FastAPI", "DistilBERT", "GPT-2", "PyTorch", "Docker"],
      result: "Containerized sentiment classification and automated summary generation.",
      github: "https://github.com/harshithreddymadireddy/SentimentAnalysis"
    }
  ],

  // Research Repositories & Engineering Artifacts
  openSourceRepos: [
    {
      name: "CypherDocs-GraphRAG",
      desc: "Multi-hop GraphRAG combining Neo4j knowledge graphs, vector embeddings, and multi-model fallback routing.",
      link: "https://github.com/harshithreddymadireddy/CypherDocs-GraphRAG"
    },
    {
      name: "Wavelet-Feature-Extractor",
      desc: "Level-1 2D Haar wavelet transform pipeline & CSV-order 8×8 matrix reshaping for DDoS classification.",
      link: "https://github.com/harshithreddymadireddy/Wavelet-Feature-Extractor"
    }
  ],

  // Exact Technical Skills matching Latest CV (3 Categories)
  technicalStack: [
    {
      category: "Programming Languages",
      items: ["Python", "C++", "C", "Java", "SQL", "JavaScript", "LaTeX"]
    },
    {
      category: "ML & Scientific Libraries",
      items: ["PyTorch", "TensorFlow", "scikit-learn", "PyWavelets", "Hugging Face (Transformers)", "LangChain", "SHAP", "NumPy", "Pandas"]
    },
    {
      category: "Cloud, Databases & Systems",
      items: ["FastAPI", "Docker", "Kubernetes", "AWS (EC2, Lambda)", "Azure OpenAI", "PostgreSQL", "MySQL", "Neo4j", "Git", "CI/CD"]
    }
  ],

  // -----------------------------------------------------------------------
  // 11. RESEARCH & DISSEMINATION (Section 04 — Reverse Chronological)
  // -----------------------------------------------------------------------
  researchOutput: [
    {
      shortVenue: "Zenodo Preprint",
      category: "FIRST-AUTHOR PREPRINT · EMPIRICAL EVALUATION · CICDDOS2019",
      year: "2026",
      title: "Empirical Evaluation of a Dual-Pillar DDoS Detection Framework: Temporal Causality, Feature Representations, and Operational Trade-Offs",
      authors: "H. R. Madireddy, K. Shanmukhi, K. S. H. Vardhan, M. K. Hussain, and V. RadhaKrishna",
      venue: "Zenodo Preprint · Department of Information Technology, VNR VJIET · DOI: 10.5281/zenodo.24361829",
      status: "First-Author Preprint",
      result: "Preprint · Zenodo DOI",
      doi: "10.5281/zenodo.24361829",
      doiUrl: "https://doi.org/10.5281/zenodo.24361829",
      link: "https://doi.org/10.5281/zenodo.24361829",
      liveLinks: [
        { label: "Live EWS Prototype", url: "https://ddos-ews.onrender.com" },
        { label: "Live 2D Haar Classifier", url: "https://detect-ddos.onrender.com" }
      ],
      summary: "Systematic cross-day evaluation on CICDDoS2019 (50.06M Training-Day and 20.36M Testing-Day flows). Pillar 1 contrasts label-concatenated central differencing with chronological backward differencing (N = 12,224), tracing early alerts to benign bursts and one-step look-ahead (lowest-tier FPR: 12.69% → 22.43%), diagnosing +0.1315 ROC-AUC inflation from pre-abs calibration-mean subtraction, and comparing the residual monitor (61–67% recall, 12.19–22.43% FPR) against z-score (3.82%) and resetting CUSUM (1.37% FPR) at 41–45% recall (unmatched operating points). Pillar 2 prunes 87 features to 58 and benchmarks 12 classifiers, 3 normalizers, and 7 selectors against a fused Level-1 2D Haar pipeline across 4 shared-benign Testing-Day views: Haar + Extra Trees led recall (99.970–99.996%, 99.255% acc), while raw Min-Max SVM (99.680%) and 12-feature Lasso LR (99.652%) cut False Positives by 65.8% and 62.7%—with projected 0.1% prevalence precision of 15.28% (Lasso) vs. 6.31% (Haar)."
    },
    {
      shortVenue: "IITEX 2025 · FTCCI",
      category: "TECHNICAL PRESENTATION · INDUSTRIAL INNOVATION EXPO",
      year: "2025",
      title: "EWS-DDoSNet",
      venue: "Industrial Innovation and Technology Expo (IITEX 2025), Federation of Telangana Chambers of Commerce and Industry (FTCCI), Hyderabad",
      status: "Technical Presentation",
      result: "Technical Presentation",
      summary: "Presented the dual-pillar EWS-DDoSNet network security architecture integrating dynamical residual monitoring and 2D Haar wavelet-based traffic classification at IITEX 2025 (FTCCI), Hyderabad."
    },
    {
      shortVenue: "DPANS 2025 · IIT Dhanbad",
      category: "CONFERENCE LECTURE · NATIONAL TECHNICAL CONFERENCE",
      year: "2025",
      title: "ODE+ML=EWS: Early Warning Signals for Cyber Attacks",
      venue: "National Conference on Data Predictive Analytics and Numerical Simulations (DPANS 2025), Indian Institute of Technology (ISM) Dhanbad (23–25 Apr 2025)",
      status: "Conference Lecture",
      result: "Conference Lecture",
      summary: "Delivered conference lecture presenting initial ODE-inspired second-order differential-equation residual modeling for cyber-attack traffic analysis, subsequently audited for temporal causality and scoring artifacts in the 2026 Zenodo preprint."
    },
    {
      shortVenue: "INEX 2024",
      category: "INTERNATIONAL INNOVATION EXPO · 2ND PLACE / SILVER MEDAL",
      year: "2024",
      title: "INEX 2024 — 2D Haar Wavelet Network-Traffic Classifier",
      venue: "India International Innovation and Invention Expo (INEX 2024), Indian Innovators Association (IIA)",
      status: "Silver Medal · 2nd Place",
      result: "2nd Place · Silver Medal",
      summary: "Awarded Silver Medal (2nd place among 150+ innovators from 15+ countries) by the Indian Innovators Association (IIA) for a 2D Haar wavelet network-traffic classifier method to enhance network traffic security."
    }
  ],

  // -----------------------------------------------------------------------
  // 12. ABOUT & RESEARCH VISION (Section 07)
  // -----------------------------------------------------------------------
  about: {
    paragraphs: [
      "My interest in quantitative problem solving began with national-level physics and mathematics Olympiads (SIPHO Rank 190, SIMO Rank 235), which shaped my focus on mathematical rigor and empirical falsifiability.",
      "As an Undergraduate Student Researcher at VNR Vignana Jyothi Institute of Engineering and Technology, I led the work behind our first-author 2026 Zenodo preprint evaluating a dual-pillar DDoS detection framework across CICDDoS2019, auditing temporal causality and ROC-AUC artifacts in ODE-inspired residual monitors alongside base-rate precision and false-positive trade-offs across 12 classifiers and 2D Haar pipelines.",
      "In industry, I serve as an AI/ML Engineer at Pulsenow Platform, Inc., where I architected PulseSignals, a 3-agent adversarial LLM pipeline with an automated conflict Circuit Breaker and RSI-delta caching. At Thermo Fisher Scientific Pvt. Ltd., I also engineered a LangChain and Azure OpenAI regulatory RAG pipeline alongside medical-device cybersecurity threat modeling.",
      "An ACM member and longtime Education & Outreach Lead at the Hussaini Welfare Association (6+ years), I am preparing for Fall 2027 MS/PhD study focused on Reliable & Explainable ML, Distribution Shift, Dynamical Systems, and LLM Reasoning."
    ],
    narrative: "My interest in quantitative problem solving began with national-level physics and mathematics Olympiads (SIPHO Rank 190, SIMO Rank 235), which shaped my focus on mathematical rigor and empirical falsifiability. As an Undergraduate Student Researcher at VNR Vignana Jyothi Institute of Engineering and Technology, I led the work behind our first-author 2026 Zenodo preprint evaluating a dual-pillar DDoS detection framework across CICDDoS2019, auditing temporal causality and ROC-AUC artifacts in ODE-inspired residual monitors alongside base-rate precision and false-positive trade-offs across 12 classifiers and 2D Haar pipelines. In industry, I serve as an AI/ML Engineer at Pulsenow Platform, Inc., where I architected PulseSignals, a 3-agent adversarial LLM pipeline with an automated conflict Circuit Breaker and RSI-delta caching. At Thermo Fisher Scientific Pvt. Ltd., I also engineered a LangChain and Azure OpenAI regulatory RAG pipeline alongside medical-device cybersecurity threat modeling. An ACM member and longtime Education & Outreach Lead at the Hussaini Welfare Association (6+ years), I am preparing for Fall 2027 MS/PhD study focused on Reliable & Explainable ML, Distribution Shift, Dynamical Systems, and LLM Reasoning."
  }
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
