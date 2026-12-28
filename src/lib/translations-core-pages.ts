"use client";

import {
  cloneElement,
  createElement,
  Fragment,
  isValidElement,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { LocalizedText } from "@/components/LocalizedText";
import { getLocaleFromPathname, translateText, type Locale } from "@/lib/i18n";

type Dictionary = Record<string, string>;

export const corePageTranslations: Record<Locale, Dictionary> = {
  en: {},
  pt: {},
  fr: {
    "About CeloHT": "À propos de CeloHT",
    "Built from within the community it serves":
      "Bâti au sein de la communauté qu’il sert",
    "CeloHT started in Léogâne, Haiti, out of a simple observation: a lot of people in rural and semi-rural communities don't have easy access to a traditional bank, but more and more of them carry a smartphone. That gap is where CeloHT lives.":
      "CeloHT est né à Léogâne, en Haïti, d’un simple constat : de nombreuses personnes vivant dans des communautés rurales et semi-rurales n’ont pas facilement accès à une banque traditionnelle, mais sont de plus en plus nombreuses à posséder un smartphone. C’est dans cet écart que CeloHT intervient.",
    "We’re explicit about what CeloHT is not, because the distinction matters - both legally and to the communities we serve, many of whom have seen fintech and crypto projects overpromise before.":
      "Nous précisons clairement ce que CeloHT n’est pas, car cette distinction compte, tant sur le plan juridique que pour les communautés que nous servons, dont beaucoup ont déjà vu des projets fintech et crypto faire des promesses excessives.",
    "A blockchain or a Layer 1 network":
      "Une blockchain ou un réseau de couche 1",
    "A native project token or memecoin":
      "Un jeton natif du projet ou un memecoin",
    "An ICO or token sale": "Une ICO ou une vente de jetons",
    "An NFT project": "Un projet NFT",
    "A staking platform": "Une plateforme de staking",
    "An investment or trading platform":
      "Une plateforme d’investissement ou de trading",
    "A DeFi protocol": "Un protocole DeFi",
    "The owner or operator of Valora":
      "Le propriétaire ou l’exploitant de Valora",
    "Johnny Dubic — Founder — identified Celo as a suitable technical environment because of its mobile-first design, public wallet access, and ecosystem compatibility. CeloHT builds on that foundation through education, agent support, and reforestation work while keeping governance, treasury authority, and operational decisions within the project's documented collective process.":
      "Johnny Dubic — fondateur — a identifié Celo comme un environnement technique adapté grâce à sa conception axée sur le mobile, à l’accès public aux portefeuilles et à sa compatibilité avec l’écosystème. CeloHT s’appuie sur ces fondations par l’éducation, le soutien des agents et le reboisement, tout en maintenant la gouvernance, l’autorité sur la trésorerie et les décisions opérationnelles dans le cadre du processus collectif documenté du projet.",
    "CeloHT was featured in a Celo Forum “Founders” post in March 2026 - a small but real marker of recognition within the broader Celo ecosystem.":
      "CeloHT a été présenté dans une publication « Founders » du Celo Forum en mars 2026 — un signe modeste mais réel de reconnaissance au sein de l’écosystème Celo.",
    "Want the full picture?": "Vous voulez avoir une vue d’ensemble ?",
    "Read our mission, our vision for 2030, and the values that shape every program we build.":
      "Découvrez notre mission, notre vision pour 2030 et les valeurs qui façonnent chacun de nos programmes.",
    "Read our mission": "Lire notre mission",
    "Read our vision": "Lire notre vision",
    "Keep reading": "Continuer la lecture",
    "For the legal detail behind these claims, see":
      "Pour connaître les détails juridiques qui sous-tendent ces affirmations, consultez",
    "and our": "ainsi que nos",
    "transparency pages": "pages sur la transparence",
    "CeloHT community": "Communauté CeloHT",
    "Build with us": "Construisez avec nous",
    "CeloHT evolves with the people who learn, use, and participate in the ecosystem.":
      "CeloHT évolue avec les personnes qui apprennent, utilisent et font vivre l’écosystème.",
    Learn: "Apprendre",
    "Discover Web3, digital payments, blockchain, and the CeloHT ecosystem.":
      "Découvrez Web3, les paiements numériques, la blockchain et l’écosystème CeloHT.",
    Participate: "Participer",
    "Take part in community, education, environmental, and entrepreneurship initiatives.":
      "Participez à des initiatives communautaires, éducatives, environnementales et entrepreneuriales.",
    "Become an agent": "Devenir agent",
    "Discover how to bring digital and financial services closer to local communities.":
      "Découvrez comment rapprocher les services numériques et financiers des communautés locales.",
    "Share an initiative": "Proposer une initiative",
    "Propose an idea, initiative, or collaboration that could advance CeloHT's mission.":
      "Proposez une idée, une initiative ou une collaboration susceptible de faire avancer la mission de CeloHT.",
    "Join CeloHT": "Rejoindre CeloHT",
    "Tell us about your interest, initiative, or how you would like to take part in the ecosystem.":
      "Parlez-nous de vos intérêts, de votre initiative ou de la manière dont vous souhaitez participer à l’écosystème.",
    "Join CeloHT →": "Rejoindre CeloHT →",
    "Stay connected": "Restez en contact",
    Channels: "Canaux",
    "Join CeloHT on Discord": "Rejoindre CeloHT sur Discord",
    Contact: "Contact",
    "Real channels, clearly labeled":
      "Des canaux officiels clairement indiqués",
    "CeloHT will never ask for your seed phrase, private key, or Valora password, under any circumstance. If someone contacts you claiming to represent CeloHT and asks for that information, it's a phishing attempt.":
      "CeloHT ne vous demandera jamais votre phrase de récupération, votre clé privée ni votre mot de passe Valora. Si quelqu’un prétendant représenter CeloHT vous demande ces informations, il s’agit d’une tentative d’hameçonnage.",
    "Official channels": "Canaux officiels",
    "Reach the right team": "Contacter la bonne équipe",
    Purpose: "Objet",
    "General questions": "Questions générales",
    "Partnerships and investors": "Partenariats et investisseurs",
    "Media and press": "Médias et presse",
    "Security reports (private)": "Signalements de sécurité (privés)",
    "Community conduct": "Conduite au sein de la communauté",
    Connect: "Nous contacter",
    "Connect With CeloHT": "Suivre CeloHT",
    "Visit CeloHT on": "Visiter CeloHT sur",
    "Need more information?": "Besoin de plus d’informations ?",
    FAQ: "FAQ",
    Support: "Assistance",
    "before writing to us. These pages collect the available answers and paths.":
      "avant de nous écrire. Ces pages regroupent les réponses disponibles et les démarches à suivre.",
    "Questions we hear often": "Les questions qui nous sont souvent posées",
    "Did not find your answer? Visit the Support page or contact the CeloHT team directly.":
      "Vous n’avez pas trouvé votre réponse ? Consultez la page Assistance ou contactez directement l’équipe CeloHT.",
    "Is CeloHT a cryptocurrency or a token?":
      "CeloHT est-il une cryptomonnaie ou un jeton ?",
    "No. CeloHT uses Celo ecosystem infrastructure (CELO, USDm) but is not itself a token or blockchain, and has never created a token.":
      "Non. CeloHT utilise l’infrastructure de l’écosystème Celo (CELO, USDm), mais n’est ni un jeton ni une blockchain et n’a jamais créé de jeton.",
    "Can I invest in CeloHT?": "Puis-je investir dans CeloHT ?",
    "No. CeloHT offers no investment product of any kind.":
      "Non. CeloHT ne propose aucun produit d’investissement.",
    "Does CeloHT own or operate Valora?":
      "CeloHT possède-t-il ou exploite-t-il Valora ?",
    "No. CeloHT builds compatible educational content and application features; Valora is developed and operated independently.":
      "Non. CeloHT crée du contenu éducatif et des fonctionnalités compatibles avec l’application ; Valora est développé et exploité indépendamment.",
    "Why does CeloHT use Celo specifically?":
      "Pourquoi CeloHT utilise-t-il précisément Celo ?",
    "Its mobile-first design and low transaction fees match the realities of the communities we serve  -  see our Technology page for detail.":
      "Sa conception axée sur le mobile et ses faibles frais de transaction correspondent aux réalités des communautés que nous servons. Consultez notre page Technologie pour en savoir plus.",
    "How is CeloHT funded?": "Comment CeloHT est-il financé ?",
    "Primarily through Celo ecosystem grants and strategic partnerships today, with a planned transition toward partial self-sustainability through agent-network fees.":
      "Aujourd’hui, principalement grâce aux subventions de l’écosystème Celo et à des partenariats stratégiques, avec une transition prévue vers une autonomie partielle grâce aux frais du réseau d’agents.",
    "How can I get involved?": "Comment puis-je participer ?",
    "Take a course, become a community agent, or contribute to the repository  -  see our Community page for each path.":
      "Suivez une formation, devenez agent communautaire ou contribuez au dépôt. Consultez notre page Communauté pour découvrir chaque possibilité.",
    "Where do I launch the dApp?": "Où puis-je lancer la dApp ?",
    "Use the “Open CeloHT dApp” button in the site header.":
      "Utilisez le bouton « Ouvrir la dApp CeloHT » dans l’en-tête du site.",
    "How do I report a security issue?":
      "Comment signaler un problème de sécurité ?",
    "Write to security@celoht.com and never share sensitive details in a public channel.":
      "Écrivez à security@celoht.com et ne partagez jamais d’informations sensibles dans un canal public.",
    "Still have a question?": "Vous avez encore une question ?",
    "Our team and community are reachable through several official channels.":
      "Notre équipe et notre communauté sont joignables par plusieurs canaux officiels.",
    "Visit Support": "Consulter l’assistance",
    "Contact us": "Nous contacter",
    "Accessibility Statement": "Déclaration d’accessibilité",
    "Built to be usable by everyone":
      "Conçu pour être accessible à toutes et à tous",
    "This site targets WCAG 2.1 AA. Here's specifically what that means in this codebase.":
      "Ce site vise la conformité WCAG 2.1 AA. Voici précisément ce que cela signifie dans ce code.",
    "What we've implemented": "Ce que nous avons mis en place",
    "A skip-to-content link for keyboard and screen reader users":
      "Un lien d’accès direct au contenu pour les personnes utilisant un clavier ou un lecteur d’écran",
    "Semantic HTML - nav, main, section, and headings that increment logically":
      "Des éléments HTML sémantiques — nav, main, section — et des titres dont la hiérarchie est logique",
    "A visible focus outline on every interactive element, not just default browser styling":
      "Un contour de focus visible sur chaque élément interactif, au-delà du style par défaut du navigateur",
    "Full keyboard operability, including the search dialog and mobile menu":
      "Une utilisation complète au clavier, y compris la fenêtre de recherche et le menu mobile",
    "Color contrast checked against WCAG AA ratios for every text/background pairing in our palette":
      "Le contraste des couleurs est vérifié selon les ratios WCAG AA pour chaque combinaison texte/arrière-plan de notre palette",
    "prefers-reduced-motion": "prefers-reduced-motion",
    "respected globally, including in the animated hero section":
      "est respecté sur l’ensemble du site, y compris dans la section d’en-tête animée",
    "ARIA labels on icon-only buttons, including the mobile menu":
      "Des libellés ARIA sur les boutons à icône seule, y compris dans le menu mobile",
    "Known gaps": "Limites connues",
    "Automated accessibility auditing (e.g. axe-core in CI) is not yet wired into our pipeline. We track this point in the site's technical roadmap.":
      "Les audits automatisés d’accessibilité (par exemple axe-core dans l’intégration continue) ne sont pas encore intégrés à notre pipeline. Ce point figure dans la feuille de route technique du site.",
    "Reporting an issue": "Signaler un problème",
    "Have you encountered an accessibility barrier? Contact us through the":
      "Vous avez rencontré un obstacle à l’accessibilité ? Contactez-nous via la page",
    "Code of Conduct": "Code de conduite",
    "A harassment-free experience for everyone":
      "Une expérience sans harcèlement pour toutes et tous",
    "These rules apply to all CeloHT spaces, community sessions, and public discussions.":
      "Ces règles s’appliquent à tous les espaces CeloHT, aux rencontres communautaires et aux discussions publiques.",
    "The short version": "En bref",
    "Be respectful of differing opinions, viewpoints, and experiences":
      "Respecter les opinions, les points de vue et les expériences différents",
    "Give and gracefully accept constructive feedback":
      "Formuler des commentaires constructifs et les accueillir avec ouverture",
    "Focus on what’s best for the community as a whole":
      "Privilégier ce qui est bénéfique pour l’ensemble de la communauté",
    "No harassment, personal attacks, or sexualized language or imagery, in any CeloHT space":
      "Aucun harcèlement, attaque personnelle, langage ou image à caractère sexuel dans les espaces CeloHT",
    Enforcement: "Application des règles",
    "Reports go to": "Les signalements sont envoyés à",
    "and are reviewed promptly and fairly. The full policy, including our enforcement guideline, is summarized on this page so everyone can review it before de participer.":
      "et sont examinés rapidement et équitablement. La politique complète, y compris les directives d’application, est résumée sur cette page afin que chacun puisse la consulter avant de participer.",
    Cookies: "Témoins de connexion",
    "We don't use tracking cookies": "Nous n’utilisons pas de témoins de suivi",
    "This page exists to say plainly what we do and don't store in your browser.":
      "Cette page explique clairement ce que nous enregistrons ou non dans votre navigateur.",
    "What we store": "Ce que nous enregistrons",
    "Visual identity": "Identité visuelle",
    "CeloHT uses one permanent navy and gold visual system; no theme preference is stored between visits. Never transmitted to a server.":
      "CeloHT utilise en permanence une identité visuelle bleu marine et or ; aucune préférence de thème n’est enregistrée entre les visites. Ces données ne sont jamais transmises à un serveur.",
    "Service worker cache": "Cache du service worker",
    "a small set of static assets (logo, icons) cached locally for offline resilience, per our":
      "un petit ensemble de ressources statiques (logo, icônes) mis en cache localement pour permettre une utilisation hors ligne, conformément à notre",
    "Progressive Web App support":
      "prise en charge des applications Web progressives",
    "What we don't use": "Ce que nous n’utilisons pas",
    "No third-party analytics scripts": "Aucun script d’analyse tiers",
    "No advertising cookies or pixels":
      "Aucun témoin publicitaire ni pixel de suivi",
    "No cross-site tracking of any kind":
      "Aucun suivi intersite, quel qu’il soit",
    "Third parties": "Tiers",
    "Links to X, Medium, and the CeloHT DApp lead to sites with their own cookie practices, outside our control.":
      "Les liens vers X, Medium et la dApp CeloHT mènent à des sites ayant leurs propres pratiques en matière de témoins, qui échappent à notre contrôle.",
    "Privacy Policy": "Politique de confidentialité",
    Privacy: "Confidentialité",
    "Last reviewed alongside our documentation repository.":
      "Dernière révision effectuée en même temps que celle de notre dépôt de documentation.",
    "What this website collects": "Ce que ce site Web collecte",
    "This website does not use tracking cookies or third-party analytics -":
      "Ce site Web n’utilise ni témoins de suivi ni outils d’analyse tiers —",
    "Cookie Policy": "Politique relative aux témoins",
    "except for a local theme preference. Information shared with external services is subject to their own privacy policies.":
      "à l’exception d’une préférence de thème enregistrée localement. Les informations partagées avec des services externes sont soumises à leurs propres politiques de confidentialité.",
    "What the dApp collects": "Ce que la dApp collecte",
    "The CeloHT dApp interacts with public blockchain data by nature - any on-chain action (registering as an agent, donating, voting) is inherently public. See the dApp’s own Privacy Policy, linked from the dApp itself, for full detail.":
      "La dApp CeloHT interagit par nature avec des données publiques de la blockchain : toute action sur la chaîne (inscription comme agent, don, vote) est publique. Consultez la politique de confidentialité propre à la dApp, accessible depuis celle-ci, pour tous les détails.",
    "Principles we follow": "Nos principes",
    Minimization: "Minimisation",
    " - we only collect what’s genuinely necessary.":
      " — nous ne collectons que ce qui est réellement nécessaire.",
    Transparency: "Transparence",
    " - users are told what’s collected and why.":
      " — les utilisateurs sont informés de ce qui est collecté et pourquoi.",
    "No data sales": "Aucune vente de données",
    " - CeloHT does not sell personal information to third parties.":
      " — CeloHT ne vend pas de renseignements personnels à des tiers.",
    "Privacy questions:": "Questions sur la confidentialité :",
    Terms: "Conditions",
    "Terms of use": "Conditions d’utilisation",
    "These terms apply to this website and the documentation it links to.":
      "Ces conditions s’appliquent à ce site Web et à la documentation vers laquelle il renvoie.",
    "Acceptable use": "Utilisation autorisée",
    "Read, share, and cite our documentation":
      "Lire, partager et citer notre documentation",
    "Use and share our public documentation responsibly":
      "Utiliser et partager notre documentation publique de manière responsable",
    "Adapt code and documents under the Apache 2.0 License":
      "Adapter le code et les documents conformément à la licence Apache 2.0",
    Restrictions: "Restrictions",
    "Presenting yourself as an official CeloHT representative without authorization":
      "Se présenter comme représentant officiel de CeloHT sans autorisation",
    "Using the “CeloHT” name or logo in a misleading way":
      "Utiliser le nom ou le logo « CeloHT » de manière trompeuse",
    "Modifying our documentation to create a false impression of an investment promise":
      "Modifier notre documentation pour donner une fausse impression de promesse d’investissement",
    "No token, no investment": "Aucun jeton, aucun investissement",
    "Nothing on this website offers, sells, or facilitates the purchase of any token, security, or investment product. CELO and USDm are existing Celo ecosystem assets; CeloHT doesn’t issue or control either.":
      "Ce site Web ne propose, ne vend ni ne facilite l’achat d’aucun jeton, titre financier ou produit d’investissement. CELO et USDm sont des actifs existants de l’écosystème Celo ; CeloHT n’émet ni ne contrôle aucun des deux.",
    "No warranty": "Absence de garantie",
    "This website and its content are provided “as is,” without warranty of any kind, to the extent permitted by applicable law.":
      "Ce site Web et son contenu sont fournis « en l’état », sans garantie d’aucune sorte, dans la mesure permise par la loi applicable.",
    "Get help": "Obtenir de l’aide",
    "Where to go depends on what you need  -  here's the fastest path for each.":
      "La démarche dépend de vos besoins — voici la façon la plus rapide de procéder dans chaque cas.",
    "Requests and incidents": "Demandes et incidents",
    "A clear path for every need": "Une démarche claire pour chaque besoin",
    "Website problem: describe it to":
      "Problème sur le site Web : décrivez-le à",
    "DApp problem: include the relevant screen, browser, and steps you followed at the same address.":
      "Problème avec la dApp : indiquez l’écran concerné, votre navigateur et les étapes suivies, à la même adresse.",
    "Documentation or governance question: consult the":
      "Question sur la documentation ou la gouvernance : consultez la",
    "or email hello@celoht.com.": "ou écrivez à hello@celoht.com.",
    "Direct contact": "Contact direct",
    "Email channels": "Adresses e-mail",
    "Response time": "Délai de réponse",
    "We aim for 3–5 business days on general questions and 48 hours on security reports. See":
      "Nous visons un délai de 3 à 5 jours ouvrables pour les questions générales et de 48 heures pour les signalements de sécurité. Consultez",
    Security: "Sécurité",
    "for the full vulnerability disclosure policy.":
      "pour connaître la politique complète de divulgation des vulnérabilités.",
    Governance: "Gouvernance",
    "Clear accountability today, a path to decentralization":
      "Une responsabilité claire aujourd’hui, une voie vers la décentralisation",
    "CeloHT is meant to be governed by its community, not run top-down. This model keeps decisions transparent, accountable, and aligned with our three founding pillars.":
      "CeloHT a vocation à être gouverné par sa communauté, et non dirigé de manière descendante. Ce modèle garantit des décisions transparentes, responsables et conformes à nos trois piliers fondateurs.",
    Structure: "Structure",
    "Core governance model": "Modèle de gouvernance central",
    Founder: "Fondateur",
    "Johnny Dubic — Founder. Founder status is historical and institutional recognition. It does not create automatic voting rights, governance-council membership, treasury authority, veto power, or unilateral decision-making authority.":
      "Johnny Dubic — fondateur. Le statut de fondateur constitue une reconnaissance historique et institutionnelle. Il ne confère automatiquement ni droit de vote, ni siège au conseil de gouvernance, ni autorité sur la trésorerie, ni droit de veto, ni pouvoir décisionnel unilatéral.",
    "Proposal authors": "Auteurs de propositions",
    "Individuals may propose ideas or initiate proposals in a public, reviewable process. A proposal remains a proposal until the documented collective process reaches a decision.":
      "Toute personne peut proposer des idées ou lancer une proposition dans le cadre d’un processus public et vérifiable. Une proposition le reste jusqu’à ce que le processus collectif documenté aboutisse à une décision.",
    "Community participants": "Membres participants de la communauté",
    "Community members, contributors, maintainers, and working-group participants review proposals, deliberate publicly, and help shape the final governance outcome.":
      "Les membres de la communauté, les contributeurs, les responsables de maintenance et les participants aux groupes de travail examinent les propositions, délibèrent publiquement et contribuent au résultat final de la gouvernance.",
    "Governance Council": "Conseil de gouvernance",
    "Highest ongoing collective decision-making body":
      "Plus haute instance permanente de décision collective",
    "The Governance Council is the highest ongoing collective decision-making body in the current public governance model. Authority is exercised through documented process, review, and accountability, not unilateral founder control.":
      "Dans le modèle public actuel, le Conseil de gouvernance est la plus haute instance permanente de décision collective. L’autorité s’exerce par des processus documentés, l’examen et la responsabilité, et non par le contrôle unilatéral du fondateur.",
    "Decision-making": "Prise de décision",
    "Proposal, review, and collective decision":
      "Proposition, examen et décision collective",
    Idea: "Idée",
    " - a possible direction or change.":
      " — une orientation ou un changement possible.",
    Proposal: "Proposition",
    " - a public, reviewable submission that is not yet an official decision.":
      " — une soumission publique et vérifiable qui ne constitue pas encore une décision officielle.",
    Deliberation: "Délibération",
    " - public discussion, review, and refinement under the documented governance process.":
      " — discussion publique, examen et amélioration dans le cadre du processus de gouvernance documenté.",
    Decision: "Décision",
    " - a documented outcome reached through the collective governance process; no single person may declare it unilaterally.":
      " — résultat documenté obtenu par le processus collectif de gouvernance ; aucune personne ne peut le déclarer unilatéralement.",
    "No governance token": "Aucun jeton de gouvernance",
    "Role-based, not token-weighted":
      "Fondée sur les rôles, et non sur le nombre de jetons",
    "CeloHT does not have a native governance token and does not use token-weighted voting. Governance is community-driven and based on the published proposal and review process rather than ownership or token holdings. See our":
      "CeloHT ne possède pas de jeton de gouvernance natif et n’utilise pas de vote pondéré par les jetons. La gouvernance est menée par la communauté et repose sur le processus publié de proposition et d’examen, plutôt que sur la propriété ou la détention de jetons. Consultez notre",
    "no-token policy": "politique sans jeton",
    "for the public statement.": "pour lire notre déclaration publique.",
    "Public implementation": "Mise en œuvre publique",
    "The governance model is documented in public":
      "Le modèle de gouvernance est documenté publiquement",
    "CeloHT governance is based on transparent proposal review, documented deliberation, and collective decision-making. This page describes the public model; the repository itself should be read for the current status of any implementation details or process updates.":
      "La gouvernance de CeloHT repose sur l’examen transparent des propositions, des délibérations documentées et une prise de décision collective. Cette page décrit le modèle public ; consultez le dépôt pour connaître l’état actuel de sa mise en œuvre et des mises à jour du processus.",
    "Review the governance repository": "Consulter le dépôt de gouvernance",
    "Read the full policy": "Lire la politique complète",
    "The Governance page presents the current public framework, its responsibilities, and how it can evolve.":
      "La page Gouvernance présente le cadre public actuel, ses responsabilités et son évolution possible.",
    "View transparency": "Consulter la transparence",
    "See the roadmap": "Voir la feuille de route",
    "Our mission": "Notre mission",
    "Expand financial inclusion through education, agents, and reforestation":
      "Étendre l’inclusion financière par l’éducation, les agents et le reboisement",
    "Built on the Celo ecosystem as our technical foundation  -  three pillars working together, not three separate projects.":
      "S’appuyer sur l’écosystème Celo comme fondement technique : trois piliers qui agissent ensemble, et non trois projets distincts.",
    "Why this order matters": "Pourquoi cet ordre est important",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don't understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "L’éducation vient en premier parce que nous la considérons comme un prérequis, et non comme une fonction complémentaire. Personne ne devrait utiliser un outil financier qu’il ne comprend pas. C’est pourquoi chaque programme CeloHT commence par un cursus en créole haïtien, avant même d’aborder Valora ou USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn't build confidence in a new financial tool; a trained person from the community does.":
      "Le réseau d’agents vient ensuite, car la confiance est une question humaine, et pas seulement de conception. Une application à elle seule ne donne pas confiance dans un nouvel outil financier ; une personne formée issue de la communauté, oui.",
    "Reforestation is third - not because it matters less, but because it's the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "Le reboisement vient en troisième position, non pas parce qu’il est moins important, mais parce que c’est le pilier le plus directement lié à la sécurité économique à long terme des communautés servies par les deux premiers.",
    "How it works": "Comment cela fonctionne",
    "Mission in practice": "La mission en pratique",
    Education: "Éducation",
    "Creole-language curriculum on financial literacy, blockchain and Web3 fundamentals, and hands-on Valora/USDm use.":
      "Programme en créole sur la littératie financière, les bases de la blockchain et de Web3, ainsi que l’utilisation pratique de Valora et USDm.",
    "Agent Network": "Réseau d’agents",
    "Trained community members who handle cash-in/cash-out, transfers, and local support.":
      "Membres de la communauté formés qui gèrent les dépôts et retraits d’espèces, les transferts et l’assistance locale.",
    Reforestation: "Reboisement",
    "Coordinated tree-planting tied to verified activity and rewarded through USDm.":
      "Plantation coordonnée d’arbres liée à une activité vérifiée et récompensée en USDm.",
    "See where the mission is headed":
      "Découvrez la direction que prend la mission",
    "Our vision describes what success looks like by 2030  -  and our roadmap breaks it into phases with real milestones.":
      "Notre vision décrit à quoi ressemble la réussite en 2030, et notre feuille de route la décline en étapes assorties de jalons concrets.",
    "Our vision": "Notre vision",
    "Access shouldn't depend on distance from a bank branch":
      "L’accès ne devrait pas dépendre de la distance d’une agence bancaire",
    "We want to see a Haiti  -  and eventually a wider Caribbean  -  where people don't just have a wallet on their phone, but understand how to use it, and where economic progress doesn't cost the land people depend on.":
      "Nous voulons voir Haïti — puis toute la région des Caraïbes — où les gens possèdent un portefeuille sur leur téléphone et savent s’en servir, et où le progrès économique ne se fait pas au détriment des terres dont ils dépendent.",
    "Three observations that shaped this vision":
      "Trois constats qui ont façonné cette vision",
    "Mobile reach already exceeds banking reach in much of rural Haiti. Where a branch is hours away, a phone signal often isn’t.":
      "Dans une grande partie des zones rurales d’Haïti, la couverture mobile dépasse déjà celle des services bancaires. Là où une agence se trouve à plusieurs heures, le réseau téléphonique est souvent accessible.",
    "Access without understanding is a liability, not a benefit. A tool handed over without education creates new risks instead of solving old ones.":
      "L’accès sans compréhension est un risque, et non un avantage. Fournir un outil sans formation crée de nouveaux risques au lieu de résoudre les anciens.",
    "Financial development and environmental health aren’t separate tracks - communities whose security depends on land can’t be served by an initiative that ignores deforestation.":
      "Le développement financier et la santé environnementale ne sont pas des enjeux distincts : une initiative qui ignore la déforestation ne peut servir les communautés dont la sécurité dépend de la terre.",
    "By 2030": "D’ici 2030",
    "What success looks like": "À quoi ressemble la réussite",
    "Thousands of people who’ve completed financial and Web3 training in Haitian Creole":
      "Des milliers de personnes ayant suivi une formation en finance et Web3 en créole haïtien",
    "An active community agent network operating across several departments in Haiti, and in other Caribbean islands":
      "Un réseau actif d’agents communautaires présent dans plusieurs départements d’Haïti et sur d’autres îles des Caraïbes",
    "Thousands of trees planted and tracked through community-led reforestation work":
      "Des milliers d’arbres plantés et suivis dans le cadre d’actions de reboisement menées par les communautés",
    "A governance model mature enough that other community initiatives look to it as a reference":
      "Un modèle de gouvernance suffisamment mature pour servir de référence à d’autres initiatives communautaires",
    "From vision to phases": "De la vision aux étapes",
    "Our roadmap turns this vision into concrete, dated milestones across four phases.":
      "Notre feuille de route transforme cette vision en jalons concrets et datés répartis en quatre phases.",
    "Identity and vision": "Identité et vision",
    Values: "Valeurs",
    "CeloHT uses a small set of practical principles to decide what to build, how to explain it, and how to remain accountable to the communities it serves.":
      "CeloHT s’appuie sur quelques principes pratiques pour décider quoi construire, comment l’expliquer et comment rendre des comptes aux communautés qu’il sert.",
    "Education before access": "L’éducation avant l’accès",
    "Financial tools are only useful when people understand their risks, costs, and limits. CeloHT therefore puts Haitian Creole financial literacy and practical Web3 education before product adoption.":
      "Les outils financiers ne sont utiles que si les gens en comprennent les risques, les coûts et les limites. CeloHT privilégie donc la littératie financière en créole haïtien et l’éducation pratique à Web3 avant l’adoption des produits.",
    "Local trust, open systems": "Confiance locale, systèmes ouverts",
    "Community agents and local participation provide human context, while open documentation and source code make the system inspectable by people beyond the immediate team.":
      "Les agents communautaires et la participation locale apportent un contexte humain, tandis que la documentation et le code source ouverts permettent à des personnes extérieures à l’équipe immédiate d’examiner le système.",
    "Evidence over promises": "Des preuves plutôt que des promesses",
    "The project distinguishes completed work, current operations, and future plans. When a metric, partnership, deployment, or result is not verified, CeloHT says so directly.":
      "Le projet distingue les travaux achevés, les activités en cours et les projets futurs. Lorsqu’un indicateur, un partenariat, un déploiement ou un résultat n’est pas vérifié, CeloHT le précise clairement.",
    "Long-term community value": "Valeur communautaire à long terme",
    "Financial inclusion, entrepreneurship, and reforestation are treated as connected work. The goal is useful infrastructure that respects people, local ecosystems, and the wider Celo community.":
      "L’inclusion financière, l’entrepreneuriat et le reboisement sont considérés comme des activités liées. L’objectif est de créer une infrastructure utile qui respecte les personnes, les écosystèmes locaux et l’ensemble de la communauté Celo.",
    History: "Historique",
    "CeloHT began with a local question in Léogâne: how can people access modern financial tools without losing the human explanation and community trust those tools require?":
      "CeloHT est né d’une question locale à Léogâne : comment permettre aux gens d’accéder aux outils financiers modernes tout en préservant les explications humaines et la confiance communautaire qu’ils nécessitent ?",
    "A Haitian starting point": "Un point de départ haïtien",
    "CeloHT was founded by Johnny Dubic on April 16, 2022, in Léogâne, Haiti. CeloHT permanently recognizes Johnny Dubic as its Founder in the project's historical and institutional record. Its starting context was practical: smartphone access can reach communities where a traditional bank branch is difficult to reach, but access without understanding can create new risk.":
      "CeloHT a été fondé par Johnny Dubic le 16 avril 2022 à Léogâne, en Haïti. CeloHT reconnaît de façon permanente Johnny Dubic comme son fondateur dans ses archives historiques et institutionnelles. Le point de départ était concret : les smartphones peuvent atteindre des communautés éloignées d’une agence bancaire traditionnelle, mais l’accès sans compréhension peut créer de nouveaux risques.",
    "Why Celo": "Pourquoi Celo",
    "CeloHT chose to build within the Celo ecosystem because its mobile-first orientation, public blockchain infrastructure, CELO network asset, USDm stablecoin, and wallet-compatible tools provide a technical foundation for the project's education and community work. CeloHT does not operate the Celo blockchain.":
      "CeloHT a choisi de se développer au sein de l’écosystème Celo, car son approche axée sur le mobile, son infrastructure blockchain publique, l’actif réseau CELO, le stablecoin USDm et ses outils compatibles avec les portefeuilles fournissent une base technique à ses activités éducatives et communautaires. CeloHT n’exploite pas la blockchain Celo.",
    "From education to a wider model": "De l’éducation à un modèle plus vaste",
    "The work developed around three connected pillars: Haitian Creole financial and Web3 education, a trained community agent network, and reforestation. The website, DApp, documentation, governance, and transparency pages form the public information layer for that model.":
      "Les activités se sont développées autour de trois piliers liés : l’éducation financière et Web3 en créole haïtien, un réseau d’agents communautaires formés et le reboisement. Le site Web, la dApp, la documentation et les pages sur la gouvernance et la transparence constituent la couche d’information publique de ce modèle.",
    "Current status": "État actuel",
    "The published roadmap identifies Foundation as the current phase, followed by Validation, Growth, and Maturity. Future milestones remain plans until the project publishes evidence that they are complete.":
      "La feuille de route publiée indique que la phase actuelle est « Fondations », suivie des phases « Validation », « Croissance » et « Maturité ». Les jalons futurs restent des projets jusqu’à ce que le projet publie des preuves de leur achèvement.",
    "Project vision": "Vision du projet",
    "Governance and legal": "Gouvernance et aspects juridiques",
    "The long-term project vision connecting financial access, education, community trust, and environmental care.":
      "La vision à long terme du projet, qui relie l’accès financier, l’éducation, la confiance communautaire et la protection de l’environnement.",
    "CeloHT aims for a Haiti, and eventually a wider Caribbean, where financial access is not determined by distance from a bank branch and economic progress does not ignore the land communities depend on.":
      "CeloHT aspire à un Haïti, puis à une région des Caraïbes plus vaste, où l’accès financier ne dépend pas de la distance d’une agence bancaire et où le progrès économique ne néglige pas les terres dont dépendent les communautés.",
    "A connected vision": "Une vision intégrée",
    "The vision is not only about putting a wallet on a phone. It connects understanding, trusted local support, practical payments, entrepreneurship, community governance, and environmental restoration.":
      "Cette vision ne consiste pas seulement à installer un portefeuille sur un téléphone. Elle associe la compréhension, un soutien local de confiance, les paiements pratiques, l’entrepreneuriat, la gouvernance communautaire et la restauration de l’environnement.",
    "What progress would look like": "À quoi ressemblerait le progrès",
    "More people completing financial and Web3 education in Haitian Creole.":
      "Davantage de personnes terminant une formation financière et Web3 en créole haïtien.",
    "A capable community agent network operating where the model is validated.":
      "Un réseau compétent d’agents communautaires actif là où le modèle a été validé.",
    "Reforestation work that is measured and reported rather than presented as an unverified claim.":
      "Des activités de reboisement mesurées et rapportées, plutôt que présentées comme des affirmations non vérifiées.",
    "A governance model that becomes more decentralized as the community and operating evidence mature.":
      "Un modèle de gouvernance qui se décentralise davantage à mesure que la communauté et les preuves opérationnelles mûrissent.",
    "A plan, not a promise": "Un plan, pas une promesse",
    "The roadmap is phased because later expansion depends on earlier validation. CeloHT publishes ambition separately from completed results so visitors can understand both the direction and the current limits.":
      "La feuille de route est organisée en phases, car l’expansion ultérieure dépend des validations précédentes. CeloHT distingue ses ambitions des résultats obtenus afin que les visiteurs comprennent à la fois l’orientation du projet et ses limites actuelles.",
    "No-Token Status and Policy": "Statut et politique sans jeton",
    "CeloHT's explicit policy that it has not created, issued, or planned a CeloHT token.":
      "La politique explicite de CeloHT confirmant qu’aucun jeton CeloHT n’a été créé, émis ou planifié.",
    "CeloHT has not created, issued, or planned a native project token of its own. This policy is published separately so the position is easy to find and independently evaluate.":
      "CeloHT n’a ni créé, ni émis, ni planifié de jeton natif pour son projet. Cette politique est publiée séparément afin que cette position soit facile à trouver et à évaluer de façon indépendante.",
    "What the policy means": "Ce que signifie cette politique",
    "CeloHT is not a blockchain, Layer 1 network, token project, speculative investment product, or native-coin issuer.":
      "CeloHT n’est ni une blockchain, ni un réseau de couche 1, ni un projet de jeton, ni un produit d’investissement spéculatif, ni un émetteur de monnaie native.",
    "CELO and USDm are assets of the Celo ecosystem, not CeloHT-issued assets.":
      "CELO et USDm sont des actifs de l’écosystème Celo, et non des actifs émis par CeloHT.",
    "CeloHT governance is role-based and is not token-weighted.":
      "La gouvernance de CeloHT est fondée sur les rôles, et non pondérée par les jetons.",
    "Why this is published separately":
      "Pourquoi cette politique est publiée séparément",
    "Projects in the crypto and fintech space can change direction without making that change easy to find. A standalone policy makes any future departure visible, deliberate, and subject to the published governance process.":
      "Les projets crypto et fintech peuvent changer d’orientation sans rendre ce changement facile à repérer. Une politique indépendante rend tout changement futur visible, délibéré et soumis au processus de gouvernance publié.",
    "Changing the policy": "Modifier la politique",
    "Any change would require the governance process, public discussion, and the applicable comment period. Until an official public change is documented, this no-token policy remains the CeloHT position.":
      "Toute modification nécessiterait le processus de gouvernance, une discussion publique et le délai de commentaires applicable. Tant qu’aucun changement officiel n’est documenté publiquement, cette politique sans jeton reste la position de CeloHT.",
    "Brand identity": "Identité de marque",
    About: "À propos",
    Accessibility: "Accessibilité",
    Community: "Communauté",
    Documentation: "Documentation",
    Architecture: "Architecture",
    Mission: "Mission",
    Vision: "Vision",
    "Check the": "Consultez la",
    or: "ou",
    "CeloHT does not sell personal information to third parties.":
      "CeloHT ne vend pas de renseignements personnels à des tiers.",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don’t understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "L’éducation vient en premier parce que nous la considérons comme un prérequis, et non comme une fonction complémentaire. Personne ne devrait utiliser un outil financier qu’il ne comprend pas. C’est pourquoi chaque programme CeloHT commence par un cursus en créole haïtien, avant même d’aborder Valora ou USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn’t build confidence in a new financial tool; a trained person from the community does.":
      "Le réseau d’agents vient ensuite, car la confiance est une question humaine, et pas seulement de conception. Une application à elle seule ne donne pas confiance dans un nouvel outil financier ; une personne formée issue de la communauté, oui.",
    "Reforestation is third - not because it matters less, but because it’s the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "Le reboisement vient en troisième position, non pas parce qu’il est moins important, mais parce que c’est le pilier le plus directement lié à la sécurité économique à long terme des communautés servies par les deux premiers.",
    "A community initiative, not a company":
      "Une initiative communautaire, pas une entreprise",
    "Clarity first": "La clarté d’abord",
    "What CeloHT is not": "Ce que CeloHT n’est pas",
    "From Léogâne outward": "De Léogâne vers l’extérieur",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT est une initiative communautaire open source construite sur l’écosystème Celo. Elle vise à élargir l’inclusion financière autour de trois piliers permanents : l’éducation, un réseau décentralisé d’agents communautaires et le reboisement. Ce site présente publiquement la mission, les programmes, les garanties et les progrès. CeloHT est enracinée en Haïti, avec Haïti comme point de départ et contexte réel, tandis que son infrastructure open source est conçue pour s’étendre à mesure que l’écosystème se développe.",
    "This website does not use tracking cookies or third-party analytics - see our":
      "Ce site Web n’utilise ni témoins de suivi ni outils d’analyse tiers — consultez notre",
    "View the roadmap": "Voir la feuille de route",
    "Documentation navigation": "Navigation de la documentation",
    "Visit CeloHT on GitHub": "Visiter CeloHT sur GitHub",
    "Visit CeloHT on Instagram": "Visiter CeloHT sur Instagram",
    "Visit CeloHT on TikTok": "Visiter CeloHT sur TikTok",
    "Visit CeloHT on Medium": "Visiter CeloHT sur Medium",
    "page.": "page.",
    Origin: "Origine",
    "Project Vision": "Vision du projet",
  },
  ht: {
    "About CeloHT": "Konsènan CeloHT",
    "Built from within the community it serves":
      "Bati anndan kominote li sèvi a",
    "CeloHT started in Léogâne, Haiti, out of a simple observation: a lot of people in rural and semi-rural communities don't have easy access to a traditional bank, but more and more of them carry a smartphone. That gap is where CeloHT lives.":
      "CeloHT te kòmanse nan Leyogàn, Ayiti, apre yon senp obsèvasyon: anpil moun nan kominote riral ak kominote ki pa twò lwen vil pa fasil jwenn aksè nan yon bank tradisyonèl, men chak jou gen plis ladan yo ki gen yon telefòn entèlijan. Se nan diferans sa a CeloHT pran plas li.",
    "We’re explicit about what CeloHT is not, because the distinction matters - both legally and to the communities we serve, many of whom have seen fintech and crypto projects overpromise before.":
      "Nou di klèman sa CeloHT pa ye, paske diferans lan enpòtan ni nan lalwa ni pou kominote n ap sèvi yo. Anpil nan kominote sa yo deja wè pwojè fintech ak kripto fè twòp pwomès.",
    "A blockchain or a Layer 1 network": "Yon blokchèn oswa yon rezo Layer 1",
    "A native project token or memecoin":
      "Yon token pwojè natif oswa yon memecoin",
    "An ICO or token sale": "Yon ICO oswa yon vant token",
    "An NFT project": "Yon pwojè NFT",
    "A staking platform": "Yon platfòm staking",
    "An investment or trading platform": "Yon platfòm envestisman oswa komès",
    "A DeFi protocol": "Yon pwotokòl DeFi",
    "The owner or operator of Valora": "Pwopriyetè oswa operatè Valora",
    "Johnny Dubic — Founder — identified Celo as a suitable technical environment because of its mobile-first design, public wallet access, and ecosystem compatibility. CeloHT builds on that foundation through education, agent support, and reforestation work while keeping governance, treasury authority, and operational decisions within the project's documented collective process.":
      "Johnny Dubic — Fondatè — te wè Celo kòm yon bon anviwònman teknik paske konsepsyon li fèt pou telefòn, aksè nan bous li piblik, epi li mache ak ekosistèm nan. CeloHT sèvi ak fondasyon sa a pou edikasyon, sipò ajan ak rebwazman, pandan gouvènans, otorite sou trezò a ak desizyon operasyonèl yo rete nan pwosesis kolektif pwojè a dokimante.",
    "CeloHT was featured in a Celo Forum “Founders” post in March 2026 - a small but real marker of recognition within the broader Celo ecosystem.":
      "Yo te prezante CeloHT nan yon pòs « Founders » sou Celo Forum nan mwa mas 2026 — yon ti siy rekonesans ki reyèl nan pi gwo ekosistèm Celo a.",
    "Want the full picture?": "Ou vle wè tout detay yo?",
    "Read our mission, our vision for 2030, and the values that shape every program we build.":
      "Li misyon nou, vizyon nou pou 2030 ak valè ki gide tout pwogram nou yo.",
    "Read our mission": "Li misyon nou",
    "Read our vision": "Li vizyon nou",
    "Keep reading": "Kontinye li",
    "For the legal detail behind these claims, see":
      "Pou detay legal sou deklarasyon sa yo, gade",
    "and our": "ak paj nou yo sou",
    "transparency pages": "transparans",
    "CeloHT community": "Kominote CeloHT",
    "Build with us": "Bati ansanm avèk nou",
    "CeloHT evolves with the people who learn, use, and participate in the ecosystem.":
      "CeloHT devlope ansanm ak moun k ap aprann, k ap itilize epi k ap patisipe nan ekosistèm nan.",
    Learn: "Aprann",
    "Discover Web3, digital payments, blockchain, and the CeloHT ecosystem.":
      "Dekouvri Web3, peman dijital, blokchèn ak ekosistèm CeloHT la.",
    Participate: "Patisipe",
    "Take part in community, education, environmental, and entrepreneurship initiatives.":
      "Patisipe nan inisyativ kominotè, edikasyon, anviwònman ak antreprenarya.",
    "Become an agent": "Vin yon ajan",
    "Discover how to bring digital and financial services closer to local communities.":
      "Dekouvri kijan pou pote sèvis dijital ak finansye pi pre kominote lokal yo.",
    "Share an initiative": "Pataje yon inisyativ",
    "Propose an idea, initiative, or collaboration that could advance CeloHT's mission.":
      "Pwopoze yon lide, yon inisyativ oswa yon kolaborasyon ki ka fè misyon CeloHT la avanse.",
    "Join CeloHT": "Vin jwenn CeloHT",
    "Tell us about your interest, initiative, or how you would like to take part in the ecosystem.":
      "Pale nou de enterè w, inisyativ ou oswa fason ou ta renmen patisipe nan ekosistèm nan.",
    "Join CeloHT →": "Vin jwenn CeloHT →",
    "Stay connected": "Rete konekte",
    Channels: "Chanèl",
    "Join CeloHT on Discord": "Vin jwenn CeloHT sou Discord",
    Contact: "Kontak",
    "Real channels, clearly labeled": "Vrè chanèl kontak yo, make aklè",
    "CeloHT will never ask for your seed phrase, private key, or Valora password, under any circumstance. If someone contacts you claiming to represent CeloHT and asks for that information, it's a phishing attempt.":
      "CeloHT pap janm mande fraz sekrè bous ou, kle prive w oswa modpas Valora w, nan okenn sikonstans. Si yon moun kontakte w epi li di li reprezante CeloHT pou mande enfòmasyon sa yo, se yon tantativ èskrokri.",
    "Official channels": "Chanèl ofisyèl",
    "Reach the right team": "Kontakte bon ekip la",
    Purpose: "Rezon",
    "General questions": "Kesyon jeneral",
    "Partnerships and investors": "Patenarya ak envestisè",
    "Media and press": "Medya ak laprès",
    "Security reports (private)": "Rapò sekirite (prive)",
    "Community conduct": "Konpòtman nan kominote a",
    Connect: "Konekte",
    "Connect With CeloHT": "Konekte ak CeloHT",
    "Visit CeloHT on": "Vizite CeloHT sou",
    "Need more information?": "Ou bezwen plis enfòmasyon?",
    FAQ: "FAQ",
    Support: "Sipò",
    "before writing to us. These pages collect the available answers and paths.":
      "anvan ou ekri nou. Paj sa yo rasanble repons ak fason pou jwenn èd ki disponib yo.",
    "Questions we hear often": "Kesyon nou tande souvan",
    "Did not find your answer? Visit the Support page or contact the CeloHT team directly.":
      "Ou pa jwenn repons ou? Vizite paj Sipò a oswa kontakte ekip CeloHT la dirèkteman.",
    "Is CeloHT a cryptocurrency or a token?":
      "Èske CeloHT se yon kriptomonnen oswa yon token?",
    "No. CeloHT uses Celo ecosystem infrastructure (CELO, USDm) but is not itself a token or blockchain, and has never created a token.":
      "Non. CeloHT itilize enfrastrikti ekosistèm Celo a (CELO, USDm), men li pa yon token ni yon blokchèn, epi li pa janm kreye token.",
    "Can I invest in CeloHT?": "Èske mwen ka envesti nan CeloHT?",
    "No. CeloHT offers no investment product of any kind.":
      "Non. CeloHT pa ofri okenn kalite pwodui envestisman.",
    "Does CeloHT own or operate Valora?":
      "Èske CeloHT posede oswa opere Valora?",
    "No. CeloHT builds compatible educational content and application features; Valora is developed and operated independently.":
      "Non. CeloHT kreye kontni edikatif ak fonksyon aplikasyon ki konpatib; Valora devlope epi opere poukont li.",
    "Why does CeloHT use Celo specifically?":
      "Poukisa CeloHT itilize Celo espesyalman?",
    "Its mobile-first design and low transaction fees match the realities of the communities we serve  -  see our Technology page for detail.":
      "Konsepsyon li fèt pou telefòn epi frè tranzaksyon li yo ba, sa koresponn ak reyalite kominote n ap sèvi yo. Gade paj Teknoloji a pou plis detay.",
    "How is CeloHT funded?": "Kijan CeloHT jwenn finansman?",
    "Primarily through Celo ecosystem grants and strategic partnerships today, with a planned transition toward partial self-sustainability through agent-network fees.":
      "Jodi a, sitou grasa sibvansyon ekosistèm Celo a ak patenarya estratejik; plan an se rive jwenn yon pati nan finansman an atravè frè rezo ajan an.",
    "How can I get involved?": "Kijan mwen ka patisipe?",
    "Take a course, become a community agent, or contribute to the repository  -  see our Community page for each path.":
      "Swiv yon kou, vin yon ajan kominotè oswa kontribye nan depo kòd la. Gade paj Kominote a pou chak opsyon.",
    "Where do I launch the dApp?": "Ki kote pou m ouvri dApp la?",
    "Use the “Open CeloHT dApp” button in the site header.":
      "Itilize bouton « Louvri dApp CeloHT » ki nan tèt sit la.",
    "How do I report a security issue?":
      "Kijan pou m rapòte yon pwoblèm sekirite?",
    "Write to security@celoht.com and never share sensitive details in a public channel.":
      "Ekri nan security@celoht.com epi pa janm pataje detay sansib nan yon chanèl piblik.",
    "Still have a question?": "Ou toujou gen yon kesyon?",
    "Our team and community are reachable through several official channels.":
      "Ou ka kontakte ekip nou an ak kominote a nan plizyè chanèl ofisyèl.",
    "Visit Support": "Vizite Sipò",
    "Contact us": "Kontakte nou",
    "Accessibility Statement": "Deklarasyon sou aksesibilite",
    "Built to be usable by everyone": "Fèt pou tout moun ka itilize li",
    "This site targets WCAG 2.1 AA. Here's specifically what that means in this codebase.":
      "Sit sa a vize estanda WCAG 2.1 AA. Men egzakteman sa sa vle di nan kòd sa a.",
    "What we've implemented": "Sa nou mete an plas",
    "A skip-to-content link for keyboard and screen reader users":
      "Yon lyen pou ale dirèkteman nan kontni an pou moun k ap itilize klavye oswa lektè ekran",
    "Semantic HTML - nav, main, section, and headings that increment logically":
      "Eleman HTML semantik — nav, main, section — ak tit ki swiv bon lòd lojik",
    "A visible focus outline on every interactive element, not just default browser styling":
      "Yon kontou fokis vizib sou chak eleman entèaktif, pa sèlman stil navigatè a bay pa defo",
    "Full keyboard operability, including the search dialog and mobile menu":
      "Tout fonksyon yo ka itilize ak klavye, tankou fenèt rechèch la ak meni mobil la",
    "Color contrast checked against WCAG AA ratios for every text/background pairing in our palette":
      "Nou verifye kontras koulè chak pè tèks/aryè-plan selon rapò WCAG AA yo",
    "prefers-reduced-motion": "prefers-reduced-motion",
    "respected globally, including in the animated hero section":
      "respekte toupatou sou sit la, menm nan seksyon entwodiksyon anime a",
    "ARIA labels on icon-only buttons, including the mobile menu":
      "Etikèt ARIA sou bouton ki gen ikon sèlman, tankou meni mobil la",
    "Known gaps": "Sa ki poko fèt",
    "Automated accessibility auditing (e.g. axe-core in CI) is not yet wired into our pipeline. We track this point in the site's technical roadmap.":
      "Nou poko mete verifikasyon aksesibilite otomatik (tankou axe-core nan CI) nan pwosesis nou an. Pwen sa a nan plan teknik sit la.",
    "Reporting an issue": "Rapòte yon pwoblèm",
    "Have you encountered an accessibility barrier? Contact us through the":
      "Èske ou rankontre yon obstak aksesibilite? Kontakte nou nan paj",
    "Code of Conduct": "Règ konduit",
    "A harassment-free experience for everyone":
      "Yon eksperyans san arasman pou tout moun",
    "These rules apply to all CeloHT spaces, community sessions, and public discussions.":
      "Règ sa yo aplike nan tout espas CeloHT, rankont kominotè ak diskisyon piblik.",
    "The short version": "An brèf",
    "Be respectful of differing opinions, viewpoints, and experiences":
      "Respekte opinyon, pwendvi ak eksperyans ki diferan",
    "Give and gracefully accept constructive feedback":
      "Bay fidbak konstriktif epi resevwa yo ak respè",
    "Focus on what’s best for the community as a whole":
      "Konsantre sou sa ki pi bon pou tout kominote a",
    "No harassment, personal attacks, or sexualized language or imagery, in any CeloHT space":
      "Pa gen arasman, atak pèsonèl, langaj oswa imaj seksyalize nan okenn espas CeloHT",
    Enforcement: "Aplikasyon règ yo",
    "Reports go to": "Voye rapò yo bay",
    "and are reviewed promptly and fairly. The full policy, including our enforcement guideline, is summarized on this page so everyone can review it before de participer.":
      "epi nou egzamine yo san pèdi tan ak san patipri. Paj sa a rezime tout règleman an, ansanm ak prensip aplikasyon yo, pou tout moun ka li l anvan yo patisipe.",
    Cookies: "Bonbon",
    "We don't use tracking cookies": "Nou pa itilize bonbon pou swiv moun",
    "This page exists to say plainly what we do and don't store in your browser.":
      "Paj sa a esplike aklè sa nou estoke oswa sa nou pa estoke nan navigatè w la.",
    "What we store": "Sa nou estoke",
    "Visual identity": "Idantite vizyèl",
    "CeloHT uses one permanent navy and gold visual system; no theme preference is stored between visits. Never transmitted to a server.":
      "CeloHT toujou itilize menm koulè ble fonse ak dore yo; nou pa estoke chwa tèm ou ant vizit yo. Nou pa janm voye enfòmasyon sa a bay yon sèvè.",
    "Service worker cache": "Kach sèvis worker la",
    "a small set of static assets (logo, icons) cached locally for offline resilience, per our":
      "kèk fichye estatik (logo, ikon) ki anrejistre lokalman pou sit la ka mache san koneksyon, jan sa dekri nan paj nou an sou",
    "Progressive Web App support": "sipò pou aplikasyon Web pwogresif",
    "What we don't use": "Sa nou pa itilize",
    "No third-party analytics scripts": "Pa gen script analiz twazyèm pati",
    "No advertising cookies or pixels":
      "Pa gen bonbon piblisite ni piksèl pou swiv moun",
    "No cross-site tracking of any kind": "Pa gen okenn kalite swivi ant sit",
    "Third parties": "Twazyèm pati",
    "Links to X, Medium, and the CeloHT DApp lead to sites with their own cookie practices, outside our control.":
      "Lyen pou X, Medium ak dApp CeloHT mennen sou sit ki gen pwòp règ bonbon pa yo, epi nou pa kontwole yo.",
    "Privacy Policy": "Règleman sou enfòmasyon prive",
    Privacy: "Enfòmasyon prive",
    "Last reviewed alongside our documentation repository.":
      "Nou te revize sa ansanm ak depo dokimantasyon nou an.",
    "What this website collects": "Sa sit entènèt sa a kolekte",
    "This website does not use tracking cookies or third-party analytics -":
      "Sit entènèt sa a pa itilize bonbon pou swiv moun ni zouti analiz twazyèm pati —",
    "Cookie Policy": "Règleman sou bonbon",
    "except for a local theme preference. Information shared with external services is subject to their own privacy policies.":
      "eksepte chwa tèm ki rete sou aparèy ou an. Enfòmasyon ou pataje ak sèvis ekstèn yo suiv pwòp règleman konfidansyalite sèvis sa yo.",
    "What the dApp collects": "Sa dApp la kolekte",
    "The CeloHT dApp interacts with public blockchain data by nature - any on-chain action (registering as an agent, donating, voting) is inherently public. See the dApp’s own Privacy Policy, linked from the dApp itself, for full detail.":
      "dApp CeloHT la travay ak done piblik sou blokchèn nan. Tout aksyon sou chèn nan (enskri kòm ajan, fè don, vote) piblik. Gade Règleman sou enfòmasyon prive dApp la, ki lye nan dApp la menm, pou tout detay yo.",
    "Principles we follow": "Prensip nou suiv",
    Minimization: "Minimizasyon",
    " - we only collect what’s genuinely necessary.":
      " — nou kolekte sèlman sa ki vrèman nesesè.",
    Transparency: "Transparans",
    " - users are told what’s collected and why.":
      " — nou di itilizatè yo sa n ap kolekte ak rezon an.",
    "No data sales": "Pa gen vant done",
    " - CeloHT does not sell personal information to third parties.":
      " — CeloHT pa vann enfòmasyon pèsonèl bay twazyèm pati.",
    "Privacy questions:": "Kesyon sou enfòmasyon prive:",
    Terms: "Kondisyon",
    "Terms of use": "Kondisyon itilizasyon",
    "These terms apply to this website and the documentation it links to.":
      "Kondisyon sa yo aplike sou sit entènèt sa a ak dokimantasyon lyen li yo mennen sou li.",
    "Acceptable use": "Itilizasyon ki akseptab",
    "Read, share, and cite our documentation":
      "Li, pataje epi site dokimantasyon nou an",
    "Use and share our public documentation responsibly":
      "Itilize epi pataje dokimantasyon piblik nou an avèk responsablite",
    "Adapt code and documents under the Apache 2.0 License":
      "Adapte kòd ak dokiman dapre lisans Apache 2.0",
    Restrictions: "Entèdiksyon",
    "Presenting yourself as an official CeloHT representative without authorization":
      "Prezante tèt ou kòm reprezantan ofisyèl CeloHT san otorizasyon",
    "Using the “CeloHT” name or logo in a misleading way":
      "Itilize non oswa logo « CeloHT » yon fason pou twonpe moun",
    "Modifying our documentation to create a false impression of an investment promise":
      "Modifye dokimantasyon nou pou bay fo enpresyon gen pwomès envestisman",
    "No token, no investment": "Pa gen token, pa gen envestisman",
    "Nothing on this website offers, sells, or facilitates the purchase of any token, security, or investment product. CELO and USDm are existing Celo ecosystem assets; CeloHT doesn’t issue or control either.":
      "Pa gen anyen sou sit sa a ki ofri, vann oswa fasilite acha token, sekirite finansye oswa pwodui envestisman. CELO ak USDm se byen ki deja nan ekosistèm Celo a; CeloHT pa emèt ni kontwole youn ladan yo.",
    "No warranty": "Pa gen garanti",
    "This website and its content are provided “as is,” without warranty of any kind, to the extent permitted by applicable law.":
      "Nou bay sit entènèt sa a ak kontni li « jan yo ye a », san okenn garanti, nan limit lalwa ki aplikab la pèmèt.",
    "Get help": "Jwenn èd",
    "Where to go depends on what you need  -  here's the fastest path for each.":
      "Kote pou ale a depann de sa ou bezwen — men chemen ki pi rapid pou chak sitiyasyon.",
    "Requests and incidents": "Demann ak ensidan",
    "A clear path for every need": "Yon chemen klè pou chak bezwen",
    "Website problem: describe it to":
      "Pwoblèm sou sit la: esplike sa ki pase a",
    "DApp problem: include the relevant screen, browser, and steps you followed at the same address.":
      "Pwoblèm dApp: mete ekran ki konsène a, navigatè a ak etap ou te swiv yo nan menm adrès la.",
    "Documentation or governance question: consult the":
      "Kesyon sou dokimantasyon oswa gouvènans: konsilte",
    "or email hello@celoht.com.": "oswa voye yon imèl nan hello@celoht.com.",
    "Direct contact": "Kontak dirèk",
    "Email channels": "Adrès imèl",
    "Response time": "Tan repons",
    "We aim for 3–5 business days on general questions and 48 hours on security reports. See":
      "Nou vize reponn kesyon jeneral nan 3–5 jou ouvrab ak rapò sekirite nan 48 èdtan. Gade",
    Security: "Sekirite",
    "for the full vulnerability disclosure policy.":
      "pou règleman konplè sou divilgasyon vilnerabilite a.",
    Governance: "Gouvènans",
    "Clear accountability today, a path to decentralization":
      "Responsablite klè jodi a, yon chemen pou desantralizasyon",
    "CeloHT is meant to be governed by its community, not run top-down. This model keeps decisions transparent, accountable, and aligned with our three founding pillars.":
      "Se kominote a ki dwe dirije CeloHT, se pa yon sèl direksyon ki dwe kontwole l. Modèl sa a fè desizyon yo transparan, responsab epi ann amoni ak twa poto fondasyon nou yo.",
    Structure: "Estrikti",
    "Core governance model": "Modèl prensipal gouvènans lan",
    Founder: "Fondatè",
    "Johnny Dubic — Founder. Founder status is historical and institutional recognition. It does not create automatic voting rights, governance-council membership, treasury authority, veto power, or unilateral decision-making authority.":
      "Johnny Dubic — Fondatè. Tit fondatè a se yon rekonesans istorik ak enstitisyonèl. Li pa bay dwa pou vote otomatikman, manm Konsèy Gouvènans, otorite sou trezò a, dwa veto oswa pouvwa pou pran desizyon poukont li.",
    "Proposal authors": "Moun ki ekri pwopozisyon",
    "Individuals may propose ideas or initiate proposals in a public, reviewable process. A proposal remains a proposal until the documented collective process reaches a decision.":
      "Moun ka pwopoze lide oswa lanse pwopozisyon nan yon pwosesis piblik ki ka verifye. Yon pwopozisyon rete yon pwopozisyon toutotan pwosesis kolektif ki dokimante a poko pran desizyon.",
    "Community participants": "Moun ki patisipe nan kominote a",
    "Community members, contributors, maintainers, and working-group participants review proposals, deliberate publicly, and help shape the final governance outcome.":
      "Manm kominote a, kontribitè, moun k ap mentni pwojè a ak patisipan gwoup travay yo egzamine pwopozisyon, diskite an piblik epi ede fòme desizyon final gouvènans lan.",
    "Governance Council": "Konsèy Gouvènans",
    "Highest ongoing collective decision-making body":
      "Pi gwo ògàn kolektif ki pran desizyon regilyèman",
    "The Governance Council is the highest ongoing collective decision-making body in the current public governance model. Authority is exercised through documented process, review, and accountability, not unilateral founder control.":
      "Nan modèl gouvènans piblik aktyèl la, Konsèy Gouvènans lan se pi gwo ògàn kolektif ki pran desizyon regilyèman. Otorite a egzèse atravè pwosesis dokimante, revizyon ak responsablite, se pa yon fondatè ki kontwole tout bagay poukont li.",
    "Decision-making": "Pran desizyon",
    "Proposal, review, and collective decision":
      "Pwopozisyon, revizyon ak desizyon kolektif",
    Idea: "Lide",
    " - a possible direction or change.":
      " — yon direksyon oswa chanjman ki posib.",
    Proposal: "Pwopozisyon",
    " - a public, reviewable submission that is not yet an official decision.":
      " — yon soumèt piblik yo ka revize ki poko yon desizyon ofisyèl.",
    Deliberation: "Deliberasyon",
    " - public discussion, review, and refinement under the documented governance process.":
      " — diskisyon piblik, revizyon ak amelyorasyon selon pwosesis gouvènans ki dokimante a.",
    Decision: "Desizyon",
    " - a documented outcome reached through the collective governance process; no single person may declare it unilaterally.":
      " — yon rezilta dokimante pwosesis kolektif gouvènans lan jwenn; yon sèl moun pa ka deklare l poukont li.",
    "No governance token": "Pa gen token gouvènans",
    "Role-based, not token-weighted": "Baze sou wòl, pa sou kantite token",
    "CeloHT does not have a native governance token and does not use token-weighted voting. Governance is community-driven and based on the published proposal and review process rather than ownership or token holdings. See our":
      "CeloHT pa gen token gouvènans natif epi li pa sèvi ak vòt ki depann de kantite token. Kominote a mennen gouvènans lan, epi li baze sou pwosesis pwopozisyon ak revizyon ki pibliye a, pa sou pwopriyete oswa kantite token yon moun genyen. Gade",
    "no-token policy": "règleman san token nou an",
    "for the public statement.": "pou deklarasyon piblik la.",
    "Public implementation": "Aplikasyon piblik",
    "The governance model is documented in public":
      "Modèl gouvènans lan dokimante piblikman",
    "CeloHT governance is based on transparent proposal review, documented deliberation, and collective decision-making. This page describes the public model; the repository itself should be read for the current status of any implementation details or process updates.":
      "Gouvènans CeloHT baze sou revizyon pwopozisyon ki transparan, deliberasyon dokimante ak desizyon kolektif. Paj sa a dekri modèl piblik la; gade depo a pou eta aktyèl detay aplikasyon yo oswa mizajou pwosesis yo.",
    "Review the governance repository": "Konsilte depo gouvènans lan",
    "Read the full policy": "Li tout règleman an",
    "The Governance page presents the current public framework, its responsibilities, and how it can evolve.":
      "Paj Gouvènans lan prezante kad piblik aktyèl la, responsablite li yo ak fason li ka evolye.",
    "View transparency": "Gade transparans",
    "See the roadmap": "Gade plan travay la",
    "Our mission": "Misyon nou",
    "Expand financial inclusion through education, agents, and reforestation":
      "Elaji enklizyon finansye atravè edikasyon, ajan ak rebwazman",
    "Built on the Celo ecosystem as our technical foundation  -  three pillars working together, not three separate projects.":
      "Bati sou ekosistèm Celo a kòm baz teknik nou — twa poto k ap travay ansanm, se pa twa pwojè apa.",
    "Why this order matters": "Poukisa lòd sa a enpòtan",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don't understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "Nou mete edikasyon an premye paske nou konsidere l kòm yon kondisyon ki nesesè, se pa yon fonksyon anplis. Pèsonn pa ta dwe itilize yon zouti finansye li pa konprann. Se poutèt sa tout pwogram CeloHT kòmanse ak yon kourikoulòm an kreyòl ayisyen, anvan nou pale de Valora oswa USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn't build confidence in a new financial tool; a trained person from the community does.":
      "Rezo ajan an vini apre, paske konfyans se yon kesyon imen, se pa sèlman yon kesyon konsepsyon. Yon aplikasyon poukont li pa ka fè moun gen konfyans nan yon nouvo zouti finansye; yon moun nan kominote a ki resevwa fòmasyon kapab.",
    "Reforestation is third - not because it matters less, but because it's the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "Rebwazman vini twazyèm — se pa paske li gen mwens enpòtans, men paske se poto ki pi konekte dirèkteman ak sekirite ekonomik alontèm menm kominote de premye poto yo sèvi yo.",
    "How it works": "Kijan sa fonksyone",
    "Mission in practice": "Misyon an an pratik",
    Education: "Edikasyon",
    "Creole-language curriculum on financial literacy, blockchain and Web3 fundamentals, and hands-on Valora/USDm use.":
      "Kourikoulòm an kreyòl sou alfabetizasyon finansye, baz blokchèn ak Web3, ak fason pratik pou itilize Valora/USDm.",
    "Agent Network": "Rezo Ajan",
    "Trained community members who handle cash-in/cash-out, transfers, and local support.":
      "Manm kominote ki resevwa fòmasyon pou depo ak retrè lajan kach, transfè ak sipò lokal.",
    Reforestation: "Rebwazman",
    "Coordinated tree-planting tied to verified activity and rewarded through USDm.":
      "Plante pyebwa ansanm, ki lye ak aktivite verifye epi ki jwenn rekonpans an USDm.",
    "See where the mission is headed": "Gade ki kote misyon an prale",
    "Our vision describes what success looks like by 2030  -  and our roadmap breaks it into phases with real milestones.":
      "Vizyon nou dekri siksè jan li ta dwe ye nan lane 2030, epi plan travay nou divize l an etap ak objektif konkrè.",
    "Our vision": "Vizyon nou",
    "Access shouldn't depend on distance from a bank branch":
      "Aksè pa ta dwe depann de distans ak yon filyal labank",
    "We want to see a Haiti  -  and eventually a wider Caribbean  -  where people don't just have a wallet on their phone, but understand how to use it, and where economic progress doesn't cost the land people depend on.":
      "Nou vle wè yon Ayiti — epi pita yon Karayib ki pi laj — kote moun pa sèlman gen yon bous nan telefòn yo, men yo konprann kijan pou itilize l, epi kote pwogrè ekonomik pa fèt sou do tè moun depann de li.",
    "Three observations that shaped this vision":
      "Twa obsèvasyon ki te fòme vizyon sa a",
    "Mobile reach already exceeds banking reach in much of rural Haiti. Where a branch is hours away, a phone signal often isn’t.":
      "Nan anpil zòn riral ann Ayiti, rezo telefòn rive pi lwen pase sèvis labank deja. Kote yon filyal pran plizyè èdtan pou rive, souvan siyal telefòn nan la.",
    "Access without understanding is a liability, not a benefit. A tool handed over without education creates new risks instead of solving old ones.":
      "Aksè san konpreyansyon se yon risk, se pa yon avantaj. Bay yon zouti san edikasyon kreye nouvo danje olye li rezoud ansyen yo.",
    "Financial development and environmental health aren’t separate tracks - communities whose security depends on land can’t be served by an initiative that ignores deforestation.":
      "Devlopman finansye ak sante anviwònman pa de bagay apa. Yon inisyativ ki inyore debwazman pa ka sèvi kominote sekirite yo depann de tè a.",
    "By 2030": "Rive 2030",
    "What success looks like": "Men jan siksè a sanble",
    "Thousands of people who’ve completed financial and Web3 training in Haitian Creole":
      "Dè milye moun ki fini fòmasyon finansye ak Web3 an kreyòl ayisyen",
    "An active community agent network operating across several departments in Haiti, and in other Caribbean islands":
      "Yon rezo ajan kominotè aktif nan plizyè depatman ann Ayiti ak sou lòt zile nan Karayib la",
    "Thousands of trees planted and tracked through community-led reforestation work":
      "Dè milye pyebwa kominote yo plante epi suiv nan travay rebwazman",
    "A governance model mature enough that other community initiatives look to it as a reference":
      "Yon modèl gouvènans ki ase devlope pou lòt inisyativ kominotè sèvi avè l kòm referans",
    "From vision to phases": "Soti nan vizyon pou rive nan etap yo",
    "Our roadmap turns this vision into concrete, dated milestones across four phases.":
      "Plan travay nou transfòme vizyon sa a an objektif konkrè ki gen dat nan kat faz.",
    "Identity and vision": "Idantite ak vizyon",
    Values: "Valè",
    "CeloHT uses a small set of practical principles to decide what to build, how to explain it, and how to remain accountable to the communities it serves.":
      "CeloHT sèvi ak kèk prensip pratik pou deside sa pou konstwi, kijan pou esplike l, epi kijan pou rann kont bay kominote li sèvi yo.",
    "Education before access": "Edikasyon anvan aksè",
    "Financial tools are only useful when people understand their risks, costs, and limits. CeloHT therefore puts Haitian Creole financial literacy and practical Web3 education before product adoption.":
      "Zouti finansye yo itil sèlman lè moun konprann risk, depans ak limit yo. Se poutèt sa CeloHT mete alfabetizasyon finansye an kreyòl ayisyen ak edikasyon Web3 pratik anvan moun adopte pwodui a.",
    "Local trust, open systems": "Konfyans lokal, sistèm ouvè",
    "Community agents and local participation provide human context, while open documentation and source code make the system inspectable by people beyond the immediate team.":
      "Ajan kominotè yo ak patisipasyon lokal bay kontèks imen, pandan dokimantasyon ak kòd sous ouvè pèmèt lòt moun ki pa nan ekip dirèk la egzamine sistèm nan.",
    "Evidence over promises": "Prèv anvan pwomès",
    "The project distinguishes completed work, current operations, and future plans. When a metric, partnership, deployment, or result is not verified, CeloHT says so directly.":
      "Pwojè a fè diferans ant travay ki fini, aktivite aktyèl ak plan pou lavni. Lè yon mezi, patenarya, deplwaman oswa rezilta poko verifye, CeloHT di sa dirèkteman.",
    "Long-term community value": "Valè kominote alontèm",
    "Financial inclusion, entrepreneurship, and reforestation are treated as connected work. The goal is useful infrastructure that respects people, local ecosystems, and the wider Celo community.":
      "Nou konsidere enklizyon finansye, antreprenarya ak rebwazman kòm travay ki konekte. Objektif la se yon enfrastrikti itil ki respekte moun, ekosistèm lokal yo ak tout kominote Celo a.",
    History: "Istwa",
    "CeloHT began with a local question in Léogâne: how can people access modern financial tools without losing the human explanation and community trust those tools require?":
      "CeloHT te kòmanse ak yon kesyon lokal nan Leyogàn: kijan moun ka jwenn aksè nan zouti finansye modèn san yo pa pèdi eksplikasyon imen ak konfyans kominote zouti sa yo bezwen?",
    "A Haitian starting point": "Yon pwen depa ayisyen",
    "CeloHT was founded by Johnny Dubic on April 16, 2022, in Léogâne, Haiti. CeloHT permanently recognizes Johnny Dubic as its Founder in the project's historical and institutional record. Its starting context was practical: smartphone access can reach communities where a traditional bank branch is difficult to reach, but access without understanding can create new risk.":
      "Johnny Dubic te fonde CeloHT nan Leyogàn, Ayiti, nan dat 16 avril 2022. CeloHT rekonèt Johnny Dubic kòm Fondatè li pou toutan nan achiv istorik ak enstitisyonèl pwojè a. Pwen depa a te pratik: telefòn entèlijan ka rive nan kominote ki lwen yon filyal labank, men aksè san konpreyansyon ka kreye nouvo risk.",
    "Why Celo": "Poukisa Celo",
    "CeloHT chose to build within the Celo ecosystem because its mobile-first orientation, public blockchain infrastructure, CELO network asset, USDm stablecoin, and wallet-compatible tools provide a technical foundation for the project's education and community work. CeloHT does not operate the Celo blockchain.":
      "CeloHT te chwazi bati nan ekosistèm Celo a paske konsepsyon li fèt pou telefòn, enfrastrikti blokchèn piblik la, byen rezo CELO a, stablecoin USDm nan ak zouti ki mache ak bous yo bay yon baz teknik pou travay edikasyon ak kominote pwojè a. CeloHT pa opere blokchèn Celo a.",
    "From education to a wider model":
      "Soti nan edikasyon pou rive nan yon modèl ki pi laj",
    "The work developed around three connected pillars: Haitian Creole financial and Web3 education, a trained community agent network, and reforestation. The website, DApp, documentation, governance, and transparency pages form the public information layer for that model.":
      "Travay la devlope ozalantou twa poto ki konekte: edikasyon finansye ak Web3 an kreyòl ayisyen, yon rezo ajan kominotè ki resevwa fòmasyon, ak rebwazman. Sit entènèt la, dApp la, dokimantasyon, gouvènans ak paj transparans yo fòme kouch enfòmasyon piblik modèl sa a.",
    "Current status": "Eta aktyèl",
    "The published roadmap identifies Foundation as the current phase, followed by Validation, Growth, and Maturity. Future milestones remain plans until the project publishes evidence that they are complete.":
      "Plan travay ki pibliye a di faz aktyèl la se Fondasyon, apre sa gen Validasyon, Kwasans ak Matirite. Objektif pou lavni yo rete plan jiskaske pwojè a pibliye prèv yo fini.",
    "Project vision": "Vizyon pwojè a",
    "Governance and legal": "Gouvènans ak zafè legal",
    "The long-term project vision connecting financial access, education, community trust, and environmental care.":
      "Vizyon pwojè a alontèm ki konekte aksè finansye, edikasyon, konfyans kominotè ak pwoteksyon anviwònman.",
    "CeloHT aims for a Haiti, and eventually a wider Caribbean, where financial access is not determined by distance from a bank branch and economic progress does not ignore the land communities depend on.":
      "CeloHT vle wè yon Ayiti, epi pita yon Karayib ki pi laj, kote distans ak yon filyal labank pa detèmine aksè finansye epi pwogrè ekonomik pa inyore tè kominote yo depann de li.",
    "A connected vision": "Yon vizyon ki konekte",
    "The vision is not only about putting a wallet on a phone. It connects understanding, trusted local support, practical payments, entrepreneurship, community governance, and environmental restoration.":
      "Vizyon an pa sèlman konsène mete yon bous nan yon telefòn. Li konekte konpreyansyon, sipò lokal moun fè konfyans, peman pratik, antreprenarya, gouvènans kominotè ak restorasyon anviwònman.",
    "What progress would look like": "Men jan pwogrè a ta sanble",
    "More people completing financial and Web3 education in Haitian Creole.":
      "Plis moun ki fini edikasyon finansye ak Web3 an kreyòl ayisyen.",
    "A capable community agent network operating where the model is validated.":
      "Yon rezo ajan kominotè ki konpetan epi k ap travay kote yo valide modèl la.",
    "Reforestation work that is measured and reported rather than presented as an unverified claim.":
      "Travay rebwazman yo mezire epi rapòte, olye yo prezante yo kòm deklarasyon san prèv.",
    "A governance model that becomes more decentralized as the community and operating evidence mature.":
      "Yon modèl gouvènans ki vin pi desantralize pandan kominote a ak prèv operasyonèl yo ap grandi.",
    "A plan, not a promise": "Yon plan, se pa yon pwomès",
    "The roadmap is phased because later expansion depends on earlier validation. CeloHT publishes ambition separately from completed results so visitors can understand both the direction and the current limits.":
      "Plan travay la divize an faz paske ekspansyon ki vin apre depann de validasyon anvan yo. CeloHT pibliye anbisyon li apa ak rezilta ki deja reyalize pou vizitè yo ka konprann direksyon an ak limit aktyèl yo.",
    "No-Token Status and Policy": "Estati ak règleman san token",
    "CeloHT's explicit policy that it has not created, issued, or planned a CeloHT token.":
      "Règleman klè CeloHT ki di li pa kreye, emèt oswa planifye yon token CeloHT.",
    "CeloHT has not created, issued, or planned a native project token of its own. This policy is published separately so the position is easy to find and independently evaluate.":
      "CeloHT pa kreye, emèt oswa planifye pwòp token natif pwojè pa li. Nou pibliye règleman sa a apa pou pozisyon an fasil pou jwenn epi pou moun ka evalye l poukont yo.",
    "What the policy means": "Sa règleman an vle di",
    "CeloHT is not a blockchain, Layer 1 network, token project, speculative investment product, or native-coin issuer.":
      "CeloHT pa yon blokchèn, yon rezo Layer 1, yon pwojè token, yon pwodui envestisman espekilatif oswa yon moun k ap emèt pyès natif.",
    "CELO and USDm are assets of the Celo ecosystem, not CeloHT-issued assets.":
      "CELO ak USDm se byen ekosistèm Celo a, se pa CeloHT ki emèt yo.",
    "CeloHT governance is role-based and is not token-weighted.":
      "Gouvènans CeloHT baze sou wòl, li pa baze sou kantite token.",
    "Why this is published separately": "Poukisa nou pibliye sa apa",
    "Projects in the crypto and fintech space can change direction without making that change easy to find. A standalone policy makes any future departure visible, deliberate, and subject to the published governance process.":
      "Pwojè nan domèn kripto ak fintech ka chanje direksyon san yo pa fè chanjman an fasil pou jwenn. Yon règleman apa fè nenpòt chanjman alavni parèt aklè, fèt espre epi suiv pwosesis gouvènans ki pibliye a.",
    "Changing the policy": "Chanje règleman an",
    "Any change would require the governance process, public discussion, and the applicable comment period. Until an official public change is documented, this no-token policy remains the CeloHT position.":
      "Nenpòt chanjman ta bezwen suiv pwosesis gouvènans lan, diskisyon piblik ak peryòd kòmantè ki aplikab la. Jiskaske yo dokimante yon chanjman ofisyèl piblikman, règleman san token sa a rete pozisyon CeloHT.",
    "Brand identity": "Idantite mak la",
    About: "Konsènan",
    Accessibility: "Aksesibilite",
    Community: "Kominote",
    Documentation: "Dokimantasyon",
    Architecture: "Achitekti",
    Mission: "Misyon",
    Vision: "Vizyon",
    "Check the": "Konsilte",
    or: "oswa",
    "CeloHT does not sell personal information to third parties.":
      "CeloHT pa vann enfòmasyon pèsonèl bay twazyèm pati.",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don’t understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "Nou mete edikasyon an premye paske nou konsidere l kòm yon kondisyon ki nesesè, se pa yon fonksyon anplis. Pèsonn pa ta dwe itilize yon zouti finansye li pa konprann. Se poutèt sa tout pwogram CeloHT kòmanse ak yon kourikoulòm an kreyòl ayisyen, anvan nou pale de Valora oswa USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn’t build confidence in a new financial tool; a trained person from the community does.":
      "Rezo ajan an vini apre, paske konfyans se yon kesyon imen, se pa sèlman yon kesyon konsepsyon. Yon aplikasyon poukont li pa ka fè moun gen konfyans nan yon nouvo zouti finansye; yon moun nan kominote a ki resevwa fòmasyon kapab.",
    "Reforestation is third - not because it matters less, but because it’s the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "Rebwazman vini twazyèm — se pa paske li gen mwens enpòtans, men paske se poto ki pi konekte dirèkteman ak sekirite ekonomik alontèm menm kominote de premye poto yo sèvi yo.",
    "A community initiative, not a company":
      "Yon inisyativ kominote, pa yon konpayi",
    "Clarity first": "Klate an premye",
    "What CeloHT is not": "Sa CeloHT pa ye",
    "From Léogâne outward": "Soti Leogàn pou gaye",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT se yon inisyativ kominote ak sous louvri ki bati sou ekosistèm Celo. Li egziste pou elaji enklizyon finansye a atravè twa poto pèmanan: edikasyon, yon rezo ajan kominote desantralize, ak rebwazman. Sit sa a se kote piblik la pou konprann misyon an, pwogram yo, pwoteksyon yo ak pwogrè yo. CeloHT rasin li an Ayiti, Ayiti se pwen depa ak kontèks lavi reyèl li, pandan enfrastrikti sous louvri li fèt pou ka sèvi pi lwen pandan ekosistèm nan ap grandi.",
    "This website does not use tracking cookies or third-party analytics - see our":
      "Sit entènèt sa a pa itilize bonbon pou swiv moun ni zouti analiz twazyèm pati — gade règleman nou an",
    "View the roadmap": "Gade plan travay la",
    "Documentation navigation": "Navigasyon dokimantasyon",
    "Visit CeloHT on GitHub": "Vizite CeloHT sou GitHub",
    "Visit CeloHT on Instagram": "Vizite CeloHT sou Instagram",
    "Visit CeloHT on TikTok": "Vizite CeloHT sou TikTok",
    "Visit CeloHT on Medium": "Vizite CeloHT sou Medium",
    "page.": "paj la.",
    Origin: "Orijin",
    "Project Vision": "Vizyon Pwojè a",
  },
  es: {
    "About CeloHT": "Acerca de CeloHT",
    "Built from within the community it serves":
      "Creado desde la comunidad a la que sirve",
    "CeloHT started in Léogâne, Haiti, out of a simple observation: a lot of people in rural and semi-rural communities don't have easy access to a traditional bank, but more and more of them carry a smartphone. That gap is where CeloHT lives.":
      "CeloHT nació en Léogâne, Haití, a partir de una observación sencilla: muchas personas de comunidades rurales y semiurbanas no tienen fácil acceso a un banco tradicional, pero cada vez más cuentan con un teléfono inteligente. CeloHT existe para atender esa brecha.",
    "We’re explicit about what CeloHT is not, because the distinction matters - both legally and to the communities we serve, many of whom have seen fintech and crypto projects overpromise before.":
      "Explicamos claramente qué no es CeloHT, porque la distinción importa tanto desde el punto de vista legal como para las comunidades a las que servimos, muchas de las cuales ya han visto proyectos fintech y cripto hacer promesas exageradas.",
    "A blockchain or a Layer 1 network": "Una blockchain o una red de capa 1",
    "A native project token or memecoin":
      "Un token nativo del proyecto o una memecoin",
    "An ICO or token sale": "Una ICO o una venta de tokens",
    "An NFT project": "Un proyecto NFT",
    "A staking platform": "Una plataforma de staking",
    "An investment or trading platform":
      "Una plataforma de inversión o trading",
    "A DeFi protocol": "Un protocolo DeFi",
    "The owner or operator of Valora": "El propietario u operador de Valora",
    "Johnny Dubic — Founder — identified Celo as a suitable technical environment because of its mobile-first design, public wallet access, and ecosystem compatibility. CeloHT builds on that foundation through education, agent support, and reforestation work while keeping governance, treasury authority, and operational decisions within the project's documented collective process.":
      "Johnny Dubic — fundador — identificó Celo como un entorno técnico adecuado por su diseño centrado en móviles, el acceso público a las billeteras y su compatibilidad con el ecosistema. CeloHT aprovecha esa base mediante educación, apoyo de agentes y reforestación, mientras mantiene la gobernanza, la autoridad sobre la tesorería y las decisiones operativas dentro del proceso colectivo documentado del proyecto.",
    "CeloHT was featured in a Celo Forum “Founders” post in March 2026 - a small but real marker of recognition within the broader Celo ecosystem.":
      "CeloHT apareció en una publicación «Founders» de Celo Forum en marzo de 2026, una muestra pequeña pero real de reconocimiento dentro del ecosistema Celo.",
    "Want the full picture?": "¿Quieres conocer el panorama completo?",
    "Read our mission, our vision for 2030, and the values that shape every program we build.":
      "Lee nuestra misión, nuestra visión para 2030 y los valores que dan forma a cada programa que desarrollamos.",
    "Read our mission": "Lee nuestra misión",
    "Read our vision": "Lee nuestra visión",
    "Keep reading": "Sigue leyendo",
    "For the legal detail behind these claims, see":
      "Para conocer los detalles legales que sustentan estas afirmaciones, consulta",
    "and our": "y nuestras páginas de",
    "transparency pages": "transparencia",
    "CeloHT community": "Comunidad CeloHT",
    "Build with us": "Construye con nosotros",
    "CeloHT evolves with the people who learn, use, and participate in the ecosystem.":
      "CeloHT evoluciona con las personas que aprenden, usan y participan en el ecosistema.",
    Learn: "Aprender",
    "Discover Web3, digital payments, blockchain, and the CeloHT ecosystem.":
      "Descubre Web3, los pagos digitales, la blockchain y el ecosistema CeloHT.",
    Participate: "Participar",
    "Take part in community, education, environmental, and entrepreneurship initiatives.":
      "Participa en iniciativas comunitarias, educativas, ambientales y de emprendimiento.",
    "Become an agent": "Conviértete en agente",
    "Discover how to bring digital and financial services closer to local communities.":
      "Descubre cómo acercar los servicios digitales y financieros a las comunidades locales.",
    "Share an initiative": "Comparte una iniciativa",
    "Propose an idea, initiative, or collaboration that could advance CeloHT's mission.":
      "Propón una idea, iniciativa o colaboración que pueda impulsar la misión de CeloHT.",
    "Join CeloHT": "Únete a CeloHT",
    "Tell us about your interest, initiative, or how you would like to take part in the ecosystem.":
      "Cuéntanos qué te interesa, qué iniciativa tienes o cómo te gustaría participar en el ecosistema.",
    "Join CeloHT →": "Únete a CeloHT →",
    "Stay connected": "Mantente en contacto",
    Channels: "Canales",
    "Join CeloHT on Discord": "Únete a CeloHT en Discord",
    Contact: "Contacto",
    "Real channels, clearly labeled":
      "Canales reales y claramente identificados",
    "CeloHT will never ask for your seed phrase, private key, or Valora password, under any circumstance. If someone contacts you claiming to represent CeloHT and asks for that information, it's a phishing attempt.":
      "CeloHT nunca te pedirá tu frase semilla, clave privada ni contraseña de Valora, bajo ninguna circunstancia. Si alguien afirma representar a CeloHT y te solicita esa información, se trata de un intento de phishing.",
    "Official channels": "Canales oficiales",
    "Reach the right team": "Contacta con el equipo adecuado",
    Purpose: "Motivo",
    "General questions": "Consultas generales",
    "Partnerships and investors": "Alianzas e inversores",
    "Media and press": "Medios y prensa",
    "Security reports (private)": "Informes de seguridad (privados)",
    "Community conduct": "Conducta comunitaria",
    Connect: "Conectar",
    "Connect With CeloHT": "Conecta con CeloHT",
    "Visit CeloHT on": "Visita CeloHT en",
    "Need more information?": "¿Necesitas más información?",
    FAQ: "Preguntas frecuentes",
    Support: "Soporte",
    "before writing to us. These pages collect the available answers and paths.":
      "antes de escribirnos. Estas páginas reúnen las respuestas disponibles y las vías de contacto.",
    "Questions we hear often": "Preguntas frecuentes",
    "Did not find your answer? Visit the Support page or contact the CeloHT team directly.":
      "¿No encontraste la respuesta? Visita la página de Soporte o contacta directamente con el equipo de CeloHT.",
    "Is CeloHT a cryptocurrency or a token?":
      "¿CeloHT es una criptomoneda o un token?",
    "No. CeloHT uses Celo ecosystem infrastructure (CELO, USDm) but is not itself a token or blockchain, and has never created a token.":
      "No. CeloHT utiliza la infraestructura del ecosistema Celo (CELO, USDm), pero no es un token ni una blockchain y nunca ha creado un token.",
    "Can I invest in CeloHT?": "¿Puedo invertir en CeloHT?",
    "No. CeloHT offers no investment product of any kind.":
      "No. CeloHT no ofrece ningún tipo de producto de inversión.",
    "Does CeloHT own or operate Valora?":
      "¿CeloHT es propietario u operador de Valora?",
    "No. CeloHT builds compatible educational content and application features; Valora is developed and operated independently.":
      "No. CeloHT crea contenido educativo y funciones de aplicación compatibles; Valora se desarrolla y opera de forma independiente.",
    "Why does CeloHT use Celo specifically?":
      "¿Por qué CeloHT utiliza específicamente Celo?",
    "Its mobile-first design and low transaction fees match the realities of the communities we serve  -  see our Technology page for detail.":
      "Su diseño centrado en móviles y sus bajas comisiones por transacción se ajustan a la realidad de las comunidades a las que servimos. Consulta nuestra página de Tecnología para más detalles.",
    "How is CeloHT funded?": "¿Cómo se financia CeloHT?",
    "Primarily through Celo ecosystem grants and strategic partnerships today, with a planned transition toward partial self-sustainability through agent-network fees.":
      "Actualmente, principalmente mediante subvenciones del ecosistema Celo y alianzas estratégicas, con una transición prevista hacia cierta autosostenibilidad mediante las tarifas de la red de agentes.",
    "How can I get involved?": "¿Cómo puedo participar?",
    "Take a course, become a community agent, or contribute to the repository  -  see our Community page for each path.":
      "Haz un curso, conviértete en agente comunitario o contribuye al repositorio. Consulta nuestra página de Comunidad para conocer cada opción.",
    "Where do I launch the dApp?": "¿Dónde puedo abrir la dApp?",
    "Use the “Open CeloHT dApp” button in the site header.":
      "Usa el botón «Abrir la dApp de CeloHT» en el encabezado del sitio.",
    "How do I report a security issue?":
      "¿Cómo informo de un problema de seguridad?",
    "Write to security@celoht.com and never share sensitive details in a public channel.":
      "Escribe a security@celoht.com y nunca compartas datos confidenciales en un canal público.",
    "Still have a question?": "¿Todavía tienes alguna pregunta?",
    "Our team and community are reachable through several official channels.":
      "Puedes contactar con nuestro equipo y nuestra comunidad a través de varios canales oficiales.",
    "Visit Support": "Visita Soporte",
    "Contact us": "Contáctanos",
    "Accessibility Statement": "Declaración de accesibilidad",
    "Built to be usable by everyone":
      "Diseñado para que todas las personas puedan usarlo",
    "This site targets WCAG 2.1 AA. Here's specifically what that means in this codebase.":
      "Este sitio tiene como objetivo cumplir WCAG 2.1 AA. Esto es lo que significa concretamente en este código.",
    "What we've implemented": "Lo que hemos implementado",
    "A skip-to-content link for keyboard and screen reader users":
      "Un enlace para ir al contenido dirigido a quienes usan teclado o lector de pantalla",
    "Semantic HTML - nav, main, section, and headings that increment logically":
      "HTML semántico — nav, main, section y encabezados con una jerarquía lógica",
    "A visible focus outline on every interactive element, not just default browser styling":
      "Un contorno de foco visible en todos los elementos interactivos, además del estilo predeterminado del navegador",
    "Full keyboard operability, including the search dialog and mobile menu":
      "Funcionamiento completo con teclado, incluido el cuadro de búsqueda y el menú móvil",
    "Color contrast checked against WCAG AA ratios for every text/background pairing in our palette":
      "Contraste de color verificado según las proporciones WCAG AA para cada combinación de texto y fondo de nuestra paleta",
    "prefers-reduced-motion": "prefers-reduced-motion",
    "respected globally, including in the animated hero section":
      "se respeta en todo el sitio, incluida la sección principal animada",
    "ARIA labels on icon-only buttons, including the mobile menu":
      "Etiquetas ARIA en los botones que solo muestran iconos, incluido el menú móvil",
    "Known gaps": "Limitaciones conocidas",
    "Automated accessibility auditing (e.g. axe-core in CI) is not yet wired into our pipeline. We track this point in the site's technical roadmap.":
      "La auditoría automatizada de accesibilidad (por ejemplo, axe-core en CI) aún no está integrada en nuestro proceso. Este punto figura en la hoja de ruta técnica del sitio.",
    "Reporting an issue": "Informar de un problema",
    "Have you encountered an accessibility barrier? Contact us through the":
      "¿Has encontrado una barrera de accesibilidad? Contáctanos a través de la página de",
    "Code of Conduct": "Código de conducta",
    "A harassment-free experience for everyone":
      "Una experiencia libre de acoso para todas las personas",
    "These rules apply to all CeloHT spaces, community sessions, and public discussions.":
      "Estas reglas se aplican a todos los espacios de CeloHT, las sesiones comunitarias y los debates públicos.",
    "The short version": "En resumen",
    "Be respectful of differing opinions, viewpoints, and experiences":
      "Respeta las opiniones, los puntos de vista y las experiencias diferentes",
    "Give and gracefully accept constructive feedback":
      "Ofrece comentarios constructivos y recíbelos con respeto",
    "Focus on what’s best for the community as a whole":
      "Prioriza lo que beneficia a toda la comunidad",
    "No harassment, personal attacks, or sexualized language or imagery, in any CeloHT space":
      "No se permite el acoso, los ataques personales ni el lenguaje o las imágenes sexualizados en ningún espacio de CeloHT",
    Enforcement: "Cumplimiento",
    "Reports go to": "Envía los informes a",
    "and are reviewed promptly and fairly. The full policy, including our enforcement guideline, is summarized on this page so everyone can review it before de participer.":
      "y se revisan de manera rápida e imparcial. Esta página resume la política completa, incluidas las pautas de cumplimiento, para que cualquiera pueda consultarla antes de participar.",
    Cookies: "Cookies",
    "We don't use tracking cookies": "No usamos cookies de seguimiento",
    "This page exists to say plainly what we do and don't store in your browser.":
      "Esta página explica claramente qué almacenamos y qué no en tu navegador.",
    "What we store": "Qué almacenamos",
    "Visual identity": "Identidad visual",
    "CeloHT uses one permanent navy and gold visual system; no theme preference is stored between visits. Never transmitted to a server.":
      "CeloHT utiliza siempre el mismo sistema visual azul marino y dorado; no guardamos preferencias de tema entre visitas. Nunca se transmite a un servidor.",
    "Service worker cache": "Caché del service worker",
    "a small set of static assets (logo, icons) cached locally for offline resilience, per our":
      "un pequeño conjunto de recursos estáticos (logotipo, iconos) almacenados localmente para permitir el uso sin conexión, según nuestra página de",
    "Progressive Web App support":
      "compatibilidad con aplicaciones web progresivas",
    "What we don't use": "Qué no usamos",
    "No third-party analytics scripts":
      "No usamos scripts de analítica de terceros",
    "No advertising cookies or pixels":
      "No usamos cookies publicitarias ni píxeles de seguimiento",
    "No cross-site tracking of any kind":
      "No realizamos ningún tipo de seguimiento entre sitios",
    "Third parties": "Terceros",
    "Links to X, Medium, and the CeloHT DApp lead to sites with their own cookie practices, outside our control.":
      "Los enlaces a X, Medium y la dApp de CeloHT llevan a sitios con sus propias prácticas de cookies, fuera de nuestro control.",
    "Privacy Policy": "Política de privacidad",
    Privacy: "Privacidad",
    "Last reviewed alongside our documentation repository.":
      "Revisado por última vez junto con nuestro repositorio de documentación.",
    "What this website collects": "Qué recopila este sitio web",
    "This website does not use tracking cookies or third-party analytics -":
      "Este sitio web no utiliza cookies de seguimiento ni analítica de terceros —",
    "Cookie Policy": "Política de cookies",
    "except for a local theme preference. Information shared with external services is subject to their own privacy policies.":
      "salvo una preferencia de tema almacenada localmente. La información compartida con servicios externos se rige por sus propias políticas de privacidad.",
    "What the dApp collects": "Qué recopila la dApp",
    "The CeloHT dApp interacts with public blockchain data by nature - any on-chain action (registering as an agent, donating, voting) is inherently public. See the dApp’s own Privacy Policy, linked from the dApp itself, for full detail.":
      "La dApp de CeloHT interactúa por naturaleza con datos públicos de la blockchain. Cualquier acción en cadena (registrarse como agente, donar o votar) es pública. Consulta la política de privacidad de la propia dApp, enlazada desde ella, para obtener todos los detalles.",
    "Principles we follow": "Principios que seguimos",
    Minimization: "Minimización",
    " - we only collect what’s genuinely necessary.":
      " — solo recopilamos lo que es realmente necesario.",
    Transparency: "Transparencia",
    " - users are told what’s collected and why.":
      " — informamos a las personas usuarias qué se recopila y por qué.",
    "No data sales": "No vendemos datos",
    " - CeloHT does not sell personal information to third parties.":
      " — CeloHT no vende información personal a terceros.",
    "Privacy questions:": "Consultas sobre privacidad:",
    Terms: "Condiciones",
    "Terms of use": "Condiciones de uso",
    "These terms apply to this website and the documentation it links to.":
      "Estas condiciones se aplican a este sitio web y a la documentación a la que enlaza.",
    "Acceptable use": "Uso aceptable",
    "Read, share, and cite our documentation":
      "Lee, comparte y cita nuestra documentación",
    "Use and share our public documentation responsibly":
      "Usa y comparte nuestra documentación pública de forma responsable",
    "Adapt code and documents under the Apache 2.0 License":
      "Adapta el código y los documentos conforme a la licencia Apache 2.0",
    Restrictions: "Restricciones",
    "Presenting yourself as an official CeloHT representative without authorization":
      "Presentarte como representante oficial de CeloHT sin autorización",
    "Using the “CeloHT” name or logo in a misleading way":
      "Usar el nombre o logotipo «CeloHT» de forma engañosa",
    "Modifying our documentation to create a false impression of an investment promise":
      "Modificar nuestra documentación para dar una impresión falsa de una promesa de inversión",
    "No token, no investment": "Sin token ni inversión",
    "Nothing on this website offers, sells, or facilitates the purchase of any token, security, or investment product. CELO and USDm are existing Celo ecosystem assets; CeloHT doesn’t issue or control either.":
      "Este sitio web no ofrece, vende ni facilita la compra de ningún token, valor o producto de inversión. CELO y USDm son activos existentes del ecosistema Celo; CeloHT no emite ni controla ninguno de ellos.",
    "No warranty": "Sin garantía",
    "This website and its content are provided “as is,” without warranty of any kind, to the extent permitted by applicable law.":
      "Este sitio web y su contenido se proporcionan «tal cual», sin garantía de ningún tipo, en la medida permitida por la legislación aplicable.",
    "Get help": "Obtener ayuda",
    "Where to go depends on what you need  -  here's the fastest path for each.":
      "El lugar al que debes acudir depende de lo que necesites; aquí tienes la vía más rápida para cada caso.",
    "Requests and incidents": "Solicitudes e incidentes",
    "A clear path for every need": "Una vía clara para cada necesidad",
    "Website problem: describe it to": "Problema del sitio web: descríbelo a",
    "DApp problem: include the relevant screen, browser, and steps you followed at the same address.":
      "Problema con la dApp: incluye la pantalla pertinente, el navegador y los pasos que seguiste, en la misma dirección.",
    "Documentation or governance question: consult the":
      "Pregunta sobre documentación o gobernanza: consulta las",
    "or email hello@celoht.com.": "o escribe a hello@celoht.com.",
    "Direct contact": "Contacto directo",
    "Email channels": "Canales de correo electrónico",
    "Response time": "Tiempo de respuesta",
    "We aim for 3–5 business days on general questions and 48 hours on security reports. See":
      "Nuestro objetivo es responder las consultas generales en 3–5 días laborables y los informes de seguridad en 48 horas. Consulta la",
    Security: "Seguridad",
    "for the full vulnerability disclosure policy.":
      "para consultar la política completa de divulgación de vulnerabilidades.",
    Governance: "Gobernanza",
    "Clear accountability today, a path to decentralization":
      "Responsabilidad clara hoy y un camino hacia la descentralización",
    "CeloHT is meant to be governed by its community, not run top-down. This model keeps decisions transparent, accountable, and aligned with our three founding pillars.":
      "CeloHT está pensado para que lo gobierne su comunidad, no para dirigirlo de arriba abajo. Este modelo mantiene las decisiones transparentes, responsables y alineadas con nuestros tres pilares fundacionales.",
    Structure: "Estructura",
    "Core governance model": "Modelo central de gobernanza",
    Founder: "Fundador",
    "Johnny Dubic — Founder. Founder status is historical and institutional recognition. It does not create automatic voting rights, governance-council membership, treasury authority, veto power, or unilateral decision-making authority.":
      "Johnny Dubic — fundador. La condición de fundador es un reconocimiento histórico e institucional. No otorga automáticamente derechos de voto, pertenencia al consejo de gobernanza, autoridad sobre la tesorería, poder de veto ni capacidad para tomar decisiones unilateralmente.",
    "Proposal authors": "Autores de propuestas",
    "Individuals may propose ideas or initiate proposals in a public, reviewable process. A proposal remains a proposal until the documented collective process reaches a decision.":
      "Cualquier persona puede proponer ideas o iniciar propuestas en un proceso público y revisable. Una propuesta sigue siendo una propuesta hasta que el proceso colectivo documentado toma una decisión.",
    "Community participants": "Participantes de la comunidad",
    "Community members, contributors, maintainers, and working-group participants review proposals, deliberate publicly, and help shape the final governance outcome.":
      "Los miembros de la comunidad, colaboradores, mantenedores y participantes de grupos de trabajo revisan propuestas, deliberan públicamente y ayudan a definir el resultado final de la gobernanza.",
    "Governance Council": "Consejo de Gobernanza",
    "Highest ongoing collective decision-making body":
      "Máximo órgano permanente de toma de decisiones colectivas",
    "The Governance Council is the highest ongoing collective decision-making body in the current public governance model. Authority is exercised through documented process, review, and accountability, not unilateral founder control.":
      "El Consejo de Gobernanza es el máximo órgano permanente de toma de decisiones colectivas del modelo público actual. La autoridad se ejerce mediante procesos documentados, revisión y rendición de cuentas, no por el control unilateral del fundador.",
    "Decision-making": "Toma de decisiones",
    "Proposal, review, and collective decision":
      "Propuesta, revisión y decisión colectiva",
    Idea: "Idea",
    " - a possible direction or change.":
      " — una posible orientación o cambio.",
    Proposal: "Propuesta",
    " - a public, reviewable submission that is not yet an official decision.":
      " — una presentación pública y revisable que aún no es una decisión oficial.",
    Deliberation: "Deliberación",
    " - public discussion, review, and refinement under the documented governance process.":
      " — debate público, revisión y perfeccionamiento según el proceso de gobernanza documentado.",
    Decision: "Decisión",
    " - a documented outcome reached through the collective governance process; no single person may declare it unilaterally.":
      " — resultado documentado del proceso colectivo de gobernanza; ninguna persona puede declararlo unilateralmente.",
    "No governance token": "Sin token de gobernanza",
    "Role-based, not token-weighted":
      "Basada en roles, no en la cantidad de tokens",
    "CeloHT does not have a native governance token and does not use token-weighted voting. Governance is community-driven and based on the published proposal and review process rather than ownership or token holdings. See our":
      "CeloHT no tiene un token de gobernanza nativo ni utiliza votaciones ponderadas por tokens. La gobernanza está impulsada por la comunidad y se basa en el proceso publicado de propuestas y revisión, no en la propiedad ni en la tenencia de tokens. Consulta nuestra",
    "no-token policy": "política de no emitir tokens",
    "for the public statement.": "para leer la declaración pública.",
    "Public implementation": "Implementación pública",
    "The governance model is documented in public":
      "El modelo de gobernanza está documentado públicamente",
    "CeloHT governance is based on transparent proposal review, documented deliberation, and collective decision-making. This page describes the public model; the repository itself should be read for the current status of any implementation details or process updates.":
      "La gobernanza de CeloHT se basa en la revisión transparente de propuestas, la deliberación documentada y la toma de decisiones colectivas. Esta página describe el modelo público; consulta el repositorio para conocer el estado actual de los detalles de implementación o las actualizaciones del proceso.",
    "Review the governance repository": "Consulta el repositorio de gobernanza",
    "Read the full policy": "Lee la política completa",
    "The Governance page presents the current public framework, its responsibilities, and how it can evolve.":
      "La página de Gobernanza presenta el marco público actual, sus responsabilidades y cómo puede evolucionar.",
    "View transparency": "Ver transparencia",
    "See the roadmap": "Consulta la hoja de ruta",
    "Our mission": "Nuestra misión",
    "Expand financial inclusion through education, agents, and reforestation":
      "Ampliar la inclusión financiera mediante educación, agentes y reforestación",
    "Built on the Celo ecosystem as our technical foundation  -  three pillars working together, not three separate projects.":
      "El ecosistema Celo es nuestra base técnica: tres pilares que trabajan juntos, no tres proyectos separados.",
    "Why this order matters": "Por qué importa este orden",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don't understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "La educación aparece primero porque la consideramos un requisito previo, no una función complementaria. Nadie debería utilizar una herramienta financiera que no comprende; por eso cada programa de CeloHT comienza con un plan de estudios en criollo haitiano, antes de hablar siquiera de Valora o USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn't build confidence in a new financial tool; a trained person from the community does.":
      "La red de agentes ocupa el segundo lugar porque la confianza es una cuestión humana, no solo de diseño. Una aplicación por sí sola no genera confianza en una nueva herramienta financiera; sí puede hacerlo una persona capacitada de la comunidad.",
    "Reforestation is third - not because it matters less, but because it's the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "La reforestación ocupa el tercer lugar, no porque sea menos importante, sino porque es el pilar más directamente vinculado a la seguridad económica a largo plazo de las mismas comunidades a las que sirven los dos primeros.",
    "How it works": "Cómo funciona",
    "Mission in practice": "La misión en la práctica",
    Education: "Educación",
    "Creole-language curriculum on financial literacy, blockchain and Web3 fundamentals, and hands-on Valora/USDm use.":
      "Plan de estudios en criollo sobre educación financiera, fundamentos de blockchain y Web3, y uso práctico de Valora/USDm.",
    "Agent Network": "Red de agentes",
    "Trained community members who handle cash-in/cash-out, transfers, and local support.":
      "Miembros de la comunidad capacitados para gestionar depósitos y retiros de efectivo, transferencias y asistencia local.",
    Reforestation: "Reforestación",
    "Coordinated tree-planting tied to verified activity and rewarded through USDm.":
      "Plantación coordinada de árboles vinculada a actividad verificada y recompensada mediante USDm.",
    "See where the mission is headed":
      "Descubre hacia dónde se dirige la misión",
    "Our vision describes what success looks like by 2030  -  and our roadmap breaks it into phases with real milestones.":
      "Nuestra visión describe cómo sería el éxito en 2030, y nuestra hoja de ruta lo divide en fases con hitos concretos.",
    "Our vision": "Nuestra visión",
    "Access shouldn't depend on distance from a bank branch":
      "El acceso no debería depender de la distancia a una sucursal bancaria",
    "We want to see a Haiti  -  and eventually a wider Caribbean  -  where people don't just have a wallet on their phone, but understand how to use it, and where economic progress doesn't cost the land people depend on.":
      "Queremos ver un Haití — y, con el tiempo, un Caribe más amplio — donde las personas no solo tengan una billetera en el teléfono, sino que sepan utilizarla, y donde el progreso económico no perjudique las tierras de las que dependen.",
    "Three observations that shaped this vision":
      "Tres observaciones que dieron forma a esta visión",
    "Mobile reach already exceeds banking reach in much of rural Haiti. Where a branch is hours away, a phone signal often isn’t.":
      "En gran parte del Haití rural, la cobertura móvil ya supera el alcance de los servicios bancarios. Donde una sucursal está a varias horas, suele haber señal telefónica.",
    "Access without understanding is a liability, not a benefit. A tool handed over without education creates new risks instead of solving old ones.":
      "El acceso sin comprensión es un riesgo, no un beneficio. Entregar una herramienta sin formación crea nuevos riesgos en lugar de resolver los anteriores.",
    "Financial development and environmental health aren’t separate tracks - communities whose security depends on land can’t be served by an initiative that ignores deforestation.":
      "El desarrollo financiero y la salud ambiental no son caminos separados: una iniciativa que ignora la deforestación no puede servir a comunidades cuya seguridad depende de la tierra.",
    "By 2030": "Para 2030",
    "What success looks like": "Cómo sería el éxito",
    "Thousands of people who’ve completed financial and Web3 training in Haitian Creole":
      "Miles de personas que hayan completado formación financiera y de Web3 en criollo haitiano",
    "An active community agent network operating across several departments in Haiti, and in other Caribbean islands":
      "Una red activa de agentes comunitarios que opere en varios departamentos de Haití y en otras islas del Caribe",
    "Thousands of trees planted and tracked through community-led reforestation work":
      "Miles de árboles plantados y contabilizados mediante iniciativas de reforestación lideradas por la comunidad",
    "A governance model mature enough that other community initiatives look to it as a reference":
      "Un modelo de gobernanza lo bastante maduro como para servir de referencia a otras iniciativas comunitarias",
    "From vision to phases": "De la visión a las fases",
    "Our roadmap turns this vision into concrete, dated milestones across four phases.":
      "Nuestra hoja de ruta convierte esta visión en hitos concretos y fechados a lo largo de cuatro fases.",
    "Identity and vision": "Identidad y visión",
    Values: "Valores",
    "CeloHT uses a small set of practical principles to decide what to build, how to explain it, and how to remain accountable to the communities it serves.":
      "CeloHT utiliza un conjunto breve de principios prácticos para decidir qué construir, cómo explicarlo y cómo rendir cuentas a las comunidades a las que sirve.",
    "Education before access": "Educación antes que acceso",
    "Financial tools are only useful when people understand their risks, costs, and limits. CeloHT therefore puts Haitian Creole financial literacy and practical Web3 education before product adoption.":
      "Las herramientas financieras solo son útiles cuando las personas comprenden sus riesgos, costos y límites. Por eso CeloHT prioriza la educación financiera en criollo haitiano y la formación práctica en Web3 antes de adoptar el producto.",
    "Local trust, open systems": "Confianza local, sistemas abiertos",
    "Community agents and local participation provide human context, while open documentation and source code make the system inspectable by people beyond the immediate team.":
      "Los agentes comunitarios y la participación local aportan contexto humano, mientras que la documentación y el código fuente abiertos permiten que personas ajenas al equipo inmediato inspeccionen el sistema.",
    "Evidence over promises": "Evidencia antes que promesas",
    "The project distinguishes completed work, current operations, and future plans. When a metric, partnership, deployment, or result is not verified, CeloHT says so directly.":
      "El proyecto distingue entre el trabajo finalizado, las operaciones actuales y los planes futuros. Cuando una métrica, alianza, implementación o resultado no está verificado, CeloHT lo dice claramente.",
    "Long-term community value": "Valor comunitario a largo plazo",
    "Financial inclusion, entrepreneurship, and reforestation are treated as connected work. The goal is useful infrastructure that respects people, local ecosystems, and the wider Celo community.":
      "La inclusión financiera, el emprendimiento y la reforestación se consideran labores relacionadas. El objetivo es crear infraestructura útil que respete a las personas, los ecosistemas locales y a toda la comunidad Celo.",
    History: "Historia",
    "CeloHT began with a local question in Léogâne: how can people access modern financial tools without losing the human explanation and community trust those tools require?":
      "CeloHT comenzó con una pregunta local en Léogâne: ¿cómo pueden las personas acceder a herramientas financieras modernas sin perder la explicación humana y la confianza comunitaria que requieren?",
    "A Haitian starting point": "Un punto de partida haitiano",
    "CeloHT was founded by Johnny Dubic on April 16, 2022, in Léogâne, Haiti. CeloHT permanently recognizes Johnny Dubic as its Founder in the project's historical and institutional record. Its starting context was practical: smartphone access can reach communities where a traditional bank branch is difficult to reach, but access without understanding can create new risk.":
      "Johnny Dubic fundó CeloHT el 16 de abril de 2022 en Léogâne, Haití. CeloHT reconoce de forma permanente a Johnny Dubic como su fundador en el registro histórico e institucional del proyecto. El punto de partida era práctico: los teléfonos inteligentes pueden llegar a comunidades alejadas de una sucursal bancaria tradicional, pero el acceso sin comprensión puede generar nuevos riesgos.",
    "Why Celo": "Por qué Celo",
    "CeloHT chose to build within the Celo ecosystem because its mobile-first orientation, public blockchain infrastructure, CELO network asset, USDm stablecoin, and wallet-compatible tools provide a technical foundation for the project's education and community work. CeloHT does not operate the Celo blockchain.":
      "CeloHT eligió desarrollarse dentro del ecosistema Celo porque su enfoque centrado en móviles, la infraestructura pública de blockchain, el activo de red CELO, la stablecoin USDm y las herramientas compatibles con billeteras ofrecen una base técnica para la labor educativa y comunitaria del proyecto. CeloHT no opera la blockchain de Celo.",
    "From education to a wider model": "De la educación a un modelo más amplio",
    "The work developed around three connected pillars: Haitian Creole financial and Web3 education, a trained community agent network, and reforestation. The website, DApp, documentation, governance, and transparency pages form the public information layer for that model.":
      "El trabajo se desarrolló en torno a tres pilares conectados: educación financiera y de Web3 en criollo haitiano, una red de agentes comunitarios capacitados y reforestación. El sitio web, la dApp, la documentación y las páginas de gobernanza y transparencia conforman la capa de información pública de ese modelo.",
    "Current status": "Estado actual",
    "The published roadmap identifies Foundation as the current phase, followed by Validation, Growth, and Maturity. Future milestones remain plans until the project publishes evidence that they are complete.":
      "La hoja de ruta publicada identifica Fundamentos como la fase actual, seguida de Validación, Crecimiento y Madurez. Los hitos futuros siguen siendo planes hasta que el proyecto publique pruebas de que se han completado.",
    "Project vision": "Visión del proyecto",
    "Governance and legal": "Gobernanza y aspectos legales",
    "The long-term project vision connecting financial access, education, community trust, and environmental care.":
      "La visión a largo plazo del proyecto, que conecta el acceso financiero, la educación, la confianza comunitaria y el cuidado del medioambiente.",
    "CeloHT aims for a Haiti, and eventually a wider Caribbean, where financial access is not determined by distance from a bank branch and economic progress does not ignore the land communities depend on.":
      "CeloHT aspira a un Haití y, con el tiempo, a un Caribe más amplio donde el acceso financiero no dependa de la distancia a una sucursal bancaria y el progreso económico no ignore las tierras de las que dependen las comunidades.",
    "A connected vision": "Una visión conectada",
    "The vision is not only about putting a wallet on a phone. It connects understanding, trusted local support, practical payments, entrepreneurship, community governance, and environmental restoration.":
      "La visión no consiste únicamente en tener una billetera en el teléfono. Conecta la comprensión, el apoyo local de confianza, los pagos prácticos, el emprendimiento, la gobernanza comunitaria y la restauración ambiental.",
    "What progress would look like": "Cómo se vería el progreso",
    "More people completing financial and Web3 education in Haitian Creole.":
      "Más personas que completen formación financiera y de Web3 en criollo haitiano.",
    "A capable community agent network operating where the model is validated.":
      "Una red competente de agentes comunitarios activa allí donde se haya validado el modelo.",
    "Reforestation work that is measured and reported rather than presented as an unverified claim.":
      "Labores de reforestación que se midan y comuniquen, en lugar de presentarse como afirmaciones sin verificar.",
    "A governance model that becomes more decentralized as the community and operating evidence mature.":
      "Un modelo de gobernanza que se descentralice a medida que maduren la comunidad y la evidencia operativa.",
    "A plan, not a promise": "Un plan, no una promesa",
    "The roadmap is phased because later expansion depends on earlier validation. CeloHT publishes ambition separately from completed results so visitors can understand both the direction and the current limits.":
      "La hoja de ruta se organiza por fases porque la expansión posterior depende de validaciones anteriores. CeloHT publica sus aspiraciones por separado de los resultados completados para que las personas visitantes comprendan tanto la dirección como los límites actuales.",
    "No-Token Status and Policy": "Estado y política de no emitir tokens",
    "CeloHT's explicit policy that it has not created, issued, or planned a CeloHT token.":
      "La política explícita de CeloHT que confirma que no ha creado, emitido ni planificado un token de CeloHT.",
    "CeloHT has not created, issued, or planned a native project token of its own. This policy is published separately so the position is easy to find and independently evaluate.":
      "CeloHT no ha creado, emitido ni planificado un token nativo propio del proyecto. Publicamos esta política por separado para que la postura sea fácil de encontrar y evaluar de forma independiente.",
    "What the policy means": "Qué significa esta política",
    "CeloHT is not a blockchain, Layer 1 network, token project, speculative investment product, or native-coin issuer.":
      "CeloHT no es una blockchain, una red de capa 1, un proyecto de tokens, un producto de inversión especulativo ni un emisor de monedas nativas.",
    "CELO and USDm are assets of the Celo ecosystem, not CeloHT-issued assets.":
      "CELO y USDm son activos del ecosistema Celo, no activos emitidos por CeloHT.",
    "CeloHT governance is role-based and is not token-weighted.":
      "La gobernanza de CeloHT se basa en roles y no pondera los votos por tokens.",
    "Why this is published separately": "Por qué se publica por separado",
    "Projects in the crypto and fintech space can change direction without making that change easy to find. A standalone policy makes any future departure visible, deliberate, and subject to the published governance process.":
      "Los proyectos de los sectores cripto y fintech pueden cambiar de rumbo sin que ese cambio sea fácil de encontrar. Una política independiente hace que cualquier cambio futuro sea visible, deliberado y sujeto al proceso de gobernanza publicado.",
    "Changing the policy": "Cambiar la política",
    "Any change would require the governance process, public discussion, and the applicable comment period. Until an official public change is documented, this no-token policy remains the CeloHT position.":
      "Cualquier cambio requeriría el proceso de gobernanza, un debate público y el periodo de comentarios correspondiente. Hasta que se documente oficialmente un cambio público, esta política de no emitir tokens seguirá siendo la postura de CeloHT.",
    "Brand identity": "Identidad de marca",
    About: "Acerca de",
    Accessibility: "Accesibilidad",
    Community: "Comunidad",
    Documentation: "Documentación",
    Architecture: "Arquitectura",
    Mission: "Misión",
    Vision: "Visión",
    "Check the": "Consulta la",
    or: "o",
    "CeloHT does not sell personal information to third parties.":
      "CeloHT no vende información personal a terceros.",
    "Education is named first because we treat it as a prerequisite, not a companion feature. Nobody should use a financial tool they don’t understand - so every CeloHT program starts with a curriculum, in Haitian Creole, before Valora or USDm ever enters the conversation.":
      "La educación aparece primero porque la consideramos un requisito previo, no una función complementaria. Nadie debería utilizar una herramienta financiera que no comprende; por eso cada programa de CeloHT comienza con un plan de estudios en criollo haitiano, antes de hablar siquiera de Valora o USDm.",
    "The agent network comes second because trust is a human problem, not just a design problem. An app alone doesn’t build confidence in a new financial tool; a trained person from the community does.":
      "La red de agentes ocupa el segundo lugar porque la confianza es una cuestión humana, no solo de diseño. Una aplicación por sí sola no genera confianza en una nueva herramienta financiera; sí puede hacerlo una persona capacitada de la comunidad.",
    "Reforestation is third - not because it matters less, but because it’s the pillar most directly tied to the long-term economic security of the same communities the first two pillars serve.":
      "La reforestación ocupa el tercer lugar, no porque sea menos importante, sino porque es el pilar más directamente vinculado a la seguridad económica a largo plazo de las mismas comunidades a las que sirven los dos primeros.",
    "A community initiative, not a company":
      "Una iniciativa comunitaria, no una empresa",
    "Clarity first": "Claridad primero",
    "What CeloHT is not": "Lo que CeloHT no es",
    "From Léogâne outward": "Desde Léogâne hacia el exterior",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT es una iniciativa comunitaria de código abierto creada sobre el ecosistema Celo. Existe para ampliar la inclusión financiera mediante tres pilares permanentes: educación, una red descentralizada de agentes comunitarios y reforestación. Este sitio es el espacio público para comprender la misión, los programas, las garantías y los avances. CeloHT nace en Haití, con Haití como punto de partida y contexto real, mientras que su infraestructura de código abierto está diseñada para aplicarse más ampliamente a medida que crece el ecosistema.",
    "This website does not use tracking cookies or third-party analytics - see our":
      "Este sitio web no utiliza cookies de seguimiento ni analítica de terceros — consulta nuestra",
    "View the roadmap": "Consulta la hoja de ruta",
    "Documentation navigation": "Navegación de la documentación",
    "Visit CeloHT on GitHub": "Visita CeloHT en GitHub",
    "Visit CeloHT on Instagram": "Visita CeloHT en Instagram",
    "Visit CeloHT on TikTok": "Visita CeloHT en TikTok",
    "Visit CeloHT on Medium": "Visita CeloHT en Medium",
    "page.": "página.",
    Origin: "Origen",
    "Project Vision": "Visión del proyecto",
  },
};

const translatablePropNames = new Set([
  "aria-label",
  "title",
  "eyebrow",
  "lead",
  "description",
  "label",
  "homeLabel",
  "detail",
  "purpose",
  "q",
  "a",
  "alt",
]);

function translatedPhrase(text: string, locale: Locale): string {
  const exactTranslation = corePageTranslations[locale][text];
  if (exactTranslation !== undefined) return exactTranslation;

  const phrase = text.trim();
  if (!phrase) return text;
  const leading = text.slice(0, text.indexOf(phrase));
  const trailing = text.slice(text.indexOf(phrase) + phrase.length);
  let translation =
    corePageTranslations[locale][phrase] ??
    corePageTranslations[locale][` ${phrase}`];
  if (translation === undefined && phrase.startsWith("- ")) {
    const withoutDash = phrase.slice(2);
    const translatedWithoutDash =
      corePageTranslations[locale][withoutDash] ??
      translateText(withoutDash, locale);
    if (translatedWithoutDash !== withoutDash) {
      translation = `— ${translatedWithoutDash}`;
    }
  }
  translation ??= translateText(phrase, locale);
  return `${leading}${translation}${trailing}`;
}

function translateValue(value: unknown, locale: Locale): unknown {
  if (typeof value === "string") {
    return translatedPhrase(value, locale);
  }
  if (isValidElement(value)) {
    return localizeNode(value, locale);
  }
  if (Array.isArray(value)) {
    return value.map((entry) => translateValue(entry, locale));
  }
  if (value && typeof value === "object" && !isValidElement(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        key === "children" ||
        translatablePropNames.has(key) ||
        key === "sections" ||
        key === "items" ||
        key === "primary" ||
        key === "secondary" ||
        key === "previous" ||
        key === "next"
          ? translateValue(entry, locale)
          : entry,
      ]),
    );
  }
  return value;
}

function localizeNode(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === "string") {
    return createElement(LocalizedText, null, translatedPhrase(node, locale));
  }
  if (Array.isArray(node)) {
    return node.map((child, index) =>
      createElement(Fragment, { key: index }, localizeNode(child, locale)),
    );
  }
  if (!isValidElement<Record<string, unknown>>(node)) return node;
  if (node.type === LocalizedText) {
    const children = node.props.children as ReactNode;
    return typeof children === "string"
      ? createElement(LocalizedText, null, translatedPhrase(children, locale))
      : localizeNode(children, locale);
  }

  const props: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") {
      props.children = localizeNode(value as ReactNode, locale);
    } else if (
      translatablePropNames.has(key) ||
      [
        "items",
        "sections",
        "primary",
        "secondary",
        "previous",
        "next",
      ].includes(key)
    ) {
      props[key] = translateValue(value, locale);
    } else {
      props[key] = value;
    }
  }
  return cloneElement(node, props);
}

export function CorePageLocalizationBoundary({
  children,
}: {
  children: ReactNode;
}) {
  const locale = getLocaleFromPathname(usePathname() ?? "");
  return createElement(Fragment, null, localizeNode(children, locale));
}
