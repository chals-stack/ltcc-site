/** Bibliothèque de ressources externes. Chaque entrée a été vérifiée par recherche web et contrôle HTTP le 30/12/2026. */
export interface ResourceItem {
  title: string;
  source: string;
  date?: string;
  type: string;
  lang: "FR" | "EN";
  href: string;
  doi?: string;
  note?: string;
}

export interface ResourceGroup {
  id: string;
  label: string;
  title: string;
  lead: string;
  items: ResourceItem[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    id: "actualites-monde",
    label: "Actualités et articles",
    title: "Actualités et articles sur le cancer dans le monde",
    lead: "Des nouvelles et des articles publiés par des institutions de référence, dans le monde et en Afrique.",
    items: [
      { title: "L’OMS appelle à agir d’urgence alors que le nombre de cas de cancer devrait presque doubler d’ici à 2050", source: "Organisation mondiale de la Santé", date: "8 juillet 2026", type: "Communiqué de presse", lang: "FR", href: "https://www.who.int/fr/news/item/08-07-2026-who-calls-for-urgent-action-as-new-cancer-cases-are-projected-to-nearly-double-by-2050" },
      { title: "L’OMS Afrique lance de nouvelles orientations pour renforcer l’évaluation et l’orientation des cas suspects de cancer du sein dans les soins de santé primaires", source: "OMS, Bureau régional pour l’Afrique", date: "21 septembre 2026", type: "Actualité · Afrique", lang: "FR", href: "https://afro.who.int/fr/news/loms-afrique-lance-de-nouvelles-orientations-pour-renforcer-levaluation-et-lorientation-des" },
      { title: "Journée mondiale pour l’élimination du cancer du col de l’utérus 2026: Message du Dr Mohamed Janabi, Directeur régional de l’OMS pour l’Afrique", source: "OMS, Bureau régional pour l’Afrique", date: "17 novembre 2026", type: "Message · Afrique", lang: "FR", href: "https://afro.who.int/fr/regional-director/speeches-messages/journee-mondiale-pour-lelimination-du-cancer-du-col-de-0" },
      { title: "Journée mondiale contre le cancer 2026", source: "OMS, Bureau régional pour l’Afrique", date: "3 février 2026", type: "Message · Afrique", lang: "FR", href: "https://afro.who.int/fr/regional-director/speeches-messages/journee-mondiale-contre-le-cancer-2026" },
      { title: "Les systèmes de vaccination de routine en Afrique permettent de lutter contre le cancer et le paludisme, mais les difficultés de financement persistent", source: "OMS, Bureau régional pour l’Afrique", date: "24 avril 2026", type: "Actualité · Afrique", lang: "FR", href: "https://www.afro.who.int/fr/news/les-systemes-de-vaccination-de-routine-en-afrique-permettent-de-lutter-contre-le-cancer-et-le" },
      { title: "Pour la première fois, l’élimination d’un cancer est à notre portée", source: "Organisation mondiale de la Santé", date: "18 novembre 2024", type: "Tribune", lang: "FR", href: "https://www.who.int/fr/news-room/commentaries/detail/for-the-first-time--the-elimination-of-a-cancer-is-within-our-reach" },
      { title: "Global cancer statistics 2024: GLOBOCAN estimates of incidence and mortality worldwide for 34 cancers in 186 countries", source: "Centre international de Recherche sur le Cancer (CIRC)", date: "8 juillet 2026", type: "Actualité scientifique", lang: "EN", href: "https://www.iarc.who.int/news-events/global-cancer-statistics-2024-globocan-estimates-of-incidence-and-mortality-worldwide-for-34-cancers-in-186-countries/" },
      { title: "Cancers : un réseau européen pour améliorer l’accès des malades à des soins de qualité", source: "Institut national du cancer", date: "9 décembre 2026", type: "Actualité", lang: "FR", href: "https://www.cancer.fr/actualites/cancers-un-reseau-europeen-pour-ameliorer-l-acces-des-malades-a-des-soins-de-qualite" },
      { title: "Dépistage des cancers du sein : il n’est jamais trop tard pour commencer", source: "Institut national du cancer", date: "30 septembre 2026", type: "Actualité", lang: "FR", href: "https://www.cancer.fr/actualites/depistage-des-cancers-du-sein-il-n-est-jamais-trop-tard-pour-commencer" },
      { title: "The World Cancer Congress 2026 draws to a close after three days of global exchange", source: "Union internationale contre le cancer (UICC)", date: "26 septembre 2026", type: "Actualité", lang: "EN", href: "https://www.uicc.org/news-and-updates/news/world-cancer-congress-2026-draws-close-after-three-days-global-exchange" },
      { title: "26 Advances That Shaped Cancer Research in 2026", source: "National Cancer Institute (Cancer Currents Blog)", date: "22 décembre 2026", type: "Article", lang: "EN", href: "https://www.cancer.gov/news-events/cancer-currents-blog/2026/26-advances-shaped-cancer-research-2026" },
      { title: "7 reasons 2026 was a landmark year for cancer policy", source: "Cancer Research UK", date: "17 décembre 2026", type: "Article", lang: "EN", href: "https://news.cancerresearchuk.org/2026/12/17/7-reasons-2026-was-a-landmark-year-for-cancer-policy/" },
      { title: "American Cancer Society 2026 Year in Review: Cancer Survival Reaches 70%", source: "American Cancer Society", date: "17 décembre 2026", type: "Communiqué de presse", lang: "EN", href: "https://pressroom.cancer.org/2026-year-in-review" },
    ],
  },
  {
    id: "documents",
    label: "Documents et rapports",
    title: "Documents et rapports de référence",
    lead: "Fiches d’information, stratégies, guides de prévention et de dépistage, et données chiffrées, dont celles du Togo.",
    items: [
      { title: "Cancer", source: "Organisation mondiale de la Santé", date: "3 juillet 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/cancer" },
      { title: "Cancer du sein", source: "Organisation mondiale de la Santé", date: "3 juillet 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer" },
      { title: "Cancer du col de l’utérus", source: "Organisation mondiale de la Santé", date: "10 novembre 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer" },
      { title: "Cancer colorectal", source: "Organisation mondiale de la Santé", date: "13 février 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer" },
      { title: "Cancer de l’enfant", source: "Organisation mondiale de la Santé", date: "10 mars 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/cancer-in-children" },
      { title: "Soins palliatifs", source: "Organisation mondiale de la Santé", date: "5 août 2020", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/palliative-care" },
      { title: "Tabac et nicotine", source: "Organisation mondiale de la Santé", date: "26 juin 2026", type: "Fiche d’information", lang: "FR", href: "https://www.who.int/fr/news-room/fact-sheets/detail/tobacco" },
      { title: "Stratégie mondiale en vue d’accélérer l’élimination du cancer du col de l’utérus en tant que problème de santé publique", source: "Organisation mondiale de la Santé", date: "17 novembre 2020", type: "Stratégie", lang: "FR", href: "https://www.who.int/fr/publications/i/item/9789240014107" },
      { title: "Code européen contre le cancer, 5e édition", source: "Centre international de Recherche sur le Cancer (CIRC)", date: "2026", type: "Guide de prévention", lang: "FR", href: "https://cancer-code-europe.iarc.who.int/fr/accueil/" },
      { title: "Global Cancer Observatory : données sur le cancer par pays", source: "Centre international de Recherche sur le Cancer (CIRC)", type: "Base de données", lang: "EN", href: "https://gco.iarc.who.int/" },
      { title: "GLOBOCAN 2024 : fiche pays du Togo (PDF)", source: "Global Cancer Observatory, CIRC", date: "GLOBOCAN 2024", type: "Fiche statistique · Togo", lang: "EN", href: "https://gco.iarc.who.int/media/globocan/factsheets/populations/768-togo-fact-sheet.pdf" },
      { title: "GLOBOCAN 2024 : fiche de la Région africaine de l’OMS (PDF)", source: "Global Cancer Observatory, CIRC", date: "GLOBOCAN 2024", type: "Fiche statistique · Afrique", lang: "EN", href: "https://gco.iarc.who.int/media/globocan/factsheets/populations/991-who-africa-afro-fact-sheet.pdf" },
      { title: "World Cancer Report", source: "Centre international de Recherche sur le Cancer (CIRC)", type: "Rapport", lang: "EN", href: "https://www.iarc.who.int/world-cancer-report-content-overview" },
      { title: "Cancer prevention and control: A strategy for the WHO African region", source: "OMS, Bureau régional pour l’Afrique", type: "Stratégie · Afrique", lang: "EN", href: "https://www.afro.who.int/publications/cancer-prevention-and-control-strategy-who-african-region" },
      { title: "WHO report on cancer: setting priorities, investing wisely and providing care for all", source: "Organisation mondiale de la Santé", date: "3 février 2020", type: "Rapport", lang: "EN", href: "https://www.who.int/publications/i/item/9789240001299" },
      { title: "Cancer Facts & Figures 2026", source: "American Cancer Society", date: "2026", type: "Rapport statistique", lang: "EN", href: "https://www.cancer.org/research/cancer-facts-statistics/all-cancer-facts-figures/2026-cancer-facts-figures.html" },
    ],
  },
  {
    id: "essais-cliniques",
    label: "Essais cliniques",
    title: "Essais cliniques : où les trouver",
    lead: "Des registres publics pour rechercher des essais cliniques, dans le monde, en Afrique et en Europe.",
    items: [
      { title: "ClinicalTrials.gov", source: "National Library of Medicine (États-Unis)", type: "Registre mondial", lang: "EN", href: "https://www.clinicaltrials.gov/", note: "Recherche d’études cliniques enregistrées dans le monde." },
      { title: "International Clinical Trials Registry Platform (ICTRP)", source: "Organisation mondiale de la Santé", type: "Portail mondial", lang: "EN", href: "https://www.who.int/tools/clinical-trials-registry-platform", note: "La plateforme de l’OMS qui rassemble les registres d’essais cliniques." },
      { title: "ICTRP Search Portal", source: "Organisation mondiale de la Santé", type: "Moteur de recherche", lang: "EN", href: "https://www.who.int/tools/clinical-trials-registry-platform/the-ictrp-search-portal", note: "Recherche dans les registres réunis par l’ICTRP." },
      { title: "Pan African Clinical Trials Registry (PACTR)", source: "OMS, réseau des registres primaires de l’ICTRP", type: "Registre · Afrique", lang: "EN", href: "https://www.who.int/tools/clinical-trials-registry-platform/network/primary-registries/pan-african-clinical-trials-registry-pactr", note: "Présentation du registre panafricain des essais cliniques, avec le lien vers le registre." },
      { title: "EU Clinical Trials Register", source: "Agence européenne des médicaments", type: "Registre · Europe", lang: "EN", href: "https://www.clinicaltrialsregister.eu/" },
      { title: "Clinical Trials in the European Union (CTIS)", source: "Agence européenne des médicaments", type: "Registre · Europe", lang: "EN", href: "https://euclinicaltrials.eu/" },
      { title: "Le registre des essais cliniques", source: "Institut national du cancer", type: "Registre · France", lang: "FR", href: "https://www.cancer.fr/professionnels-de-la-recherche/nos-actions-de-recherche/recherche-clinique/le-registre-des-essais-cliniques", note: "Répertoire des essais cliniques menés en France en cancérologie." },
      { title: "Qu’est-ce qu’un essai clinique ?", source: "Fondation ARC pour la recherche sur le cancer", type: "Explication", lang: "FR", href: "https://www.fondation-arc.org/sinformer-sur-le-cancer/les-traitements-et-les-soins/les-essais-cliniques-en-cancerologie/quest-ce-quun-essai-clinique/" },
      { title: "What Are Clinical Trials?", source: "National Cancer Institute", date: "3 novembre 2024", type: "Explication", lang: "EN", href: "https://www.cancer.gov/research/participate/clinical-trials/what-are-clinical-trials" },
    ],
  },
  {
    id: "publications",
    label: "Publications scientifiques",
    title: "Publications scientifiques (papers)",
    lead: "Des articles scientifiques marquants, pour la plupart en accès libre, sur le cancer dans le monde et en Afrique.",
    items: [
      { title: "Global cancer statistics 2024: GLOBOCAN estimates of incidence and mortality worldwide for 34 cancers in 186 countries", source: "CA: A Cancer Journal for Clinicians · Sung et al.", date: "2026", type: "Article scientifique", lang: "EN", href: "https://doi.org/10.3322/caac.70090", doi: "10.3322/caac.70090" },
      { title: "Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries", source: "CA: A Cancer Journal for Clinicians · Bray et al.", date: "2024", type: "Article scientifique", lang: "EN", href: "https://doi.org/10.3322/caac.21834", doi: "10.3322/caac.21834" },
      { title: "Cancer in sub-Saharan Africa: a Lancet Oncology Commission", source: "The Lancet Oncology · Ngwa et al.", date: "2022", type: "Commission · Afrique", lang: "EN", href: "https://doi.org/10.1016/S1470-2045(21)00720-8", doi: "10.1016/S1470-2045(21)00720-8" },
      { title: "Real-world challenges for patients with breast cancer in sub-Saharan Africa: a retrospective observational study of access to care in Ghana, Kenya and Nigeria", source: "BMJ Open · Twahir et al.", date: "2021", type: "Étude · cancer du sein", lang: "EN", href: "https://doi.org/10.1136/bmjopen-2020-041900", doi: "10.1136/bmjopen-2020-041900" },
      { title: "Breast cancer survival in sub-Saharan Africa by age, stage at diagnosis and human development index: A population-based registry study", source: "International Journal of Cancer · Joko-Fru et al.", date: "2019", type: "Étude · cancer du sein", lang: "EN", href: "https://doi.org/10.1002/ijc.32406", doi: "10.1002/ijc.32406" },
      { title: "Breast cancer screening in sub-Saharan Africa: a systematic review and ethical appraisal", source: "BMC Cancer · Martei, Dauda et Vanderpuye", date: "2022", type: "Revue systématique · dépistage", lang: "EN", href: "https://doi.org/10.1186/s12885-022-09299-5", doi: "10.1186/s12885-022-09299-5" },
      { title: "Regional and country-level trends in cervical cancer screening coverage in sub-Saharan Africa: A systematic analysis of population-based surveys (2000–2020)", source: "PLOS Medicine · Yang et al.", date: "2023", type: "Étude · col de l’utérus", lang: "EN", href: "https://doi.org/10.1371/journal.pmed.1004143", doi: "10.1371/journal.pmed.1004143" },
      { title: "Trends in cervical cancer incidence in sub-Saharan Africa", source: "British Journal of Cancer · Jedy-Agba et al.", date: "2020", type: "Étude · col de l’utérus", lang: "EN", href: "https://doi.org/10.1038/s41416-020-0831-9", doi: "10.1038/s41416-020-0831-9" },
      { title: "Barriers to cervical cancer screening in Africa: a systematic review", source: "BMC Public Health · Mantula, Toefy et Sewram", date: "2024", type: "Revue systématique · dépistage", lang: "EN", href: "https://doi.org/10.1186/s12889-024-17842-1", doi: "10.1186/s12889-024-17842-1" },
      { title: "Improving access to palliative care for patients with cancer in Africa: 25 years of Hospice Africa", source: "ecancermedicalscience · Merriman, Mwebesa et Zirimenya", date: "2019", type: "Article · soins palliatifs", lang: "EN", href: "https://doi.org/10.3332/ecancer.2019.946", doi: "10.3332/ecancer.2019.946" },
      { title: "A scoping review of palliative care delivery approaches, challenges, and context-specific strategies for cancer patients in Africa", source: "Palliative Care and Social Practice · Deribe et al.", date: "2026", type: "Revue · soins palliatifs", lang: "EN", href: "https://doi.org/10.1177/26323524251404508", doi: "10.1177/26323524251404508" },
      { title: "Family Caregiving in Cancer Care in Togo: Tasks, Consequences, and Unmet Needs", source: "Journal of Cancer Therapy · Adani-Ifè et al.", date: "2025", type: "Étude · Togo", lang: "EN", href: "https://doi.org/10.4236/jct.2025.1610027", doi: "10.4236/jct.2025.1610027" },
    ],
  },
];
