"use client";

import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { getLocaleFromPathname, type Locale } from "@/lib/i18n";

const translations: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {
    "2026 Report": "Rapport 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapport de fin d’année 2026 de CeloHT : renforcer l’accès numérique, l’éducation et la résilience environnementale depuis Haïti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Une présentation datée des activités communautaires documentées, des essais techniques, du développement de l’Academy et du travail restant avant que CeloHT puisse être présenté comme opérationnel à grande échelle.",
    "Report contents": "Sommaire du rapport",
    Contents: "Sommaire",
    Section: "Section",
    Date: "Date",
    "Evidence status": "Statut des preuves",
    "Continue with the 2027 roadmap": "Continuer avec la feuille de route 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Voir les activités terminées, les développements en cours, les objectifs et les plans conditionnels.",
    "View roadmap": "Voir la feuille de route",
    "Review transparency": "Examiner la transparence",
    "View source": "Voir la source",
    "Verified public evidence": "Preuve publique vérifiée",
    "Verified repository evidence": "Preuve vérifiée du dépôt",
    "Self-reported / internal record":
      "Déclaration personnelle / dossier interne",
    "1. Official organizational documentation":
      "1. Documentation organisationnelle officielle",
    "2. GitHub repositories and source-code records":
      "2. Dépôts GitHub et sources du code",
    "3. Technical test and build results":
      "3. Résultats des tests techniques et des builds",
    "4. dApp and blockchain verification":
      "4. Vérification de la dApp et de la blockchain",
    "5. Community engagement documentation":
      "5. Documentation de l’engagement communautaire",
    "6. Agent Network records": "6. Données du Réseau d’agents",
    "7. Reforestation documentation": "7. Documentation du reboisement",
    "8. Academy content and academic-review status":
      "8. Contenu de l’Académie et état de la revue académique",
    "9. Partnership documentation": "9. Documentation des partenariats",
    "10. Planned activities and future milestones":
      "10. Activités prévues et jalons futurs",
    "Executive Summary": "Résumé exécutif",
    "About CeloHT": "À propos de CeloHT",
    "Mission and Strategic Priorities": "Mission et priorités stratégiques",
    Education: "Éducation",
    "Agent Network": "Réseau d’agents",
    Reforestation: "Reboisement",
    "Community Engagement and Digital Financial Access":
      "Engagement communautaire et accès financier numérique",
    "dApp Development and Technical Progress":
      "Développement de la dApp et progrès techniques",
    "CeloHT Academy": "Académie CeloHT",
    "Challenges and Lessons Learned": "Défis et enseignements",
    "Transparency and Accountability": "Transparence et responsabilité",
    "2027 Strategic Priorities": "Priorités stratégiques pour 2027",
    "Partnerships and Opportunities": "Partenariats et opportunités",
    Conclusion: "Conclusion",
    "Evidence and Verification Register":
      "Registre des preuves et de la vérification",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Date limite du rapport : 28 décembre 2026. Ce rapport distingue les activités terminées et documentées du développement en cours, des tests techniques, des propositions et des projets futurs.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT a documenté l’accompagnement communautaire et la participation au Réseau d’agents, maintenu sa base de reboisement à Léogâne, développé l’Académie CeloHT et fait progresser la dApp vers Celo Sepolia Testnet. Ces activités n’établissent pas des opérations pleinement installées, un produit sur le réseau principal ni un impact mesuré indépendamment.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Les piliers Éducation, Réseau d’agents et Reboisement continuent de guider le travail. Les affirmations quantitatives sont limitées aux chiffres disposant d’une source documentée ou d’un dossier interne identifié.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi est le nom officiel de l’organisation et CeloHT celui du projet. CeloHT est une initiative open source enracinée en Haïti au sein de l’écosystème Celo.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT n’est ni une plateforme d’investissement, ni un projet de jeton, ni un produit financier spéculatif. Il respecte la politique officielle No Token.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Son champ d’action comprend l’éducation à la blockchain et la littératie numérique, l’inclusion financière et l’accès aux paiements numériques, le développement communautaire et du Réseau d’agents, l’entrepreneuriat et l’adoption pratique de la technologie, ainsi que la durabilité environnementale et le reboisement.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Liens officiels : Site web https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contact hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT privilégie un accès pratique et communautaire aux connaissances financières et aux outils numériques, tout en maintenant une distinction claire entre l’éducation, la participation, les tests et l’impact vérifié.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Les priorités stratégiques comprennent une éducation communautaire responsable, un soutien à la littératie numérique, le développement d’un réseau communautaire bénévole, un pilote crédible de reboisement à Léogâne, des tests techniques transparents et des rapports fondés sur les preuves.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "L’éducation est restée le point d’entrée du travail communautaire de CeloHT. Les conseils ont porté sur la littératie financière, la compréhension des portefeuilles numériques, leur sécurité, les transferts pair-à-pair, les pratiques de transfert familial et l’usage responsable des outils de paiement numériques.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "Le programme éducatif est orienté vers la communauté et distinct de toute accréditation académique. Les structures de cours et les supports peuvent continuer à être améliorés par des examens linguistiques professionnels et académiques.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "La première cohorte du Réseau d’agents comptait 38 participants : 23 en Haïti et 15 dans la diaspora. Le suivi interne de fin d’année a identifié 9 contributeurs actifs : 1 en Haïti, 1 au Brésil, 3 au Chili et 4 aux États-Unis.",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "La participation initiale et la contribution active en fin d’année sont des mesures distinctes. La participation était volontaire et non rémunérée. L’insécurité, la violence, les déplacements et les conditions difficiles d’exercice en Haïti ont affecté la participation.",
    "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.":
      "Cet engagement communautaire ne doit pas être présenté comme un Réseau d’agents pleinement opérationnel ou commercialement mature. Son développement et son expansion responsable restent en cours.",
    "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.":
      "Le pilier reboisement de CeloHT est actif, avec un pilote axé sur Léogâne. Une publication publique CeloHT sur Facebook datée du 11 juin 2026 documente une pépinière existante. Les photographies montrent des plants et des zones de plantation préparées.",
    "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "La pépinière constitue une fondation et une ressource existantes pour le pilote, et pas seulement un projet futur. Le rapport n’estime ni arbres plantés, ni plants, ni espèces, ni hectares restaurés, ni taux de survie, ni impact environnemental, faute de données vérifiables.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "L’irrigation et l’accès à l’eau restent des contraintes pratiques. Une activité de plantation est prévue le 12 avril 2027 ; il s’agit d’une activité future, non réalisée en 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Environ 472 personnes ont reçu des conseils ou une assistance concernant Valora et MiniPay, les portefeuilles numériques, les transferts pair-à-pair, les transferts familiaux, l’accès aux paiements numériques et les pratiques informelles locales de réception d’espèces.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Ce chiffre approximatif représente un soutien éducatif et des conseils pratiques. Il ne représente ni les utilisateurs de la dApp CeloHT, ni les détenteurs de portefeuille vérifiés, ni les clients, ni les transactions blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "La réception informelle d’espèces était une pratique impliquant des membres participants de la communauté et les conditions locales. Il ne s’agissait pas d’un service officiel de retrait géré par CeloHT, Valora ou MiniPay. Cette pratique ne doit pas être présentée comme garantie, gérée institutionnellement ou vérifiée indépendamment.",
    "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.":
      "La phase de démonstration précédente est définitivement terminée. La dApp passe directement vers Celo Sepolia Testnet et ne maintient pas de mode Démo parallèle.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "La dApp officielle est https://app.celoht.com/. Le réseau cible est Celo Sepolia Testnet, ID de chaîne 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "CeloHT Academy prend en charge cinq langues : créole haïtien, anglais, espagnol, français et portugais brésilien. La disponibilité d’un sélecteur de langue ne prouve ni une traduction professionnelle ni une approbation académique.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Les conditions difficiles d’exercice, l’insécurité et les déplacements ont affecté la participation communautaire. La fiabilité du backend et le rateLimitStore signalé comme indisponible doivent faire l’objet d’un suivi fondé sur des preuves avant toute expansion des tests.",
    "Planned priorities include improving dApp reliability, determining the current backend infrastructure status, advancing Sepolia verification, improving CeloHT Academy content quality, completing professional linguistic review and academic review, and expanding responsible community testing.":
      "Les priorités prévues comprennent l’amélioration de la fiabilité de la dApp, la vérification de l’état actuel du backend, l’avancement des contrôles sur Sepolia, l’amélioration du contenu de CeloHT Academy, les examens professionnels linguistiques et académiques, et l’expansion responsable des tests communautaires.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "L’audit technique du 19 décembre 2026 a enregistré séparément 141 tests automatisés réussis, 14 tests E2E navigateur réussis, les contrôles lint et TypeScript réussis, un build de domaine personnalisé réussi, une réponse HTTP 200 de la dApp, la vérification de l’ID de chaîne Celo Sepolia et des contrôles du bytecode des contrats déployés.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "Le dossier d’avancement de l’Académie du 20 décembre 2026 a enregistré séparément 148 tests automatisés réussis, les contrôles lint et TypeScript réussis, un build de domaine personnalisé réussi et 93 routes statiques générées. Les dossiers de 141 et 148 tests ne constituent pas une seule suite combinée.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.":
      "Ces contrôles établissent uniquement la disponibilité de l’interface et certains résultats de build, tests, lecture réseau ou bytecode. Ils ne prouvent pas indépendamment la signature de portefeuille, les transactions modifiant l’état, la persistance réelle en base, une vérification RLS complète, la fiabilité du backend, la délivrance de certificats ou la préparation au réseau principal.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Une réponse Backend/API HTTP 503 a été signalée le 19 décembre en raison d’un rateLimitStore indisponible. Ce rapport ne prétend pas que le problème demeure non résolu ou qu’il a été corrigé le 28 décembre sans preuve actuelle du service en ligne ou du dépôt.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "L’audit du 20 décembre a enregistré 60 cours, 12 catégories, 3 640 positions de leçons par langue et 18 200 entrées langue-position sur cinq langues. Il s’agit de positions de cours et de leçons, pas de 18 200 leçons terminées, relues ou publiées.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "L’audit a constaté que 0 cours sur 60 réussissaient l’audit complet de publication, 0 cours ne déclaraient une traduction professionnelle complète, 0 cours ne déclarait une revue professionnelle, et 0 page de leçon académiquement approuvée et publiée n’était enregistrée. Du contenu généré ou de secours était présent.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "Le développement technique et la préparation académique ou éditoriale sont deux dimensions distinctes. Les positions de leçons brouillon ou générées ne doivent pas être commercialisées comme du contenu académique terminé. Aucun système opérationnel de délivrance de certificats n’est revendiqué.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Les dossiers techniques indiquent 148 tests automatisés réussis et 93 routes statiques générées le 20 décembre. Cette vérification est distincte du dossier de vérification de la dApp du 19 décembre.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identité canonique, mission, piliers, politique No Token, rôle du fondateur, hiérarchie de gouvernance et distinction entre statuts prévu et opérationnel.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modèle de gouvernance publié : décision collective, distinction entre proposition et décision, et statut de Fondateur sans autorité unilatérale.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Références de l’organisation officielle Celo-HaiTi, du dépôt phare, du site web, de la dApp et des contrats intelligents.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "Le code du site démontre une exportation statique et une documentation publique, tandis que le dépôt externe de la dApp constitue la source de preuves pour ses fonctionnalités de portefeuille.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Dossier du 19 décembre : 141 tests automatisés et 14 tests E2E navigateur réussis ; lint et TypeScript réussis ; build du domaine personnalisé réussi.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Dossier d’avancement de l’Académie du 20 décembre : 148 tests automatisés réussis ; lint et TypeScript réussis ; build du domaine personnalisé réussi ; 93 routes statiques générées.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Point d’accès public de la dApp et configuration de Celo Sepolia Testnet ; ID de chaîne 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Contrôles en lecture du réseau et du bytecode des contrats effectués le 19 décembre. Ils ne prouvent ni la signature de portefeuille ni les transactions modifiant l’état.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "Le chiffre de 472 personnes accompagnées ou conseillées est une estimation communautaire. Il exclut les utilisateurs de la dApp, les détenteurs de portefeuille vérifiés, les clients et les transactions.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Cohorte initiale : 38 participants (23 Haïti, 15 diaspora). Contributeurs actifs en fin d’année : 9 (1 Haïti, 1 Brésil, 3 Chili, 4 États-Unis). Participation volontaire et non rémunérée.",
    "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.":
      "Publication publique CeloHT sur Facebook documentant une pépinière existante avec des plants et des zones de plantation préparées.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "L’activité de plantation du 12 avril 2027 est un jalon futur prévu, pas une activité réalisée en 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Audit du 20 décembre : 60 cours, 12 catégories, 3 640 positions de leçons par langue et 18 200 entrées langue-position. Aucun des 60 cours n’a passé l’audit complet de publication.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Cinq options linguistiques sont enregistrées comme prises en charge, mais aucun cours ne déclare une traduction professionnelle complète ou une revue professionnelle, et aucune page de leçon approuvée académiquement et publiée n’est enregistrée.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.":
      "FreClean est identifié comme Collaborateur stratégique (prospectif) dans la classification applicable. Aucun changement public du Registre des partenariats ne constitue une preuve de modification du statut.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean est une entreprise indépendante haïtienne de services de nettoyage et de produits d’entretien ménager, fondée à Léogâne le 16 avril 2025.",
    "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.":
      "Danmante est une plateforme indépendante open source de santé numérique reliant les patients à des infirmiers agréés et des pharmacies certifiées. Son statut opérationnel adapté aux juridictions n’est pas présenté comme pleinement établi sans preuves.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "La feuille de route 2027 reste conditionnelle : fiabilité de la dApp, suivi du backend, vérification sur Sepolia, revue de l’Académie, développement responsable du Réseau d’agents et travaux de reboisement à Léogâne.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "Le corps du rapport est disponible en anglais, français, créole haïtien, espagnol et portugais brésilien. Les termes techniques et les noms officiels sont conservés de manière cohérente dans toutes les langues prises en charge.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Cette année a confirmé la nécessité de distinguer l’accompagnement communautaire informel des opérations financières ou infrastructurelles formelles, et de ne pas considérer les contrôles d’interface du testnet ou les tests automatisés comme preuve de persistance en base, de signature, de transactions ou de préparation au réseau principal.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT présente séparément les activités terminées, les infrastructures existantes, l’engagement communautaire, les tests techniques, le développement en cours et les objectifs futurs. Les affirmations publiques indiquent les preuves et le statut.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Le cadre de gouvernance publié distingue la proposition, la consultation publique, la décision collective, le résultat documenté et la mise en œuvre. Johnny Dubic est reconnu comme Fondateur, et non comme directeur général. Cette reconnaissance ne crée ni propriété, ni droit de vote, ni siège au Conseil de gouvernance, ni droit de veto, ni autorité unilatérale.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Le Conseil de gouvernance n’est pas présumé formellement constitué sur la seule base de ce rapport. Toute instance ou autorité doit découler du processus collectif publié.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "CeloHT prévoit de continuer à développer le Réseau d’agents, soutenir le pilote de reboisement de Léogâne, améliorer l’irrigation et l’accès à l’eau, rechercher des partenariats institutionnels et financiers, et renforcer la transparence et la mesure d’impact.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Ces priorités sont des activités prévues, pas des réalisations de 2026 déjà achevées.",
    "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.":
      "FreClean — Collaboration stratégique avec l’écosystème : FreClean est une entreprise indépendante haïtienne de services de nettoyage et de produits d’entretien ménager, fondée à Léogâne le 16 avril 2025. Ses activités comprennent les services professionnels de nettoyage, les essentiels de nettoyage, les parfums d’ambiance, les produits d’entretien ménager et les opportunités locales d’entrepreneuriat.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.":
      "La relation entre CeloHT et FreClean représente une opportunité de relier une infrastructure numérique open source à une activité commerciale pratique, notamment l’accès aux paiements numériques, l’intégration technologique et l’entrepreneuriat. FreClean conserve sa propre identité, ses opérations et sa feuille de route. Il ne s’agit ni d’une filiale, ni d’un département, ni d’une entité de gouvernance de CeloHT.",
    "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.":
      "La classification officielle de partenariat de CeloHT demeure Collaborateur stratégique (prospectif), sous réserve de l’approbation interne et des exigences du Registre public des partenariats. Le site de FreClean peut présenter CeloHT comme partenaire de services de paiement ; cette description est reconnue comme une relation pratique, sans preuve de changement de classification officielle.",
    "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.":
      "Danmante est une plateforme indépendante open source de santé numérique qui relie des patients à des infirmiers agréés et à des pharmacies certifiées, avec des services adaptés aux juridictions. Son site officiel est https://danmmante.com/ et son organisation GitHub est https://github.com/Danmante. Il ne s’agit pas d’un département ou d’une filiale de CeloHT, et ce rapport ne prétend pas que tous les services sont pleinement opérationnels.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Aucun partenariat ni financement n’est déduit d’une simple opportunité. Toute collaboration existante ou future est identifiée uniquement lorsqu’elle est appuyée par une approbation documentée et des preuves du registre public.",
    "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.":
      "Les travaux de CeloHT en 2026 ont posé des fondations dans l’éducation, le soutien communautaire, les infrastructures environnementales et le développement sur testnet. Le projet entre en 2027 avec des travaux importants à achever et des responsabilités claires en matière de preuves, de fiabilité et de transparence.",
    "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.":
      "L’objectif pour 2027 n’est pas de suggérer une croissance immédiate ou une maturité opérationnelle, mais d’améliorer la qualité et la vérifiabilité du travail tout en renforçant la confiance locale et les relations institutionnelles.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Ce registre identifie les preuves publiques ou celles du dépôt disponibles pour le rapport au 28 décembre 2026. « Preuve publique vérifiée » signifie qu’une source publique peut appuyer l’affirmation ; « preuve vérifiée du dépôt » signifie qu’elle est appuyée par ce dépôt ou sa source citée ; « déclaration personnelle / dossier interne » signifie que le rapport repose sur une déclaration ou un dossier non publié indépendamment dans une source d’audit publique.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "L’absence d’un élément de ce registre ne prouve pas que l’activité ou la capacité n’existe pas. Cela signifie simplement que le rapport ne la présente pas comme vérifiée indépendamment.",
  },
  ht: {
    "2026 Report": "Rapò 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapò Fen Ane 2026 CeloHT: Bati Aksè Dijital, Edikasyon ak Rezilyans Anviwonmantal depi an Ayiti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Yon kont ki gen dat sou angajman kominotè, tès teknik, devlopman Academy ak travay ki rete.",
    "Report contents": "Kontni rapò a",
    Contents: "Kontni",
    Section: "Seksyon",
    Date: "Dat",
    "Evidence status": "Estati prèv",
    "Continue with the 2027 roadmap": "Kontinye ak fey wout 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Wè travay ki fini, devlopman k ap kontinye, objektif ak plan kondisyonèl.",
    "View roadmap": "Wè fey wout la",
    "Review transparency": "Revize transparans",
    "View source": "Gade sous la",
    "Verified public evidence": "Prèv piblik verifye",
    "Verified repository evidence": "Prèv depot verifye",
    "Self-reported / internal record": "Rapò pwòp tèt ou / dosye entèn",
    "1. Official organizational documentation":
      "1. Dokimantasyon òganizasyonèl ofisyèl",
    "2. GitHub repositories and source-code records":
      "2. Depo GitHub ak dosye kòd sous",
    "3. Technical test and build results": "3. Rezilta tès teknik ak build",
    "4. dApp and blockchain verification": "4. Verifikasyon dApp ak blockchain",
    "5. Community engagement documentation":
      "5. Dokimantasyon angajman kominote",
    "6. Agent Network records": "6. Dosye Rezo Ajan",
    "7. Reforestation documentation": "7. Dokimantasyon rebwazman",
    "8. Academy content and academic-review status":
      "8. Kontni Akademi ak sitiyasyon revizyon akademik",
    "9. Partnership documentation": "9. Dokimantasyon patènarya",
    "10. Planned activities and future milestones":
      "10. Aktivite planifye ak etap pwochen",
    "Executive Summary": "Rezime Egzekitif",
    "About CeloHT": "Sou CeloHT",
    "Mission and Strategic Priorities": "Misyon ak Priyorite Estratejik",
    Education: "Edikasyon",
    "Agent Network": "Rezo Ajan",
    Reforestation: "Rebwasman",
    "Community Engagement and Digital Financial Access":
      "Angajman Kominotè ak Aksè Finansye Dijital",
    "dApp Development and Technical Progress":
      "Devlopman dApp ak Pwogrè Teknik",
    "CeloHT Academy": "Akademi CeloHT",
    "Challenges and Lessons Learned": "Defi ak Leson Yo Aprann",
    "Transparency and Accountability": "Transparans ak Responsablite",
    "2027 Strategic Priorities": "Priyorite Estratejik 2027",
    "Partnerships and Opportunities": "Patènarya ak Opòtinite",
    Conclusion: "Konklizyon",
    "Evidence and Verification Register": "Rejis Prèv ak Verifikasyon",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Dat limit rapò a: 28 desanm 2026. Rapò sa a separe aktivite ki fini epi ki dokimante yo ak devlopman k ap kontinye, tès teknik yo, pwopozisyon yo ak plan pwochen yo.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT te dokimante konsèy kominotè ak patisipasyon nan Rezo Ajan an, kenbe fondasyon rebwazman Leyogàn nan, devlope Akademi CeloHT, epi avanse travay dApp la nan direksyon Celo Sepolia Testnet. Aktivite sa yo pa pwouve operasyon konplètman etabli, yon pwodwi mainnet, oswa yon enpak ki mezire endepandamman.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Poto Edikasyon, Rezo Ajan ak Rebwasman yo kontinye gide travay la. Chif yo limite ak figi ki gen yon sous dokimante oswa yon dosye entèn idantifye.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi se non òganizasyon ofisyèl la epi CeloHT se non pwojè a. CeloHT se yon inisyativ sous louvri ki anrasinen an Ayiti, nan ekosistèm Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Objektif li yo gen ladan edikasyon blockchain ak alfabetizasyon dijital, enklizyon finansye ak aksè peman dijital, devlopman kominote ak Rezo Ajan, antreprenarya ak adopte teknoloji pratik, ansanm ak dirabilite anviwònman ak rebwazman.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT pa yon platfòm envestisman, pa yon pwojè token, epi pa yon pwodwi finansye spekilatif. Li respekte Politik No Token ofisyèl la.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Lyen ofisyèl: Sitwèb https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Kontak hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT bay priyorite aksè pratik ak santre sou kominote a nan konesans finansye ak zouti dijital, pandan l kenbe yon limit klè ant edikasyon, patisipasyon, tès ak enpak verifye.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Priyorite estratejik yo gen ladan edikasyon kominote responsab, sipò alfabetizasyon dijital, devlopman yon rezo sipò kominotè volontè, yon pwojè pilòt rebwazman serye nan Leyogàn, tès teknik transparan, ak rapò ki baze sou prèv.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "Edikasyon te rete premye pwen antre nan travay kominote CeloHT. Konsèy yo te gen ladan litere finansye, konprann bous dijital, sekirite bous, transfè moun-an-moun, pratik transfè fanmi ak itilizasyon responsab zouti peman dijital.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "Pwogram edikasyon an oryante pou kominote a epi li diferan ak akreditasyon akademik. Estrikti kou yo ak materyèl aprantisaj yo ka kontinye amelyore atravè revizyon lengwistik ak akademik pwofesyonèl.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "Premye gwoup Rezo Ajan an te gen 38 patisipan: 23 an Ayiti ak 15 nan dyaspora. Swivi entèn nan fen ane a te idantifye 9 kontribitè aktif: 1 an Ayiti, 1 nan Brezil, 3 nan Chili ak 4 nan Etazini.",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "Patisipasyon inisyal ak kontribisyon aktif nan fen ane a se de mezi diferan. Patisipasyon an te volontè epi san peman. Ensekirite, vyolans, deplasman ak kondisyon operasyon ki difisil an Ayiti te afekte patisipasyon an.",
    "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.":
      "Pa dwe dekri angajman kominote sa a kòm yon Rezo Ajan ki konplètman operasyonèl oswa ki gen maturite komèsyal. Devlopman ak ekspansyon responsab toujou ap kontinye.",
    "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.":
      "Poto rebwazman CeloHT aktiv, ak yon pilòt ki konsantre sou Leyogàn. Yon piblikasyon CeloHT sou Facebook ki gen 11 jen 2026 kòm dat te dokimante yon pepinyè ki deja egziste. Foto yo te montre plant ak zòn plantasyon ki prepare.",
    "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "Pepinyè a se yon fondasyon ak yon resous ki deja egziste pou pilòt la, pa sèlman yon plan pou lavni. Rapò a pa estime pyebwa plante, plant, espès, èkta ki retabli, to siviv oswa enpak anviwonmantal paske dosye sa yo pa te bay.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "Irigasyon ak aksè dlo rete kontrent pratik. Yo planifye yon aktivite plantasyon pou 12 avril 2027; se yon aktivite pou lavni epi li pa t fini an 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Anviwon 472 moun te resevwa konsèy oswa asistans sou Valora ak MiniPay, bous dijital, transfè moun-an-moun, transfè fanmi, aksè peman dijital, ak pratik enfòmèl resepsyon lajan kach lokal.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Chif apwoksimat sa a reprezante sipò edikatif ak konsèy pratik. Li pa reprezante itilizatè dApp CeloHT, moun ki gen bous verifye, kliyan, oswa tranzaksyon blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "Resepsyon lajan kach enfòmèl te yon aranjman ki te enplike manm kominote yo ak kondisyon lokal yo. Se pa yon sèvis retrè ofisyèl CeloHT, Valora oswa MiniPay te opere. Yo pa dwe dekri li kòm garanti, opère pa yon enstitisyon, oswa verifye endepandamman.",
    "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.":
      "Faz Demo anvan an fini nèt. dApp la ap pase dirèkteman nan direksyon Celo Sepolia Testnet olye pou l kenbe yon mòd Demo an paralèl.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "dApp ofisyèl la se https://app.celoht.com/. Rezo sib la se Celo Sepolia Testnet, Chain ID 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "Akademi CeloHT sipòte senk opsyon lang: Kreyòl ayisyen, angle, panyòl, franse ak panyòl brezilyen. Disponibilite seleksyonè lang la pa pwouve yon tradiksyon pwofesyonèl oswa yon apwobasyon akademik.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Kondisyon operasyon ki difisil, ensekirite ak deplasman te afekte patisipasyon kominote a. Fyab backend la ak rateLimitStore yo te rapòte kòm pa disponib mande yon swivi ki baze sou prèv anvan pi gwo tès.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "Kò rapò a disponib an angle, franse, kreyòl ayisyen, panyòl ak panyòl brezilyen. Yo konsève tèm teknik ak non ofisyèl yo menm jan nan tout lang yo sipòte.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Idantite kanonik, misyon, poto, Politik No Token, wòl fondatè, yerachi gouvènans ak distenksyon ant estati planifye ak operasyonèl.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modèl gouvènans piblik: desizyon kolektif, distenksyon ant pwopozisyon ak desizyon, ak estati Fondatè san otorite inilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referans òganizasyon ofisyèl Celo-HaiTi, depo prensipal, depo sitwèb, depo dApp ak depo kontra entèlijan.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "Kòd sitwèb la pwouve aplikasyon ekspòtasyon estatik ak dokimantasyon piblik, pandan depo dApp ekstèn lan se sous prèv pou fonksyon dApp ak bous dijital.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Dosye 19 desanm: 141 tès otomatik ak 14 tès E2E navigatè te pase; lint ak TypeScript te pase; build domèn pèsonalize a te pase.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Dosye avanse Akademi 20 desanm: 148 tès otomatik te pase; lint ak TypeScript te pase; build domèn pèsonalize a te pase; 93 wout estatik te pwodwi.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Pwen aksè entèfas dApp piblik ak konfigirasyon Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Kontwòl lekti rezo ak bytecode kontra yo sou 19 desanm. Yo pa pwouve siyati bous oswa tranzaksyon ki chanje eta.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "Chif 472 konsèy/asistans la se yon estimasyon rapò kominote. Li pa gen ladan itilizatè dApp, detantè bous verifye, kliyan oswa tranzaksyon.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Gwoup inisyal: 38 patisipan (23 Ayiti, 15 dyaspora). Kontribitè aktif nan fen ane: 9 (1 Ayiti, 1 Brezil, 3 Chili, 4 Etazini). Patisipasyon te volontè epi san peman.",
    "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.":
      "Piblikasyon piblik CeloHT sou Facebook ki dokimante yon pepinyè ki deja egziste ak plant ak zòn plantasyon prepare.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "Aktivite plantasyon 12 avril 2027 la se yon etap pwochen planifye, pa yon aktivite ki te fini an 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Odit 20 desanm: 60 kou, 12 kategori, 3,640 pozisyon leson pou chak lang ak 18,200 antre lang-pozisyon. Okenn nan 60 kou yo pa pase odit piblikasyon konplè a.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Yo anrejistre senk lang kòm sipòte, men odit la pa anrejistre okenn kou ki deklare tradiksyon pwofesyonèl konplè oswa revizyon pwofesyonèl, ni paj leson apwouve akademikman ak pibliye.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.":
      "Yo idantifye FreClean kòm Kolaboratè Estratejik (Potansyèl) nan klasifikasyon patènarya ki aplike. Okenn chanjman piblik nan Rejis Patènarya a pa pwouve yon amelyorasyon nan estati a.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean se yon biznis ayisyen endepandan ki bay sèvis netwayaj ak pwodui pou antretyen kay, fondè nan Leyogàn 16 avril 2025.",
    "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.":
      "Danmante se yon platfòm endepandan sous-louvri pou swen sante dijital ki konekte pasyan ak enfimyè ki gen lisans ak famasi ki sètifye. Estati sèvis ki respekte jiridiksyon yo pa prezante kòm konplètman operasyonèl san prèv.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "Fey wout 2027 la rete kondisyonèl: fyab dApp, swivi backend, verifikasyon Sepolia, revizyon Akademi, devlopman responsab Rezo Ajan, ak travay rebwazman Leyogàn.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "Odit teknik 19 desanm 2026 la te anrejistre separeman 141 tès otomatik ki pase, 14 tès E2E navigatè ki pase, kontwòl lint ak TypeScript ki pase, yon build domèn pèsonalize ki pase, dApp la te retounen HTTP 200, verifikasyon Chain ID Celo Sepolia ak kontwòl bytecode kontra yo.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "Dosye avanse Akademi 20 desanm 2026 la te anrejistre separeman 148 tès otomatik ki pase, kontwòl lint ak TypeScript ki pase, yon build domèn pèsonalize ki pase ak 93 wout estatik ki te pwodwi. Dosye 141 ak 148 tès yo pa fè yon sèl suite.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.":
      "Kontwòl sa yo sèlman pwouve disponiblite entèfas ak kèk rezilta build, tès, lekti rezo oswa bytecode. Yo pa pwouve poukont yo siyati bous, tranzaksyon ki chanje eta, pèsistans baz done an viv, verifye RLS konplètman, fyab backend, emisyon sètifika oswa preparasyon mainnet.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Yo te rapòte Backend/API HTTP 503 nan dat 19 desanm paske rateLimitStore la pa te disponib. Rapò sa a pa deklare pwoblèm nan rete pa rezoud oswa li te repare nan 28 desanm san prèv aktyèl sèvis ap viv oswa depo.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "Odit 20 desanm la te anrejistre 60 kou, 12 kategori, 3,640 pozisyon leson pou chak lang ak 18,200 antre lang-pozisyon sou senk lang. Sa yo se pozisyon kou ak leson, pa 18,200 leson fini, revize oswa pibliye.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "Odit la te jwenn 0 sou 60 kou ki pase odit piblikasyon kontni konplè a, 0 kou ki deklare tradiksyon pwofesyonèl konplè, 0 kou ki deklare revizyon pwofesyonèl, ak 0 paj leson apwouve akademikman ak pibliye. Kontni pwodui oswa kontni pwoteksyon te prezan.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "Devlopman teknik ak preparasyon akademik oswa kontni yo se de domèn diferan. Yo pa dwe vann pozisyon leson bouyon oswa pwodwi kòm kontni akademik fini. Nou pa reklame okenn sistèm emisyon oswa operasyonèl pou sètifika.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Dosye teknik yo montre 148 tès otomatik ki pase ak 93 wout estatik ki te pwodwi nan 20 desanm. Sa separe ak dosye verifikasyon dApp 19 desanm lan.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Ane a te konfime nesesite pou separe akonpayman kominote enfòmèl ak operasyon finansye oswa enfrastrikti fòmèl, epi evite trete kontwòl entèfas testnet oswa tès otomatik kòm prèv pou pèsistans baz done, siyati, tranzaksyon oswa preparasyon mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT prezante aktivite fini, enfrastrikti ki egziste, angajman kominote, tès teknik, devlopman k ap kontinye ak objektif pwochen yo separeman. Afimasyon piblik yo bay prèv ak estati.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Kad gouvènans piblik la separe pwopozisyon, revizyon piblik, desizyon kolektif, rezilta dokimante ak aplikasyon. Yo rekonèt Johnny Dubic kòm Fondatè, pa kòm CEO. Tit Fondatè pa kreye pwopriyetè, dwa vote, plas nan Konsèy Gouvènans, dwa veto oswa otorite inilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Yo pa sipoze Konsèy Gouvènans la deja konstitye fòmèlman sèlman ak rapò sa a. Nenpòt konsèy oswa otorite dwe soti nan pwosesis kolektif piblik la.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "CeloHT planifye kontinye devlope Rezo Ajan an, sipòte pilòt rebwazman Leyogàn nan, amelyore irigasyon ak aksè dlo, chèche patènarya enstitisyonèl ak finansye, epi amelyore transparans ak mezi enpak.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Priyorite sa yo se aktivite planifye, pa reyalizasyon 2026 ki deja fini.",
    "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.":
      "FreClean — Kolaborasyon Estratejik nan Ekosistèm nan: FreClean se yon biznis ayisyen endepandan ki bay sèvis netwayaj ak pwodui pou antretyen kay, fondè nan Leyogàn 16 avril 2025. Aktivite li yo gen ladan sèvis netwayaj pwofesyonèl, founiti netwayaj, odè chanm, pwodui antretyen kay ak opòtinite antreprenarya lokal.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.":
      "Relasyon ant CeloHT ak FreClean reprezante yon opòtinite pou konekte enfrastrikti dijital sous louvri ak aktivite komèsyal pratik, tankou aksè peman dijital, entegrasyon teknoloji ak antreprenarya. FreClean kenbe pwòp idantite biznis li, operasyon li ak fey wout li. Li pa yon sipòt, depatman oswa antite gouvènans CeloHT.",
    "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.":
      "Klasifikasyon patènarya fòmèl CeloHT rete Kolaboratè Estratejik (Potansyèl), anba apwobasyon patènarya ak kondisyon Rejis Piblik Patènarya a. Sit FreClean ka dekri CeloHT kòm yon patnè sèvis peman; yo rekonèt sa kòm yon relasyon pratik, pa kòm prèv yon amelyorasyon nan klasifikasyon fòmèl CeloHT.",
    "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.":
      "Danmante se yon platfòm endepandan sous-louvri pou swen sante dijital ki konekte pasyan ak enfimyè ki gen lisans ak famasi ki sètifye, ak sèvis ki respekte jiridiksyon yo. Sit ofisyèl li se https://danmmante.com/ ak òganizasyon GitHub li se https://github.com/Danmante. Li pa yon depatman oswa yon sipòt CeloHT, epi rapò sa a pa deklare tout sèvis yo konplètman operasyonèl.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Nou pa dedwi okenn patènarya oswa finansman soti nan yon opòtinite. Kolaborasyon ki egziste oswa ki vin nan lavni yo idantifye sèlman lè yo gen apwobasyon dokimante ak prèv rejis piblik.",
    "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.":
      "Travay CeloHT an 2026 te etabli fondasyon nan edikasyon, sipò kominote, enfrastrikti anviwonmantal ak devlopman testnet. Pwojè a antre 2027 ak gwo travay pou fini ak responsablite klè sou prèv, fyab ak transparans.",
    "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.":
      "Objektif 2027 la pa vle di yo dwe ta imedya, ni yon maturite operasyonèl. Se pou amelyore kalite ak posiblite verifikasyon travay la pandan n ap ranfòse konfyans lokal ak relasyon enstitisyonèl.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Rejis sa a idantifye prèv piblik oswa prèv ki nan depo a ki disponib pou rapò a nan 28 desanm 2026. “Prèv piblik verifye” vle di yon sous piblik ka sipòte afimasyon an; “prèv depo verifye” vle di repozitwa sa a oswa sous li sit la sipòte li; “rapò pwòp tèt ou / dosye entèn” vle di rapò a baze sou yon afimasyon oswa dosye ki pa te pibliye endepandamman nan yon sous odit piblik.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "Absans yon bagay nan rejis sa a pa pwouve aktivite oswa kapasite a pa egziste. Sa vle di rapò a pa deklare li kòm verifye endepandamman.",
  },
  es: {
    "2026 Report": "Informe 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Informe de cierre de 2026 de CeloHT: construcción de acceso digital, educación y resiliencia ambiental desde Haití",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Un informe fechado de actividad comunitaria documentada, pruebas técnicas, desarrollo de la Academy y trabajo pendiente.",
    "Report contents": "Contenido del informe",
    Contents: "Contenido",
    Section: "Sección",
    Date: "Fecha",
    "Evidence status": "Estado de la evidencia",
    "Continue with the 2027 roadmap": "Continuar con la hoja de ruta 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Consulte el trabajo completado, el desarrollo en curso, los objetivos y los planes condicionados.",
    "View roadmap": "Ver hoja de ruta",
    "Review transparency": "Revisar transparencia",
    "View source": "Ver fuente",
    "Verified public evidence": "Evidencia pública verificada",
    "Verified repository evidence": "Evidencia verificada del repositorio",
    "Self-reported / internal record": "Informe propio / registro interno",
    "1. Official organizational documentation":
      "1. Documentación organizativa oficial",
    "2. GitHub repositories and source-code records":
      "2. Repositorios de GitHub y registros del código fuente",
    "3. Technical test and build results":
      "3. Resultados de pruebas técnicas y compilación",
    "4. dApp and blockchain verification":
      "4. Verificación de la dApp y la blockchain",
    "5. Community engagement documentation":
      "5. Documentación de participación comunitaria",
    "6. Agent Network records": "6. Registros de la Red de agentes",
    "7. Reforestation documentation": "7. Documentación de reforestación",
    "8. Academy content and academic-review status":
      "8. Contenido de la Academia y estado de revisión académica",
    "9. Partnership documentation": "9. Documentación de alianzas",
    "10. Planned activities and future milestones":
      "10. Actividades previstas y próximos hitos",
    "Executive Summary": "Resumen ejecutivo",
    "About CeloHT": "Acerca de CeloHT",
    "Mission and Strategic Priorities": "Misión y prioridades estratégicas",
    Education: "Educación",
    "Agent Network": "Red de agentes",
    Reforestation: "Reforestación",
    "Community Engagement and Digital Financial Access":
      "Participación comunitaria y acceso financiero digital",
    "dApp Development and Technical Progress":
      "Desarrollo de la dApp y progreso técnico",
    "CeloHT Academy": "Academia CeloHT",
    "Challenges and Lessons Learned": "Desafíos y lecciones aprendidas",
    "Transparency and Accountability": "Transparencia y rendición de cuentas",
    "2027 Strategic Priorities": "Prioridades estratégicas de 2027",
    "Partnerships and Opportunities": "Alianzas y oportunidades",
    Conclusion: "Conclusión",
    "Evidence and Verification Register":
      "Registro de evidencias y verificaciones",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Corte del informe: 28 de diciembre de 2026. Este informe distingue las actividades completadas y documentadas del desarrollo en curso, las pruebas técnicas, las propuestas y los planes futuros.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT documentó orientación comunitaria y participación en la Red de agentes, mantuvo su base de reforestación en Léogâne, desarrolló la Academia CeloHT y avanzó el trabajo de la dApp hacia Celo Sepolia Testnet. Estas actividades no establecen operaciones plenamente consolidadas, un producto en mainnet ni un impacto medido de forma independiente.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Los pilares Educación, Red de agentes y Reforestación siguen guiando el trabajo. Las afirmaciones cuantitativas se limitan a cifras con una fuente documentada o un registro interno identificado.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi es el nombre oficial de la organización y CeloHT es el nombre del proyecto. CeloHT es una iniciativa de código abierto arraigada en Haití dentro del ecosistema Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Su enfoque incluye educación sobre blockchain y alfabetización digital, inclusión financiera y acceso a pagos digitales, desarrollo comunitario y de la Red de agentes, emprendimiento y adopción práctica de tecnología, además de sostenibilidad ambiental y reforestación.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT no es una plataforma de inversión, un proyecto de tokens ni un producto financiero especulativo. Cumple la Política Oficial de No Tokens.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Enlaces oficiales: Sitio web https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contacto hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT prioriza el acceso práctico y comunitario al conocimiento financiero y las herramientas digitales, manteniendo límites claros entre educación, participación, pruebas e impacto verificado.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Las prioridades estratégicas incluyen educación comunitaria responsable, apoyo a la alfabetización digital, desarrollo de una red comunitaria voluntaria, un piloto creíble de reforestación en Léogâne, pruebas técnicas transparentes e informes basados en evidencias.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "La educación siguió siendo el punto de entrada del trabajo comunitario de CeloHT. La orientación incluyó alfabetización financiera, comprensión de billeteras digitales, seguridad, transferencias entre pares, prácticas de remesas familiares y uso responsable de herramientas de pago digitales.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "El programa educativo está orientado a la comunidad y es distinto de una acreditación académica. Las estructuras de los cursos y los materiales pueden seguir mejorando mediante revisión lingüística profesional y revisión académica.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "La cohorte inicial de la Red de agentes contó con 38 participantes: 23 en Haití y 15 en la diáspora. El seguimiento interno de fin de año identificó 9 colaboradores activos: 1 en Haití, 1 en Brasil, 3 en Chile y 4 en Estados Unidos.",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "La participación inicial y la contribución activa de fin de año son medidas distintas. La participación fue voluntaria y no remunerada. La inseguridad, la violencia, el desplazamiento y las difíciles condiciones operativas en Haití afectaron la participación.",
    "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.":
      "Esta participación comunitaria no debe describirse como una Red de agentes plenamente operativa o comercialmente madura. El desarrollo y la expansión responsable continúan.",
    "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.":
      "El pilar de reforestación de CeloHT está activo, con un piloto centrado en Léogâne. Una publicación pública de CeloHT en Facebook fechada el 11 de junio de 2026 documentó un vivero existente. Las fotografías mostraban plantones y áreas de plantación preparadas.",
    "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "El vivero es una base y un recurso existentes para el piloto, no solo un plan futuro. El informe no estima árboles plantados, plantones, especies, hectáreas restauradas, tasas de supervivencia ni impacto ambiental porque no se proporcionaron esos registros.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "El riego y el acceso al agua siguen siendo restricciones prácticas. La actividad de plantación está prevista para el 12 de abril de 2027; es una actividad futura planificada y no se realizó en 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Aproximadamente 472 personas recibieron orientación o asistencia relacionada con Valora y MiniPay, billeteras digitales, transferencias entre pares, remesas familiares, acceso a pagos digitales y prácticas informales locales de recepción de efectivo.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Esta cifra aproximada representa apoyo educativo y orientación práctica. No representa usuarios de la dApp de CeloHT, titulares verificados de billeteras, clientes ni transacciones blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "La recepción informal de efectivo fue un acuerdo que involucró a participantes comunitarios y condiciones locales. No fue un servicio oficial de retiro operado por CeloHT, Valora o MiniPay. No debe describirse como garantizado, operado institucionalmente ni verificado independientemente.",
    "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.":
      "La fase Demo anterior terminó definitivamente. La dApp está pasando directamente al entorno Celo Sepolia Testnet y no mantiene un modo Demo paralelo.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "La dApp oficial es https://app.celoht.com/. La red objetivo es Celo Sepolia Testnet, ID de cadena 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "CeloHT Academy ofrece cinco opciones de idioma: criollo haitiano, inglés, español, francés y portugués brasileño. La disponibilidad de un selector de idioma no establece una traducción profesional ni una aprobación académica.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Las difíciles condiciones operativas, la inseguridad y el desplazamiento afectaron la participación comunitaria. La fiabilidad del backend y el rateLimitStore reportado como no disponible requieren seguimiento basado en evidencias antes de ampliar las pruebas.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "El cuerpo del informe está disponible en inglés, francés, criollo haitiano, español y portugués brasileño. Los términos técnicos y los nombres oficiales se mantienen de forma coherente en todos los idiomas compatibles.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identidad canónica, misión, pilares, Política de No Tokens, función del fundador, jerarquía de gobernanza y diferencia entre estado previsto y operativo.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modelo de gobernanza publicado: decisión colectiva, diferencia entre propuesta y decisión y condición de Fundador sin autoridad unilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referencias de la organización oficial Celo-HaiTi, repositorio principal, repositorio del sitio, repositorio de la dApp y repositorio de contratos inteligentes.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "El código del sitio demuestra una exportación estática y documentación pública, mientras que el repositorio externo de la dApp es la fuente de evidencia de sus funciones de billetera.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Registro del 19 de diciembre: 141 pruebas automatizadas y 14 pruebas E2E del navegador aprobadas; lint y TypeScript aprobados; compilación de dominio personalizado aprobada.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Registro de avance de la Academia del 20 de diciembre: 148 pruebas automatizadas aprobadas; lint y TypeScript aprobados; compilación de dominio personalizado aprobada; 93 rutas estáticas generadas.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Endpoint público de la interfaz de la dApp y configuración de Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Comprobaciones de lectura de la red y bytecode de contratos del 19 de diciembre. No establecen firma de billetera ni transacciones que cambian estado.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "La cifra de 472 orientaciones o acompañamientos es una estimación comunitaria. Excluye usuarios de la dApp, titulares verificados de billeteras, clientes y transacciones.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Cohorte inicial: 38 participantes (23 Haití, 15 diáspora). Colaboradores activos de fin de año: 9 (1 Haití, 1 Brasil, 3 Chile, 4 Estados Unidos). La participación fue voluntaria y no remunerada.",
    "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.":
      "Publicación pública de CeloHT en Facebook que documenta un vivero existente con plantones y áreas de plantación preparadas.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "La actividad de plantación del 12 de abril de 2027 es un hito futuro planificado, no una actividad completada en 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Auditoría del 20 de diciembre: 60 cursos, 12 categorías, 3.640 posiciones de lecciones por idioma y 18.200 entradas idioma-posición. Ninguno de los 60 cursos aprobó la auditoría completa de publicación.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Se registran cinco opciones de idioma, pero la auditoría no registra ningún curso con traducción profesional completa o revisión profesional, ni páginas de lecciones aprobadas académicamente y publicadas.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.":
      "FreClean está identificado como Colaborador estratégico (prospectivo) en la clasificación aplicable. Ningún cambio público del Registro de Alianzas constituye evidencia de una mejora.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean es un negocio haitiano independiente de servicios de limpieza y productos para el cuidado del hogar, fundado en Léogâne el 16 de abril de 2025.",
    "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.":
      "Danmante es una plataforma independiente de salud digital de código abierto que conecta pacientes con enfermeros licenciados y farmacias certificadas. Su estado operativo adaptado a la jurisdicción no se presenta como plenamente operativo sin evidencia.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "La hoja de ruta 2027 sigue siendo condicionada: fiabilidad de la dApp, seguimiento del backend, verificación en Sepolia, revisión de la Academia, desarrollo responsable de la Red de agentes y trabajo de reforestación en Léogâne.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "La auditoría técnica del 19 de diciembre de 2026 registró por separado 141 pruebas automatizadas aprobadas, 14 pruebas E2E del navegador aprobadas, controles lint y TypeScript aprobados, una compilación de dominio personalizado aprobada, respuesta HTTP 200 del endpoint de la dApp, verificación del Chain ID de Celo Sepolia y comprobaciones del bytecode de contratos desplegados.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "El registro de avance de la Academia del 20 de diciembre de 2026 registró por separado 148 pruebas automatizadas aprobadas, controles lint y TypeScript aprobados, una compilación de dominio personalizado aprobada y 93 rutas estáticas generadas. Los registros de 141 y 148 pruebas no forman una única suite.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.":
      "Estas comprobaciones establecen disponibilidad de interfaz y ciertos resultados de compilación, pruebas, lectura de red o bytecode. No prueban independientemente la firma con billetera, transacciones que cambian estado, persistencia real en base de datos, verificación RLS completa, fiabilidad del backend, emisión de certificados ni preparación para mainnet.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Se informó HTTP 503 en Backend/API el 19 de diciembre por un rateLimitStore no disponible. Este informe no afirma que el problema permanezca sin resolver ni que fue corregido el 28 de diciembre sin evidencia actual del servicio o del repositorio.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "La auditoría del 20 de diciembre registró 60 cursos, 12 categorías, 3.640 posiciones de lecciones por idioma y 18.200 entradas idioma-posición en cinco idiomas. Son posiciones de cursos y lecciones, no 18.200 lecciones completadas, revisadas o publicadas.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "La auditoría encontró 0 de 60 cursos que aprobaran la auditoría completa de publicación, 0 cursos que declararan traducción profesional completa, 0 cursos que declararan revisión profesional y 0 páginas de lecciones aprobadas académicamente y publicadas. Había contenido generado o alternativo.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "El desarrollo técnico y la preparación académica o editorial son dimensiones separadas. Las posiciones de lecciones borrador o generadas no deben comercializarse como contenido académico terminado. No se afirma la emisión de certificados ni un sistema operativo de certificados.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Los registros técnicos muestran 148 pruebas automatizadas aprobadas y 93 rutas estáticas generadas el 20 de diciembre. Esto es independiente del registro de verificación de la dApp del 19 de diciembre.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "El año reforzó la necesidad de distinguir el acompañamiento comunitario informal de las operaciones financieras o infraestructura formales, y de evitar considerar las verificaciones de interfaz del testnet o las pruebas automatizadas como prueba de persistencia en base de datos, firma, transacciones o preparación para mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT presenta por separado las actividades completadas, las infraestructuras existentes, la participación comunitaria, las pruebas técnicas, el desarrollo en curso y los objetivos futuros. Las afirmaciones públicas indican la evidencia y el estado.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "El marco de gobernanza publicado distingue propuesta, revisión pública, decisión colectiva, resultado documentado e implementación. Johnny Dubic es reconocido permanentemente como Fundador, no como CEO. Ese reconocimiento no crea propiedad, derechos de voto, un puesto en el Consejo de Gobernanza, poder de veto ni autoridad unilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Este informe no presume que el Consejo de Gobernanza esté formalmente constituido. Cualquier consejo o autoridad debe derivar del proceso colectivo publicado.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "CeloHT planea continuar desarrollando la Red de agentes, apoyar el piloto de reforestación de Léogâne, mejorar el riego y el acceso al agua, buscar alianzas institucionales y financieras, y fortalecer la transparencia y la medición del impacto.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Estas prioridades son actividades previstas, no logros completados de 2026.",
    "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.":
      "FreClean — Colaboración estratégica con el ecosistema: FreClean es un negocio haitiano independiente de servicios de limpieza y productos para el cuidado del hogar, fundado en Léogâne el 16 de abril de 2025. Sus actividades incluyen limpieza profesional, artículos esenciales de limpieza, fragancias ambientales, productos de cuidado del hogar y oportunidades locales de emprendimiento.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.":
      "La relación entre CeloHT y FreClean representa una oportunidad para conectar infraestructura digital de código abierto con actividad comercial práctica, incluido el acceso a pagos digitales, la integración tecnológica y el emprendimiento. FreClean mantiene su propia identidad, operaciones y hoja de ruta. No es una filial, departamento ni entidad de gobernanza de CeloHT.",
    "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.":
      "La clasificación formal de CeloHT sigue siendo Colaborador estratégico (prospectivo), sujeta a la aprobación interna y al Registro público de alianzas. El sitio de FreClean puede describir a CeloHT como socio de servicios de pago; esta descripción se reconoce como una relación práctica, no como evidencia de una mejora de clasificación formal.",
    "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.":
      "Danmante es una plataforma independiente de salud digital de código abierto que conecta pacientes con enfermeros licenciados y farmacias certificadas, con servicios adaptados a cada jurisdicción. Su sitio oficial es https://danmmante.com/ y su organización GitHub es https://github.com/Danmante. No es un departamento ni una filial de CeloHT, y este informe no afirma que todos los servicios estén plenamente operativos.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "No se infiere ninguna alianza ni financiación a partir de una oportunidad. Toda colaboración existente o futura se identifica únicamente cuando cuenta con aprobación documentada y evidencia del registro público.",
    "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.":
      "El trabajo de CeloHT en 2026 estableció bases en educación, apoyo comunitario, infraestructura ambiental y desarrollo en testnet. El proyecto entra en 2027 con trabajo importante por completar y responsabilidades claras sobre evidencia, fiabilidad y transparencia.",
    "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.":
      "El objetivo de 2027 no es sugerir escala inmediata ni madurez operativa, sino mejorar la calidad y verificabilidad del trabajo mientras se fortalecen la confianza local y las relaciones institucionales.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Este registro identifica la evidencia pública o del repositorio disponible para el informe al 28 de diciembre de 2026. “Evidencia pública verificada” significa que una fuente pública puede respaldar la afirmación; “evidencia verificada del repositorio” significa que está respaldada por este repositorio o por su fuente citada; “informe propio / registro interno” significa que se basa en una declaración o registro no publicado independientemente mediante una fuente pública de auditoría.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "La ausencia de este registro no demuestra que una actividad o capacidad no exista. Significa que el informe no la presenta como verificada independientemente.",
  },
  pt: {
    "2026 Report": "Relatório 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Relatório de fim de ano 2026 da CeloHT: construindo acesso digital, educação e resiliência ambiental a partir do Haiti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Um relato datado das atividades comunitárias documentadas, testes técnicos, desenvolvimento da Academy e trabalho restante.",
    "Report contents": "Sumário do relatório",
    Contents: "Sumário",
    Section: "Seção",
    Date: "Data",
    "Evidence status": "Status da evidência",
    "Continue with the 2027 roadmap": "Continuar com o roteiro de 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Veja o trabalho concluído, o desenvolvimento em curso, os objetivos e os planos condicionais.",
    "View roadmap": "Ver roteiro",
    "Review transparency": "Revisar transparência",
    "View source": "Ver fonte",
    "Verified public evidence": "Evidência pública verificada",
    "Verified repository evidence": "Evidência verificada do repositório",
    "Self-reported / internal record": "Relato próprio / registro interno",
    "1. Official organizational documentation":
      "1. Documentação organizacional oficial",
    "2. GitHub repositories and source-code records":
      "2. Repositórios GitHub e registros do código-fonte",
    "3. Technical test and build results":
      "3. Resultados de testes técnicos e compilação",
    "4. dApp and blockchain verification":
      "4. Verificação da dApp e da blockchain",
    "5. Community engagement documentation":
      "5. Documentação de engajamento comunitário",
    "6. Agent Network records": "6. Registros da Rede de Agentes",
    "7. Reforestation documentation": "7. Documentação de reflorestamento",
    "8. Academy content and academic-review status":
      "8. Conteúdo da Academia e status da revisão acadêmica",
    "9. Partnership documentation": "9. Documentação de parcerias",
    "10. Planned activities and future milestones":
      "10. Atividades planejadas e marcos futuros",
    "Executive Summary": "Resumo executivo",
    "About CeloHT": "Sobre a CeloHT",
    "Mission and Strategic Priorities": "Missão e prioridades estratégicas",
    Education: "Educação",
    "Agent Network": "Rede de Agentes",
    Reforestation: "Reflorestamento",
    "Community Engagement and Digital Financial Access":
      "Engajamento comunitário e acesso financeiro digital",
    "dApp Development and Technical Progress":
      "Desenvolvimento da dApp e progresso técnico",
    "CeloHT Academy": "Academia CeloHT",
    "Challenges and Lessons Learned": "Desafios e lições aprendidas",
    "Transparency and Accountability": "Transparência e prestação de contas",
    "2027 Strategic Priorities": "Prioridades estratégicas de 2027",
    "Partnerships and Opportunities": "Parcerias e oportunidades",
    Conclusion: "Conclusão",
    "Evidence and Verification Register":
      "Registro de evidências e verificações",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Data de corte do relatório: 28 de dezembro de 2026. Este relatório separa atividades concluídas e documentadas do desenvolvimento em andamento, testes técnicos, propostas e planos futuros.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "A CeloHT documentou orientação comunitária e participação na Rede de Agentes, manteve sua base de reflorestamento em Léogâne, desenvolveu a Academia CeloHT e avançou os trabalhos da dApp em direção à Celo Sepolia Testnet. Essas atividades não estabelecem operações plenamente consolidadas, um produto na mainnet nem impacto medido independentemente.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Os pilares Educação, Rede de Agentes e Reflorestamento continuam orientando o trabalho. Afirmações quantitativas ficam limitadas a números com fonte documentada ou registro interno identificado.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi é o nome oficial da organização e CeloHT é o nome do projeto. A CeloHT é uma iniciativa de código aberto com raízes no Haiti, integrada ao ecossistema Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Seu foco inclui educação sobre blockchain e alfabetização digital, inclusão financeira e acesso a pagamentos digitais, desenvolvimento comunitário e da Rede de Agentes, empreendedorismo e adoção prática de tecnologia, além de sustentabilidade ambiental e reflorestamento.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "A CeloHT não é uma plataforma de investimento, projeto de token nem produto financeiro especulativo. Ela segue a Política Oficial de Não Tokens.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Links oficiais: Site https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contato hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "A CeloHT prioriza o acesso prático e comunitário ao conhecimento financeiro e às ferramentas digitais, mantendo limites claros entre educação, participação, testes e impacto verificado.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "As prioridades estratégicas incluem educação comunitária responsável, apoio à alfabetização digital, desenvolvimento de uma rede comunitária voluntária, um piloto confiável de reflorestamento em Léogâne, testes técnicos transparentes e relatórios baseados em evidências.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "A educação continuou sendo o ponto de entrada do trabalho comunitário da CeloHT. A orientação abordou literacia financeira, compreensão de carteiras digitais, segurança, transferências entre pares, práticas de remessas familiares e uso responsável de ferramentas de pagamento digitais.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "O programa educacional é voltado à comunidade e distinto de acreditação acadêmica. Estruturas de cursos e materiais podem continuar evoluindo por meio de revisão linguística profissional e acadêmica.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "A primeira turma da Rede de Agentes contou com 38 participantes: 23 no Haiti e 15 na diáspora. O acompanhamento interno de fim de ano identificou 9 colaboradores ativos: 1 no Haiti, 1 no Brasil, 3 no Chile e 4 nos Estados Unidos.",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "A participação inicial e a contribuição ativa no fim do ano são medidas distintas. A participação foi voluntária e não remunerada. Insegurança, violência, deslocamento e condições operacionais difíceis no Haiti afetaram a participação.",
    "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.":
      "Esse engajamento comunitário não deve ser descrito como uma Rede de Agentes plenamente operacional ou comercialmente madura. O desenvolvimento e a expansão responsável continuam.",
    "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.":
      "O pilar de reflorestamento da CeloHT está ativo, com um piloto voltado a Léogâne. Uma publicação pública da CeloHT no Facebook, datada de 11 de junho de 2026, documentou um viveiro existente. Fotografias mostravam mudas e áreas de plantio preparadas.",
    "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "O viveiro é uma base e um recurso existentes para o piloto, não apenas um plano futuro. O relatório não estima árvores plantadas, mudas, espécies, hectares restaurados, taxas de sobrevivência ou impacto ambiental porque esses registros não foram fornecidos.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "Irrigação e acesso à água continuam sendo limitações práticas. Uma atividade de plantio está prevista para 12 de abril de 2027; é uma atividade planejada para o futuro e não foi concluída em 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Aproximadamente 472 pessoas receberam orientação ou assistência relacionadas a Valora e MiniPay, carteiras digitais, transferências entre pares, remessas familiares, acesso a pagamentos digitais e práticas informais locais de recebimento em dinheiro.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Essa estimativa representa apoio educacional e orientação prática. Não representa usuários da dApp da CeloHT, titulares verificados de carteiras, clientes ou transações blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "O recebimento informal de dinheiro foi um acordo envolvendo participantes da comunidade e condições locais. Não foi um serviço oficial de saque operado pela CeloHT, Valora ou MiniPay. Não deve ser descrito como garantido, operacionalizado por instituições ou verificado independentemente.",
    "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.":
      "A fase Demo anterior terminou definitivamente. A dApp está passando diretamente para o ambiente Celo Sepolia Testnet, sem manter um modo Demo paralelo.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "A dApp oficial é https://app.celoht.com/. A rede-alvo é Celo Sepolia Testnet, Chain ID 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "A Academia CeloHT oferece cinco opções de idioma: crioulo haitiano, inglês, espanhol, francês e português brasileiro. A disponibilidade de um seletor de idioma não comprova tradução profissional nem aprovação acadêmica.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Condições operacionais difíceis, insegurança e deslocamento afetaram a participação comunitária. A confiabilidade do backend e o rateLimitStore relatado como indisponível exigem acompanhamento baseado em evidências antes de ampliar os testes.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "O corpo do relatório está disponível em inglês, francês, crioulo haitiano, espanhol e português brasileiro. Termos técnicos e nomes oficiais são preservados de forma consistente em todos os idiomas compatíveis.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identidade canônica, missão, pilares, Política de Não Tokens, função do fundador, hierarquia de governança e distinção entre status planejado e operacional.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modelo de governança publicado: decisão coletiva, distinção entre proposta e decisão e status de Fundador sem autoridade unilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referências da organização oficial Celo-HaiTi, repositório principal, repositório do site, repositório da dApp e repositório de contratos inteligentes.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "O código do site demonstra exportação estática e documentação pública, enquanto o repositório externo da dApp é a fonte de evidências das funções da carteira.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Registro de 19 de dezembro: 141 testes automatizados e 14 testes E2E no navegador aprovados; lint e TypeScript aprovados; build de domínio personalizado aprovado.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Registro de progresso da Academia de 20 de dezembro: 148 testes automatizados aprovados; lint e TypeScript aprovados; build de domínio personalizado aprovado; 93 rotas estáticas geradas.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Endpoint público da interface da dApp e configuração da Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Verificações de leitura da rede e bytecode de contratos em 19 de dezembro. Elas não estabelecem assinatura por carteira nem transações que alteram estado.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "O número de 472 orientações ou acompanhamentos é uma estimativa comunitária. Exclui usuários da dApp, titulares verificados de carteiras, clientes e transações.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Turma inicial: 38 participantes (23 Haiti, 15 diáspora). Colaboradores ativos no fim do ano: 9 (1 Haiti, 1 Brasil, 3 Chile, 4 Estados Unidos). A participação foi voluntária e não remunerada.",
    "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.":
      "Publicação pública da CeloHT no Facebook documentando um viveiro existente com mudas e áreas de plantio preparadas.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "A atividade de plantio de 12 de abril de 2027 é um marco futuro planejado, não uma atividade concluída em 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Auditoria de 20 de dezembro: 60 cursos, 12 categorias, 3.640 posições de aula por idioma e 18.200 entradas idioma-posição. Nenhum dos 60 cursos passou pela auditoria completa de publicação.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Cinco opções de idioma são registradas como suportadas, mas a auditoria não registra nenhum curso declarando tradução profissional completa ou revisão profissional, nem páginas de aula aprovadas academicamente e publicadas.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.":
      "A FreClean está identificada como Colaboradora Estratégica (Prospectiva) na classificação aplicável. Nenhuma alteração pública no Registro de Parcerias constitui evidência de uma atualização.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "A FreClean é uma empresa haitiana independente de serviços de limpeza e produtos para cuidados domésticos, fundada em Léogâne em 16 de abril de 2025.",
    "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.":
      "A Danmante é uma plataforma independente de saúde digital de código aberto que conecta pacientes a enfermeiros licenciados e farmácias certificadas. Seu status operacional adaptado à jurisdição não é apresentado como plenamente operacional sem evidências.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "O roteiro de 2027 continua condicionado a: confiabilidade da dApp, acompanhamento do backend, verificação na Sepolia, revisão da Academia, desenvolvimento responsável da Rede de Agentes e trabalho de reflorestamento em Léogâne.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "A auditoria técnica de 19 de dezembro de 2026 registrou separadamente 141 testes automatizados aprovados, 14 testes E2E no navegador aprovados, verificações lint e TypeScript aprovadas, build de domínio personalizado aprovado, endpoint da dApp respondendo HTTP 200, verificação do Chain ID da Celo Sepolia e verificações de bytecode de contratos implantados.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "O registro de conclusão da Academia de 20 de dezembro de 2026 registrou separadamente 148 testes automatizados aprovados, verificações lint e TypeScript aprovadas, build de domínio personalizado aprovado e 93 rotas estáticas geradas. Os registros de 141 e 148 testes não formam uma única suíte.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.":
      "Essas verificações estabelecem apenas disponibilidade da interface e resultados selecionados de build, testes, leitura da rede ou bytecode. Não provam independentemente assinatura por carteira, transações que alteram estado, persistência em banco vivo, verificação RLS completa, confiabilidade do backend, emissão de certificados ou prontidão para mainnet.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "HTTP 503 no Backend/API foi relatado em 19 de dezembro devido a um rateLimitStore indisponível. Este relatório não afirma que o problema permaneça sem solução nem que foi corrigido em 28 de dezembro sem evidência atual do serviço ou do repositório.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "A auditoria de 20 de dezembro registrou 60 cursos, 12 categorias, 3.640 posições de aula por idioma e 18.200 entradas idioma-posição em cinco idiomas. São posições de cursos e aulas, não 18.200 aulas concluídas, revisadas ou publicadas.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "A auditoria encontrou 0 de 60 cursos aprovados na auditoria completa de publicação, 0 cursos declarando tradução profissional completa, 0 cursos declarando revisão profissional e 0 páginas de aula aprovadas academicamente e publicadas. Havia conteúdo gerado ou alternativo.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "Desenvolvimento técnico e preparação acadêmica ou editorial são dimensões separadas. Posições de aula em rascunho ou geradas não devem ser comercializadas como conteúdo acadêmico concluído. Não se afirma emissão de certificados nem um sistema operacional de certificados.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Os registros técnicos mostram 148 testes automatizados aprovados e 93 rotas estáticas geradas em 20 de dezembro. Isso é separado do registro de verificação da dApp de 19 de dezembro.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "O ano reforçou a necessidade de distinguir acompanhamento comunitário informal de operações financeiras ou de infraestrutura formais e de evitar tratar verificações de interface da testnet ou testes automatizados como prova de persistência em banco de dados, assinatura, transações ou prontidão para mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "A CeloHT apresenta separadamente atividades concluídas, infraestruturas existentes, engajamento comunitário, testes técnicos, desenvolvimento em andamento e objetivos futuros. Afirmações públicas indicam evidências e status.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "A estrutura de governança publicada distingue proposta, revisão pública, decisão coletiva, resultado documentado e implementação. Johnny Dubic é reconhecido permanentemente como Fundador, não como CEO. O reconhecimento não cria propriedade, direito de voto, assento no Conselho de Governança, poder de veto ou autoridade unilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Este relatório não presume que o Conselho de Governança esteja formalmente constituído. Qualquer conselho ou autoridade deve derivar do processo coletivo publicado.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "A CeloHT planeja continuar desenvolvendo a Rede de Agentes, apoiar o piloto de reflorestamento de Léogâne, melhorar irrigação e acesso à água, buscar parcerias institucionais e financeiras e ampliar transparência e medição de impacto.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Essas prioridades são atividades planejadas, não conquistas concluídas de 2026.",
    "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.":
      "FreClean — Colaboração estratégica com o ecossistema: a FreClean é uma empresa haitiana independente de serviços de limpeza e produtos para cuidados domésticos, fundada em Léogâne em 16 de abril de 2025. Suas atividades incluem limpeza profissional, itens essenciais de limpeza, fragrâncias ambientes, produtos de cuidado doméstico e oportunidades locais de empreendedorismo.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.":
      "A relação entre CeloHT e FreClean representa uma oportunidade de conectar infraestrutura digital de código aberto à atividade comercial prática, incluindo acesso a pagamentos digitais, integração tecnológica e empreendedorismo. A FreClean mantém sua própria identidade, operações e roteiro de desenvolvimento. Não é subsidiária, departamento ou entidade de governança da CeloHT.",
    "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.":
      "A classificação formal da CeloHT continua sendo Colaborador Estratégico (Prospectivo), sujeita à aprovação interna e aos requisitos do Registro Público de Parcerias. O site da FreClean pode apresentar a CeloHT como parceira de serviços de pagamento; essa descrição é reconhecida como relação prática, não como evidência de alteração da classificação formal.",
    "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.":
      "A Danmante é uma plataforma independente de saúde digital de código aberto que conecta pacientes a enfermeiros licenciados e farmácias certificadas, com serviços adaptados à jurisdição. Seu site oficial é https://danmmante.com/ e sua organização no GitHub é https://github.com/Danmante. Não é departamento ou subsidiária da CeloHT, e este relatório não afirma que todos os serviços estejam plenamente operacionais.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Nenhuma parceria ou financiamento é inferido de uma oportunidade. Colaborações existentes ou futuras são identificadas somente quando sustentadas por aprovação documentada e evidências do registro público.",
    "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.":
      "O trabalho da CeloHT em 2026 estabeleceu bases em educação, apoio comunitário, infraestrutura ambiental e desenvolvimento em testnet. O projeto entra em 2027 com trabalho importante a concluir e responsabilidades claras sobre evidências, confiabilidade e transparência.",
    "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.":
      "O objetivo de 2027 não é indicar escala imediata ou maturidade operacional, mas melhorar a qualidade e verificabilidade do trabalho enquanto fortalece a confiança local e as relações institucionais.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Este registro identifica as evidências públicas ou do repositório disponíveis para o relatório em 28 de dezembro de 2026. “Evidência pública verificada” significa que uma fonte pública sustenta a afirmação; “evidência verificada do repositório” significa que é sustentada por este repositório ou pela fonte citada; “relato próprio / registro interno” significa que o relatório se baseia em uma declaração ou registro não publicado independentemente por uma fonte pública de auditoria.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "A ausência deste registro não prova que uma atividade ou capacidade não exista. Significa que o relatório não a apresenta como verificada independentemente.",
  },
};

function text(key: string, locale: Locale) {
  return translations[locale]?.[key] ?? key;
}

export function Report2026() {
  const locale = getLocaleFromPathname(usePathname());
  const title =
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti";

  const sections: Array<{
    eyebrow: string;
    title: string;
    paragraphs: string[];
    evidenceItems?: Array<{
      category: string;
      description: string;
      date?: string;
      evidenceStatus:
        | "Verified public evidence"
        | "Verified repository evidence"
        | "Self-reported / internal record";
      href?: string;
      linkLabel?: string;
    }>;
  }> = [
    {
      eyebrow: "1",
      title: "Executive Summary",
      paragraphs: [
        "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.",
        "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.",
        "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.",
      ],
    },
    {
      eyebrow: "2",
      title: "About CeloHT",
      paragraphs: [
        "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.",
        "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.",
        "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.",
        "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.",
      ],
    },
    {
      eyebrow: "3",
      title: "Mission and Strategic Priorities",
      paragraphs: [
        "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.",
        "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.",
      ],
    },
    {
      eyebrow: "4",
      title: "Education",
      paragraphs: [
        "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.",
        "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.",
      ],
    },
    {
      eyebrow: "5",
      title: "Agent Network",
      paragraphs: [
        "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.",
        "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.",
        "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.",
      ],
    },
    {
      eyebrow: "6",
      title: "Reforestation",
      paragraphs: [
        "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.",
        "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.",
        "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.",
      ],
    },
    {
      eyebrow: "7",
      title: "Community Engagement and Digital Financial Access",
      paragraphs: [
        "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.",
        "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.",
        "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.",
      ],
    },
    {
      eyebrow: "8",
      title: "dApp Development and Technical Progress",
      paragraphs: [
        "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.",
        "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.",
        "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.",
        "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.",
        "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.",
        "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.",
      ],
    },
    {
      eyebrow: "9",
      title: "CeloHT Academy",
      paragraphs: [
        "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.",
        "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.",
        "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.",
        "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.",
        "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.",
      ],
    },
    {
      eyebrow: "10",
      title: "Challenges and Lessons Learned",
      paragraphs: [
        "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.",
        "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.",
      ],
    },
    {
      eyebrow: "11",
      title: "Transparency and Accountability",
      paragraphs: [
        "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.",
        "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.",
        "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.",
        "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.",
      ],
    },
    {
      eyebrow: "12",
      title: "2027 Strategic Priorities",
      paragraphs: [
        "Planned priorities include improving dApp reliability, determining the current backend infrastructure status, advancing Sepolia verification, improving CeloHT Academy content quality, completing professional linguistic review and academic review, and expanding responsible community testing.",
        "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.",
        "These priorities are planned activities, not completed 2026 achievements.",
      ],
    },
    {
      eyebrow: "13",
      title: "Partnerships and Opportunities",
      paragraphs: [
        "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.",
        "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.",
        "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.",
        "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.",
        "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.",
      ],
    },
    {
      eyebrow: "14",
      title: "Conclusion",
      paragraphs: [
        "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.",
        "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.",
      ],
    },
    {
      eyebrow: "15",
      title: "Evidence and Verification Register",
      paragraphs: [
        "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.",
        "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.",
      ],
      evidenceItems: [
        {
          category: "1. Official organizational documentation",
          description:
            "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/CANONICAL_TRUTH.md",
          linkLabel: "CANONICAL_TRUTH.md",
        },
        {
          category: "1. Official organizational documentation",
          description:
            "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/GOVERNANCE.md",
          linkLabel: "GOVERNANCE.md",
        },
        {
          category: "2. GitHub repositories and source-code records",
          description:
            "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi",
          linkLabel: "Celo-HaiTi GitHub organization",
        },
        {
          category: "2. GitHub repositories and source-code records",
          description:
            "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.",
          date: "Repository available as of December 28, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp",
          linkLabel: "celoht-dapp",
        },
        {
          category: "3. Technical test and build results",
          description:
            "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.",
          date: "December 19, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "3. Technical test and build results",
          description:
            "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.",
          date: "December 20, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "4. dApp and blockchain verification",
          description:
            "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.",
          evidenceStatus: "Verified public evidence",
          href: "https://app.celoht.com/",
          linkLabel: "Official dApp",
        },
        {
          category: "4. dApp and blockchain verification",
          description:
            "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.",
          date: "December 19, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "5. Community engagement documentation",
          description:
            "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "6. Agent Network records",
          description:
            "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "7. Reforestation documentation",
          description:
            "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.",
          date: "June 11, 2026",
          evidenceStatus: "Verified public evidence",
        },
        {
          category: "7. Reforestation documentation",
          description:
            "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.",
          date: "Planned for April 12, 2027",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "8. Academy content and academic-review status",
          description:
            "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.",
          date: "December 20, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "8. Academy content and academic-review status",
          description:
            "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "9. Partnership documentation",
          description:
            "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.",
          evidenceStatus: "Self-reported / internal record",
          href: "https://freclean.com/",
          linkLabel: "FreClean official website",
        },
        {
          category: "9. Partnership documentation",
          description:
            "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.",
          date: "Founded April 16, 2025",
          evidenceStatus: "Verified public evidence",
          href: "https://freclean.com/",
          linkLabel: "FreClean official website",
        },
        {
          category: "9. Partnership documentation",
          description:
            "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.",
          evidenceStatus: "Verified public evidence",
          href: "https://danmmante.com/",
          linkLabel: "Danmante official website",
        },
        {
          category: "10. Planned activities and future milestones",
          description:
            "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.",
          evidenceStatus: "Verified repository evidence",
          href: "https://celoht.com/roadmap",
          linkLabel: "CeloHT roadmap",
        },
      ],
    },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: text("2026 Report", locale) }]} />
      <PageHero
        eyebrow={text("2026 Report", locale)}
        title={text(title, locale)}
        lead={text(
          "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.",
          locale,
        )}
        tone="gold"
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label={text("Report contents", locale)}
              className="rounded-2xl border border-navy-700/15 p-4"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-800">
                {text("Contents", locale)}
              </p>
              <ol className="mt-3 space-y-2 text-sm">
                {sections.map((section) => (
                  <li key={section.title}>
                    <a
                      className="block text-ink-soft hover:text-gold-800"
                      href={`#section-${section.eyebrow}`}
                    >
                      {section.eyebrow}. {text(section.title, locale)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="space-y-6">
            {sections.map((section) => (
              <article
                id={`section-${section.eyebrow}`}
                key={section.title}
                className="scroll-mt-28 rounded-2xl border border-navy-700/12 bg-white p-6 sm:p-8"
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold-800">
                  {text("Section", locale)} {section.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                  {text(section.title, locale)}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-7 text-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{text(paragraph, locale)}</p>
                  ))}
                  {section.evidenceItems && (
                    <div className="mt-6 space-y-3">
                      {section.evidenceItems.map((item, index) => (
                        <article
                          key={`${item.category}-${item.description}-${index}`}
                          className="rounded-xl border border-navy-700/10 bg-navy-950/[0.018] p-4"
                        >
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold-800">
                            {text(item.category, locale)}
                          </p>
                          <p className="mt-2 text-sm leading-6">
                            {text(item.description, locale)}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                            {item.date && (
                              <span>
                                <strong>{text("Date", locale)}:</strong>{" "}
                                {text(item.date, locale)}
                              </span>
                            )}
                            <span>
                              <strong>
                                {text("Evidence status", locale)}:
                              </strong>{" "}
                              {text(item.evidenceStatus, locale)}
                            </span>
                            {item.href && (
                              <a
                                className="font-semibold text-gold-800 underline decoration-gold-800/30 underline-offset-4 hover:text-gold-600"
                                href={item.href}
                                target={
                                  item.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  item.href.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                              >
                                {text(item.linkLabel ?? "View source", locale)}
                              </a>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <CTASection
        title={text("Continue with the 2027 roadmap", locale)}
        description={text(
          "See completed work, ongoing development, objectives, and conditional plans.",
          locale,
        )}
        primary={{ label: text("View roadmap", locale), href: "/roadmap" }}
        secondary={{
          label: text("Review transparency", locale),
          href: "/transparency",
        }}
      />
    </>
  );
}
