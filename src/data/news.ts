import { NewsItem } from '@/types';

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function newsDateKey(label: string): number {
  // Date.parse("December 2025") is not portable to Safari. Use a numeric key
  // so SSR and every browser sort year-only, month-only and full dates identically.
  const match = /^(?:([A-Za-z]+) (?:(\d{1,2}), )?)?(\d{4})$/.exec(label);
  const month = match?.[1] ? months.indexOf(match[1]) : 0;
  if (!match || month < 0) throw new Error(`Unsupported news date: ${label}`);
  return Number(match[3]) * 10000 + (month + 1) * 100 + Number(match[2] || 1);
}

export const news: NewsItem[] = [
  {
    date: "December 20, 2026",
    title: "AI Insulin Delivery Study Published in npj Digital Medicine",
    content: "'A two-week home feasibility study of fully automated artificial intelligence insulin delivery in type 1 diabetes,' co-authored by Dr. Heman Shakeri, has been published in npj Digital Medicine. The research examines the feasibility of fully automated AI insulin delivery for people with type 1 diabetes during a two-week study at home.",
    links: [{
      text: "Read the paper",
      url: "https://www.nature.com/articles/s41746-026-03574-6"
    }]
  },
  {
    date: "November 18, 2026",
    title: "LaunchPad Awards $200,000 for Continuous Ketone Monitoring",
    content: "The UVA LaunchPad program awarded $200,000 for a project led by Dr. Heman Shakeri as principal investigator: \"Continuous ketone monitoring in children and young adults on insulin pumps: the evidence base for a Ketone-Aware Safety Supervisor (KASS).\""
  },
  {
    date: "October 27, 2026",
    title: "Close Concerns Highlights Dynamic CGM Analysis for Earlier Diabetes Detection",
    content: "Close Concerns highlighted Dr. Heman Shakeri's presentation at the Diabetes Technology Meeting (DTM) 2026 on using time-resolved continuous glucose monitoring (CGM) data to investigate early changes in glucose regulation. The coverage discusses applications in gestational diabetes and presymptomatic type 1 diabetes, along with the importance of physiological context, insulin and meal data, and controlled model comparisons when evaluating AI-based CGM analysis.",
    links: [{
      text: "Read in Close Concerns",
      url: "https://cckb.closeconcerns.com/r/dafe0418#new-dr-heman-shakeri-explores-dynamic-cgm-analysis-for-earlier-diabetes-detection"
    }]
  },
  {
    date: "October 27, 2026",
    title: "Two Papers Accepted to the ML4H 2026 Proceedings Track",
    content: "Two Shakeri Lab papers have been accepted to the Proceedings track of the Machine Learning for Health Symposium (ML4H 2026), both for poster presentation. 'The Stationarity Bias in Continuous Glucose Monitoring Imputation: The Linear-Interpolation Consensus Holds Only in Stationary Regimes' is by Amirreza Dolatpour Fathkouhi, Alireza Namazi, and Heman Shakeri. 'From Prediction to Practice: A Task-Aware Evaluation Framework for Blood Glucose Forecasting' is by Alireza Namazi and Heman Shakeri. Both papers are forthcoming in the symposium proceedings.",
    links: [{
      text: "The Stationarity Bias",
      url: "https://openreview.net/forum?id=Bm0lVGTHz2"
    }, {
      text: "From Prediction to Practice",
      url: "https://openreview.net/forum?id=FTwYL20mPf"
    }]
  },
  {
    date: "October 2026",
    title: "Dengue Vector Control Paper and Interactive Scheduler",
    content: "'Optimal scheduling of dengue vector control,' by postdoctoral researcher Aram Vajdi, Lee W. Cohnstaedt, Caterina M. Scoglio, and Heman Shakeri, is published in the Journal of Theoretical Biology, volume 637, article 112617, with an issue date of January 21, 2027. The accompanying Dengue Control Scheduler (Aedes Control) offers a browser interface for comparing larvicide, adulticide, and breeding-site removal schedules using temperature-driven relative transmission risk, plus desktop tools for optimizing treatment dates.",
    links: [{
      text: "Read the paper",
      url: "https://doi.org/10.1016/j.jtbi.2026.112617"
    }, {
      text: "Try the scheduler",
      url: "https://shakeri-lab.github.io/dengue-control-scheduler/"
    }, {
      text: "Source code",
      url: "https://github.com/Shakeri-Lab/dengue-control-scheduler"
    }]
  },
  {
    date: "August 2026",
    title: "Invited Lecture at ATTD 2027 in Paris",
    content: "The Organizing Committee of the 20th International Conference on Advanced Technologies and Treatments for Diabetes (ATTD 2027) has invited Dr. Shakeri to deliver a lecture on 'Using CGM and AI for Early Detection of Diabetes.' The conference will be held in Paris, France, March 3-6, 2027. The talk will open a session on Advancing Diabetes Care Through Artificial Intelligence, a session proposed by Dr. Shakeri and adopted by the committee for the conference program.",
    links: [{
      text: "ATTD 2027",
      url: "https://attd2027.kenes.com/"
    }]
  },
  {
    date: "July 2026",
    title: "Five Lab Abstracts Accepted to the Breakthrough T1D Congress 2026",
    content: "Five abstracts from the lab were accepted to the inaugural Breakthrough T1D Clinical and Research Congress (CRC 2026), to be held in Philadelphia, Pennsylvania, October 9-11, 2026. Olivia Shen will give a Long Oral presentation on 'Exploring the Intrinsic Dimensionality of Artificial Pancreas States to Improve Safety and Robustness of Neural Network Insulin Dosing.' Meryem Altin Karagoz has two accepted abstracts: 'Safety and Feasibility of a Simplified Bolus Calculator Without Carbohydrate Counting for Type 1 Diabetes Patients on Multiple Daily Injections: Pilot Randomized Controlled Crossover Study' (e-Poster viewing) and 'Activity-Aware Reinforcement Learning for Automated Temporary Control Rate Modulation in a Fully Closed-Loop Automated Insulin Delivery System' (Short Oral). Aram Vajdi will present 'AI-Assisted Detection of CGM Glycemic Dysregulation for T1D Screening' (e-Poster viewing), and Ali Kashani will give a Short Oral on 'Risk-Based Adaptive Automated Insulin Delivery.'",
    links: [{
      text: "Breakthrough T1D Congress 2026",
      url: "https://bt1dcongress.org/"
    }]
  },
  {
    date: "July 2026",
    title: "NIH R01 to Build a Foundation Model for Diabetes Funded",
    content: "An NIH R01 to build a foundation model for diabetes has been funded. The project is led by Principal Investigator Boris Kovatchev at the UVA Center for Diabetes Technology, with Dr. Shakeri serving as co-Investigator. The award supports the development of foundation models of glucose-insulin-behavior dynamics and their use in automated insulin delivery."
  },
  {
    date: "July 2026",
    title: "Paper Accepted to the 65th IEEE Conference on Decision and Control",
    content: "Our paper 'Data-Driven Personalization of Automated Insulin Delivery' has been accepted to the 65th IEEE Conference on Decision and Control (CDC 2026), to be held at the Hilton Hawaiian Village in Honolulu, Hawaii, December 15-18, 2026."
  },
  {
    date: "July 2026",
    title: "Paper at the ICML 2026 Workshop on Hypothesis Testing",
    content: "Our paper, 'Cycle-Aware Spectral Testing for Community Structure via Renewal Non-Backtracking Random Walks,' was presented at the ICML 2026 Workshop on the Impact of Hypothesis Testing. The work develops a spectral test for community structure built on renewal non-backtracking random walks, using cycle-aware statistics to decide when apparent community structure in a network is statistically real.",
    links: [{
      text: "Read on OpenReview",
      url: "https://openreview.net/forum?id=cyCzrYOOSi"
    }, {
      text: "Workshop site",
      url: "https://www.testing.ml/"
    }]
  },
  {
    date: "April 30, 2026",
    title: "ICML 2026 Spotlight Position Paper on Single-Cell Perturbation Analysis",
    content: "Our position paper, 'Position: Temporal Measurement Interval Determines Computational and Model Complexity in Single-Cell Perturbation Analysis,' has been accepted as a spotlight position track paper at ICML 2026. The paper argues that the measurement time gap is the key experimental knob governing both the computational tractability of coupling unpaired single-cell populations and the effective model complexity required for perturbation prediction. It identifies a critical regime change: short measurement intervals can make matching tractable and reduce the task to supervised learning, while longer intervals can make matching NP-hard in the worst case.",
    links: [{
      text: "Read on OpenReview",
      url: "https://openreview.net/forum?id=lECKpTE1lW&nesting=2&sort=date-desc"
    }]
  },
  {
    date: "April 30, 2026",
    title: "ICML 2026 Regular Paper on Distributional RL for Non-Markovian Spreading Processes",
    content: "Dr. Shakeri's solo-authored paper, 'Closing the Sim-to-Real Gap in Non-Markovian Spreading Processes via GPU-Accelerated Distributional RL,' has been accepted as a regular paper at ICML 2026. The work studies control of realistic stochastic spreading processes on networks and traces the sim-to-real gap to optimism bias, hub blindness, and the bimodal nature of cascade outcomes. It introduces a Stratified Mean-Field Observer and distributional reinforcement learning with truncated quantile critics, trained on a GPU-accelerated simulator for non-Markovian renewal dynamics, to support risk-aware control and zero-shot transfer across real-world social networks.",
    links: [{
      text: "Read on OpenReview",
      url: "https://openreview.net/forum?id=rwTtKedEAa&nesting=2&sort=date-desc"
    }]
  },
  {
    date: "April 13, 2026",
    title: "Two Papers Accepted to the 23rd IFAC World Congress",
    content: "Two Shakeri Lab papers have been accepted for presentation at the 23rd IFAC World Congress, to be held in Busan, Korea, August 23-28, 2026. 'Mitigating Exposure Bias in Risk-Aware Time Series Forecasting with Soft Tokens,' by Alireza Namazi, Amirreza Dolatpour Fathkouhi, and Heman Shakeri, was accepted as a regular paper. 'The Driver-Blindness Phenomenon: Why Deep Sequence Models Default to Autocorrelation in Blood Glucose Forecasting,' by Heman Shakeri, was accepted as an open invited track paper.",
    links: [{
      text: "Soft Tokens preprint",
      url: "https://arxiv.org/abs/2512.10056"
    }, {
      text: "Driver-Blindness preprint",
      url: "https://arxiv.org/abs/2511.20601"
    }]
  },
  {
    date: "March 16, 2026",
    title: "Healio Features UVA Research on Expediting Insulin Titration with AID in Type 2 Diabetes",
    content: "Healio featured our recent pilot study presented at ATTD 2026 in Barcelona on using short-term automated insulin delivery to accelerate basal insulin titration in adults with type 2 diabetes. Led by colleagues at the UVA Center for Diabetes Technology, the randomized trial showed that 10 days of Control-IQ-guided titration improved time in range from 55% at baseline to 67.3%, with benefits comparable to daily physician-guided dose adjustments. The result suggests AID can identify effective basal doses in days rather than the 16 to 18 weeks often required in standard care.",
    links: [{
      text: "Read in Healio",
      url: "https://www.healio.com/news/endocrinology/20260316/automated-insulin-delivery-may-expedite-basal-insulin-dose-titration-in-type-2-diabetes"
    }]
  },
  {
    date: "March 12, 2026",
    title: "Dr. Shakeri Delivers Plenary Talk at ATTD 2026",
    content: "Dr. Shakeri delivered a plenary lecture at ATTD 2026 in Barcelona during the Scientific Plenary Session, 'Transforming Diabetes Management with Artificial Intelligence (AI).' His talk, 'A Week of Automated Insulin Delivery Used to Titrate Basal Insulin in Type 2 Diabetes,' presented the AID-BIT pilot study, which evaluates whether about one week of outpatient AID can safely and efficiently personalize basal insulin dosing for adults with type 2 diabetes while reducing therapeutic inertia, patient burden, and clinician workload.",
    image: {
      src: "/news/attd-2026-plenary.jpg",
      alt: "Dr. Heman Shakeri delivering a plenary talk at ATTD 2026 in Barcelona",
      width: 900,
      height: 1600
    }
  },
  {
    date: "February 18, 2026",
    title: "Driver-Blindness Paper Featured in Dan Heller's AID Analysis",
    content: "Our 2025 paper, 'The Driver-Blindness Phenomenon: Why Deep Sequence Models Default to Autocorrelation in Blood Glucose Forecasting,' was highlighted in Dan Heller's in-depth essay on why automated insulin delivery algorithms have seen limited gains in time in range over the past decade. The piece uses our findings to illustrate a core limitation of population-level glucose forecasting: even deep sequence models often fail to extract meaningful predictive value from clinically important drivers such as insulin, meals, and activity. This recognition reinforces the need for machine learning frameworks that capture patient-specific physiological variability rather than relying on generic population models.",
    links: [{
      text: "Read the analysis",
      url: "https://danheller.substack.com/p/why-aid-algorithms-dont-improve"
    }, {
      text: "Read the paper",
      url: "https://arxiv.org/abs/2511.20601"
    }]
  },
  {
    date: "December 2025",
    title: "$4.7 million support to Forlenza–Shakeri Project for Next-Gen Diabetes Tech",
    content: "We are thrilled to announce that Breakthrough T1D and the Helmsley Charitable Trust have awarded a $3.9 million grant to the Forlenza–Shakeri project, a multi-center initiative co-led by Dr. Shakeri as Contact PI alongside Dr. Greg Forlenza (CU Anschutz). UVA will lead algorithm development and engineering work packages, operating alongside clinical sites at UVA, CU (Barbara Davis Center), and UCSF to advance next-generation automated insulin delivery systems. The initiative is bolstered by $800,000 in in-kind contributions from Tandem Diabetes Care and Arecor, bringing total support to nearly $4.7 million."
  },
  {
    date: "December 10, 2025",
    title: "Preprint: Mitigating Exposure Bias in Risk-Aware Time Series Forecasting with Soft Tokens",
    content: "Autoregressive forecasting in diabetes and hemodynamic management can suffer from exposure bias under teacher forcing, yielding unstable multi-step predictions. We introduce Soft-Token Trajectory Forecasting (SoTra), which propagates continuous probability distributions (\"soft tokens\") to learn calibrated, uncertainty-aware trajectories, plus a risk-aware decoding module that minimizes expected clinical harm. SoTra reduces zone-based glucose risk by 18% and lowers blood-pressure clinical risk by about 15%, supporting safety-critical predictive control.",
    links: [{
      text: "Read on arXiv",
      url: "https://arxiv.org/abs/2512.10056"
    }]
  },
  {
    date: "December 2025",
    title: "LaunchPad Funding for Diabetes Foundation Model",
    content: "We received $200,000 in LaunchPad funding to develop the first foundation model for Type 1 and Type 2 diabetes. Dr. Shakeri will co-PI with Boris Kovatchev and Sue Brown; the work will unify databases, pretrain, and validate on FDA-accepted simulators, targeting clinical translation within 12–18 months for initial applications."
  },
  {
    date: "December 2025",
    title: "SDS Center Grant Development Funding",
    content: "The School of Data Science awarded Dr. Shakeri $55,000 in 2025 SDS Center Grant Development funding for the project “Center Grant Development for NIH P30 Diabetes Research Center Resubmission.”"
  },
  {
    date: "December 2025",
    title: "Funding for Home-Based CGM Screening Test",
    content: "We received $100,000 in LaunchPad funding to build a home-based CGM screening test for early detection of Type 1 diabetes progression. Dr. Shakeri will co-PI with Leon S. Farhi and Mark DeBoer to develop algorithms, engage FDA pre-submission, and initiate industry partnerships with CGM manufacturers to identify candidates for disease-modifying therapies like Teplizumab before clinical diagnosis."
  },
  {
    date: "November 30, 2025",
    title: "Preprint: Fast Algorithm for Minimum Weight Cycles",
    content: "We released the preprint 'A Fast Algorithm for Finding Minimum Weight Cycles in Mining Cyclic Graph Topologies,' introducing a deterministic Dijkstra-inspired method with pruning heuristics to accelerate minimum weight cycle search and loop modulus computations.",
    links: [{
      text: "Read on arXiv",
      url: "https://arxiv.org/abs/2512.01049"
    }, {
      text: "Code: girth",
      url: "https://github.com/Shakeri-Lab/girth"
    }, {
      text: "Code: loop modulus",
      url: "https://github.com/Shakeri-Lab/loop_modulus"
    }]
  },
  {
    date: "November 25, 2025",
    title: "Preprint: Driver-Blindness in Blood Glucose Forecasting",
    content: "Dr. Shakeri's preprint 'The Driver-Blindness Phenomenon: Why Deep Sequence Models Default to Autocorrelation in Blood Glucose Forecasting' formalizes why deep models often ignore insulin, meals, and activity drivers, proposing mitigation strategies and calling for routine Δdrivers reporting.",
    links: [{
      text: "Read on arXiv",
      url: "https://arxiv.org/abs/2511.20601"
    }]
  },
  {
    date: "November 2025",
    title: "Preprint: Fusing Biomechanical and Spatio-Temporal Features for Fall Prediction",
    content: "Vision-based fall prediction is constrained by scarce fall data. We propose the Biomechanical Spatio-Temporal Graph Convolutional Network (BioST-GCN), a dual-stream model that fuses pose and biomechanical signals via cross-attention. BioST-GCN improves F1 by 5.32% on MCF-UA and 2.91% on MUVIM over ST-GCN, and the attention mechanisms highlight critical joints and temporal phases, while a simulation-to-reality gap remains.",
    links: [{
      text: "Read on arXiv",
      url: "https://arxiv.org/abs/2511.14620"
    }]
  },
  {
    date: "November 2025",
    title: "Paper Accepted for Oral Presentation",
    content: "Our paper 'Anomaly detection in brain MRI: a neural discrete representation learning with contrastive loss' has been accepted for oral presentation at the SPIE Medical Imaging Meeting (15-19 February 2026).",
    links: [{
      text: "SPIE Medical Imaging",
      url: "https://spie.org/MI"
    }]
  },
  {
    date: "November 2025",
    title: "Dr. Shakeri Joins NDIF External Scientific Advisory Board",
    content: "Dr. Shakeri has joined the National Deep Inference Fabric (NDIF) External Scientific Advisory Board, supporting efforts to advance AI interpretability, interdisciplinary research, and responsible technology development.",
    links: [{
      text: "About NDIF",
      url: "https://ndif.us/about.html"
    }]
  },
  {
    date: "October 2025",
    title: "Invited Speaker at SIAM Central States Section Meeting",
    content: "Dr. Shakeri will present \"Operator-Theoretic Meal Detection: Windowed DMD, Stability Cues, and Translation to Closed-Loop Care\" within the mini-symposium \"Interactions among analysis, optimization and network science\" at the 10th Annual Meeting of the SIAM Central States Section.",
    links: [{
      text: "Conference Website",
      url: "https://siam-uark.github.io/UARK-SIAM-CSS-25/#/"
    }, {
      text: "Talk Abstract",
      url: "https://siam-uark.github.io/UARK-SIAM-CSS-25/#/talk/operator-theoretic-meal-detection-windowed-dmd-stability-cues-and-translation-to-closed-loop-care?ms=interactions-among-analysis-optimization-and-network-science"
    }]
  },
  {
    date: "October 2025",
    title: "Paper Published in Applied Soft Computing",
    content: "Our paper 'Graph-embedded reinforcement learning for dynamic pricing and advertising under network effects' has been published in Applied Soft Computing.",
    links: [{
      text: "Read Paper",
      url: "https://www.sciencedirect.com/science/article/pii/S1568494625013699"
    }]
  },
  // 2025
  {
    date: "July 2025",
    title: "Paper Accepted to ICML 2025",
    content: "Our paper 'Multi-Marginal Stochastic Flow Matching for High-Dimensional Snapshot Data at Irregular Time Points' has been accepted to ICML 2025.",
    links: [{
      text: "Read Paper",
      url: "https://openreview.net/pdf?id=ZLyb8DwXXE"
    }]
  },
  {
    date: "March 18, 2025",
    title: "Forbes Features UVA's AI-Driven Diabetes Management Research",
    content: "UVA professor Heman Shakeri's AI-driven insulin delivery system using reinforcement learning was featured in Forbes magazine, highlighting benefits for children with Type 1 diabetes.",
    links: [{
      text: "Read in Forbes",
      url: "https://click.mc.virginia.edu/?qs=ac9da0a33b553dc8f1a2462294d094edf0a6fe1f4979bb67f9ef1c3e4ced7142d3016a94a2a0763de2399cdbd51e4abefbc32468b97edefba578acedbf91b6f1"
    }]
  },
  {
    date: "March 22, 2025",
    title: "Paper Accepted as Spotlight at ICLR MLGenX 2025 Workshop",
    content: "Our paper 'Learning Non-Equilibrium Signaling Dynamics in Single-Cell Perturbation Dynamics' has been accepted as a spotlight paper at the ICLR MLGenX 2025 Workshop.",
    links: [{
      text: "Read Paper",
      url: "https://openreview.net/pdf?id=0I1LsQEMin"
    }]
  },
  {
    date: "March 3, 2025",
    title: "Paper Accepted at Engineering Diabetes Technology 2025",
    content: "Our paper 'Online Meal Detection Based on CGM Data Dynamics' has been accepted for oral presentation at the IFAC EDT 2025, to be held in Valencia, Spain, May 8-9, 2025.",
    links: [{
      text: "Conference Website",
      url: "https://www.ifac-control.org/conferences/engineering-diabetes-technology-1st-edt-2025tm"
    }]
  },
  {
    date: "February 20, 2025",
    title: "Invited Speaker at SIAM Conference on Dynamical Systems",
    content: "Dr. Shakeri will be an invited speaker in the 'Koopman Operator in Control - Part II of II' session at the 2025 SIAM Conference on Dynamical Systems, presenting 'Control of Complex Network Dynamics with Koopman: Tweaking Local Interactions for Desired Emergent Dynamics'.",
    links: [{
      text: "Conference Program",
      url: "https://meetings.siam.org/sess/dsp_programsess.cfm?SESSIONCODE=82682"
    }]
  },
  {
    date: "January 29, 2025",
    title: "Capital One Data Design Fellowship",
    content: "Dr. Shakeri has been appointed a School of Data Science Capital One Data Design Fellow for 2025-2026. The project will use Multi-Marginal Stochastic Flow Matching (MMSFM) to capture the dynamics of high frequency financial transactions, with applications to risk management, trading strategy development, and market stability analysis. The fellowship comes with a $55,000 discretionary fund.",
  },
  {
    date: "January 15, 2025",
    title: "Computational Genomics Pilot Award",
    content: "Our lab received a $25,000 Computational Genomics and Data Science Pilot Award (FY2025) for the project 'Sex differences in the melanoma tumor microenvironment and clinical outcomes after immune checkpoint inhibitor therapy'.",
    links: [{
      text: "Cancer Center Awards",
      url: "https://uvacancercenter.infoready4.com/CompetitionSpace/#freeformCompetitionDetail/1954028"  
    }]
  },
  {
    date: "January 2025",
    title: "Two Abstracts Accepted at 2025 ARVO Annual Meeting",
    content: "The lab will present two abstracts at the 2025 ARVO Annual Meeting (May 4-8): 'An Automated Pipeline for Converting Unstructured Clinical Text to Standardized Measurements,' and 'Identification of Visual Impairment Risk Factors in Southwest Virginia'.",
    links: [{
      text: "ARVO Annual Meeting",
      url: "https://www.arvo.org/annual-meeting/"
    }]
  },

  // 2024
  {
    date: "December 20, 2024",
    title: "Paper Accepted at ATTD 2025",
    content: "Our work on 'Deep Reinforcement Learning Bolus Priming for Intelligent Prandial Management' has been accepted for presentation at the 18th International Conference on Advanced Technologies & Treatments for Diabetes (ATTD 2025) in Amsterdam, The Netherlands, March 19-22, 2025.",
    links: [{
      text: "Conference Website",
      url: "https://attd.kenes.com/"
    }]
  },
  {
    date: "December 20, 2024",
    title: "LaunchPad Grant Award",
    content: "Shakeri Lab received a $200k grant from LaunchPad for Diabetes to pilot trial the use of advanced ML tools in Artificial Pancreas technology. The program supports innovative solutions for Type 1 or Type 2 diabetes treatment, focusing on translational research projects that address unmet clinical needs.",
    links: [{
      text: "Learn More",
      url: "https://research.virginia.edu/initiatives/translational-research/launchpad"
    }]
  },
  {
    date: "November 2024",
    title: "Paper Accepted at NeurIPS Workshop",
    content: "Our paper was accepted at NeurIPS Workshop on Responsibly Building the Next Generation of Multimodal Foundational Models.",
    links: [{
      text: "Workshop Website",
      url: "https://asu-apg.github.io/rbfm/"
    }]
  },
  {
    date: "November 2024",
    title: "Brain Institute Grant Award",
    content: "Brain Institute awarded us $20k to develop ML methods for Characterizing Neural Dynamics of Auditory Reconstruction in the Central Auditory System."
  },
  {
    date: "October 2024",
    title: "Invited Talk at SIAM",
    content: "Dr. Shakeri presented 'Enhancing Network Design and Dynamics through Spectral and Topological Analysis' at the 9th SIAM Annual Meeting of Central States Section, Kansas City."
  },
  {
    date: "October 2024",
    title: "Presentation at NIH Workshop",
    content: "Our work 'BPS-RL: Reinforcement Learning Trained Bolus Priming System' was presented at the NIDDK AI Workshop on Artificial Intelligence in Precision Medicine of Diabetes.",
    links: [{
      text: "Workshop Details",
      url: "https://www.niddk.nih.gov/news/meetings-workshops/2024/artificial-intelligence-in-precision-medicine-of-diabetes-2024"
    }]
  },
  {
    date: "October 2024",
    title: "Cancer Center Grant Award",
    content: "UVA Comprehensive Cancer Center awarded us $42,500 to develop Multiscale Computational and Experimental Framework for Analyzing Melanoma Cell Drug Responses through Stochastic Dynamics."
  },
  {
    date: "September 2024",
    title: "Paper Published in Network Science",
    content: "Our paper 'The art of interconnections: Achieving maximum algebraic connectivity in multilayer networks' was published."
  },
  {
    date: "July 2024",
    title: "ACC 2024 Session Chair",
    content: "Dr. Shakeri served as the session chair for Machine Learning at the 2024 American Control Conference in Toronto."
  },
  {
    date: "July 2024",
    title: "Paper Published at ACC 2024",
    content: "Our paper 'Operator-Based Detecting, Learning, and Stabilizing Unstable Periodic Orbits of Chaotic Attractors' was published.",
    links: [{
      text: "Read on IEEE Xplore",
      url: "https://ieeexplore.ieee.org/abstract/document/10644947"
    }]
  },
  {
    date: "June 2024",
    title: "International Talk",
    content: "Dr. Shakeri presented at the 44th International Symposium on Forecasting in Dijon, France."
  },
  {
    date: "May 2024",
    title: "Paper Published in PLOS ONE",
    content: "Our paper 'MAD-FC: A fold change visualization with readability, proportionality, and symmetry' was published.",
    links: [{
      text: "Read Paper",
      url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0304632"
    }]
  },
  {
    date: "March 2024",
    title: "Paper Published in Frontiers",
    content: "Our paper 'Biophysical modulation and robustness of itinerant complexity in neuronal networks' was published in Frontiers in Network Physiology."
  },
  {
    date: "2024",
    title: "UVA Research Communications Fellow",
    content: "Dr. Shakeri is named UVA Research Communications Fellow. The six-month program provides media training to enhance faculty's ability to discuss research with lay audiences.",
    links: [{
      text: "Read More",
      url: "https://datascience.virginia.edu/news/two-data-science-faculty-named-uva-research-communications-fellows"
    }]
  },

  // 2023
  {
    date: "July 2023",
    title: "NIH NCBI R01 Grant Award",
    content: "Our team received an NIH R01 grant for 'Optimizing Treatment Decision Making for Patients with Localized Renal Masses'. This $1,637,195 grant runs through June 2027. Dr. Shakeri serves as Co-Investigator on this project."
  },
  {
    date: "July 2023",
    title: "Paper Published in ISA Transactions",
    content: "Our paper 'A purely data-driven framework for prediction, optimization, and control of networked processes' has been published."
  },
  {
    date: "April 2023",
    title: "Oracle for Research Award",
    content: "Received $50k Cloud credits from Oracle for Research to cover Cloud resources."
  },
  {
    date: "March 2023",
    title: "Preprint Available: Contra-Analysis",
    content: "Our paper 'Contra-Analysis for Determining Negligible Effect Size in Scientific Research' is now available on arXiv.",
    links: [{
      text: "Read on arXiv",
      url: "https://arxiv.org/abs/2303.09428"
    }]
  },

  // 2022
  {
    date: "2022",
    title: "Paper Published in SIEDS",
    content: "Our paper 'GeoTyper: Automated Pipeline from Raw scRNA-Seq Data to Cell Type Identification' was presented at SIEDS 2022."
  },
  {
    date: "2022",
    title: "Preprint: Cortical Metastability",
    content: "Our paper 'A Simple Model of Cortical Intraregional Metastability' is available on bioRxiv.",
    links: [{
      text: "Read on bioRxiv",
      url: "https://www.biorxiv.org/content/10.1101/2022.09.28.509893"
    }]
  },

  // 2021
  {
    date: "May 2021",
    title: "3 CAVALIERS RAPID SEED GRANT Awarded",
    content: "Received $60,000 for our project 'Dissecting the origins of heterogeneous cancer cellular interactions and responses to therapeutic perturbation'. Dr. Shakeri is the Principal Investigator on this grant."
  },

  // 2020
  {
    date: "August 2020",
    title: "NCI COVID-19 Grant",
    content: "Received $426,972 two-year National Institutes of Health grant for 'Risk Prediction for COVID-19: Vibrent Health/UVA'. Dr. Shakeri serves as Co-Investigator."
  },
  {
    date: "July 2020",
    title: "Ivy Foundation Grant Awarded",
    content: "Received $100,000 from Ivy Foundation for 'Epidemiologic Modeling, Public Health Surveillance and Sewershed Monitoring to Predict Surges in the COVID-19 Pandemic'. Dr. Shakeri serves as Principal Investigator."
  },
  {
    date: "2020",
    title: "Paper Published in Physical Review E",
    content: "Our paper 'Designing optimal multiplex networks for certain Laplacian spectral properties' has been published."
  }
].sort((a, b) => newsDateKey(b.date) - newsDateKey(a.date));
