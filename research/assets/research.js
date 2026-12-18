window.RESEARCH = [
  {
    "id": "postnatal-care",
    "status": "Published",
    "short": "Care after childbirth",
    "title": "Determinants of maternal postnatal care utilization in Bangladesh: A machine learning and SHAP-based analysis of BDHS 2022 data",
    "topic": "Maternal health",
    "method": "Random forest · SHAP",
    "question": "What predicts whether a mother receives postnatal care?",
    "summary": "Using the 2022 Bangladesh Demographic and Health Survey (BDHS), we compared six machine learning classifiers with logistic regression. We then used SHAP to examine how the leading model made its predictions.",
    "insight": "Delivery location, household wealth and media exposure were among the most influential features. These associations suggest where to investigate gaps in access. They cannot establish that changing any one factor would increase care use.",
    "visual": {
      "kind": "bars",
      "label": "Discrimination on the reported test data",
      "rows": [
        [
          "Random forest",
          0.905
        ],
        [
          "XGBoost",
          0.9036
        ],
        [
          "CatBoost",
          0.9028
        ],
        [
          "Logistic regression",
          0.847
        ]
      ],
      "note": "AUC measures how well a model ranks the two outcomes. A value of 0.5 indicates chance ranking.",
      "unit": " AUC",
      "hi": 1
    },
    "year": 2026,
    "doi": "10.1371/journal.pone.0350188",
    "authors": [
      "Dhar, A. K.",
      "Akther, S.",
      "Bina, F. A."
    ],
    "venue": "PLOS One"
  },
  {
    "id": "diabetes",
    "status": "Published",
    "short": "Diabetes across communities",
    "title": "A Bayesian multilevel modeling approach to identifying determinants of diabetes in Bangladesh using BDHS 2022 data",
    "topic": "Population health",
    "method": "Bayesian multilevel modeling",
    "question": "Which factors help explain differences in diabetes prevalence?",
    "summary": "We compared three Bayesian models using BDHS 2022. A multilevel model allowed nearby households to share an area effect. Information from the previous survey informed the prior distributions.",
    "insight": "The multilevel model with informative priors fit best on both LOOIC and WAIC. Age had the strongest association. These are adjusted odds ratios from cross-sectional data.",
    "visual": {
      "kind": "interval",
      "label": "Adjusted odds of diabetes",
      "rows": [
        [
          "Age 65+ vs 18–34",
          3.52,
          3.1,
          3.99
        ],
        [
          "Richest vs poorest",
          2.23,
          1.94,
          2.56
        ],
        [
          "Obesity",
          1.96,
          1.68,
          2.3
        ],
        [
          "Hypertension",
          1.59,
          1.46,
          1.72
        ]
      ],
      "note": "Points show estimated odds ratios. Lines show 95% credible intervals. An odds ratio of 1 means equal odds."
    },
    "year": 2026,
    "doi": "10.1186/s12982-026-02955-2",
    "authors": [
      "Dhar, A. K.",
      "Rahman, M. A.",
      "Sogir, S. B.",
      "Sakib, M. M. H.",
      "Al-Mahey, M.",
      "Khatun, M.",
      "Bhuiyan, M. A. A.",
      "Haque, M. N."
    ],
    "venue": "Discover Public Health",
    "code": "https://github.com/AntuKumar100/diabetes_app",
    "demo": "https://diabetesapp-amartay-bayesian-multi-level.streamlit.app/"
  },
  {
    "id": "metabolic-syndrome",
    "status": "Published",
    "short": "Metabolic syndrome control",
    "title": "Bayesian-optimized machine learning models for classifying metabolic syndrome control among NCD patients in Bangladesh hospitals",
    "topic": "Clinical models",
    "method": "Bayesian optimization · SHAP",
    "question": "Can routine hospital information identify metabolic syndrome control?",
    "summary": "Across 14 government hospitals in Bangladesh, we compared six classifiers using data from 472 patients with noncommunicable diseases. Boruta selected features and Bayesian optimization tuned the models.",
    "insight": "Random forest gave the best overall performance. Comorbidity, multiple medications, physical activity and BMI contributed strongly. The task classified current control status, so prospective performance remains a separate question.",
    "visual": {
      "kind": "bars",
      "label": "Random forest performance",
      "rows": [
        [
          "Cross-validation AUC",
          0.789
        ],
        [
          "Accuracy",
          0.729
        ],
        [
          "F1 score",
          0.735
        ]
      ],
      "note": "These measures capture different properties. Accuracy is the proportion correctly classified, while F1 balances precision and recall.",
      "unit": "",
      "hi": 1
    },
    "year": 2026,
    "doi": "10.1038/s41598-026-59451-5",
    "authors": [
      "Hassan, M. S.",
      "Pingky, J. S.",
      "Dhar, A. K.",
      "Dewan, M. A. A.",
      "Salma, N.",
      "Khatun, N."
    ],
    "venue": "Scientific Reports"
  },
  {
    "id": "mpox-north-america",
    "status": "Published",
    "short": "A warning system for mpox",
    "title": "Hybrid machine learning forecasting of monkeypox transmission in North America: A data-driven early warning framework",
    "topic": "Forecasting",
    "method": "Hybrid models · Time series",
    "question": "How could transmission forecasts support earlier warnings?",
    "summary": "We compared individual forecasting models and hybrids for North American mpox case counts. A neural network paired with a random forest achieved the lowest reported forecast errors.",
    "insight": "The fitted hybrid projected low transmission over the study horizon. Its thresholds illustrate how a forecast can inform surveillance. They are historical research outputs and cannot provide a current warning.",
    "visual": {
      "kind": "bars",
      "label": "Hybrid model forecast error",
      "rows": [
        [
          "Root mean square error",
          23.73
        ],
        [
          "Mean absolute error",
          21.53
        ]
      ],
      "note": "Both measures are in the units of the case counts. Squaring the errors gives larger misses more weight.",
      "unit": " cases",
      "hi": null
    },
    "year": 2026,
    "doi": "10.1155/acis/2718990",
    "authors": [
      "Akther, S.",
      "Pingky, J. S.",
      "Dhar, A. K.",
      "Shahed, M. H.",
      "Hossain, K."
    ],
    "venue": "Applied Computational Intelligence and Soft Computing"
  },
  {
    "id": "mpox-global",
    "status": "Published",
    "short": "Forecasts across six continents",
    "title": "Ensemble modeling for global forecasting of monkeypox incidence using statistical and machine learning approaches",
    "topic": "Forecasting",
    "method": "Ensemble learning",
    "question": "Does the same model work on every continent?",
    "summary": "We evaluated seven individual models and two ensembles on daily mpox counts across six continents from November 2022 to April 2025. The leading individual model changed by region.",
    "insight": "Equal weighting beat the weighted combination in most regions. Comparing the same two approaches region by region helps expose performance that a global average would conceal.",
    "visual": {
      "kind": "bars",
      "label": "Improvement with equal weighting",
      "rows": [
        [
          "North America",
          30.36
        ],
        [
          "South America",
          20.58
        ]
      ],
      "note": "Reported improvements for the equal ensemble relative to the weighted ensemble in these two regions.",
      "unit": "%",
      "hi": null
    },
    "year": 2026,
    "doi": "10.1155/acis/6094718",
    "authors": [
      "Parvin, M.",
      "Akther, S.",
      "Dhar, A. K.",
      "Pingky, J. S.",
      "Tonni, M.",
      "Ahmed, S.",
      "Shahed, M. M. H.",
      "Tasnim, S."
    ],
    "venue": "Applied Computational Intelligence and Soft Computing",
    "code": "https://github.com/AntuKumar100/MPOX-Infectious-Disease-Forecasting"
  },
  {
    "id": "covid-19",
    "status": "Published",
    "short": "Combining COVID-19 forecasts",
    "title": "Combination forecasting of COVID-19 in Bangladesh: guiding public health policy through integrated time series, ML, and DL models",
    "topic": "Forecasting",
    "method": "SARIMA · XGBoost · RNN",
    "question": "How much influence should each forecast have?",
    "summary": "We combined a seasonal time-series model, gradient-boosted trees and a recurrent neural network to forecast reported COVID-19 cases in Bangladesh. Each model supplied a different part of the final estimate.",
    "insight": "On the reported test set the combined RMSE was 5.87, compared with 5.16 for XGBoost. The comparison illustrates why the evaluation metric matters when selecting a forecast.",
    "visual": {
      "kind": "forecast",
      "label": "Inside the weighted forecast",
      "rows": [
        [
          "SARIMA",
          15.31,
          14.56,
          9.02
        ],
        [
          "XGBoost",
          43.19,
          5.16,
          3.45
        ],
        [
          "Recurrent network",
          41.5,
          5.37,
          2.71
        ],
        [
          "Ensemble",
          100,
          5.87,
          3.49
        ]
      ]
    },
    "year": 2026,
    "doi": "10.1186/s12879-025-12305-3",
    "authors": [
      "Akther, S.",
      "Dhar, A. K.",
      "Pingky, J. S."
    ],
    "venue": "BMC Infectious Diseases"
  },
  {
    "id": "heart-health",
    "status": "Published",
    "short": "Tobacco and coronary heart disease",
    "title": "Association between coronary heart disease and tobacco consumption in Bangladesh",
    "topic": "Population health",
    "method": "Survey analysis",
    "question": "How does context affect the smoking and heart disease association?",
    "summary": "The study used Bangladesh’s 2014 Health and Morbidity Status Survey to investigate recorded coronary heart disease alongside tobacco use, age, socioeconomic circumstances and place of residence.",
    "insight": "The adjusted analysis did not detect a statistically significant association for current smoking. This finding in a particular survey cannot establish that smoking is safe.",
    "visual": {
      "kind": "steps",
      "label": "How the comparison was constructed",
      "steps": [
        [
          "Survey",
          "The 2014 national survey supplied information on morbidity and current tobacco use."
        ],
        [
          "Adjustment",
          "The analysis accounted for geographic and community context as well as individual differences."
        ],
        [
          "Interpretation",
          "Age was a consistent predictor. A non-significant estimate for current smoking still leaves uncertainty about exposure histories."
        ]
      ]
    },
    "year": 2024,
    "doi": "10.5281/zenodo.13956301",
    "authors": [
      "Mumtaj, M.",
      "Dhar, A. K.",
      "Sathi, S. T.",
      "Hasan, M. M.",
      "Khan, T.",
      "Hasan, M. M."
    ],
    "venue": "International Journal of Science and Development"
  },
  {
    "id": "cataracts",
    "status": "Published",
    "short": "Cataracts and diabetes",
    "title": "Association between prevalence of morbidity from cataract and diabetes and other determinants: results from primary screening in Bangladesh",
    "topic": "Population health",
    "method": "Logistic regression",
    "question": "How does cataract morbidity vary across households?",
    "summary": "The study drew on the 2014 Health and Morbidity Status Survey, covering 22,143 households. Logistic regression examined diabetes alongside age, sex, marital status and location.",
    "insight": "Cataract morbidity varied by demographic and geographic characteristics. The cross-sectional analysis can identify differences between groups, but it cannot show which changes would prevent cataracts.",
    "visual": {
      "kind": "steps",
      "label": "From households to comparisons",
      "steps": [
        [
          "22,143 households",
          "The national survey sampled households across Bangladesh."
        ],
        [
          "Predictors",
          "The model considered diabetes together with household and demographic characteristics."
        ],
        [
          "Differences",
          "Morbidity varied across groups and divisions. Interpreting those estimates requires attention to age and survey context."
        ]
      ]
    },
    "authors": [
      "Sathi, S. T.",
      "Mumtaj, M.",
      "Dhar, A. K.",
      "Hasan, M. M.",
      "Khan, T.",
      "Hasan, M. M."
    ],
    "year": 2024,
    "venue": "International Journal of Science and Development",
    "doi": "10.5281/zenodo.13956275"
  },
  {
    "id": "air",
    "status": "Under review",
    "short": "Air quality across Bangladesh",
    "title": "Bayesian spatio-temporal analysis of daily PM₂.₅ across the 64 districts of Bangladesh",
    "topic": "Environment",
    "method": "Bayesian modeling · Python",
    "question": "What changes when the monsoon arrives?",
    "summary": "I modeled 70,144 district-days of fine particulate matter from 2023–2025. A custom Gibbs sampler separates persistent geographic differences from seasonal changes, national daily shocks and local variation over time.",
    "insight": "Seasonality accounted for about 63% of modeled variation in log PM₂.₅. The map shows fitted estimates from atmospheric data. These are historical model estimates, not live monitor readings.",
    "visual": {
      "kind": "map",
      "label": "Seasonal PM₂.₅ estimates"
    },
    "code": "https://github.com/AntuKumar100/Bayesian-spatio-temporal-modelling-of-daily-PM2.5-across-the-64-districts-of-Bangladesh",
    "demo": "https://antu-bayesian-spatio-temporal-app.streamlit.app/"
  },
  {
    "id": "arsenic",
    "status": "Under review",
    "short": "When geography inflates accuracy",
    "title": "District information inflates machine-learning accuracy in drinking-water arsenic screening: a national survey study in Bangladesh",
    "topic": "Environment",
    "method": "Survey validation · Machine learning",
    "question": "Will a screening model work in an unfamiliar district?",
    "summary": "I tested the same gradient-boosting model on 6,042 households from the 2025 Multiple Indicator Cluster Survey (MICS). The experiment varied which places were held back for testing and whether the model could see geographic identifiers.",
    "insight": "District codes helped on randomly split households, then hurt performance in held-out areas. The comparison shows why the way we test a model should match where we intend to use it.",
    "visual": {
      "kind": "arsenic",
      "label": "Test a different validation design"
    },
    "code": "https://github.com/AntuKumar100/ml-performance-water-quality-surveys",
    "demo": "https://ml-performance-water-quality-surveys-amartay.streamlit.app/",
    "collection": "Bangladesh MICS 2025"
  },
  {
    "id": "explanations",
    "status": "Under review",
    "short": "How people read AI explanations",
    "title": "When the reason cannot be changed: How counterfactual and attribution explanations shape actionable decisions in human–AI stress assessment",
    "topic": "Human–AI interaction",
    "method": "XGBoost · Mixed-effects models",
    "question": "Does the wording of an explanation change a decision?",
    "summary": "I trained a classifier using 405 survey responses, then built a controlled experiment with 100 participants and 2,000 trials. The same information appeared in two forms. One explained the prediction and the other described a change.",
    "insight": "Counterfactual wording roughly doubled the odds of identifying the change favored by the model (OR 2.06, 95% interval 1.75–2.43). This measures understanding of the model. It does not establish a health benefit.",
    "visual": {
      "kind": "xai",
      "label": "One case, two explanations"
    },
    "code": "https://github.com/AntuKumar100/Human-AI-Stress-Assessment",
    "demo": "https://human-ai-stress-assessment-amartay-kumar.streamlit.app/"
  },
  {
    "id": "vision",
    "status": "Under review",
    "short": "Children and digital eye strain",
    "title": "Identifying risk factors and prediction of computer vision syndrome among primary school students in Bangladesh by SHAP, LIME, and ML models with Bayesian optimization",
    "topic": "Population health",
    "method": "SHAP · LIME · Bayesian optimization",
    "question": "Which screen habits help explain reported eye strain?",
    "summary": "I studied computer vision syndrome among 500 primary school students in Dhaka using reports from their mothers. We compared five classifiers and examined their predictions using SHAP and LIME.",
    "insight": "Long screen use, limited breaks and eye health history were associated with reported symptoms. The findings describe this sample and need independent validation.",
    "visual": {
      "kind": "bars",
      "label": "Reported symptoms in the study sample",
      "rows": [
        [
          "With symptoms",
          16.4
        ],
        [
          "Without symptoms",
          83.6
        ]
      ],
      "note": "The smaller group is why class balance matters when evaluating these classifiers.",
      "unit": "%",
      "hi": 100
    },
    "code": "https://github.com/AntuKumar100/cvs_app",
    "demo": "https://cvsapp-xai-amartay.streamlit.app/"
  },
  {
    "id": "delivery",
    "status": "Under review",
    "short": "Predicting delivery mode",
    "title": "Non-clinical predictors of delivery mode using explainable machine learning versus logistic regression for predicting normal birth in Bangladesh: A nationwide study",
    "topic": "Maternal health",
    "method": "Explainable ML · Logistic regression",
    "question": "What can non-clinical information tell us about delivery mode?",
    "summary": "This nationwide study compares explainable machine learning with logistic regression for delivery-mode prediction in Bangladesh. It focuses on social and household information available outside the clinic.",
    "insight": "The analysis examines population patterns. A model trained on these variables cannot determine which delivery method is medically appropriate for an individual.",
    "visual": {
      "kind": "steps",
      "label": "A comparison with the same target",
      "steps": [
        [
          "Inputs",
          "Non-clinical characteristics describe the social context of a birth."
        ],
        [
          "Models",
          "Logistic regression provides a reference for more flexible machine learning models."
        ],
        [
          "Explanation",
          "Examine which variables shape predicted delivery mode and how consistently the models use them."
        ]
      ]
    }
  },
  {
    "id": "hazards",
    "status": "Under review",
    "short": "Who reports a climate hazard?",
    "title": "Interviewer effects and validity of household-reported climate hazards: a cross-sectional study of the Bangladesh Multiple Indicator Cluster Survey 2025",
    "topic": "Environment",
    "method": "Survey measurement",
    "question": "Would a different interviewer get the same answer?",
    "summary": "When a household reports a flood or another climate hazard, the answer becomes a data point on a map. In the Bangladesh MICS 2025 survey, we ask how much those answers vary with the interviewer.",
    "insight": "A concentration of reports could reflect shared exposure to a hazard, a shared interviewer, or both. Separating these sources of variation helps us judge how to use household reports in climate research.",
    "visual": {
      "kind": "steps",
      "label": "Where variation can enter",
      "steps": [
        [
          "Exposure",
          "Households experience different climate events and levels of disruption."
        ],
        [
          "Interview",
          "Question delivery and recall can influence what gets reported."
        ],
        [
          "Validity",
          "Compare reporting patterns to assess the quality of the resulting exposure measure."
        ]
      ]
    },
    "collection": "Bangladesh MICS 2025"
  },
  {
    "id": "rainfall",
    "status": "Under review",
    "short": "Extreme rainfall over 35 years",
    "title": "Trends in rainfall extremes over Bangladesh, 1989–2023: a quality-controlled station analysis with field significance testing",
    "topic": "Environment",
    "method": "Time series · Field significance",
    "question": "Do local rainfall trends add up to a national signal?",
    "summary": "I examined station records across Bangladesh from 1989 through 2023. The analysis combines quality checks on individual records with tests of whether the pattern across stations is stronger than expected by chance.",
    "insight": "A few significant station trends can arise when many sites are tested. Field significance addresses the network of stations as a whole.",
    "visual": {
      "kind": "steps",
      "label": "Scale of inference",
      "steps": [
        [
          "1989–2023",
          "Check historical rainfall records for consistency and gaps."
        ],
        [
          "Station trends",
          "Estimate the direction of change in local extremes at individual stations."
        ],
        [
          "Network test",
          "Evaluate whether the collection of local signals supports a wider pattern."
        ]
      ]
    }
  },
  {
    "id": "infant-mortality",
    "status": "Under review",
    "short": "Infant survival in Bangladesh",
    "title": "Explainable AI techniques for predicting infant mortality with Bayesian optimization: Insights from the BDHS-2022 cross-sectional study",
    "topic": "Population health",
    "method": "Bayesian optimization · XAI",
    "question": "Which survey features carry information about infant mortality?",
    "summary": "The project uses the 2022 national demographic survey to compare prediction models for infant mortality. Bayesian optimization searches for model settings and explainability methods examine the predictors used.",
    "insight": "Infant deaths are relatively infrequent. Evaluation must address missed cases and false alarms alongside overall accuracy.",
    "visual": {
      "kind": "steps",
      "label": "Model development",
      "steps": [
        [
          "Survey",
          "Define the infant outcome and candidate predictors from BDHS 2022."
        ],
        [
          "Tuning",
          "Bayesian optimization explores promising model settings."
        ],
        [
          "Explanation",
          "Check how predictors influence model output and where errors matter most."
        ]
      ]
    }
  },
  {
    "id": "lead",
    "status": "Under review",
    "short": "Drinking water and maternal lead",
    "title": "Divergent spatial patterns of drinking-water contamination and maternal blood lead in Bangladesh: A district-level cluster analysis of the 2025 Multiple Indicator Cluster Survey",
    "topic": "Environment",
    "method": "Cluster analysis · MICS",
    "question": "Does the map of drinking-water hazards match the map of maternal blood lead?",
    "summary": "We grouped Bangladesh’s 64 districts using 11 environmental indicators from MICS 2025. We then looked at blood lead measurements from 1,934 pregnant women. Try switching between the two measures on the map.",
    "insight": "The four metropolitan districts had the lowest share of water sources above the arsenic threshold and the highest share of women above the blood lead threshold. These comparisons describe groups of districts. They cannot tell us where any one person encountered lead.",
    "visual": {
      "kind": "cluster",
      "label": "One survey, two patterns"
    },
    "collection": "Bangladesh MICS 2025"
  },
  {
    "id": "feeding",
    "status": "Under review",
    "short": "When exclusive breastfeeding ends",
    "title": "Determinants of early exclusive breastfeeding cessation among infants in Bangladesh: Evidence from Bayesian and frequentist survival models",
    "topic": "Maternal health",
    "method": "Survival analysis",
    "question": "How can we study when exclusive breastfeeding ends?",
    "summary": "This study treats early cessation as a time-to-event outcome. It compares Bayesian and frequentist survival models to investigate which characteristics are associated with earlier cessation.",
    "insight": "Survival methods allow infants still exclusively breastfed at observation to contribute information without inventing an end date.",
    "visual": {
      "kind": "steps",
      "label": "Reading time-to-event data",
      "steps": [
        [
          "Start",
          "The infant enters the observation window at birth."
        ],
        [
          "Event",
          "The end of exclusive breastfeeding is the event of interest."
        ],
        [
          "Censoring",
          "If the event has not occurred by the interview, the observed duration is a lower bound."
        ]
      ]
    }
  },
  {
    "id": "nutrition",
    "status": "Under review",
    "short": "Maternal malnutrition",
    "title": "Maternal malnutrition classification in Bangladesh: An interpretable machine learning and SHAP analysis of BDHS 2022",
    "topic": "Maternal health",
    "method": "Classification · SHAP",
    "question": "Which survey characteristics shape nutritional classifications?",
    "summary": "This study uses nationally collected BDHS 2022 data to classify maternal nutritional status. SHAP helps trace how combinations of household and personal characteristics influence model output.",
    "insight": "The focus is on interpreting population patterns. A model explanation describes a prediction and does not establish a biological mechanism.",
    "visual": {
      "kind": "steps",
      "label": "From a survey to an explanation",
      "steps": [
        [
          "Population",
          "Identify mothers with the measurements required for the nutritional classification."
        ],
        [
          "Classification",
          "Fit models that distinguish the study’s nutrition categories."
        ],
        [
          "Attribution",
          "Use SHAP to examine which characteristics shift predictions across the sample."
        ]
      ]
    }
  },
  {
    "id": "antenatal",
    "status": "Under review",
    "short": "Access to antenatal care",
    "title": "Determinants of adequate antenatal care in Bangladesh identified through explainable machine learning of the 2022 Demographic and Health Survey",
    "topic": "Maternal health",
    "method": "Survey-weighted validation · SHAP",
    "question": "How much does a more complex model improve prediction of antenatal visits?",
    "summary": "We compared 19 models for predicting whether women received at least four antenatal visits. We assessed discrimination and calibration, then examined influential features with SHAP and LIME.",
    "insight": "The models performed similarly. Household wealth, education and media exposure were more informative about the observed access gap than the small differences between algorithms.",
    "visual": {
      "kind": "bars",
      "label": "Test AUC across 19 models",
      "rows": [
        [
          "Highest",
          0.698
        ],
        [
          "CatBoost",
          0.695
        ],
        [
          "Lowest",
          0.675
        ]
      ],
      "note": "The spread from the lowest to the highest reported test AUC was 0.023.",
      "unit": " AUC",
      "hi": 1
    }
  },
  {
    "id": "haor",
    "status": "Under review",
    "short": "Flood readiness in community clinics",
    "title": "Community clinic readiness for flood-related diarrhoeal disease management in Bangladesh’s Haor region: A cross-sectional assessment of primary healthcare capacity",
    "topic": "Population health",
    "method": "Modified Poisson regression",
    "question": "Which gaps accompany poor flood preparedness?",
    "summary": "The study analyzed 458 community respondents in four upazilas of Sunamganj. We compared perceived readiness for diarrhoeal disease care with gaps in emergency care, water, staffing, medicines and equipment.",
    "insight": "Emergency-care gaps had the strongest adjusted association with perceived inadequate preparedness. The responses reflect community assessments of local services.",
    "visual": {
      "kind": "bars",
      "label": "Adjusted prevalence ratios",
      "rows": [
        [
          "Emergency care",
          1.97
        ],
        [
          "Safe water",
          1.43
        ],
        [
          "Staff",
          1.37
        ],
        [
          "Medicines",
          1.3
        ],
        [
          "Equipment",
          1.09
        ]
      ],
      "note": "A ratio of 1 indicates no association. The interval for equipment included 1.",
      "unit": "",
      "hi": null
    }
  },
  {
    "id": "under-five",
    "status": "Under review",
    "short": "Under-five mortality in South Asia",
    "title": "Prevalence and determinants of under-five mortality (U5M) identified by Bayesian logistic regression approach: Evidence from South Asian countries",
    "topic": "Population health",
    "method": "Bayesian logistic regression",
    "question": "How does child mortality vary across South Asia?",
    "summary": "This study examines mortality before the fifth birthday across South Asian countries. It combines prevalence estimates with Bayesian logistic regression to study associations with household and population characteristics.",
    "insight": "The comparison asks which patterns persist after adjustment and how much uncertainty surrounds those estimates.",
    "visual": {
      "kind": "steps",
      "label": "Two levels of comparison",
      "steps": [
        [
          "Outcome",
          "Define whether death occurred before the child’s fifth birthday."
        ],
        [
          "Prevalence",
          "Summarize differences in the observed outcome across populations."
        ],
        [
          "Model",
          "Estimate adjusted associations with Bayesian logistic regression."
        ]
      ]
    }
  },
  {
    "id": "marriage",
    "status": "Under review",
    "short": "Child marriage and survey design",
    "title": "Predicting and explaining child marriage in Bangladesh: A survey-weighted comparison of nine machine learning classifiers with logistic regression using BDHS 2022 data",
    "topic": "Population health",
    "method": "Survey weights · CatBoost",
    "question": "How much do flexible models improve on logistic regression?",
    "summary": "I compared classifiers using survey weights to reflect the sampling design of BDHS 2022. The analysis examined whether more flexible models improved ranking and what they relied on.",
    "insight": "CatBoost improved AUC by 0.026 over logistic regression in the manuscript analysis. The small gain is worth weighing against model complexity.",
    "visual": {
      "kind": "bars",
      "label": "Selected model results",
      "rows": [
        [
          "CatBoost",
          0.769
        ],
        [
          "XGBoost",
          0.765
        ],
        [
          "Random forest",
          0.754
        ],
        [
          "Logistic regression",
          0.743
        ]
      ],
      "note": "AUC measures ranking ability. It does not measure the potential benefit of an intervention.",
      "unit": " AUC",
      "hi": 1
    },
    "code": "https://github.com/AntuKumar100/child_marriage_in_BD"
  },
  {
    "id": "contraception",
    "status": "Under review",
    "short": "Urban and rural contraceptive choices",
    "title": "Urban and rural differences in the determinants of contraceptive method choice in Bangladesh using explainable machine learning and BDHS 2022 data",
    "topic": "Population health",
    "method": "Multiclass prediction · SHAP",
    "question": "What can a combined national model miss?",
    "summary": "We analyzed contraceptive method choice among 13,808 married women aged 15–49. The study compares pooled models with separate urban and rural models to see how the importance of predictors changes.",
    "insight": "Unmet need, fertility preferences and the intention to delay or avoid pregnancy stood out. The interpretation concerns reported choices within different access contexts.",
    "visual": {
      "kind": "bars",
      "label": "Participants by residence",
      "rows": [
        [
          "Rural",
          8961
        ],
        [
          "Urban",
          4885
        ]
      ],
      "note": "Unweighted sample counts. The percentages of survey respondents need not equal population estimates.",
      "unit": " women",
      "hi": 13808
    }
  },
  {
    "id": "postpartum",
    "status": "Under review",
    "short": "Postpartum depression severity",
    "title": "Explainable machine learning models for postpartum depression severity prediction using nationally representative BDHS 2022 data from Bangladesh",
    "topic": "Maternal health",
    "method": "Multiclass prediction",
    "question": "How well can models distinguish reported symptom severity?",
    "summary": "This study compares multiclass models using survey responses from mothers in Bangladesh. It examines how socioeconomic circumstances and household characteristics relate to predicted symptom categories.",
    "insight": "Class balancing affects interpretation. The reported holdout came from a balanced sample, so performance in routine screening requires separate validation.",
    "visual": {
      "kind": "bars",
      "label": "Accuracy in the balanced holdout",
      "rows": [
        [
          "Random forest",
          79.2
        ],
        [
          "CatBoost",
          77.9
        ]
      ],
      "note": "These estimates describe this evaluation sample only. They should not be used as clinical screening guarantees.",
      "unit": "%",
      "hi": 100
    }
  },
  {
    "id": "zero-dose",
    "status": "Under review",
    "short": "Unequal vaccine access",
    "title": "A Bayesian multilevel investigation of determinants and regional disparities in zero-dose among under-5 children in South Asia",
    "topic": "Population health",
    "method": "Bayesian multilevel modeling",
    "question": "How much does location matter for children missing routine vaccination?",
    "summary": "This study investigates regional inequalities in zero-dose vaccination status among children under five. Multilevel models allow children in the same setting to share information about local conditions.",
    "insight": "The research question separates differences in household composition from geographic disparities in access.",
    "visual": {
      "kind": "steps",
      "label": "Nested sources of variation",
      "steps": [
        [
          "Child",
          "Define zero-dose status using the study’s vaccination indicator."
        ],
        [
          "Household",
          "Consider socioeconomic and family characteristics linked to access."
        ],
        [
          "Region",
          "Use the multilevel structure to estimate geographic differences with uncertainty."
        ]
      ]
    }
  },
  {
    "id": "autism",
    "status": "Under review",
    "short": "Autism assessment in preschool children",
    "title": "Socio-demographic risk factor of autism spectrum disorder among preschool children in Bangladesh",
    "topic": "Population health",
    "method": "Structural equation modeling",
    "question": "How do reported childhood assessment scores vary across families?",
    "summary": "The study used interviews with 400 parents to examine childhood autism rating scores. It combined group comparisons with structural equation modeling of communication and behavioral measures.",
    "insight": "The findings describe associations in the interviewed sample. They cannot diagnose an individual child or establish the causes of autism.",
    "visual": {
      "kind": "steps",
      "label": "Study design",
      "steps": [
        [
          "400 parents",
          "Trained interviewers collected information from parents of preschool children."
        ],
        [
          "67 questions",
          "The interview covered the assessment items and family characteristics."
        ],
        [
          "Analysis",
          "Compare score distributions across groups and examine relationships among measured domains."
        ]
      ]
    }
  },
  {
    "id": "cesarean",
    "status": "Under review",
    "short": "Cesarean delivery in Bangladesh",
    "title": "Determinants of cesarean section in Bangladesh: A comparative analysis of frequentist and Bayesian approaches using BDHS 2022 data",
    "topic": "Maternal health",
    "method": "Bayesian and frequentist inference",
    "question": "How sensitive are delivery-mode associations to the statistical approach?",
    "summary": "Using BDHS 2022, this study compares frequentist and Bayesian analyses of cesarean delivery. The central question is how estimates and their uncertainty vary with the inferential framework.",
    "insight": "This is a population-level comparison of methods. Individual medical decisions require clinical context beyond a household survey.",
    "visual": {
      "kind": "steps",
      "label": "Two approaches to uncertainty",
      "steps": [
        [
          "Same outcome",
          "Identify cesarean births and a common set of predictors."
        ],
        [
          "Frequentist fit",
          "Estimate associations and confidence intervals under repeated sampling assumptions."
        ],
        [
          "Bayesian fit",
          "Combine data and prior information to summarize posterior associations."
        ]
      ]
    }
  },
  {
    "id": "dengue",
    "status": "Ongoing",
    "short": "Mapping dengue risk",
    "title": "Bayesian spatio-temporal modeling of dengue incidence across Bangladesh districts",
    "topic": "Environment",
    "method": "Bayesian disease mapping",
    "question": "Where and when does dengue incidence shift?",
    "summary": "I am developing a district-level model of dengue that incorporates differences in population and the timing of local outbreaks. The design builds on my work modeling air pollution.",
    "insight": "The next step is to test predictions across held-out places and time periods, then summarize the uncertainty in district estimates.",
    "visual": {
      "kind": "steps",
      "label": "Research plan",
      "steps": [
        [
          "Districts",
          "Align case counts and population denominators."
        ],
        [
          "Time",
          "Represent seasonal changes and dependence over time."
        ],
        [
          "Validation",
          "Hold out areas or periods to test generalization."
        ]
      ]
    }
  },
  {
    "id": "antenatal-travel",
    "status": "Ongoing",
    "short": "Travel time and gaps in antenatal care",
    "title": "Estimated travel time, antenatal attendance and missed services in Bangladesh: A cross-sectional study",
    "topic": "Maternal health",
    "method": "Bayesian spatial models · MICS 2025",
    "question": "What does a visit count leave out?",
    "summary": "Among 9,521 women who had recently given birth, 3,980 reported at least four antenatal visits. But 369 of those women missed a blood pressure check, a urine test or a blood test. We linked the survey to estimates of motorized travel time to the nearest health facility.",
    "insight": "The adjusted model put attendance at four or more visits 2.89 percentage points lower at 20 minutes than at 10. A more flexible model reduced that gap and its interval included zero. We are examining how much a travel-time estimate can tell us beyond a record of the services women actually received.",
    "visual": {
      "kind": "anc",
      "label": "Which services did women receive?"
    },
    "collection": "Bangladesh MICS 2025"
  },
  {
    "id": "metals",
    "status": "Ongoing",
    "short": "Blood metals in pregnancy",
    "title": "Blood metals, haemoglobin and anaemia in pregnancy across Bangladesh",
    "topic": "Maternal health",
    "method": "Survey weighting · Mixture models",
    "question": "Does the same metal stand out in every region?",
    "summary": "In the 2025 Bangladesh Multiple Indicator Cluster Survey (MICS), 1,932 pregnant women had usable measurements for four blood metals. We compared five geographic settings and examined how the metals, separately and together, related to haemoglobin and anaemia.",
    "insight": "The Dhaka metro group had the highest estimated blood lead concentration. For all four metals together, the interval for the change in haemoglobin included zero. We are checking how collection, laboratory precision and the way we drew the zones affect these comparisons.",
    "visual": {
      "kind": "metals",
      "label": "Blood concentrations across five settings"
    },
    "collection": "Bangladesh MICS 2025"
  },
  {
    "id": "gen-z",
    "status": "Ongoing",
    "short": "Trust in mental health screening",
    "title": "Psychological distress, interpersonal trust and trust in explainable AI-based mental health screening among Generation Z in Bangladesh",
    "topic": "Human–AI interaction",
    "method": "Two-stage panel study",
    "question": "How do people decide whether to trust a screening explanation?",
    "summary": "The proposed panel study examines how psychological distress and interpersonal trust relate to perceptions of an AI screening tool. Its design separates initial attitudes from responses to an explanation.",
    "insight": "The study is in development. The next analysis will distinguish trust in the interface from agreement with a recommendation.",
    "visual": {
      "kind": "steps",
      "label": "Research plan",
      "steps": [
        [
          "Baseline",
          "Measure initial attitudes and interpersonal trust."
        ],
        [
          "Explanation",
          "Present an AI-based screening explanation."
        ],
        [
          "Follow-up",
          "Compare changes in reported trust across the panel."
        ]
      ]
    }
  },
  {
    "id": "undernutrition",
    "status": "Ongoing",
    "short": "Child nutrition over time",
    "title": "Progress and persisting challenges in reducing under-five child undernutrition in Bangladesh: Evidence from BDHS 2017–18 and 2022",
    "topic": "Population health",
    "method": "Repeated surveys",
    "question": "Which gaps persist between two survey rounds?",
    "summary": "This work compares undernutrition among children under five in the 2017–18 and 2022 Bangladesh surveys, with particular attention to place of residence and maternal education.",
    "insight": "The next step is to check whether changes remain after aligning the two samples and accounting for survey design.",
    "visual": {
      "kind": "steps",
      "label": "Research plan",
      "steps": [
        [
          "2017–18",
          "Construct the baseline indicators."
        ],
        [
          "2022",
          "Recreate comparable measures in the later survey."
        ],
        [
          "Comparison",
          "Examine changes by residence and maternal education."
        ]
      ]
    }
  },
  {
    "id": "aqi",
    "status": "Conference",
    "short": "Dhaka and Beijing",
    "title": "Comparative analysis of Air Quality Index trends: A study of Dhaka and Beijing",
    "topic": "Environment",
    "method": "Time-series analysis",
    "question": "How do pollution cycles differ across two cities?",
    "summary": "I compared Air Quality Index patterns in Dhaka and Beijing, then examined seasonality and time-series forecasts for each city.",
    "insight": "The two cities followed different trajectories. The comparison cannot isolate the effect of individual policies.",
    "visual": {
      "kind": "steps",
      "label": "Inside the presentation",
      "steps": [
        [
          "Dhaka",
          "Explore recurring high-pollution periods in the local AQI series."
        ],
        [
          "Beijing",
          "Inspect the pattern of improvement in the comparison city."
        ],
        [
          "Forecasts",
          "Compare recurring cycles and the direction of change over time."
        ]
      ]
    },
    "year": 2024,
    "venue": "CDE Annual Conference · Bangladesh University of Professionals"
  },
  {
    "id": "outliers",
    "status": "Conference",
    "short": "Regression with outliers",
    "title": "A study on model selection in the case of outlier data",
    "topic": "Statistical methods",
    "method": "Robust regression",
    "question": "How much can unusual observations move a fitted line?",
    "summary": "I compared ordinary least squares with M-estimation, least median of squares and least absolute deviations. The project examined prediction errors under outlier contamination.",
    "insight": "The robust methods limited the influence of extreme observations in these comparisons. The best choice depends on the structure of the data.",
    "visual": {
      "kind": "steps",
      "label": "Inside the presentation",
      "steps": [
        [
          "Least squares",
          "Large residuals carry a squared penalty and can strongly affect the fitted line."
        ],
        [
          "Robust fitting",
          "Alternative losses or weighting schemes reduce the leverage of unusual responses."
        ],
        [
          "Evaluation",
          "Compare root mean square and mean absolute error to see how the choice of loss matters."
        ]
      ]
    },
    "year": 2024,
    "venue": "CDE Annual Conference · Bangladesh University of Professionals"
  }
];
