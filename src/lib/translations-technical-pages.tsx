"use client";

import { createElement, Fragment, type ReactNode } from "react";
import type { HTMLAttributes } from "react";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Section } from "@/components/Section";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText, type Locale } from "@/lib/i18n";

const fr: Record<string, string> = {
  Technology: "Technologie",
  "How CeloHT uses Celo, CELO, USDm, Valora, MiniPay, and WalletConnect as wallet and payment infrastructure we build on, not products we own.":
    "Comment CeloHT s’appuie sur Celo, CELO, USDm, Valora, MiniPay et WalletConnect comme infrastructure de portefeuille et de paiement, sans en être propriétaire.",
  "Base network": "Réseau de base",
  "A public Layer-1 blockchain built for mobile-first access, using Proof-of-Stake consensus and EVM compatibility. CeloHT uses it as the base chain for agent-network transactions and reforestation rewards.":
    "Une blockchain publique de couche 1 conçue pour un accès mobile, utilisant le consensus Proof-of-Stake et compatible avec l’EVM. CeloHT l’utilise comme chaîne de base pour les transactions du réseau d’agents et les récompenses de reboisement.",
  "Stable-value payments": "Paiements à valeur stable",
  "A stablecoin pegged to the US dollar, used for everyday transactions - cash-in/cash-out, transfers, and rewards - because price stability makes it practical for daily use.":
    "Un stablecoin indexé sur le dollar américain, utilisé pour les transactions quotidiennes — dépôts et retraits d’espèces, transferts et récompenses — car la stabilité de son prix le rend pratique au quotidien.",
  "Network utility": "Utilité du réseau",
  "The network's native asset, used for transaction fees and governance within the Celo protocol itself. We teach users what it is without positioning it as our primary product.":
    "L’actif natif du réseau, utilisé pour les frais de transaction et la gouvernance du protocole Celo. Nous expliquons son rôle sans le présenter comme notre produit principal.",
  "Mobile wallet": "Portefeuille mobile",
  "A mobile wallet built for simplicity, letting users send and receive USDm and CELO without needing to understand everything under the hood. CeloHT does not own or operate it.":
    "Un portefeuille mobile conçu pour être simple, qui permet d’envoyer et de recevoir des USDm et des CELO sans devoir comprendre toute la technologie sous-jacente. CeloHT ne le possède pas et ne l’exploite pas.",
  "Infrastructure we use, not infrastructure we own":
    "Une infrastructure que nous utilisons, et non que nous possédons",
  "Celo, CELO, USDm, and Valora are our technical foundation. CeloHT doesn't operate any of them  -  we build the education and community process that makes them accessible.":
    "Celo, CELO, USDm et Valora constituent notre fondation technique. CeloHT ne les exploite pas : nous développons le parcours éducatif et communautaire qui les rend accessibles.",
  "Core infrastructure": "Infrastructure de base",
  "The infrastructure layer": "La couche d’infrastructure",
  "Not a permanent, exclusive choice": "Un choix ni permanent ni exclusif",
  "Governed, not assumed": "Un choix gouverné, non présumé",
  "See the architecture behind it": "Découvrez l’architecture sous-jacente",
  "Our public documentation covers the technical layers of the CeloHT ecosystem in full detail.":
    "Notre documentation publique décrit en détail les couches techniques de l’écosystème CeloHT.",
  "Read technical documentation": "Lire la documentation technique",
  "View governance": "Voir la gouvernance",
  "Technology Architecture": "Architecture technologique",
  "A plain-language explanation of how CeloHT connects education, wallets, community agents, and reforestation within the Celo ecosystem.":
    "Une explication en langage clair de la façon dont CeloHT relie l’éducation, les portefeuilles, les agents communautaires et le reboisement au sein de l’écosystème Celo.",
  Architecture: "Architecture",
  "A clear system, not a mysterious stack":
    "Un système clair, pas une architecture mystérieuse",
  "CeloHT uses a simple layered model: people, digital tools, wallet access, public blockchain infrastructure, and local community programs.":
    "CeloHT s’appuie sur un modèle simple en couches : les personnes, les outils numériques, l’accès aux portefeuilles, l’infrastructure blockchain publique et les programmes communautaires locaux.",
  "For everyone": "Pour tout le monde",
  "How the ecosystem works": "Comment fonctionne l’écosystème",
  "Technical description": "Description technique",
  "How the system is organized": "Organisation du système",
  "Application layer": "Couche applicative",
  "The public-facing website and the DApp provide access points for information, onboarding, education, community coordination, and product interactions. They are designed to communicate clearly before code becomes the primary experience.":
    "Le site public et la DApp donnent accès à l’information, à l’intégration, à l’éducation, à la coordination communautaire et aux interactions avec le produit. Ils sont conçus pour communiquer clairement avant que le code ne devienne l’expérience principale.",
  "Wallet and chain layer": "Couche portefeuille et chaîne",
  "Celo provides the underlying blockchain environment. Wallet support and stablecoin use are part of the practical user experience, while CeloHT focuses on education, access, and human coordination rather than operating the chain itself.":
    "Celo fournit l’environnement blockchain sous-jacent. La prise en charge des portefeuilles et l’utilisation de stablecoins font partie de l’expérience pratique, tandis que CeloHT privilégie l’éducation, l’accès et la coordination humaine plutôt que l’exploitation de la chaîne.",
  "Community layer": "Couche communautaire",
  "Agents and local participants turn technical access into practical literacy and local trust. This is where the system becomes useful in real communities.":
    "Les agents et les participants locaux transforment l’accès technique en connaissances pratiques et en confiance locale. C’est là que le système devient utile aux communautés.",
  "Impact and verification layer": "Couche d’impact et de vérification",
  "Public data, verifiable records, and a transparent reporting model help distinguish action from aspiration. The architecture is designed so evidence can be checked by participants and observers.":
    "Les données publiques, les registres vérifiables et un modèle de rapport transparent permettent de distinguer les actions des intentions. L’architecture permet aux participants et aux observateurs de vérifier les preuves.",
  "Go deeper into the technical stack": "Approfondir la pile technique",
  "Learn how the smart contracts and DApp fit into the design and governance model.":
    "Découvrez comment les contrats intelligents et la DApp s’intègrent au modèle de conception et de gouvernance.",
  "Review smart contracts": "Examiner les contrats intelligents",
  "Open the DApp": "Ouvrir la DApp",
  "CeloHT Smart Contracts | Programmable Blockchain Infrastructure":
    "Contrats intelligents CeloHT | Infrastructure blockchain programmable",
  "Explore the CeloHT smart-contract architecture for programmable payments, agents, education, donations, reforestation, governance, and measurable impact on the Celo ecosystem.":
    "Découvrez l’architecture des contrats intelligents CeloHT pour les paiements programmables, les agents, l’éducation, les dons, le reboisement, la gouvernance et l’impact mesurable dans l’écosystème Celo.",
  "Agent Registry": "Registre des agents",
  "Provides an onchain structure for registering and managing CeloHT agents and their operational status.":
    "Fournit une structure sur la chaîne pour enregistrer les agents CeloHT et gérer leur statut opérationnel.",
  "Service Payments": "Paiements de services",
  "Provides programmable infrastructure for service-related payments and community transactions using supported assets within the Celo ecosystem.":
    "Fournit une infrastructure programmable pour les paiements de services et les transactions communautaires au moyen des actifs pris en charge dans l’écosystème Celo.",
  "Supports blockchain-based education infrastructure, including verifiable participation, learning records, and credential-oriented functionality where applicable.":
    "Prend en charge une infrastructure éducative fondée sur la blockchain, notamment la participation vérifiable, les dossiers d’apprentissage et, le cas échéant, les fonctions liées aux attestations.",
  "Donations & Impact": "Dons et impact",
  "Provides programmable mechanisms for connecting contributions with CeloHT community and impact initiatives while enabling transparent onchain records.":
    "Fournit des mécanismes programmables reliant les contributions aux initiatives communautaires et d’impact de CeloHT, tout en permettant des registres transparents sur la chaîne.",
  Reforestation: "Reboisement",
  "Supports onchain structures for recording and coordinating environmental initiatives and measurable reforestation-related impact.":
    "Prend en charge des structures sur la chaîne pour consigner et coordonner les initiatives environnementales et mesurer l’impact lié au reboisement.",
  "Governance & Access Control": "Gouvernance et contrôle d’accès",
  "Provides permission and administrative controls for managing authorized protocol operations and protecting privileged functionality.":
    "Fournit des autorisations et des contrôles administratifs pour gérer les opérations autorisées du protocole et protéger les fonctions privilégiées.",
  "Onchain interactions should be independently verifiable.":
    "Les interactions sur la chaîne doivent pouvoir être vérifiées de façon indépendante.",
  "Contract responsibilities should remain clearly separated.":
    "Les responsabilités des contrats doivent rester clairement distinctes.",
  "Privileged operations should be protected by explicit access controls.":
    "Les opérations privilégiées doivent être protégées par des contrôles d’accès explicites.",
  "The architecture should integrate with the Celo ecosystem and compatible wallets and applications.":
    "L’architecture doit s’intégrer à l’écosystème Celo ainsi qu’aux portefeuilles et applications compatibles.",
  "User interactions should avoid unnecessary custody of user assets.":
    "Les interactions doivent éviter toute conservation inutile des actifs des utilisateurs.",
  "Changes to critical contract logic should follow controlled review, testing, and governance processes.":
    "Les modifications de la logique critique des contrats doivent suivre des processus contrôlés d’examen, de test et de gouvernance.",
  "Smart Contracts": "Contrats intelligents",
  "Programmable infrastructure": "Infrastructure programmable",
  "Programmable infrastructure for transparent digital payments, community services, education, and measurable impact across the Celo ecosystem.":
    "Une infrastructure programmable pour des paiements numériques transparents, des services communautaires, l’éducation et un impact mesurable dans l’écosystème Celo.",
  "Core components": "Composants principaux",
  "Smart Contract Architecture": "Architecture des contrats intelligents",
  "Interaction model": "Modèle d’interaction",
  "How CeloHT Smart Contracts Connect the Ecosystem":
    "Comment les contrats intelligents CeloHT relient l’écosystème",
  "User-controlled interaction": "Interaction contrôlée par l’utilisateur",
  "Designed for Transparent, Non-Custodial Interactions":
    "Conçu pour des interactions transparentes et sans dépositaire",
  "Celo-native payment layer": "Couche de paiement native à Celo",
  "Built on the Celo Ecosystem": "Construit sur l’écosystème Celo",
  "The underlying network environment for CeloHT applications and contract interactions.":
    "L’environnement réseau sous-jacent aux applications CeloHT et aux interactions avec les contrats.",
  "Used for network and gas functionality where applicable, not as a CeloHT-issued asset.":
    "Utilisé, le cas échéant, pour les fonctions réseau et les frais de gaz, et non comme actif émis par CeloHT.",
  "The CeloHT payment and stable-value asset where applicable. CeloHT does not introduce its own cryptocurrency or token.":
    "L’actif de paiement et à valeur stable de CeloHT, le cas échéant. CeloHT ne crée ni cryptomonnaie ni jeton.",
  "Protection by design": "Protection intégrée à la conception",
  "Security by Architecture": "La sécurité par l’architecture",
  "Role-based permissions": "Autorisations fondées sur les rôles",
  "Controlled administrative operations":
    "Opérations administratives contrôlées",
  "Separation of responsibilities": "Séparation des responsabilités",
  "Multisignature governance where applicable":
    "Gouvernance multisignature, le cas échéant",
  "Least-privilege principles": "Principes du moindre privilège",
  "Transparent onchain execution": "Exécution transparente sur la chaîne",
  "Technical foundation": "Fondement technique",
  "Technology Stack": "Pile technologique",
  "Publicly inspectable foundations": "Fondements vérifiables publiquement",
  "Onchain Transparency": "Transparence sur la chaîne",
  "Transaction verification": "Vérification des transactions",
  "Event tracking": "Suivi des événements",
  "Agent activity records": "Registres des activités des agents",
  "Payment records": "Registres des paiements",
  "Impact records": "Registres d’impact",
  "Application analytics": "Analyses de l’application",
  "Composable foundation": "Fondement composable",
  "Modular by Design": "Modulaire par conception",
  "Design principles": "Principes de conception",
  "Smart Contract Development Principles":
    "Principes de développement des contrats intelligents",
  "From people to protocol": "Des personnes au protocole",
  "Ecosystem Connection": "Connexion à l’écosystème",
  "CeloHT DApp": "DApp CeloHT",
  "The CeloHT DApp is the product layer for digital payments, learning, agent support, donations, and community participation on Celo.":
    "La DApp CeloHT est la couche produit dédiée aux paiements numériques, à l’apprentissage, au soutien des agents, aux dons et à la participation communautaire sur Celo.",
  "Wallet connection": "Connexion de portefeuille",
  "Connect an approved wallet and use the app in a way that matches the Celo ecosystem’s mobile-first access model.":
    "Connectez un portefeuille approuvé et utilisez l’application selon le modèle d’accès mobile de l’écosystème Celo.",
  "USDm contributions": "Contributions en USDm",
  "The current product path supports USDm contributions on Celo Sepolia, subject to wallet, network, and contract availability.":
    "Le parcours produit actuel prend en charge les contributions en USDm sur Celo Sepolia, sous réserve de la disponibilité du portefeuille, du réseau et des contrats.",
  "Education and onboarding": "Éducation et intégration",
  "The DApp fits within a wider learning model, combining use of USDm, wallet safety, and practical financial literacy.":
    "La DApp s’inscrit dans un modèle d’apprentissage plus large qui combine l’utilisation de l’USDm, la sécurité des portefeuilles et la littératie financière pratique.",
  "Agent support": "Soutien des agents",
  "The agent model ties into the product experience by helping users understand how to access assistance locally.":
    "Le modèle d’agents complète l’expérience produit en aidant les utilisateurs à trouver de l’aide localement.",
  "The current contract stack includes service-payment flows; the public DApp and contracts repositories remain the source of truth for availability.":
    "La pile actuelle de contrats comprend des parcours de paiement de services; les dépôts publics de la DApp et des contrats restent les sources de référence sur leur disponibilité.",
  "Reforestation and impact": "Reboisement et impact",
  "Environment and impact tracking are part of the public-facing value proposition and should be independently readable in context.":
    "Le suivi de l’environnement et de l’impact fait partie de la proposition de valeur publique et doit pouvoir être examiné indépendamment dans son contexte.",
  "The product layer for the ecosystem": "La couche produit de l’écosystème",
  "The CeloHT DApp is the user-facing application where the education, payment, agent, donation, and impact model come together.":
    "La DApp CeloHT est l’application destinée aux utilisateurs où convergent l’éducation, les paiements, les agents, les dons et l’impact.",
  "What it does": "Ses fonctions",
  "Built to help real people participate":
    "Conçue pour favoriser la participation de tous",
  "Product positioning": "Positionnement du produit",
  "A core CeloHT experience, not a side feature":
    "Une expérience centrale de CeloHT, pas une fonctionnalité secondaire",
  Launch: "Lancement",
  "Try the product": "Essayer le produit",
  "Need the bigger picture?": "Besoin d’une vue d’ensemble ?",
  "Read the ecosystem architecture, impact model, and governance before using the DApp in context.":
    "Découvrez l’architecture de l’écosystème, le modèle d’impact et la gouvernance avant d’utiliser la DApp.",
  "Explore technology": "Découvrir la technologie",
  "Read governance": "Lire la gouvernance",
  "The DApp is not a technical appendix to the website. It is one of the core public experiences through which people can learn, connect, transact, support initiatives, and participate in community processes.":
    "La DApp n’est pas une annexe technique du site. C’est l’une des principales expériences publiques permettant d’apprendre, de se connecter, d’effectuer des transactions, de soutenir des initiatives et de participer à la vie communautaire.",
  "It works best in relation to the wider CeloHT ecosystem: education teaches the fundamentals, agents provide trusted local support, payments flow through wallet-compatible tools, and transparent reporting keeps the larger mission understandable.":
    "Elle fonctionne au mieux au sein de l’écosystème CeloHT : l’éducation transmet les notions fondamentales, les agents offrent un soutien local de confiance, les paiements passent par des outils compatibles avec les portefeuilles et des rapports transparents rendent la mission compréhensible.",
  "Use the DApp to explore the product experience, connect a wallet, and continue into the broader CeloHT ecosystem with appropriate wallet and network guidance.":
    "Utilisez la DApp pour découvrir le produit, connecter un portefeuille et poursuivre votre exploration de l’écosystème CeloHT avec des conseils adaptés sur les portefeuilles et le réseau.",
  "Open directly": "Ouvrir directement",
  "DApp Deployment and Availability": "Déploiement et disponibilité de la DApp",
  "What CeloHT publishes about DApp availability, network context, and deployment status.":
    "Ce que CeloHT publie sur la disponibilité de la DApp, le contexte réseau et l’état du déploiement.",
  "DApp technical documentation": "Documentation technique de la DApp",
  "Deployment and Availability": "Déploiement et disponibilité",
  "CeloHT separates a public product entry point from claims about deployment status. This page explains what users can verify and where availability may still be limited.":
    "CeloHT distingue le point d’accès public au produit des déclarations sur l’état du déploiement. Cette page précise ce que les utilisateurs peuvent vérifier et où la disponibilité peut rester limitée.",
  "The public entry point": "Le point d’accès public",
  "Network and deployment status": "État du réseau et du déploiement",
  "Availability guidance": "Conseils sur la disponibilité",
  "DApp services": "Services de la DApp",
  "Technical architecture": "Architecture technique",
  "The current website provides a single Launch CeloHT DApp destination. Use it to open the product and review the wallet, network, and safety context before taking action.":
    "Le site actuel propose un seul point d’accès pour lancer la DApp CeloHT. Ouvrez le produit et consultez les informations sur le portefeuille, le réseau et la sécurité avant toute action.",
  "The current DApp and contract deployment path is documented as Celo Sepolia, chain ID 11142220. Consult the official smart-contract repository for the current deployment manifest and verification evidence. Mainnet is not enabled or claimed; any future deployment requires independent audit and operational approval.":
    "Le déploiement actuel de la DApp et des contrats est documenté sur Celo Sepolia, identifiant de chaîne 11142220. Consultez le dépôt officiel des contrats intelligents pour le manifeste de déploiement et les preuves de vérification à jour. Le réseau principal n’est ni activé ni revendiqué; tout déploiement futur nécessitera un audit indépendant et une approbation opérationnelle.",
  "Review contract deployment evidence":
    "Examiner les preuves de déploiement des contrats",
  "Check the live network status bar for current Celo RPC verification.":
    "Consultez la barre d’état du réseau en direct pour vérifier le RPC Celo actuel.",
  "Never share a private key, seed phrase, or wallet password with anyone claiming to represent CeloHT.":
    "Ne communiquez jamais votre clé privée, phrase de récupération ou mot de passe de portefeuille à quiconque prétend représenter CeloHT.",
  "When a service is unavailable, return to the documentation and support channels rather than assuming a transaction succeeded.":
    "Si un service est indisponible, consultez la documentation et les canaux d’assistance au lieu de supposer qu’une transaction a réussi.",
  "DApp Services": "Services de la DApp",
  "The documented CeloHT DApp services for learning, wallet access, payments, agents, donations, and impact.":
    "Les services documentés de la DApp CeloHT pour l’apprentissage, l’accès aux portefeuilles, les paiements, les agents, les dons et l’impact.",
  "The CeloHT DApp is the product layer where education, wallet-compatible payments, community support, donations, and impact information meet.":
    "La DApp CeloHT est la couche produit qui réunit l’éducation, les paiements compatibles avec les portefeuilles, le soutien communautaire, les dons et les informations sur l’impact.",
  "Wallets and payments": "Portefeuilles et paiements",
  "Agents, donations, and impact": "Agents, dons et impact",
  Deployment: "Déploiement",
  "The product experience is connected to CeloHT's Haitian Creole financial literacy and Web3 curriculum. Users should be able to understand wallet safety, USDm, CELO network fees, and the limits of a digital payment tool before using it.":
    "L’expérience produit est liée au programme de littératie financière en créole haïtien et de Web3 de CeloHT. Avant d’utiliser l’outil, les personnes doivent pouvoir comprendre la sécurité des portefeuilles, l’USDm, les frais du réseau CELO et les limites du paiement numérique.",
  "The DApp is designed around wallet-compatible access in the Celo ecosystem. Transfer and payment flows use the relevant network assets and services; CeloHT does not own the Celo blockchain, CELO, USDm, or Valora.":
    "La DApp est conçue pour un accès compatible avec les portefeuilles de l’écosystème Celo. Les transferts et paiements utilisent les actifs et services réseau concernés; CeloHT ne possède ni la blockchain Celo, ni CELO, ni USDm, ni Valora.",
  "Community agents provide human support around access and education. Donation and impact features are documented as separate responsibilities so users can distinguish a planned capability from an operational result.":
    "Les agents communautaires offrent un accompagnement humain pour l’accès et l’éducation. Les fonctions de don et d’impact sont documentées séparément afin que les utilisateurs puissent distinguer une capacité prévue d’un résultat opérationnel.",
  "The CeloHT smart-contract layer is organized around modular components that support different parts of the ecosystem while maintaining clear separation of responsibilities.":
    "La couche de contrats intelligents CeloHT est organisée en composants modulaires qui soutiennent les différentes parties de l’écosystème tout en séparant clairement les responsabilités.",
  "CeloHT applications interact with the smart-contract layer through wallet-based transactions and onchain calls. Contract events and transaction records can provide a transparent foundation for applications, analytics, and impact tracking.":
    "Les applications CeloHT interagissent avec la couche de contrats intelligents au moyen de transactions effectuées depuis des portefeuilles et d’appels sur la chaîne. Les événements des contrats et les registres de transactions peuvent fournir une base transparente aux applications, aux analyses et au suivi de l’impact.",
  "The CeloHT architecture emphasizes non-custodial interaction patterns where appropriate, allowing users and agents to interact through their own wallets while smart contracts provide programmable coordination and verification.":
    "Lorsque cela convient, l’architecture CeloHT privilégie des interactions sans dépositaire : les utilisateurs et les agents utilisent leurs propres portefeuilles, tandis que les contrats intelligents assurent une coordination et une vérification programmables.",
  "This architecture-level description does not assume that every component follows the same custody model. The appropriate interaction pattern depends on the service and its documented contract responsibilities.":
    "Cette description architecturale ne suppose pas que tous les composants suivent le même modèle de conservation. Le mode d’interaction approprié dépend du service et des responsabilités documentées des contrats.",
  "Smart contracts, wallets, RPC providers, stablecoins, and the Celo network can change or fail. The project publishes contract status and addresses only when verified, and separates planned deployments from live deployments.":
    "Les contrats intelligents, les portefeuilles, les fournisseurs RPC, les stablecoins et le réseau Celo peuvent changer ou tomber en panne. Le projet ne publie l’état et les adresses des contrats qu’après vérification et distingue les déploiements prévus des déploiements actifs.",
  "Content Security Policy and security headers for the website.":
    "Politique de sécurité du contenu et en-têtes de sécurité du site.",
  "Education that explains risks before encouraging use.":
    "Une éducation qui explique les risques avant d’encourager l’utilisation.",
  "Public governance and transparency pages that make policy changes inspectable.":
    "Des pages publiques sur la gouvernance et la transparence qui permettent d’examiner les changements de politique.",
  "Read the": "Lire la",
  " for reporting instructions and the ":
    " pour les consignes de signalement et la ",
  " for project boundaries.": " pour connaître les limites du projet.",
  "Security Policy": "Politique de sécurité",
  "No-Token Policy": "Politique sans jeton",
  Home: "Accueil",
  Documentation: "Documentation",
  "Documentation navigation": "Navigation de la documentation",
  "Agent Network": "Réseau d’agents",
  "Pillar 02 · Agent Network": "Pilier 02 · Réseau d’agents",
  "Trust is a human problem, not just a design problem":
    "La confiance est une question humaine, pas seulement une question de conception",
  "An app alone doesn't build confidence in a new financial tool. A trained person in the community does  -  that's what CeloHT's agent network is for. Current Agent Network work remains planned and in development, with operational status reported only when supported by clear public evidence.":
    "Une application ne suffit pas à instaurer la confiance dans un nouvel outil financier. Une personne formée au sein de la communauté le peut : c’est le rôle du réseau d’agents CeloHT. Les activités du réseau restent prévues et en cours de développement; leur état opérationnel ne sera communiqué qu’avec des preuves publiques claires.",
  "What an agent does": "Le rôle d’un agent",
  "Four responsibilities": "Quatre responsabilités",
  "Supports local onboarding and education for digital finance tools":
    "Accompagne localement l’intégration et l’apprentissage des outils financiers numériques",
  "Helps new participants set up and understand supported wallets, including Valora where applicable":
    "Aide les nouveaux participants à configurer et comprendre les portefeuilles pris en charge, notamment Valora le cas échéant",
  "Provides peer-to-peer support and local service-flow guidance":
    "Offre un soutien entre pairs et des conseils locaux sur les parcours de service",
  "Acts as a local point of contact for ongoing questions and responsible access":
    "Sert de personne-ressource locale pour les questions et un accès responsable",
  "Operating standards": "Normes opérationnelles",
  "How agents work": "Le fonctionnement des agents",
  "Fee transparency": "Transparence des frais",
  "Any fee must be disclosed clearly before a transaction happens.":
    "Tout frais doit être clairement annoncé avant la transaction.",
  "Identity verification": "Vérification d’identité",
  "A lightweight process adapted to local context, reducing fraud without creating unreasonable barriers.":
    "Une procédure simple, adaptée au contexte local, qui réduit la fraude sans créer d’obstacles déraisonnables.",
  "Ongoing training": "Formation continue",
  "Regular refresher sessions, not a one-time certification.":
    "Des séances de mise à jour régulières, et non une certification ponctuelle.",
  "Code of conduct": "Code de conduite",
  "Specific standards designed to protect users from exploitation.":
    "Des normes précises conçues pour protéger les utilisateurs contre l’exploitation.",
  "Becoming an agent": "Devenir agent",
  "Four steps": "Quatre étapes",
  "Complete the full education program":
    "Suivre l’ensemble du programme éducatif",
  "Demonstrate a solid understanding of the basics  -  Valora, seed-phrase security":
    "Démontrer une bonne maîtrise des notions de base — Valora et sécurité de la phrase de récupération",
  "Commit to the community's operational standards":
    "S’engager à respecter les normes opérationnelles de la communauté",
  "Get sign-off from a local network coordinator":
    "Obtenir l’approbation d’un coordinateur local du réseau",
  "Connection to Reforestation": "Lien avec le reboisement",
  "Many agents wear two hats": "De nombreux agents jouent un double rôle",
  "Some community agents also take on responsibility for coordinating local reforestation activity, creating a direct operational link between financial inclusion and environmental sustainability.":
    "Certains agents communautaires coordonnent également les activités locales de reboisement, créant ainsi un lien opérationnel direct entre l’inclusion financière et la durabilité environnementale.",
  "Interested in becoming an agent?": "Vous souhaitez devenir agent ?",
  "Reach out through our community channels to learn about the current education cohort in your area.":
    "Contactez-nous par nos canaux communautaires pour en savoir plus sur la cohorte de formation actuellement proposée dans votre région.",
  "Get involved": "S’impliquer",
  "See the reforestation link": "Découvrir le lien avec le reboisement",
  "CeloHT’s community agent network supports cash-in and cash-out, education, digital payment assistance, and trusted local access to the ecosystem.":
    "Le réseau d’agents communautaires de CeloHT accompagne les dépôts et retraits d’espèces, l’éducation, les paiements numériques et l’accès local de confiance à l’écosystème.",
  "Cash-in and cash-out assistance": "Aide aux dépôts et retraits d’espèces",
  "Digital payment guidance and wallet onboarding":
    "Conseils sur les paiements numériques et configuration du portefeuille",
  "User education and basic digital security support":
    "Éducation des utilisateurs et soutien de base en sécurité numérique",
  "Local community support for onboarding and troubleshooting":
    "Soutien local à la communauté pour l’intégration et le dépannage",
  "Help connecting people to the broader CeloHT ecosystem":
    "Aide à relier les personnes à l’écosystème CeloHT dans son ensemble",
  "Human trust first": "La confiance humaine avant tout",
  "The agent model is built around people who can explain the system clearly and support new users without pressure or confusion.":
    "Le modèle d’agents repose sur des personnes capables d’expliquer clairement le système et d’accompagner les nouveaux utilisateurs sans pression ni confusion.",
  "Practical support": "Soutien pratique",
  "Agents help people safely move from understanding to usage, especially in contexts where a first transaction feels unfamiliar.":
    "Les agents aident les personnes à passer en toute sécurité de la compréhension à l’utilisation, surtout lorsque la première transaction leur est inconnue.",
  "Local accountability": "Responsabilité locale",
  "An agent does more than facilitate transactions; they help maintain trust in the learning and onboarding process.":
    "Un agent ne se contente pas de faciliter les transactions : il contribue à maintenir la confiance dans l’apprentissage et l’intégration.",
  "People who make digital access understandable":
    "Des personnes qui rendent l’accès numérique compréhensible",
  "The CeloHT agent model is a community-driven access layer for education, wallet use, and local support. It helps put the ecosystem in the hands of people who can explain it clearly.":
    "Le modèle d’agents CeloHT est une couche d’accès communautaire à l’éducation, aux portefeuilles et au soutien local. Il confie l’écosystème à des personnes capables de l’expliquer clairement.",
  "What agents do": "Le rôle des agents",
  "Core responsibilities": "Responsabilités principales",
  "How it works": "Fonctionnement",
  "A local, trusted bridge": "Un relais local de confiance",
  Participation: "Participation",
  "How someone can become an agent": "Comment devenir agent",
  "The exact agent recruitment and training process is documented as part of the project’s public governance and program material. At this stage, the model is designed to be community-based and locally accountable.":
    "Le processus précis de recrutement et de formation des agents est décrit dans les documents publics de gouvernance et de programme du projet. À ce stade, le modèle est conçu pour être communautaire et responsable au niveau local.",
  "A prospective agent should expect to complete onboarding, receive core training, and be prepared to support users with attention to security, trust, and community context. A formal revenue or commission model is not presented here as a confirmed public policy; that information is still described as under development or not yet finalized where appropriate.":
    "Un futur agent doit s’attendre à suivre une intégration et une formation de base, puis à accompagner les utilisateurs en tenant compte de la sécurité, de la confiance et du contexte communautaire. Aucun modèle officiel de revenus ou de commissions n’est présenté ici comme une politique publique confirmée; ces modalités sont encore en développement ou ne sont pas finalisées.",
  "Coming soon: finalized agent operating policy, onboarding requirements, and compensation framework.":
    "À venir : politique opérationnelle des agents, exigences d’intégration et cadre de rémunération définitifs.",
  "Ready to learn more?": "Prêt à en savoir plus ?",
  "The agent model is connected to education, wallets, digital payment access, and governance.":
    "Le modèle d’agents est lié à l’éducation, aux portefeuilles, à l’accès aux paiements numériques et à la gouvernance.",
  "Explore education": "Découvrir l’éducation",
  "Read the roadmap": "Lire la feuille de route",
  Education: "Éducation",
  "Financial literacy": "Littératie financière",
  "Budgeting, saving, risk management, and the difference between helpful tools and risky shortcuts.":
    "Établissement d’un budget, épargne, gestion des risques et différence entre outils utiles et raccourcis risqués.",
  "Any digital financial workflow": "Tout parcours financier numérique",
  "Web3 & blockchain fundamentals":
    "Notions fondamentales de Web3 et de blockchain",
  "Plain-language explanations of wallets, onchain records, transaction basics, and digital trust.":
    "Explications en langage clair sur les portefeuilles, les registres sur la chaîne, les bases des transactions et la confiance numérique.",
  "Wallet setup": "Configuration du portefeuille",
  "Wallet safety & digital security":
    "Sécurité des portefeuilles et sécurité numérique",
  "Seed phrases, scam awareness, account recovery, and safe use of supported wallets such as Valora, MiniPay, or WalletConnect-compatible options where applicable.":
    "Phrases de récupération, repérage des arnaques, récupération de compte et utilisation sécurisée des portefeuilles pris en charge, comme Valora, MiniPay ou les options compatibles avec WalletConnect, le cas échéant.",
  "Any live transaction": "Toute transaction réelle",
  "Practical Celo education": "Formation pratique sur Celo",
  "How the Celo ecosystem fits into digital payments, community services, and responsible everyday access.":
    "Le rôle de l’écosystème Celo dans les paiements numériques, les services communautaires et l’accès responsable au quotidien.",
  "Operational participation": "Participation opérationnelle",
  "Pillar 01 · Education": "Pilier 01 · Éducation",
  "Understanding comes before access": "Comprendre avant d’accéder",
  "Give communities the financial, blockchain, and digital skills they need to use digital financial services with real confidence  -  before they're ever handed a specific tool or workflow.":
    "Donner aux communautés les compétences financières, numériques et liées à la blockchain nécessaires pour utiliser les services financiers numériques en toute confiance, avant de leur confier un outil ou un parcours précis.",
  Curriculum: "Programme pédagogique",
  "Four modules, in order": "Quatre modules, dans l’ordre",
  Delivery: "Format",
  "Written, visual, and in person": "Écrit, visuel et en personne",
  "Delivered before:": "À suivre avant :",
  "Material combines written guides, visual diagrams, and in-person community sessions - deliberately not confined to a single digital channel, since not every participant has reliable connectivity at the point they need the material most.":
    "Le matériel combine des guides écrits, des schémas visuels et des séances communautaires en personne. Il ne se limite volontairement pas à un seul canal numérique, car tous les participants ne disposent pas d’une connexion fiable au moment où ils en ont le plus besoin.",
  "Measuring effectiveness": "Mesurer l’efficacité",
  "What we track": "Ce que nous suivons",
  "Number of people who complete at least one training module":
    "Nombre de personnes ayant terminé au moins un module de formation",
  "Pass rate on a basic knowledge assessment":
    "Taux de réussite à une évaluation des connaissances de base",
  "Structured community feedback collected after each session":
    "Commentaires structurés de la communauté recueillis après chaque séance",
  "Education leads into the agent network":
    "L’éducation mène au réseau d’agents",
  "Once someone completes core training, the next step is understanding how community agents put that knowledge to work.":
    "Après la formation de base, l’étape suivante consiste à comprendre comment les agents communautaires mettent ces connaissances en pratique.",
  "Meet the agent network": "Découvrir le réseau d’agents",
  "See the technology behind it": "Découvrir la technologie sous-jacente",
  "Funding Model": "Modèle de financement",
  "CeloHT's published funding model, allocation principles, and long-term sustainability approach.":
    "Le modèle de financement publié par CeloHT, ses principes d’allocation et son approche de viabilité à long terme.",
  "Security and funding": "Sécurité et financement",
  "CeloHT documents how support may reach education, agent operations, reforestation, and public infrastructure without offering a native project token or investment product.":
    "CeloHT explique comment les soutiens peuvent financer l’éducation, les opérations du réseau d’agents, le reboisement et l’infrastructure publique, sans proposer de jeton de projet ni de produit d’investissement.",
  "Published sources": "Sources de financement publiées",
  "Celo ecosystem grants and aligned programs.":
    "Subventions de l’écosystème Celo et programmes associés.",
  "Strategic partnerships tied to specific project work.":
    "Partenariats stratégiques liés à des travaux précis du projet.",
  "Voluntary community contributions.":
    "Contributions volontaires de la communauté.",
  "Direct donations routed to a specific registered project where the DApp flow supports it.":
    "Dons directs versés à un projet enregistré précis lorsque le parcours de la DApp le permet.",
  "What funding is not": "Ce que le financement n’est pas",
  "CeloHT does not raise funds by selling a native project token, running an ICO or IDO, or offering an investment product. The":
    "CeloHT ne recueille pas de fonds en vendant un jeton de projet natif, en organisant une ICO ou une IDO, ni en proposant un produit d’investissement. La",
  "is the dedicated public statement.": "est la déclaration publique dédiée.",
  "Allocation and sustainability": "Affectation et viabilité",
  "Published policy identifies education material, agent-network operations, and reforestation as core uses. The long-term direction is to reduce dependence on grants through reasonable, transparent service fees within the agent network while keeping claims tied to verified reporting.":
    "La politique publiée désigne le matériel éducatif, les opérations du réseau d’agents et le reboisement comme utilisations principales. À long terme, l’objectif est de réduire la dépendance aux subventions grâce à des frais de service raisonnables et transparents au sein du réseau, tout en fondant les déclarations sur des rapports vérifiés.",
  Accountability: "Responsabilité",
  "Financial transparency is connected to governance and public reporting. See":
    "La transparence financière est liée à la gouvernance et aux rapports publics. Consultez",
  " for the public reporting model and": "pour le modèle de rapport public et",
  " for decision responsibilities.":
    "pour connaître les responsabilités décisionnelles.",
  "Financial Transparency": "Transparence financière",
  "Risks and protections": "Risques et protections",
  Roadmap: "Feuille de route",
  Impact: "Impact",
  "How CeloHT measures success across education, the agent network, and reforestation  -  in concrete, verifiable terms.":
    "Comment CeloHT mesure les résultats de l’éducation, du réseau d’agents et du reboisement à l’aide de critères concrets et vérifiables.",
  "Public evidence, not inflated claims":
    "Des preuves publiques, pas des affirmations exagérées",
  "CeloHT measures impact in concrete, verifiable terms rather than broad claims. Real public reporting only appears when there is an official reporting period and supporting evidence.":
    "CeloHT mesure l’impact à l’aide de critères concrets et vérifiables plutôt que de déclarations générales. Les rapports publics ne sont publiés que pour une période officielle et lorsqu’ils sont étayés par des preuves.",
  "Current phase": "Phase actuelle",
  "Foundation, 2026": "Fondation, 2026",
  "Current roadmap phase": "Phase actuelle de la feuille de route",
  "Pilot region": "Région pilote",
  "Curriculum language": "Langue du programme",
  "Permanent pillars": "Piliers permanents",
  "What we measure": "Ce que nous mesurons",
  "Training completion and participation records":
    "Dossiers de participation et d’achèvement des formations",
  "Knowledge-check results and learning progress":
    "Résultats des évaluations et progression de l’apprentissage",
  "Session feedback and material relevance":
    "Commentaires sur les séances et pertinence du matériel",
  "Onboarding and training status": "État de l’intégration et de la formation",
  "Service-related activity and local support patterns":
    "Activités liées aux services et formes de soutien local",
  "Retention and operational quality over time":
    "Fidélisation et qualité opérationnelle au fil du temps",
  "Planting records and supporting evidence":
    "Registres de plantation et preuves à l’appui",
  "Verification status and monitoring observations":
    "État de la vérification et observations de suivi",
  "Public reporting tied to official reporting periods":
    "Rapports publics associés aux périodes officielles",
  "Public reporting": "Rapports publics",
  "Starting in Phase 3": "À partir de la phase 3",
  "CeloHT commits to an annual transparency and impact report covering all three pillars, in addition to recurring monthly community updates. See":
    "CeloHT s’engage à publier un rapport annuel de transparence et d’impact couvrant les trois piliers, en plus de mises à jour communautaires mensuelles. Consultez",
  "for how we report, and": "pour comprendre nos rapports, et",
  "for the timeline.": "pour connaître le calendrier.",
  "Follow along as numbers become real":
    "Suivez les progrès au fil des résultats",
  "Impact data will populate this page as programs move from pilot to verified practice.":
    "Les données d’impact apparaîtront ici à mesure que les programmes passeront de la phase pilote à des pratiques vérifiées.",
  "See how we report": "Découvrir nos méthodes de rapport",
  Transparency: "Transparence",
  "Radical transparency isn't a slogan here  -  it's a mechanism":
    "Ici, la transparence radicale n’est pas un slogan : c’est un mécanisme",
  "An organization asking communities to trust it with financial education should be auditable, not opaque. Here's specifically how we keep it that way.":
    "Une organisation qui demande aux communautés de lui confier leur éducation financière doit être vérifiable, et non opaque. Voici comment nous veillons concrètement à cela.",
  "What's public today": "Ce qui est public aujourd’hui",
  "Open by default": "Ouvert par défaut",
  "Public repositories covering the core project, website, dApp, infrastructure, governance, research, and documentation":
    "Dépôts publics couvrant le projet principal, le site, la DApp, l’infrastructure, la gouvernance, la recherche et la documentation",
  "Automated checks used for delivery quality and security":
    "Vérifications automatisées de la qualité et de la sécurité des livraisons",
  "All Pull Request and Issue history":
    "Historique complet des demandes de tirage et des problèmes",
  "Governance decisions, discussed publicly before being applied":
    "Décisions de gouvernance discutées publiquement avant leur mise en œuvre",
  "Every smart contract’s source code and test suite":
    "Code source et suite de tests de chaque contrat intelligent",
  "Infrastructure register": "Registre de l’infrastructure",
  "Inspect the public system": "Examiner le système public",
  "Projects and infrastructure are listed with their role and maturity so that a repository is not mistaken for a production guarantee. Live data, deployment evidence, and credentials remain separate concerns.":
    "Les projets et l’infrastructure sont présentés avec leur rôle et leur niveau de maturité afin qu’un dépôt ne soit pas pris pour une garantie de mise en production. Les données en direct, les preuves de déploiement et les identifiants restent des éléments distincts.",
  "View Projects & Public Infrastructure":
    "Voir les projets et l’infrastructure publique",
  "Inspect the GitHub organization": "Examiner l’organisation GitHub",
  "Reporting cadence": "Fréquence des rapports",
  "Two recurring commitments": "Deux engagements récurrents",
  "Monthly community updates": "Mises à jour communautaires mensuelles",
  "A recurring, dated summary of progress across all three pillars, shared through our social channels and repositories.":
    "Un bilan daté et régulier des progrès des trois piliers, diffusé sur nos réseaux sociaux et dans nos dépôts.",
  "Annual transparency & impact report":
    "Rapport annuel de transparence et d’impact",
  "Starting in Phase 3 of our roadmap: a published, dated report covering education, agent network, and reforestation metrics together.":
    "À partir de la phase 3 de la feuille de route : un rapport daté et publié réunissant les indicateurs de l’éducation, du réseau d’agents et du reboisement.",
  "Financial transparency": "Transparence financière",
  "No token, no hidden allocation": "Pas de jeton, pas d’affectation cachée",
  "CeloHT is a community-driven initiative, not a company issuing equity or promising returns, and it has never created a token. Funding comes from ecosystem grants, partnerships, and voluntary community contributions - see our":
    "CeloHT est une initiative communautaire, et non une entreprise qui émet des parts ou promet des rendements; elle n’a jamais créé de jeton. Son financement provient de subventions de l’écosystème, de partenariats et de contributions volontaires de la communauté. Consultez notre",
  "public documentation": "documentation publique",
  "for the funding model documented alongside the codebase.":
    "pour connaître le modèle de financement documenté avec le code source.",
  "See what we've committed to": "Voir nos engagements",
  "Our roadmap lists dated milestones and honest status markers  -  done, in progress, or planned.":
    "Notre feuille de route présente des jalons datés et des statuts sincères : terminé, en cours ou prévu.",
  "View the roadmap": "Voir la feuille de route",
  "Read our values": "Lire nos valeurs",
  "Funding model and grant or partnership support":
    "Modèle de financement et soutien par des subventions ou des partenariats",
  "Donation flows and project-level allocation where applicable":
    "Parcours des dons et affectation par projet, le cas échéant",
  "Expense categories and operational disclosure in public summaries":
    "Catégories de dépenses et informations opérationnelles dans les bilans publics",
  "Public approval and decision processes for significant use of funds":
    "Approbation publique et processus décisionnels pour l’utilisation importante de fonds",
  "Conflict-of-interest controls and responsible governance":
    "Mesures de prévention des conflits d’intérêts et gouvernance responsable",
  Financial: "Finances",
  "Clear public reporting without sharing sensitive private detail":
    "Des rapports publics clairs sans divulguer de détails privés sensibles",
  "CeloHT is not a token project and does not promise financial returns. This page explains how the organization addresses funding, donations, and allocation in a way that is understandable and accountable.":
    "CeloHT n’est pas un projet de jeton et ne promet aucun rendement financier. Cette page explique comment l’organisation aborde le financement, les dons et leur affectation de manière compréhensible et responsable.",
  "What this includes": "Ce que cela comprend",
  "The public-facing model": "Le modèle public",
  "Key principle": "Principe essentiel",
  "No hidden allocation": "Aucune affectation cachée",
  "Transparency is more important than perfect reporting in one moment. The goal is to make the logic of funding and allocation understandable to ordinary users, even when a project does not publish every internal financial detail in public.":
    "La transparence compte davantage qu’un rapport parfait à un instant donné. L’objectif est de rendre la logique du financement et de son affectation compréhensible, même si le projet ne publie pas tous ses détails financiers internes.",
  "That means distinguishing between genuinely public information, operationally sensitive information, and future reporting priorities. CeloHT does not invent revenue, user growth, or treasury figures it cannot verify.":
    "Cela implique de distinguer les informations réellement publiques, les informations sensibles sur le plan opérationnel et les priorités futures de publication. CeloHT n’invente aucun chiffre de revenus, de croissance des utilisateurs ou de trésorerie qu’elle ne peut vérifier.",
  "Need the governance context?": "Besoin du contexte de gouvernance ?",
  "Budgeting, decision-making, and public accountability are tied directly to the project’s governance model.":
    "La budgétisation, la prise de décision et la responsabilité publique sont directement liées au modèle de gouvernance du projet.",
  "On-chain Transparency": "Transparence sur la chaîne",
  "Smart contract deployment and verification where confirmed":
    "Déploiement et vérification des contrats intelligents lorsque cela est confirmé",
  "Wallet transactions that are publicly visible on the Celo network":
    "Transactions de portefeuille visibles publiquement sur le réseau Celo",
  "Public donation flows when publicly verifiable":
    "Parcours publics des dons lorsqu’ils sont vérifiables publiquement",
  "Impact records where they are transparently published":
    "Registres d’impact lorsqu’ils sont publiés de façon transparente",
  "Governance records when available and published":
    "Registres de gouvernance lorsqu’ils sont disponibles et publiés",
  "On-chain": "Sur la chaîne",
  "On-chain transparency": "Transparence sur la chaîne",
  "Public records, when the data is genuinely public":
    "Des registres publics, lorsque les données sont réellement publiques",
  "CeloHT’s transparency model relies on public accountability and honest clarity about what is independently verifiable versus what remains off-chain or unpublished.":
    "Le modèle de transparence de CeloHT repose sur la responsabilité publique et une distinction claire entre ce qui peut être vérifié indépendamment et ce qui reste hors chaîne ou non publié.",
  "What is verifiable": "Ce qui est vérifiable",
  "Independent checks we can point to":
    "Vérifications indépendantes accessibles",
  "Important caveat": "Réserve importante",
  "Not everything is public by default": "Tout n’est pas public par défaut",
  "Some actions are inherently public on a blockchain, but not every project decision, personal record, or operational detail is intended for public disclosure. Transparent governance means publishing what can be responsibly shared without exposing sensitive information or creating security risks.":
    "Certaines actions sont nécessairement publiques sur une blockchain, mais toutes les décisions du projet, les données personnelles ou les informations opérationnelles ne sont pas destinées à être divulguées. Une gouvernance transparente consiste à publier ce qui peut l’être de manière responsable, sans exposer d’informations sensibles ni créer de risques de sécurité.",
  "The project does not claim on-chain data where it has not been published or verified. Where addresses or explorer links are not yet confirmed, this website will clearly state that the information is pending publication rather than inventing it.":
    "Le projet ne prétend pas disposer de données sur la chaîne qui n’ont pas été publiées ou vérifiées. Tant que les adresses ou les liens vers un explorateur ne sont pas confirmés, le site indiquera clairement que leur publication est en attente plutôt que de les inventer.",
  "Need the broader accountability framework?":
    "Besoin du cadre général de responsabilité ?",
  "Financial transparency, governance, and security practices are all part of the same public accountability model.":
    "La transparence financière, la gouvernance et les pratiques de sécurité font toutes partie du même modèle de responsabilité publique.",
  "Read financial transparency": "Lire la page sur la transparence financière",
  "Visit security": "Consulter la page sur la sécurité",
  Security: "Sécurité",
  "How to report a vulnerability, and the security practices behind CeloHT's repositories.":
    "Comment signaler une vulnérabilité et quelles pratiques de sécurité protègent les dépôts CeloHT.",
  "Report privately, never in a public issue":
    "Signaler en privé, jamais dans un problème public",
  "These are the website's main protections and the confidential way to report a problem.":
    "Voici les principales protections du site et la procédure confidentielle pour signaler un problème.",
  Reporting: "Signalement",
  "Where to send a vulnerability report": "Où signaler une vulnérabilité",
  "Email:": "Courriel :",
  "For a sensitive issue, use the private address above and never share personal data, a private key, or a recovery phrase.":
    "Pour un problème sensible, utilisez l’adresse privée ci-dessus et ne communiquez jamais de données personnelles, de clé privée ou de phrase de récupération.",
  "This website": "Ce site",
  Practices: "Pratiques",
  "Security headers are configured for supported hosts; static hosting uses the public host policy in":
    "Les en-têtes de sécurité sont configurés pour les hébergeurs pris en charge; l’hébergement statique utilise la politique publique de l’hébergeur dans",
  "No secrets committed - environment variables only":
    "Aucun secret n’est intégré au dépôt : seules des variables d’environnement sont utilisées",
  "Dependency and repository security practices are documented in the public GitHub organization and repository policies.":
    "Les pratiques de sécurité des dépendances et des dépôts sont documentées dans l’organisation GitHub publique et les politiques des dépôts.",
  "The dApp and contracts": "La DApp et les contrats",
  "OpenZeppelin’s audited AccessControl, Pausable, and ReentrancyGuard base contracts":
    "Contrats de base AccessControl, Pausable et ReentrancyGuard audités d’OpenZeppelin",
  "DonationManager’s platform fee is hard-capped at 5% directly in the contract code":
    "Les frais de plateforme de DonationManager sont plafonnés à 5 % directement dans le code du contrat",
  "Contract deployment and test claims are maintained in the dedicated smart-contract repository, not represented as website activity.":
    "Les informations sur le déploiement des contrats et les tests sont conservées dans le dépôt dédié aux contrats intelligents; elles ne sont pas présentées comme des activités du site.",
  "User protection": "Protection des utilisateurs",
  "Simple, verifiable rules": "Des règles simples et vérifiables",
  "CeloHT never asks for a recovery phrase, private key, or password. The":
    "CeloHT ne demande jamais de phrase de récupération, de clé privée ni de mot de passe. Les pages",
  Contact: "Contact",
  " show the right channels for each request.":
    " indiquent les bons canaux selon la demande.",
  "Risks and Protections": "Risques et protections",
  "The main user, wallet, smart-contract, and adoption risks CeloHT documents and the protections around them.":
    "Les principaux risques liés aux utilisateurs, aux portefeuilles, aux contrats intelligents et à l’adoption que CeloHT documente, ainsi que les mesures de protection associées.",
  "CeloHT is built around financial and blockchain tools that carry real risks. Clear education, cautious product claims, and private vulnerability reporting are part of the protection model.":
    "CeloHT s’appuie sur des outils financiers et blockchain qui comportent de vrais risques. Une éducation claire, des déclarations prudentes sur les produits et le signalement privé des vulnérabilités font partie du modèle de protection.",
  "Wallet and user risk": "Risques liés aux portefeuilles et aux utilisateurs",
  "A lost seed phrase, leaked private key, phishing message, or mistaken transaction can cause irreversible loss. CeloHT never asks for wallet secrets and directs sensitive security reports to":
    "La perte d’une phrase de récupération, la divulgation d’une clé privée, un message d’hameçonnage ou une transaction erronée peuvent entraîner des pertes irréversibles. CeloHT ne demande jamais les secrets d’un portefeuille et dirige les signalements de sécurité sensibles vers",
  "Smart-contract and network risk": "Risques liés aux contrats et au réseau",
  "Protection practices": "Pratiques de protection",
  "Automated typecheck, lint, tests, and build verification in the project workflow; additional host or repository controls should be verified in the relevant public configuration.":
    "Vérifications automatisées des types, du lint, des tests et de la compilation dans le flux de travail du projet; les contrôles supplémentaires de l’hébergeur ou du dépôt doivent être vérifiés dans la configuration publique correspondante.",
  "Continue to the full policy": "Consulter la politique complète",
  "Funding model": "Modèle de financement",
  "Open Source": "Open source",
  "CeloHT Open Source | Official Public Documentation & Transparency Center":
    "Open source CeloHT | Centre officiel de documentation publique et de transparence",
  "Explore CeloHT's open-source code, governance, research, and public infrastructure rooted in Haiti and designed for practical real-world access.":
    "Découvrez le code open source, la gouvernance, la recherche et l’infrastructure publique de CeloHT, ancrés en Haïti et conçus pour un accès pratique dans le monde réel.",
  "CeloHT Open Source": "Open source CeloHT",
  "CeloHT's public code, documentation, governance, research, and infrastructure ecosystem.":
    "L’écosystème public de code, de documentation, de gouvernance, de recherche et d’infrastructure de CeloHT.",
  "Open by design. Documented for transparency. Built for long-term public value.":
    "Ouvert par conception. Documenté pour la transparence. Conçu pour une valeur publique durable.",
  "CeloHT develops and documents its public infrastructure, research, policies and ecosystem resources through an open and transparent model designed to make the project understandable, inspectable and accountable.":
    "CeloHT développe et documente son infrastructure publique, ses recherches, ses politiques et les ressources de son écosystème selon un modèle ouvert et transparent qui rend le projet compréhensible, vérifiable et responsable.",
  "Explore Public Resources →": "Explorer les ressources publiques →",
  "Read the Documentation": "Lire la documentation",
  "Our Open Source Principles": "Nos principes open source",
  "Standards guiding our work": "Les normes qui guident notre travail",
  "What We Make Public": "Ce que nous rendons public",
  "Nine areas of public transparency": "Neuf domaines de transparence publique",
  "CeloHT maintains a public ecosystem of code, documentation, research, and infrastructure. Each project serves a specific role and carries a status designation indicating its current state.":
    "CeloHT maintient un écosystème public de code, de documentation, de recherche et d’infrastructure. Chaque projet a un rôle précis et un statut indiquant son état actuel.",
  "The public stack": "La pile publique",
  "Explore the ecosystem by layer": "Explorer les couches de l’écosystème",
  "View repository": "Voir le dépôt",
  "Repository presence is not a production claim":
    "La présence d’un dépôt ne garantit pas une mise en production",
  "“Live” means the repository is an active public reference or operating public layer. “In development” identifies infrastructure that is being built or verified and should not be read as a promise of production availability. Pilot and planned work are labeled separately as it matures.":
    "« En ligne » signifie que le dépôt est une référence publique active ou une couche publique opérationnelle. « En développement » désigne une infrastructure en cours de construction ou de vérification et ne garantit pas sa disponibilité en production. Les projets pilotes et les travaux prévus sont indiqués séparément à mesure qu’ils évoluent.",
  "Read the project context": "Lire le contexte du projet",
  "The Open Source center connects these repositories to CeloHT's policies, governance, research, and transparency commitments.":
    "Le centre open source relie ces dépôts aux politiques, à la gouvernance, à la recherche et aux engagements de transparence de CeloHT.",
  "Open Source center": "Centre open source",
  "Visit the GitHub organization": "Visiter l’organisation GitHub",
  "CeloHT is more than a website or a dApp.":
    "CeloHT est bien plus qu’un site ou une DApp.",
  "CeloHT is built as an open-source ecosystem of public software, applications, and infrastructure. Its work is rooted in Haiti and designed around practical real-world access, while its open architecture can evolve beyond a single geography. Each repository has a defined role and an honest maturity label.":
    "CeloHT est un écosystème open source de logiciels, d’applications et d’infrastructures publics. Son travail est ancré en Haïti et conçu pour un accès concret, tandis que son architecture ouverte peut évoluer au-delà d’une seule région. Chaque dépôt a un rôle défini et un niveau de maturité présenté honnêtement.",
  "Status language": "Définition des statuts",
  "Projects & Public Infrastructure": "Projets et infrastructure publique",
  "Explore the public repositories and infrastructure that make up the CeloHT open-source ecosystem.":
    "Découvrez les dépôts publics et l’infrastructure qui composent l’écosystème open source de CeloHT.",
  "Core & Public Layer": "Noyau et couche publique",
  "Production Infrastructure": "Infrastructure de production",
  "Governance, Research & Ecosystem": "Gouvernance, recherche et écosystème",
  Live: "En ligne",
  "In development": "En développement",
  Planned: "Prévu",
  Pilot: "Projet pilote",
  Archived: "Archivé",
  Role: "Rôle",
  Operational: "Opérationnel",
  Completed: "Terminé",
  Active: "Actif",
  "Near-Term": "À court terme",
  "Long-Term": "À long terme",
  "Brand Resources": "Ressources de marque",
  "Official visual identity and media":
    "Identité visuelle officielle et médias",
  "Public Resources Directory": "Répertoire des ressources publiques",
  "Where to find information": "Où trouver l’information",
  "Complete directory of public CeloHT information. All resources are internal to the CeloHT website and do not require external navigation.":
    "Répertoire complet des informations publiques de CeloHT. Toutes les ressources se trouvent sur le site CeloHT et ne nécessitent aucune navigation externe.",
  "Ready to explore CeloHT's public infrastructure?":
    "Prêt à explorer l’infrastructure publique de CeloHT ?",
  "Everything you need to understand CeloHT's open development, transparency, and public resources is available here. No GitHub account required.":
    "Tout ce qu’il faut pour comprendre le développement ouvert, la transparence et les ressources publiques de CeloHT se trouve ici. Aucun compte GitHub n’est requis.",
  "Explore Public Resources": "Explorer les ressources publiques",
  "Read Full Documentation": "Lire la documentation complète",
  "CeloHT's governance is public and documented. Organizational structure, decision-making principles, and governance frameworks are maintained in public repositories and accessible through CeloHT's official documentation.":
    "La gouvernance de CeloHT est publique et documentée. La structure organisationnelle, les principes décisionnels et les cadres de gouvernance sont conservés dans des dépôts publics et accessibles dans la documentation officielle de CeloHT.",
  "Transparency is not optional at CeloHT. We distinguish current work from planned work, maintain public documentation, and preserve a history of decisions and organizational development.":
    "La transparence est indispensable chez CeloHT. Nous distinguons le travail en cours du travail prévu, maintenons une documentation publique et conservons l’historique des décisions et de l’évolution organisationnelle.",
  "CeloHT documents its security practices and maintains a responsible disclosure process for vulnerability reporting. Security information is publicly available to enable community review and verification.":
    "CeloHT documente ses pratiques de sécurité et dispose d’une procédure de divulgation responsable des vulnérabilités. Les informations de sécurité sont publiques afin que la communauté puisse les examiner et les vérifier.",
  "Public security practices and responsible disclosure":
    "Pratiques de sécurité publiques et divulgation responsable",
  "Technical analysis and evidence-based work":
    "Analyse technique et travail fondé sur des preuves",
  "CeloHT publishes research papers, technical specifications, RFCs, and evidence-based analysis. Research is organized and made accessible through public repositories and documentation.":
    "CeloHT publie des articles de recherche, des spécifications techniques, des RFC et des analyses fondées sur des preuves. Les recherches sont organisées et accessibles dans des dépôts publics et la documentation.",
  "Explore Research Repository →": "Explorer le dépôt de recherche →",
  "Celo and Valora are our current standard, but we’re aware the crypto ecosystem keeps evolving. Any change to this foundational technology has to go through our governance process and be documented publicly.":
    "Celo et Valora sont actuellement nos standards, mais nous savons que l’écosystème des cryptomonnaies continue d’évoluer. Tout changement apporté à cette technologie fondamentale doit suivre notre processus de gouvernance et être documenté publiquement.",
  Modularity: "Modularité",
  Interoperability: "Interopérabilité",
  "Non-Custodial Design": "Conception sans dépositaire",
  "Upgrade Discipline": "Discipline de mise à niveau",
  "CeloHT smart contract layer connected to six protocol components":
    "Couche de contrats intelligents CeloHT reliée à six composants du protocole",
  "Smart Contract Layer": "Couche de contrats intelligents",
  "CeloHT Smart Contracts": "Contrats intelligents de CeloHT",
  "CeloHT Users": "Utilisateurs de CeloHT",
  Wallets: "Portefeuilles",
  "CeloHT uses smart contracts as a programmable infrastructure layer for coordinating digital payments, agent-based services, education initiatives, donations, and impact-oriented activities. The architecture is designed to provide transparent, verifiable, and permission-aware interactions onchain.":
    "CeloHT utilise les contrats intelligents comme couche d’infrastructure programmable pour coordonner les paiements numériques, les services assurés par des agents, les initiatives éducatives, les dons et les activités axées sur l’impact. L’architecture vise à fournir des interactions transparentes, vérifiables et soumises à des autorisations sur la chaîne.",
  "Modular by design": "Modulaire par conception",
  "Permission-aware": "Avec gestion des autorisations",
  "User / Agent": "Utilisateur / Agent",
  "CeloHT Application": "Application CeloHT",
  Wallet: "Portefeuille",
  "Celo Network": "Réseau Celo",
  "Onchain Events & Records": "Événements et registres sur la chaîne",
  Community: "Communauté",
  Services: "Services",
  "Security is treated as a core architectural concern. The contract layer uses explicit roles and bounded responsibilities, with test-driven contract development supporting review of behavior and invariants. Critical production contracts should be designed for independent security review and audit; this architecture overview does not claim that such a review has occurred.":
    "La sécurité est un enjeu central de l’architecture. La couche de contrats utilise des rôles explicites et des responsabilités limitées; le développement guidé par les tests permet d’examiner le comportement et les invariants. Les contrats critiques destinés à la production devraient faire l’objet d’un examen et d’un audit de sécurité indépendants; cette présentation ne prétend pas qu’un tel examen a eu lieu.",
  "Blockchain transactions provide publicly verifiable records of contract interactions. The architecture can support transparent application and impact records without relying on private reporting alone.":
    "Les transactions blockchain fournissent des traces vérifiables publiquement des interactions avec les contrats. L’architecture peut soutenir des registres transparents sur les applications et l’impact, sans s’appuyer uniquement sur des rapports privés.",
  "Separating components allows CeloHT to evolve individual services without unnecessarily coupling every application feature to a single contract. Each domain can retain a clear responsibility while sharing a coherent access-control and payment model.":
    "La séparation des composants permet à CeloHT de faire évoluer chaque service sans rattacher inutilement toutes les fonctions de l’application à un seul contrat. Chaque domaine conserve une responsabilité claire tout en partageant un modèle cohérent de contrôle d’accès et de paiement.",
  "CeloHT DApp / Applications": "DApp CeloHT / Applications",
  "CeloHT Smart Contract Layer": "Couche de contrats intelligents CeloHT",
  "USDm / CELO ecosystem infrastructure":
    "Infrastructure de l’écosystème USDm / CELO",
  "Designed to connect CeloHT's real-world initiatives with programmable blockchain infrastructure.":
    "Conçu pour relier les initiatives concrètes de CeloHT à une infrastructure blockchain programmable.",
  "Explore the CeloHT Smart Contract Code":
    "Explorer le code des contrats intelligents CeloHT",
  "Explore the open-source smart-contract architecture and implementation.":
    "Explorer l’architecture et la mise en œuvre open source des contrats intelligents.",
  "Explore the DApp": "Découvrir la DApp",
  "View the Smart Contracts Repository":
    "Voir le dépôt des contrats intelligents",
  "Service payments": "Paiements de services",
  DApp: "DApp",
  "for the public reporting model and": "pour le modèle de rapport public et",
  Governance: "Gouvernance",
  "for decision responsibilities.":
    "pour connaître les responsabilités décisionnelles.",
  "How CeloHT documents decisions, reports progress, and keeps its governance and finances auditable.":
    "Comment CeloHT documente ses décisions, rend compte de ses progrès et assure la vérifiabilité de sa gouvernance et de ses finances.",
  "How CeloHT explains its funding model, donation flows, allocation, and public accountability without exposing sensitive private information.":
    "Comment CeloHT explique son modèle de financement, le parcours des dons, leur affectation et sa responsabilité publique sans révéler d’informations privées sensibles.",
  "What CeloHT can verify on-chain and how public blockchain records support auditability and trust.":
    "Ce que CeloHT peut vérifier sur la chaîne et comment les registres publics de la blockchain renforcent la vérifiabilité et la confiance.",
  "for reporting instructions and the":
    "pour les consignes de signalement et la",
  "for project boundaries.": "pour connaître les limites du projet.",
  "show the right channels for each request.":
    "indiquent les bons canaux selon la demande.",
  "The CeloHT ecosystem": "L’écosystème CeloHT",
  "Public accountability and decision-making":
    "Responsabilité publique et prise de décision",
  "How we maintain public accountability":
    "Comment nous assurons la responsabilité publique",
  Research: "Recherche",
  Policies: "Politiques",
  "Code of Conduct": "Code de conduite",
  "In Development": "En développement",
  "Public rules and frameworks": "Règles et cadres publics",
  "CeloHT maintains public policies governing governance, security, privacy, accessibility, community standards, and other relevant areas. These policies are regularly reviewed and updated to reflect the project's evolution.":
    "CeloHT maintient des politiques publiques portant sur la gouvernance, la sécurité, la confidentialité, l’accessibilité, les normes communautaires et d’autres domaines pertinents. Elles sont régulièrement révisées et mises à jour pour refléter l’évolution du projet.",
  "Public development direction": "Orientation publique du développement",
  "CeloHT maintains a public roadmap distinguishing completed work, current work, near-term plans, and longer-term vision. This allows the community to understand our development direction and progress.":
    "CeloHT tient une feuille de route publique qui distingue les travaux terminés, en cours, prévus à court terme et la vision à plus long terme. La communauté peut ainsi comprendre notre orientation et nos progrès.",
  "CeloHT's brand resources, including logos, visual identity, typography, and brand story, are publicly available for reference and approved uses.":
    "Les ressources de marque de CeloHT — logos, identité visuelle, typographie et récit de marque — sont accessibles au public pour consultation et utilisation autorisée.",
  "Important public information is documented and made accessible.":
    "Les informations publiques importantes sont documentées et rendues accessibles.",
  Verifiability: "Vérifiabilité",
  "Public claims should be supported by information that can be independently examined.":
    "Les déclarations publiques doivent être étayées par des informations pouvant être examinées indépendamment.",
  "Project decisions, policies and development status should be clearly documented.":
    "Les décisions, les politiques et l’état d’avancement du projet doivent être clairement documentés.",
  "Important knowledge should exist in durable public documentation.":
    "Les connaissances importantes doivent être consignées dans une documentation publique pérenne.",
  "Open Development": "Développement ouvert",
  "The project should distinguish publicly between current work, planned work and completed work.":
    "Le projet doit distinguer publiquement les travaux en cours, prévus et terminés.",
  "Long-Term Sustainability": "Viabilité à long terme",
  "Public documentation and infrastructure should remain understandable and maintainable over time.":
    "La documentation et l’infrastructure publiques doivent rester compréhensibles et faciles à maintenir au fil du temps.",
  "Source Code": "Code source",
  "Public software and technical infrastructure.":
    "Logiciels publics et infrastructure technique.",
  "Architecture, technical references, educational resources and project documentation.":
    "Architecture, références techniques, ressources pédagogiques et documentation du projet.",
  "Public governance principles, decision frameworks and organizational documentation.":
    "Principes de gouvernance publique, cadres décisionnels et documentation organisationnelle.",
  "Security policies, responsible disclosure and security practices.":
    "Politiques de sécurité, divulgation responsable et pratiques de sécurité.",
  "Technical research, specifications, analysis and evidence-based work.":
    "Recherche technique, spécifications, analyses et travaux fondés sur des preuves.",
  "Educational resources related to blockchain, digital finance and CeloHT programs.":
    "Ressources pédagogiques sur la blockchain, la finance numérique et les programmes CeloHT.",
  "Public rules covering governance, security, privacy, accessibility and other relevant areas.":
    "Règles publiques couvrant la gouvernance, la sécurité, la confidentialité, l’accessibilité et d’autres domaines pertinents.",
  "Public development direction and project planning.":
    "Orientation publique du développement et planification du projet.",
  "Official visual identity, brand story and public media resources.":
    "Identité visuelle officielle, récit de marque et ressources médiatiques publiques.",
  "Flagship CeloHT repository containing the project's institutional context, governance, technical direction, policies, roadmap, and ecosystem documentation.":
    "Dépôt phare de CeloHT présentant le contexte institutionnel du projet, sa gouvernance, son orientation technique, ses politiques, sa feuille de route et la documentation de son écosystème.",
  "Core project and institutional reference":
    "Projet principal et référence institutionnelle",
  "Official public website for CeloHT, providing the public information, transparency, documentation, ecosystem and community communication layer.":
    "Site Web public officiel de CeloHT, qui fournit la couche d’information publique, de transparence, de documentation, d’écosystème et de communication communautaire.",
  "Public information layer": "Couche d’information publique",
  "Central technical documentation covering architecture, governance, APIs, developer resources, education, research, policies and ecosystem documentation.":
    "Documentation technique centrale sur l’architecture, la gouvernance, les API, les ressources pour les développeurs, l’éducation, la recherche, les politiques et l’écosystème.",
  "Technical knowledge base": "Base de connaissances techniques",
  "CeloHT's public application layer connecting users with education, digital payments, wallet functionality, agent infrastructure and ecosystem services.":
    "Couche applicative publique de CeloHT reliant les utilisateurs à l’éducation, aux paiements numériques, aux fonctions de portefeuille, à l’infrastructure des agents et aux services de l’écosystème.",
  "Public application layer": "Couche applicative publique",
  "Experimental interactive demonstration of CeloHT workflows, interfaces and ecosystem concepts.":
    "Démonstration interactive expérimentale des parcours, interfaces et concepts de l’écosystème CeloHT.",
  "Experimental demonstration": "Démonstration expérimentale",
  "Backend service layer providing authenticated APIs and application services connecting the CeloHT frontend, data layer and blockchain infrastructure.":
    "Couche de services dorsaux fournissant des API authentifiées et reliant l’interface CeloHT, la couche de données et l’infrastructure blockchain.",
  "Backend application infrastructure": "Infrastructure applicative dorsale",
  "Blockchain indexing infrastructure responsible for processing relevant Celo network activity and making indexed data available to CeloHT application services.":
    "Infrastructure d’indexation blockchain chargée de traiter l’activité pertinente du réseau Celo et de rendre les données indexées accessibles aux services applicatifs CeloHT.",
  "Blockchain data infrastructure": "Infrastructure de données blockchain",
  "Persistent data infrastructure containing database schema, migrations, Row Level Security and supporting data-layer configuration for CeloHT services.":
    "Infrastructure de données persistantes comprenant le schéma de base de données, les migrations, la sécurité au niveau des lignes (RLS) et la configuration de la couche de données des services CeloHT.",
  "Persistent data layer": "Couche de données persistantes",
  "Administrative interface for authorized CeloHT operators and governance-controlled operational workflows.":
    "Interface administrative destinée aux opérateurs autorisés de CeloHT et aux parcours opérationnels encadrés par la gouvernance.",
  "Administrative operations layer": "Couche des opérations administratives",
  "On-chain smart contract infrastructure supporting CeloHT programs and blockchain-integrated functionality.":
    "Infrastructure de contrats intelligents sur la chaîne soutenant les programmes CeloHT et les fonctionnalités intégrées à la blockchain.",
  "On-chain infrastructure": "Infrastructure sur la chaîne",
  "Dedicated governance infrastructure for CeloHT decision-making, proposals, authorization, governance workflows and community-controlled operations.":
    "Infrastructure de gouvernance dédiée aux décisions, propositions, autorisations, parcours de gouvernance et opérations contrôlées par la communauté de CeloHT.",
  "Governance infrastructure": "Infrastructure de gouvernance",
  "Public research repository containing technical research, specifications, RFCs, security analysis and evidence-based work related to the CeloHT ecosystem.":
    "Dépôt public de recherche regroupant des études techniques, des spécifications, des RFC, des analyses de sécurité et des travaux fondés sur des preuves concernant l’écosystème CeloHT.",
  "Research and technical analysis": "Recherche et analyse technique",
  "Official visual identity, logos, typography, colors, brand guidelines and approved visual resources.":
    "Identité visuelle officielle, logos, typographie, couleurs, directives de marque et ressources visuelles autorisées.",
  "Brand and visual infrastructure": "Infrastructure de marque et visuelle",
  "Public institutional and ecosystem information resource explaining the CeloHT project, its model, development, infrastructure and opportunities for ecosystem support.":
    "Ressource publique sur l’institution et l’écosystème présentant le projet CeloHT, son modèle, son développement, son infrastructure et les possibilités de le soutenir.",
  "Institutional and ecosystem resource":
    "Ressource institutionnelle et de l’écosystème",
  "Organization-wide GitHub community health files, contribution standards, security policies, issue templates and repository governance defaults.":
    "Fichiers GitHub de santé communautaire à l’échelle de l’organisation, normes de contribution, politiques de sécurité, modèles de problèmes et paramètres de gouvernance des dépôts.",
  "Organization-level open-source infrastructure":
    "Infrastructure open source à l’échelle de l’organisation",
  "How the public CeloHT ecosystem is structured.":
    "Structure de l’écosystème public CeloHT.",
  "System Architecture": "Architecture du système",
  "Technical Documentation": "Documentation technique",
  "Technical concepts and implementation documentation.":
    "Concepts techniques et documentation de mise en œuvre.",
  "API Reference": "Référence de l’API",
  "Governance Documentation": "Documentation de gouvernance",
  "Public governance information.":
    "Informations publiques sur la gouvernance.",
  "Governance Framework": "Cadre de gouvernance",
  "Security Documentation": "Documentation de sécurité",
  "Security policies and procedures.": "Politiques et procédures de sécurité.",
  "Educational resources.": "Ressources pédagogiques.",
  "Education Resources": "Ressources pédagogiques",
  "Research and technical analysis.": "Recherche et analyse technique.",
  "Research Repository": "Dépôt de recherche",
  "Organizational Structure": "Structure organisationnelle",
  "CeloHT's organization is documented in the public governance repository.":
    "L’organisation de CeloHT est documentée dans le dépôt public de gouvernance.",
  "Decision-Making Principles": "Principes décisionnels",
  "Public principles guide decision-making and organizational evolution.":
    "Des principes publics guident la prise de décision et l’évolution de l’organisation.",
  "Full governance documentation is publicly available.":
    "La documentation complète sur la gouvernance est accessible au public.",
  "Project Transparency": "Transparence du projet",
  "Current work is distinguished from planned work and completed work.":
    "Les travaux en cours sont distingués des travaux prévus et terminés.",
  "Documentation Transparency": "Transparence de la documentation",
  "Important project documentation is publicly accessible.":
    "La documentation importante du projet est accessible au public.",
  "Development Transparency": "Transparence du développement",
  "Public project status and development history are available.":
    "L’état public du projet et l’historique de son développement sont accessibles.",
  "Policy Transparency": "Transparence des politiques",
  "Relevant policies are accessible to the public.":
    "Les politiques pertinentes sont accessibles au public.",
  "Vulnerability Reporting": "Signalement des vulnérabilités",
  "Public security reporting and handling procedures.":
    "Procédures publiques de signalement et de traitement des problèmes de sécurité.",
  "Responsible disclosure process for security vulnerabilities.":
    "Procédure de divulgation responsable des vulnérabilités de sécurité.",
  "Wallet Safety": "Sécurité des portefeuilles",
  "Security resources for users.":
    "Ressources de sécurité pour les utilisateurs.",
  "Smart Contract Security": "Sécurité des contrats intelligents",
  "Smart contract security practices and documentation.":
    "Pratiques de sécurité et documentation des contrats intelligents.",
  "Dependency Security": "Sécurité des dépendances",
  "Dependency management and security practices.":
    "Gestion des dépendances et pratiques de sécurité.",
  "Governance Policy": "Politique de gouvernance",
  "Public governance framework and decision-making processes.":
    "Cadre public de gouvernance et processus décisionnels.",
  "Security practices and vulnerability reporting.":
    "Pratiques de sécurité et signalement des vulnérabilités.",
  "Privacy Policy": "Politique de confidentialité",
  "Privacy and data handling practices.":
    "Confidentialité et traitement des données.",
  "Accessibility Policy": "Politique d’accessibilité",
  "Commitment to accessible design and inclusive practices.":
    "Engagement en faveur d’une conception accessible et de pratiques inclusives.",
  "Community standards and expected behavior.":
    "Normes communautaires et comportements attendus.",
  "CeloHT's public position on no-token governance and financial accountability.":
    "Position publique de CeloHT sur la gouvernance sans jeton et la responsabilité financière.",
  "Launched public website and documentation":
    "Lancement du site public et de la documentation",
  "Established governance framework": "Établissement du cadre de gouvernance",
  "Published brand guidelines": "Publication des directives de marque",
  "Released initial DApp": "Lancement de la première DApp",
  "Current Work": "Travaux en cours",
  "Expanding education resources": "Développement des ressources pédagogiques",
  "Scaling agent network infrastructure":
    "Développement de l’infrastructure du réseau d’agents",
  "Enhancing documentation": "Amélioration de la documentation",
  "Building community partnerships": "Création de partenariats communautaires",
  "Near-Term (Next 6 months)": "À court terme (6 prochains mois)",
  "Advanced smart contract functionality":
    "Fonctionnalités avancées des contrats intelligents",
  "Enhanced DApp features": "Amélioration des fonctionnalités de la DApp",
  "Research publication plan": "Plan de publication des recherches",
  "Community governance expansion":
    "Développement de la gouvernance communautaire",
  "Longer-Term (6-12+ months)": "À plus long terme (6 à 12 mois et plus)",
  "Advanced on-chain infrastructure": "Infrastructure avancée sur la chaîne",
  "Full decentralized governance implementation":
    "Mise en œuvre complète d’une gouvernance décentralisée",
  "Extended research initiatives": "Élargissement des initiatives de recherche",
  "Broader ecosystem partnerships": "Partenariats élargis dans l’écosystème",
  "Brand Identity": "Identité de marque",
  "Official CeloHT brand guidelines and usage standards.":
    "Directives officielles de la marque CeloHT et normes d’utilisation.",
  "Logo & Visual Assets": "Logo et ressources visuelles",
  "Logos, icons, and visual identity components.":
    "Logos, icônes et éléments d’identité visuelle.",
  "Color Palette": "Palette de couleurs",
  "Official color specifications and usage guidelines.":
    "Spécifications officielles des couleurs et consignes d’utilisation.",
  Typography: "Typographie",
  "Typography standards and font guidelines.":
    "Normes typographiques et directives sur les polices.",
  "Brand Story": "Histoire de la marque",
  "CeloHT's mission, vision, and public narrative.":
    "Mission, vision et récit public de CeloHT.",
  "Responsible Disclosure": "Divulgation responsable",
  "Technical Papers": "Articles techniques",
  "Analysis & Specs": "Analyses et spécifications",
  "All Policies": "Toutes les politiques",
  Brand: "Marque",
  "Logo & Assets": "Logos et ressources",
  Support: "Assistance",
  Experimental: "Expérimental",
};

const ht: Record<string, string> = {
  Technology: "Teknoloji",
  "How CeloHT uses Celo, CELO, USDm, Valora, MiniPay, and WalletConnect as wallet and payment infrastructure we build on, not products we own.":
    "Fason CeloHT sèvi ak Celo, CELO, USDm, Valora, MiniPay ak WalletConnect kòm enfrastrikti bous ak peman nou bati sou li, men nou pa posede pwodwi sa yo.",
  "Base network": "Rezo baz la",
  "A public Layer-1 blockchain built for mobile-first access, using Proof-of-Stake consensus and EVM compatibility. CeloHT uses it as the base chain for agent-network transactions and reforestation rewards.":
    "Yon blòkchèn piblik Layer-1 ki fèt pou aksè sou mobil, ki sèvi ak konsansis Proof-of-Stake epi ki konpatib ak EVM. CeloHT sèvi avè l kòm chèn baz pou tranzaksyon rezo ajan yo ak rekonpans rebwazman.",
  "Stable-value payments": "Peman ki gen valè estab",
  "A stablecoin pegged to the US dollar, used for everyday transactions - cash-in/cash-out, transfers, and rewards - because price stability makes it practical for daily use.":
    "Yon stablecoin ki mare ak dola ameriken an, yo itilize l pou tranzaksyon chak jou — depo ak retrè lajan kach, transfè ak rekonpans — paske estabilite pri a fè l pratik pou itilize chak jou.",
  "Network utility": "Itilite rezo a",
  "The network's native asset, used for transaction fees and governance within the Celo protocol itself. We teach users what it is without positioning it as our primary product.":
    "Aktif natif natal rezo a, yo itilize l pou frè tranzaksyon ak gouvènans nan pwotokòl Celo a. Nou esplike itilizatè yo sa li ye san nou pa prezante l kòm pwodwi prensipal nou.",
  "Mobile wallet": "Bous mobil",
  "A mobile wallet built for simplicity, letting users send and receive USDm and CELO without needing to understand everything under the hood. CeloHT does not own or operate it.":
    "Yon bous mobil ki fasil pou itilize, ki pèmèt moun voye ak resevwa USDm ak CELO san yo pa bezwen konprann tout teknik ki dèyè l. CeloHT pa posede l ni opere l.",
  "Infrastructure we use, not infrastructure we own":
    "Enfrastrikti nou itilize, men nou pa posede",
  "Celo, CELO, USDm, and Valora are our technical foundation. CeloHT doesn't operate any of them  -  we build the education and community process that makes them accessible.":
    "Celo, CELO, USDm ak Valora se fondasyon teknik nou. CeloHT pa opere okenn ladan yo — nou devlope edikasyon ak sipò kominotè ki rann yo aksesib.",
  "Core infrastructure": "Enfrastrikti prensipal",
  "The infrastructure layer": "Kouch enfrastrikti a",
  "Not a permanent, exclusive choice": "Se pa yon chwa pèmanan ni eksklizif",
  "Governed, not assumed": "Se gouvènans ki gide l, se pa yon sipozisyon",
  "See the architecture behind it": "Gade achitekti ki dèyè l",
  "Our public documentation covers the technical layers of the CeloHT ecosystem in full detail.":
    "Dokimantasyon piblik nou an bay tout detay sou kouch teknik ekosistèm CeloHT la.",
  "Read technical documentation": "Li dokimantasyon teknik la",
  "View governance": "Gade gouvènans lan",
  "Technology Architecture": "Achitekti Teknoloji",
  "A plain-language explanation of how CeloHT connects education, wallets, community agents, and reforestation within the Celo ecosystem.":
    "Yon eksplikasyon senp sou fason CeloHT konekte edikasyon, bous, ajan kominotè ak rebwazman nan ekosistèm Celo a.",
  Architecture: "Achitekti",
  "A clear system, not a mysterious stack":
    "Yon sistèm klè, pa yon pakèt teknoloji ki pa klè",
  "CeloHT uses a simple layered model: people, digital tools, wallet access, public blockchain infrastructure, and local community programs.":
    "CeloHT sèvi ak yon modèl senp an kouch: moun, zouti dijital, aksè ak bous, enfrastrikti blòkchèn piblik ak pwogram kominotè lokal.",
  "For everyone": "Pou tout moun",
  "How the ecosystem works": "Kijan ekosistèm nan fonksyone",
  "Technical description": "Deskripsyon teknik",
  "How the system is organized": "Kijan sistèm nan òganize",
  "Application layer": "Kouch aplikasyon an",
  "The public-facing website and the DApp provide access points for information, onboarding, education, community coordination, and product interactions. They are designed to communicate clearly before code becomes the primary experience.":
    "Sit piblik la ak DApp la bay aksè ak enfòmasyon, akeyi nouvo moun, edikasyon, kowòdinasyon kominotè ak itilizasyon pwodwi a. Yo fèt pou esplike bagay yo klè anvan kòd la vin eksperyans prensipal la.",
  "Wallet and chain layer": "Kouch bous ak chèn nan",
  "Celo provides the underlying blockchain environment. Wallet support and stablecoin use are part of the practical user experience, while CeloHT focuses on education, access, and human coordination rather than operating the chain itself.":
    "Celo bay anviwònman blòkchèn ki anba sistèm nan. Sipò pou bous ak itilizasyon stablecoin fè pati eksperyans pratik la, pandan CeloHT konsantre sou edikasyon, aksè ak kowòdinasyon moun olye li opere chèn nan.",
  "Community layer": "Kouch kominotè a",
  "Agents and local participants turn technical access into practical literacy and local trust. This is where the system becomes useful in real communities.":
    "Ajan yo ak patisipan lokal yo fè aksè teknik tounen konesans pratik ak konfyans lokal. Se la sistèm nan vin itil toutbon nan kominote yo.",
  "Impact and verification layer": "Kouch enpak ak verifikasyon an",
  "Public data, verifiable records, and a transparent reporting model help distinguish action from aspiration. The architecture is designed so evidence can be checked by participants and observers.":
    "Done piblik, dosye ki ka verifye ak rapò transparan ede separe sa nou fè ak sa nou swete fè. Achitekti a pèmèt patisipan ak obsèvatè verifye prèv yo.",
  "Go deeper into the technical stack": "Eksplore kouch teknik yo pi fon",
  "Learn how the smart contracts and DApp fit into the design and governance model.":
    "Aprann kijan kontra entelijan yo ak DApp la antre nan modèl konsepsyon ak gouvènans lan.",
  "Review smart contracts": "Gade kontra entelijan yo",
  "Open the DApp": "Louvri DApp la",
  "CeloHT Smart Contracts | Programmable Blockchain Infrastructure":
    "Kontra Entelijan CeloHT | Enfrastrikti Blòkchèn Pwogramab",
  "Explore the CeloHT smart-contract architecture for programmable payments, agents, education, donations, reforestation, governance, and measurable impact on the Celo ecosystem.":
    "Dekouvri achitekti kontra entelijan CeloHT pou peman pwogramab, ajan, edikasyon, don, rebwazman, gouvènans ak enpak mezirab nan ekosistèm Celo a.",
  "Agent Registry": "Rejis ajan yo",
  "Provides an onchain structure for registering and managing CeloHT agents and their operational status.":
    "Bay yon estrikti sou chèn nan pou anrejistre ajan CeloHT yo epi jere sitiyasyon operasyonèl yo.",
  "Service Payments": "Peman sèvis yo",
  "Provides programmable infrastructure for service-related payments and community transactions using supported assets within the Celo ecosystem.":
    "Bay enfrastrikti pwogramab pou peman sèvis ak tranzaksyon kominotè ak aktif ekosistèm Celo a sipòte.",
  "Supports blockchain-based education infrastructure, including verifiable participation, learning records, and credential-oriented functionality where applicable.":
    "Sipòte enfrastrikti edikasyon ki baze sou blòkchèn, tankou patisipasyon ki ka verifye, dosye aprantisaj ak fonksyon pou kalifikasyon lè sa aplikab.",
  "Donations & Impact": "Don ak enpak",
  "Provides programmable mechanisms for connecting contributions with CeloHT community and impact initiatives while enabling transparent onchain records.":
    "Bay mekanis pwogramab pou konekte kontribisyon ak inisyativ kominotè ak enpak CeloHT, pandan l ap pèmèt dosye transparan sou chèn nan.",
  Reforestation: "Rebwazman",
  "Supports onchain structures for recording and coordinating environmental initiatives and measurable reforestation-related impact.":
    "Sipòte estrikti sou chèn pou anrejistre ak kowòdone inisyativ anviwònmantal ak enpak rebwazman ki ka mezire.",
  "Governance & Access Control": "Gouvènans ak kontwòl aksè",
  "Provides permission and administrative controls for managing authorized protocol operations and protecting privileged functionality.":
    "Bay otorizasyon ak kontwòl administratif pou jere operasyon pwotokòl ki otorize epi pwoteje fonksyon espesyal yo.",
  "Onchain interactions should be independently verifiable.":
    "Moun dwe kapab verifye entèraksyon sou chèn yo poukont yo.",
  "Contract responsibilities should remain clearly separated.":
    "Responsablite kontra yo dwe rete separe aklè.",
  "Privileged operations should be protected by explicit access controls.":
    "Kontwòl aksè klè dwe pwoteje operasyon ki gen privilèj yo.",
  "The architecture should integrate with the Celo ecosystem and compatible wallets and applications.":
    "Achitekti a dwe konekte ak ekosistèm Celo a ansanm ak bous ak aplikasyon ki konpatib yo.",
  "User interactions should avoid unnecessary custody of user assets.":
    "Entèraksyon yo dwe evite kenbe aktif itilizatè yo san nesesite.",
  "Changes to critical contract logic should follow controlled review, testing, and governance processes.":
    "Chanjman nan lojik kontra ki enpòtan dwe suiv pwosesis revizyon, tès ak gouvènans ki kontwole.",
  "Smart Contracts": "Kontra entelijan",
  "Programmable infrastructure": "Enfrastrikti pwogramab",
  "Programmable infrastructure for transparent digital payments, community services, education, and measurable impact across the Celo ecosystem.":
    "Enfrastrikti pwogramab pou peman dijital transparan, sèvis kominotè, edikasyon ak enpak mezirab nan tout ekosistèm Celo a.",
  "Core components": "Konpozan prensipal yo",
  "Smart Contract Architecture": "Achitekti kontra entelijan",
  "Interaction model": "Modèl entèraksyon",
  "How CeloHT Smart Contracts Connect the Ecosystem":
    "Kijan kontra entelijan CeloHT konekte ekosistèm nan",
  "User-controlled interaction": "Entèraksyon itilizatè a kontwole",
  "Designed for Transparent, Non-Custodial Interactions":
    "Fèt pou entèraksyon transparan san gad aktif",
  "Celo-native payment layer": "Kouch peman natif natal Celo",
  "Built on the Celo Ecosystem": "Bati sou ekosistèm Celo a",
  "The underlying network environment for CeloHT applications and contract interactions.":
    "Anviwònman rezo ki soutni aplikasyon CeloHT yo ak entèraksyon kontra yo.",
  "Used for network and gas functionality where applicable, not as a CeloHT-issued asset.":
    "Itilize pou fonksyon rezo ak frè gas lè sa aplikab, men se pa yon aktif CeloHT emèt.",
  "The CeloHT payment and stable-value asset where applicable. CeloHT does not introduce its own cryptocurrency or token.":
    "Aktif peman ak valè estab CeloHT itilize lè sa aplikab. CeloHT pa kreye pwòp kriptomonnen oswa jeton pa li.",
  "Protection by design": "Pwoteksyon nan konsepsyon an",
  "Security by Architecture": "Sekirite atravè achitekti",
  "Role-based permissions": "Otorizasyon selon wòl",
  "Controlled administrative operations": "Operasyon administratif ki kontwole",
  "Separation of responsibilities": "Separasyon responsablite",
  "Multisignature governance where applicable":
    "Gouvènans ak plizyè siyati lè sa aplikab",
  "Least-privilege principles": "Prensip privilèj minimòm",
  "Transparent onchain execution": "Egzekisyon transparan sou chèn",
  "Technical foundation": "Fondasyon teknik",
  "Technology Stack": "Pilye teknoloji",
  "Publicly inspectable foundations":
    "Fondasyon piblik nenpòt moun ka egzamine",
  "Onchain Transparency": "Transparans sou chèn",
  "Transaction verification": "Verifikasyon tranzaksyon",
  "Event tracking": "Swivi evènman",
  "Agent activity records": "Dosye aktivite ajan yo",
  "Payment records": "Dosye peman",
  "Impact records": "Dosye enpak",
  "Application analytics": "Analiz aplikasyon",
  "Composable foundation": "Fondasyon konpozab",
  "Modular by Design": "Modilè depi nan konsepsyon",
  "Design principles": "Prensip konsepsyon",
  "Smart Contract Development Principles": "Prensip devlopman kontra entelijan",
  "From people to protocol": "Soti nan moun rive nan pwotokòl",
  "Ecosystem Connection": "Koneksyon ekosistèm nan",
  "CeloHT DApp": "DApp CeloHT",
  "The CeloHT DApp is the product layer for digital payments, learning, agent support, donations, and community participation on Celo.":
    "DApp CeloHT la se kouch pwodwi pou peman dijital, aprantisaj, sipò ajan, don ak patisipasyon kominotè sou Celo.",
  "Wallet connection": "Koneksyon bous",
  "Connect an approved wallet and use the app in a way that matches the Celo ecosystem’s mobile-first access model.":
    "Konekte yon bous ki apwouve epi sèvi ak aplikasyon an selon modèl aksè mobil ekosistèm Celo a.",
  "USDm contributions": "Kontribisyon USDm",
  "The current product path supports USDm contributions on Celo Sepolia, subject to wallet, network, and contract availability.":
    "Chemen pwodwi aktyèl la sipòte kontribisyon USDm sou Celo Sepolia, selon disponiblite bous la, rezo a ak kontra yo.",
  "Education and onboarding": "Edikasyon ak akeyi nouvo patisipan",
  "The DApp fits within a wider learning model, combining use of USDm, wallet safety, and practical financial literacy.":
    "DApp la fè pati yon pi gwo modèl aprantisaj ki melanje itilizasyon USDm, sekirite bous ak alfabetizasyon finansye pratik.",
  "Agent support": "Sipò ajan",
  "The agent model ties into the product experience by helping users understand how to access assistance locally.":
    "Modèl ajan an antre nan eksperyans pwodwi a lè l ede itilizatè yo jwenn sipò nan zòn pa yo.",
  "Service payments": "Peman sèvis",
  "The current contract stack includes service-payment flows; the public DApp and contracts repositories remain the source of truth for availability.":
    "Kontra aktyèl yo gen ladan chemen peman sèvis; depo piblik DApp la ak kontra yo rete sous verite pou disponiblite.",
  "Reforestation and impact": "Rebwazman ak enpak",
  "Environment and impact tracking are part of the public-facing value proposition and should be independently readable in context.":
    "Swivi anviwònman ak enpak fè pati pwopozisyon valè piblik la, epi moun dwe kapab konprann yo poukont yo nan kontèks la.",
  "The product layer for the ecosystem": "Kouch pwodwi pou ekosistèm nan",
  "The CeloHT DApp is the user-facing application where the education, payment, agent, donation, and impact model come together.":
    "DApp CeloHT la se aplikasyon itilizatè yo wè a, kote edikasyon, peman, ajan, don ak enpak reyini.",
  "What it does": "Sa li fè",
  "Built to help real people participate": "Fèt pou ede moun patisipe toutbon",
  "Product positioning": "Pozisyon pwodwi a",
  "A core CeloHT experience, not a side feature":
    "Yon eksperyans santral CeloHT, pa yon fonksyon segondè",
  Launch: "Lanse",
  "Try the product": "Eseye pwodwi a",
  "Need the bigger picture?": "Ou bezwen wè pi gwo imaj la?",
  "Read the ecosystem architecture, impact model, and governance before using the DApp in context.":
    "Li achitekti ekosistèm nan, modèl enpak la ak gouvènans lan anvan ou sèvi ak DApp la.",
  "Explore technology": "Dekouvri teknoloji a",
  "Read governance": "Li sou gouvènans lan",
  "The DApp is not a technical appendix to the website. It is one of the core public experiences through which people can learn, connect, transact, support initiatives, and participate in community processes.":
    "DApp la pa yon anèks teknik pou sit la. Li se youn nan eksperyans piblik prensipal kote moun ka aprann, konekte, fè tranzaksyon, soutni inisyativ epi patisipe nan lavi kominotè.",
  "It works best in relation to the wider CeloHT ecosystem: education teaches the fundamentals, agents provide trusted local support, payments flow through wallet-compatible tools, and transparent reporting keeps the larger mission understandable.":
    "Li mache pi byen kòm yon pati nan pi gwo ekosistèm CeloHT la: edikasyon anseye prensip yo, ajan yo bay sipò lokal moun ka fè konfyans, peman yo pase nan zouti ki konpatib ak bous, epi rapò transparan ede moun konprann misyon an.",
  "Use the DApp to explore the product experience, connect a wallet, and continue into the broader CeloHT ecosystem with appropriate wallet and network guidance.":
    "Sèvi ak DApp la pou dekouvri pwodwi a, konekte yon bous epi antre pi fon nan ekosistèm CeloHT la avèk bon konsèy sou bous ak rezo.",
  "Open directly": "Louvri dirèkteman",
  "DApp Deployment and Availability": "Deplwaman ak disponiblite DApp la",
  "What CeloHT publishes about DApp availability, network context, and deployment status.":
    "Sa CeloHT pibliye sou disponiblite DApp la, kontèks rezo a ak sitiyasyon deplwaman an.",
  "DApp technical documentation": "Dokimantasyon teknik DApp la",
  "Deployment and Availability": "Deplwaman ak disponiblite",
  "CeloHT separates a public product entry point from claims about deployment status. This page explains what users can verify and where availability may still be limited.":
    "CeloHT separe pwen aksè piblik pwodwi a ak deklarasyon sou sitiyasyon deplwaman an. Paj sa a esplike sa itilizatè yo ka verifye ak kote disponiblite a ka toujou limite.",
  "The public entry point": "Pwen aksè piblik la",
  "Network and deployment status": "Sitiyasyon rezo ak deplwaman",
  "Availability guidance": "Konsèy sou disponiblite",
  "DApp services": "Sèvis DApp la",
  "Technical architecture": "Achitekti teknik",
  "The current website provides a single Launch CeloHT DApp destination. Use it to open the product and review the wallet, network, and safety context before taking action.":
    "Sit aktyèl la bay yon sèl kote pou lanse DApp CeloHT la. Louvri pwodwi a epi verifye enfòmasyon sou bous, rezo ak sekirite anvan ou aji.",
  "The current DApp and contract deployment path is documented as Celo Sepolia, chain ID 11142220. Consult the official smart-contract repository for the current deployment manifest and verification evidence. Mainnet is not enabled or claimed; any future deployment requires independent audit and operational approval.":
    "Chemen deplwaman DApp ak kontra aktyèl la dokimante sou Celo Sepolia, chain ID 11142220. Konsilte depo ofisyèl kontra entelijan yo pou jwenn lis deplwaman aktyèl la ak prèv verifikasyon. Mainnet pa aktive ni reklame; nenpòt deplwaman nan lavni ap bezwen odit endepandan ak apwobasyon operasyonèl.",
  "Review contract deployment evidence": "Egzamine prèv deplwaman kontra yo",
  "Check the live network status bar for current Celo RPC verification.":
    "Tcheke ba sitiyasyon rezo a pou verifye Celo RPC aktyèl la.",
  "Never share a private key, seed phrase, or wallet password with anyone claiming to represent CeloHT.":
    "Pa janm pataje kle prive, fraz sekirite oswa modpas bous ou ak yon moun ki di li reprezante CeloHT.",
  "When a service is unavailable, return to the documentation and support channels rather than assuming a transaction succeeded.":
    "Lè yon sèvis pa disponib, retounen nan dokimantasyon ak chanèl sipò yo olye ou sipoze tranzaksyon an reyisi.",
  "DApp Services": "Sèvis DApp la",
  "The documented CeloHT DApp services for learning, wallet access, payments, agents, donations, and impact.":
    "Sèvis DApp CeloHT ki dokimante pou aprantisaj, aksè ak bous, peman, ajan, don ak enpak.",
  "The CeloHT DApp is the product layer where education, wallet-compatible payments, community support, donations, and impact information meet.":
    "DApp CeloHT la se kouch pwodwi kote edikasyon, peman ki konpatib ak bous, sipò kominotè, don ak enfòmasyon sou enpak reyini.",
  "Wallets and payments": "Bous ak peman",
  "Agents, donations, and impact": "Ajan, don ak enpak",
  Deployment: "Deplwaman",
  "The product experience is connected to CeloHT's Haitian Creole financial literacy and Web3 curriculum. Users should be able to understand wallet safety, USDm, CELO network fees, and the limits of a digital payment tool before using it.":
    "Eksperyans pwodwi a konekte ak pwogram CeloHT sou alfabetizasyon finansye an kreyòl ayisyen ak Web3. Anvan yo sèvi ak li, itilizatè yo dwe konprann sekirite bous, USDm, frè rezo CELO ak limit yon zouti peman dijital.",
  "The DApp is designed around wallet-compatible access in the Celo ecosystem. Transfer and payment flows use the relevant network assets and services; CeloHT does not own the Celo blockchain, CELO, USDm, or Valora.":
    "DApp la fèt pou aksè ak bous konpatib nan ekosistèm Celo a. Transfè ak peman yo sèvi ak aktif ak sèvis rezo ki apwopriye; CeloHT pa posede blòkchèn Celo, CELO, USDm ni Valora.",
  "Community agents provide human support around access and education. Donation and impact features are documented as separate responsibilities so users can distinguish a planned capability from an operational result.":
    "Ajan kominotè yo bay sipò imen pou aksè ak edikasyon. Fonksyon don ak enpak yo dokimante apa pou itilizatè yo ka fè diferans ant yon fonksyon ki planifye ak yon rezilta operasyonèl.",
  Home: "Akèy",
  Documentation: "Dokimantasyon",
  "Documentation navigation": "Navigasyon dokimantasyon",
  "A planned, designed, and in-development community support network for local onboarding, education, digital payment assistance, and trusted service flows.":
    "Yon rezo sipò kominotè ki planifye epi k ap devlope pou ede moun lokalman antre nan sistèm nan, aprann, jwenn asistans pou peman dijital ak sèvi ak sèvis yo avèk konfyans.",
  "Pillar 02 · Agent Network": "Poto 02 · Rezo Ajan",
  "Trust is a human problem, not just a design problem":
    "Konfyans se yon kesyon moun, se pa yon kesyon konsepsyon sèlman",
  "An app alone doesn't build confidence in a new financial tool. A trained person in the community does  -  that's what CeloHT's agent network is for. Current Agent Network work remains planned and in development, with operational status reported only when supported by clear public evidence.":
    "Yon aplikasyon poukont li pa bay moun konfyans nan yon nouvo zouti finansye. Yon moun ki resevwa fòmasyon nan kominote a kapab fè sa — se rezon rezo ajan CeloHT la egziste. Travay rezo ajan an toujou nan planifikasyon ak devlopman; n ap bay sitiyasyon operasyonèl li sèlman lè gen prèv piblik ki klè.",
  "What an agent does": "Sa yon ajan fè",
  "Four responsibilities": "Kat responsablite",
  "Supports local onboarding and education for digital finance tools":
    "Ede moun lokalman kòmanse sèvi ak zouti finans dijital epi aprann sou yo",
  "Helps new participants set up and understand supported wallets, including Valora where applicable":
    "Ede nouvo patisipan yo enstale epi konprann bous ki sipòte yo, tankou Valora lè sa aplikab",
  "Provides peer-to-peer support and local service-flow guidance":
    "Bay sipò ant moun menm jan epi esplike sèvis lokal yo",
  "Acts as a local point of contact for ongoing questions and responsible access":
    "Sèvi kòm kontak lokal pou kesyon ak aksè responsab",
  "Operating standards": "Nòm operasyon yo",
  "How agents work": "Kijan ajan yo travay",
  "Fee transparency": "Transparans sou frè yo",
  "Any fee must be disclosed clearly before a transaction happens.":
    "Yo dwe esplike nenpòt frè aklè anvan tranzaksyon an fèt.",
  "Identity verification": "Verifikasyon idantite",
  "A lightweight process adapted to local context, reducing fraud without creating unreasonable barriers.":
    "Yon pwosesis senp ki adapte ak sitiyasyon lokal la, ki diminye fwod san li pa mete baryè ki pa rezonab.",
  "Ongoing training": "Fòmasyon kontinyèl",
  "Regular refresher sessions, not a one-time certification.":
    "Sesyon rapèl regilye, olye yon sèl sètifikasyon pou tout tan.",
  "Code of conduct": "Kòd konduit",
  "Specific standards designed to protect users from exploitation.":
    "Nòm espesifik ki fèt pou pwoteje itilizatè yo kont eksplwatasyon.",
  "Becoming an agent": "Vin yon ajan",
  "Four steps": "Kat etap",
  "Complete the full education program": "Fini tout pwogram edikasyon an",
  "Demonstrate a solid understanding of the basics  -  Valora, seed-phrase security":
    "Montre ou byen konprann prensip debaz yo — Valora ak sekirite fraz rekiperasyon an",
  "Commit to the community's operational standards":
    "Angaje w pou respekte nòm operasyon kominote a",
  "Get sign-off from a local network coordinator":
    "Jwenn apwobasyon kowòdonatè rezo lokal la",
  "Connection to Reforestation": "Koneksyon ak rebwazman",
  "Many agents wear two hats": "Anpil ajan gen de wòl",
  "Some community agents also take on responsibility for coordinating local reforestation activity, creating a direct operational link between financial inclusion and environmental sustainability.":
    "Gen kèk ajan kominotè ki responsab tou kowòdone aktivite rebwazman lokal, sa ki kreye yon lyen dirèk ant enklizyon finansye ak dirabilite anviwònmantal.",
  "Interested in becoming an agent?": "Èske w ta renmen vin ajan?",
  "Reach out through our community channels to learn about the current education cohort in your area.":
    "Kontakte nou nan chanèl kominotè yo pou w konnen ki fòmasyon ki disponib nan zòn ou an kounye a.",
  "Get involved": "Patisipe",
  "See the reforestation link": "Gade koneksyon ak rebwazman an",
  "CeloHT’s community agent network supports cash-in and cash-out, education, digital payment assistance, and trusted local access to the ecosystem.":
    "Rezo ajan kominotè CeloHT la ede moun depoze ak retire lajan kach, aprann, jwenn asistans pou peman dijital epi jwenn aksè lokal ak ekosistèm nan avèk konfyans.",
  "Cash-in and cash-out assistance": "Asistans pou depo ak retrè lajan kach",
  "Digital payment guidance and wallet onboarding":
    "Konsèy sou peman dijital ak kòmanse sèvi ak bous",
  "User education and basic digital security support":
    "Edikasyon itilizatè ak sipò debaz pou sekirite dijital",
  "Local community support for onboarding and troubleshooting":
    "Sipò kominotè lokal pou kòmanse ak rezoud pwoblèm",
  "Help connecting people to the broader CeloHT ecosystem":
    "Ede moun konekte ak tout ekosistèm CeloHT la",
  "Human trust first": "Konfyans ant moun an premye",
  "The agent model is built around people who can explain the system clearly and support new users without pressure or confusion.":
    "Modèl ajan an chita sou moun ki ka esplike sistèm nan byen epi ede nouvo itilizatè yo san presyon ni konfizyon.",
  "Practical support": "Sipò pratik",
  "Agents help people safely move from understanding to usage, especially in contexts where a first transaction feels unfamiliar.":
    "Ajan yo ede moun pase san danje soti nan konprann sistèm nan pou rive sèvi avè l, sitou lè premye tranzaksyon an parèt nouvo pou yo.",
  "Local accountability": "Responsablite lokal",
  "An agent does more than facilitate transactions; they help maintain trust in the learning and onboarding process.":
    "Yon ajan pa sèlman fasilite tranzaksyon; li ede kenbe konfyans nan aprantisaj ak nan pwosesis pou kòmanse sèvi ak sistèm nan.",
  "People who make digital access understandable":
    "Moun ki rann aksè dijital la fasil pou konprann",
  "The CeloHT agent model is a community-driven access layer for education, wallet use, and local support. It helps put the ecosystem in the hands of people who can explain it clearly.":
    "Modèl ajan CeloHT la se yon kouch aksè kominotè pou edikasyon, itilizasyon bous ak sipò lokal. Li mete ekosistèm nan nan men moun ki ka esplike l byen.",
  "Core responsibilities": "Responsablite prensipal yo",
  "A local, trusted bridge": "Yon lyen lokal moun ka fè konfyans",
  Participation: "Patisipasyon",
  "How someone can become an agent": "Kijan yon moun ka vin ajan",
  "The exact agent recruitment and training process is documented as part of the project’s public governance and program material. At this stage, the model is designed to be community-based and locally accountable.":
    "Pwosesis egzak pou rekrite ak fòme ajan yo dokimante nan materyèl piblik sou gouvènans ak pwogram pwojè a. Nan etap sa a, modèl la fèt pou baze sou kominote a epi pou rann kont lokalman.",
  "A prospective agent should expect to complete onboarding, receive core training, and be prepared to support users with attention to security, trust, and community context. A formal revenue or commission model is not presented here as a confirmed public policy; that information is still described as under development or not yet finalized where appropriate.":
    "Yon moun ki vle vin ajan dwe pare pou fini etap enskripsyon an, resevwa fòmasyon debaz epi ede itilizatè yo avèk atansyon sou sekirite, konfyans ak sitiyasyon kominote a. Pa gen okenn modèl revni oswa komisyon fòmèl ki prezante isit la kòm politik piblik ki konfime; enfòmasyon sa yo toujou ap devlope oswa poko finalize.",
  "Coming soon: finalized agent operating policy, onboarding requirements, and compensation framework.":
    "Talè konsa: politik final sou operasyon ajan yo, kondisyon pou antre nan pwogram nan ak kad peman.",
  "Ready to learn more?": "Ou pare pou aprann plis?",
  "The agent model is connected to education, wallets, digital payment access, and governance.":
    "Modèl ajan an konekte ak edikasyon, bous, aksè ak peman dijital, ak gouvènans.",
  "Explore education": "Dekouvri edikasyon an",
  "Read the roadmap": "Li plan devlopman an",
  "Financial literacy": "Alfabetizasyon finansye",
  "Budgeting, saving, risk management, and the difference between helpful tools and risky shortcuts.":
    "Fè bidjè, ekonomize, jere risk epi fè diferans ant zouti ki itil ak rakousi ki gen danje.",
  "Any digital financial workflow": "Nenpòt pwosesis finansye dijital",
  "Web3 & blockchain fundamentals": "Prensip debaz Web3 ak blòkchèn",
  "Plain-language explanations of wallets, onchain records, transaction basics, and digital trust.":
    "Eksplikasyon senp sou bous, dosye sou chèn, baz tranzaksyon ak konfyans dijital.",
  "Wallet setup": "Enstalasyon bous",
  "Wallet safety & digital security": "Sekirite bous ak sekirite dijital",
  "Seed phrases, scam awareness, account recovery, and safe use of supported wallets such as Valora, MiniPay, or WalletConnect-compatible options where applicable.":
    "Fraz rekiperasyon, rekonèt magouy, rekipere kont ak sèvi ak bous ki sipòte yo san danje, tankou Valora, MiniPay oswa opsyon ki mache ak WalletConnect lè sa aplikab.",
  "Any live transaction": "Nenpòt tranzaksyon reyèl",
  "Practical Celo education": "Edikasyon pratik sou Celo",
  "How the Celo ecosystem fits into digital payments, community services, and responsible everyday access.":
    "Kijan ekosistèm Celo a antre nan peman dijital, sèvis kominotè ak aksè responsab chak jou.",
  "Operational participation": "Patisipasyon nan operasyon yo",
  "Pillar 01 · Education": "Poto 01 · Edikasyon",
  "Understanding comes before access": "Konprann anvan jwenn aksè",
  "Give communities the financial, blockchain, and digital skills they need to use digital financial services with real confidence  -  before they're ever handed a specific tool or workflow.":
    "Bay kominote yo konpetans finansye, blòkchèn ak dijital yo bezwen pou sèvi ak sèvis finansye dijital avèk konfyans toutbon — anvan yo ba yo yon zouti oswa yon pwosesis patikilye.",
  Curriculum: "Pwogram aprantisaj",
  "Four modules, in order": "Kat modil, nan lòd",
  Delivery: "Fason n ap bay li",
  "Written, visual, and in person": "Ekri, vizyèl ak an pèsòn",
  "Delivered before:": "Bay anvan:",
  "Material combines written guides, visual diagrams, and in-person community sessions - deliberately not confined to a single digital channel, since not every participant has reliable connectivity at the point they need the material most.":
    "Materyèl la melanje gid ekri, desen vizyèl ak sesyon an pèsòn nan kominote a. Nou pa limite l ak yon sèl chanèl dijital paske tout patisipan pa gen bon koneksyon lè yo plis bezwen materyèl la.",
  "Measuring effectiveness": "Mezire efikasite",
  "What we track": "Sa n ap swiv",
  "Number of people who complete at least one training module":
    "Kantite moun ki fini omwen yon modil fòmasyon",
  "Pass rate on a basic knowledge assessment":
    "Pousantaj moun ki reyisi tès konesans debaz la",
  "Structured community feedback collected after each session":
    "Opinyon kominote a ranmase yon fason òganize apre chak sesyon",
  "Education leads into the agent network": "Edikasyon mennen nan rezo ajan an",
  "Once someone completes core training, the next step is understanding how community agents put that knowledge to work.":
    "Lè yon moun fini fòmasyon debaz la, pwochen etap la se konprann kijan ajan kominotè yo sèvi ak konesans sa a.",
  "Meet the agent network": "Dekouvri rezo ajan an",
  "See the technology behind it": "Gade teknoloji ki dèyè l",
  "Funding Model": "Modèl Finansman",
  "CeloHT's published funding model, allocation principles, and long-term sustainability approach.":
    "Modèl finansman CeloHT pibliye a, prensip fason yo sèvi ak lajan an ak apwòch dirabilite alontèm li.",
  "Security and funding": "Sekirite ak finansman",
  "CeloHT documents how support may reach education, agent operations, reforestation, and public infrastructure without offering a native project token or investment product.":
    "CeloHT dokimante kijan sipò ka sèvi pou edikasyon, operasyon ajan yo, rebwazman ak enfrastrikti piblik san li pa ofri jeton pwojè oswa pwodwi envestisman.",
  "Published sources": "Sous finansman ki pibliye",
  "Celo ecosystem grants and aligned programs.":
    "Sibvansyon ekosistèm Celo a ak pwogram ki mache avè l.",
  "Strategic partnerships tied to specific project work.":
    "Patenarya estratejik ki gen rapò ak travay espesifik pwojè a.",
  "Voluntary community contributions.": "Kontribisyon volontè kominote a.",
  "Direct donations routed to a specific registered project where the DApp flow supports it.":
    "Don dirèk ki ale nan yon pwojè anrejistre, lè pwosesis DApp la pèmèt sa.",
  "What funding is not": "Sa finansman an pa ye",
  "CeloHT does not raise funds by selling a native project token, running an ICO or IDO, or offering an investment product. The":
    "CeloHT pa ranmase lajan nan vann jeton pwojè, fè ICO oswa IDO, ni ofri pwodwi envestisman. ",
  "is the dedicated public statement.": "se deklarasyon piblik ki pale sou sa.",
  "Allocation and sustainability": "Fason yo sèvi ak lajan an ak dirabilite",
  "Published policy identifies education material, agent-network operations, and reforestation as core uses. The long-term direction is to reduce dependence on grants through reasonable, transparent service fees within the agent network while keeping claims tied to verified reporting.":
    "Politik ki pibliye a idantifye materyèl edikasyon, operasyon rezo ajan an ak rebwazman kòm itilizasyon prensipal. Objektif alontèm lan se diminye depandans sou sibvansyon grasa frè sèvis ki rezonab epi transparan nan rezo ajan an, pandan deklarasyon yo rete baze sou rapò verifye.",
  Accountability: "Responsablite",
  "Financial transparency is connected to governance and public reporting. See":
    "Transparans finansye konekte ak gouvènans ak rapò piblik. Gade",
  " for the public reporting model and": "pou modèl rapò piblik la ak",
  " for decision responsibilities.": "pou responsablite nan pran desizyon.",
  "Financial Transparency": "Transparans Finansye",
  "Risks and protections": "Risk ak pwoteksyon",
  Roadmap: "Plan devlopman",
  Impact: "Enpak",
  "How CeloHT measures success across education, the agent network, and reforestation  -  in concrete, verifiable terms.":
    "Kijan CeloHT mezire rezilta edikasyon, rezo ajan ak rebwazman avèk kritè konkrè ki ka verifye.",
  "Public evidence, not inflated claims":
    "Prèv piblik, pa deklarasyon egzajere",
  "CeloHT measures impact in concrete, verifiable terms rather than broad claims. Real public reporting only appears when there is an official reporting period and supporting evidence.":
    "CeloHT mezire enpak la avèk kritè konkrè ki ka verifye olye gwo deklarasyon. Rapò piblik reyèl parèt sèlman pou yon peryòd rapò ofisyèl epi lè gen prèv pou soutni yo.",
  "Current phase": "Etap aktyèl la",
  "Foundation, 2026": "Fondasyon, 2026",
  "Current roadmap phase": "Etap aktyèl nan plan devlopman an",
  "Pilot region": "Zòn pilòt la",
  "Curriculum language": "Lang pwogram aprantisaj la",
  "Permanent pillars": "Poto pèmanan yo",
  "What we measure": "Sa n ap mezire",
  "Training completion and participation records":
    "Dosye patisipasyon ak fen fòmasyon",
  "Knowledge-check results and learning progress":
    "Rezilta tès konesans ak pwogrè aprantisaj",
  "Session feedback and material relevance":
    "Opinyon sou sesyon yo ak enpòtans materyèl la",
  "Onboarding and training status": "Sitiyasyon enskripsyon ak fòmasyon",
  "Service-related activity and local support patterns":
    "Aktivite sèvis ak fason sipò lokal la fèt",
  "Retention and operational quality over time":
    "Kenbe patisipan yo ak kalite operasyon yo sou tan",
  "Planting records and supporting evidence":
    "Dosye plantasyon ak prèv ki soutni yo",
  "Verification status and monitoring observations":
    "Sitiyasyon verifikasyon ak obsèvasyon swivi",
  "Public reporting tied to official reporting periods":
    "Rapò piblik ki asosye ak peryòd rapò ofisyèl yo",
  "Public reporting": "Rapò piblik",
  "Starting in Phase 3": "Apati Etap 3",
  "CeloHT commits to an annual transparency and impact report covering all three pillars, in addition to recurring monthly community updates. See":
    "CeloHT pran angajman pou pibliye yon rapò anyèl sou transparans ak enpak ki kouvri twa poto yo, anplis mizajou kominotè chak mwa. Gade",
  "for how we report, and": "pou wè kijan n ap fè rapò, epi",
  "for the timeline.": "pou delè a.",
  "Follow along as numbers become real":
    "Swiv pwogrè a pandan rezilta yo ap parèt",
  "Impact data will populate this page as programs move from pilot to verified practice.":
    "Done sou enpak ap parèt sou paj sa a pandan pwogram yo ap soti nan pilòt pou rive nan pratik ki verifye.",
  "See how we report": "Gade kijan n ap fè rapò",
  Transparency: "Transparans",
  "Radical transparency isn't a slogan here  -  it's a mechanism":
    "Transparans total pa yon eslogan isit la — se yon mekanis",
  "An organization asking communities to trust it with financial education should be auditable, not opaque. Here's specifically how we keep it that way.":
    "Yon òganizasyon ki mande kominote yo fè l konfyans pou edikasyon finansye dwe kapab verifye, li pa dwe rete kache. Men kijan nou fè sa.",
  "What's public today": "Sa ki piblik jodi a",
  "Open by default": "Louvri depi nan kòmansman",
  "Public repositories covering the core project, website, dApp, infrastructure, governance, research, and documentation":
    "Depo piblik ki kouvri pwojè prensipal la, sit la, DApp la, enfrastrikti, gouvènans, rechèch ak dokimantasyon",
  "Automated checks used for delivery quality and security":
    "Verifikasyon otomatik pou kalite livrezon ak sekirite",
  "All Pull Request and Issue history":
    "Tout istwa demann pou chanjman ak pwoblèm yo",
  "Governance decisions, discussed publicly before being applied":
    "Desizyon gouvènans yo, diskite piblikman anvan aplikasyon",
  "Every smart contract’s source code and test suite":
    "Kòd sous ak tès chak kontra entelijan",
  "Infrastructure register": "Rejis enfrastrikti",
  "Inspect the public system": "Egzamine sistèm piblik la",
  "Projects and infrastructure are listed with their role and maturity so that a repository is not mistaken for a production guarantee. Live data, deployment evidence, and credentials remain separate concerns.":
    "Nou bay pwojè ak enfrastrikti yo wòl ak nivo matirite yo pou moun pa pran yon depo kòm garanti li pare pou pwodiksyon. Done an dirèk, prèv deplwaman ak enfòmasyon aksè rete bagay apa.",
  "View Projects & Public Infrastructure": "Gade Pwojè ak Enfrastrikti Piblik",
  "Inspect the GitHub organization": "Egzamine òganizasyon GitHub la",
  "Reporting cadence": "Frekans rapò yo",
  "Two recurring commitments": "De angajman ki repete",
  "Monthly community updates": "Mizajou kominotè chak mwa",
  "A recurring, dated summary of progress across all three pillars, shared through our social channels and repositories.":
    "Yon rezime regilye ki gen dat sou pwogrè twa poto yo, pataje nan rezo sosyal ak depo nou yo.",
  "Annual transparency & impact report": "Rapò anyèl sou transparans ak enpak",
  "Starting in Phase 3 of our roadmap: a published, dated report covering education, agent network, and reforestation metrics together.":
    "Apati Etap 3 nan plan devlopman an: yon rapò pibliye ki gen dat epi ki mete ansanm mezi edikasyon, rezo ajan ak rebwazman.",
  "Financial transparency": "Transparans finansye",
  "No token, no hidden allocation": "Pa gen jeton, pa gen lajan kache",
  "CeloHT is a community-driven initiative, not a company issuing equity or promising returns, and it has never created a token. Funding comes from ecosystem grants, partnerships, and voluntary community contributions - see our":
    "CeloHT se yon inisyativ kominotè, se pa yon konpayi k ap vann aksyon oswa pwomèt pwofi, epi li pa janm kreye jeton. Lajan an soti nan sibvansyon ekosistèm, patenarya ak kontribisyon volontè kominote a. Gade",
  "public documentation": "dokimantasyon piblik la",
  "for the funding model documented alongside the codebase.":
    "pou modèl finansman ki dokimante ansanm ak kòd la.",
  "See what we've committed to": "Gade sa nou pran angajman pou fè",
  "Our roadmap lists dated milestones and honest status markers  -  done, in progress, or planned.":
    "Plan devlopman nou an bay etap ki gen dat ak sitiyasyon onèt — fini, an kou oswa planifye.",
  "View the roadmap": "Gade plan devlopman an",
  "Read our values": "Li valè nou yo",
  "Funding model and grant or partnership support":
    "Modèl finansman ak sipò sibvansyon oswa patenarya",
  "Donation flows and project-level allocation where applicable":
    "Chemen don yo ak distribisyon pa pwojè lè sa aplikab",
  "Expense categories and operational disclosure in public summaries":
    "Kategori depans ak enfòmasyon operasyonèl nan rezime piblik yo",
  "Public approval and decision processes for significant use of funds":
    "Apwobasyon piblik ak pwosesis desizyon pou gwo itilizasyon lajan",
  "Conflict-of-interest controls and responsible governance":
    "Kontwòl konfli enterè ak gouvènans responsab",
  Financial: "Finans",
  "Clear public reporting without sharing sensitive private detail":
    "Rapò piblik klè san pataje detay prive ki sansib",
  "CeloHT is not a token project and does not promise financial returns. This page explains how the organization addresses funding, donations, and allocation in a way that is understandable and accountable.":
    "CeloHT pa yon pwojè jeton epi li pa pwomèt pwofi finansye. Paj sa a esplike fason òganizasyon an jere finansman, don ak distribisyon lajan yon fason ki fasil pou konprann epi ki rann kont.",
  "What this includes": "Sa sa gen ladan",
  "The public-facing model": "Modèl piblik la",
  "Key principle": "Prensip prensipal",
  "No hidden allocation": "Pa gen distribisyon lajan kache",
  "Transparency is more important than perfect reporting in one moment. The goal is to make the logic of funding and allocation understandable to ordinary users, even when a project does not publish every internal financial detail in public.":
    "Transparans pi enpòtan pase yon rapò pafè nan yon sèl moman. Objektif la se fè itilizatè òdinè konprann lojik finansman ak distribisyon lajan an, menm lè pwojè a pa pibliye tout detay finansye entèn li yo.",
  "That means distinguishing between genuinely public information, operationally sensitive information, and future reporting priorities. CeloHT does not invent revenue, user growth, or treasury figures it cannot verify.":
    "Sa vle di fè diferans ant enfòmasyon ki vrèman piblik, enfòmasyon operasyonèl ki sansib ak sa n ap bay priyorite nan rapò pita. CeloHT pa envante chif revni, kwasans itilizatè oswa trezò li pa kapab verifye.",
  "Need the governance context?": "Ou bezwen kontèks sou gouvènans?",
  "Budgeting, decision-making, and public accountability are tied directly to the project’s governance model.":
    "Bidjè, pran desizyon ak rann kont piblik gen rapò dirèk ak modèl gouvènans pwojè a.",
  "On-chain Transparency": "Transparans sou chèn",
  "Smart contract deployment and verification where confirmed":
    "Deplwaman ak verifikasyon kontra entelijan lè sa konfime",
  "Wallet transactions that are publicly visible on the Celo network":
    "Tranzaksyon bous ki vizib piblikman sou rezo Celo a",
  "Public donation flows when publicly verifiable":
    "Chemen don piblik lè moun kapab verifye yo",
  "Impact records where they are transparently published":
    "Dosye enpak lè yo pibliye yon fason transparan",
  "Governance records when available and published":
    "Dosye gouvènans lè yo disponib epi pibliye",
  "On-chain": "Sou chèn",
  "On-chain transparency": "Transparans sou chèn",
  "Public records, when the data is genuinely public":
    "Dosye piblik, lè done yo vrèman piblik",
  "CeloHT’s transparency model relies on public accountability and honest clarity about what is independently verifiable versus what remains off-chain or unpublished.":
    "Modèl transparans CeloHT la chita sou rann kont piblik ak eksplikasyon onèt sou sa moun ka verifye poukont yo, ak sa ki rete deyò chèn oswa poko pibliye.",
  "What is verifiable": "Sa ki kapab verifye",
  "Independent checks we can point to": "Verifikasyon endepandan nou ka montre",
  "Important caveat": "Enpòtan pou sonje",
  "Not everything is public by default":
    "Se pa tout bagay ki piblik otomatikman",
  "Some actions are inherently public on a blockchain, but not every project decision, personal record, or operational detail is intended for public disclosure. Transparent governance means publishing what can be responsibly shared without exposing sensitive information or creating security risks.":
    "Gen aksyon ki piblik natirèlman sou yon blòkchèn, men se pa tout desizyon pwojè, dosye pèsonèl oswa detay operasyonèl ki fèt pou piblik. Gouvènans transparan vle di pibliye sa nou kapab pataje responsabman san nou pa ekspoze enfòmasyon sansib oswa kreye risk sekirite.",
  "The project does not claim on-chain data where it has not been published or verified. Where addresses or explorer links are not yet confirmed, this website will clearly state that the information is pending publication rather than inventing it.":
    "Pwojè a pa fè deklarasyon sou done sou chèn si yo poko pibliye oswa verifye. Lè adrès oswa lyen eksploratè poko konfime, sit sa a ap di klèman piblikasyon enfòmasyon an poko fèt olye li envante yo.",
  "Need the broader accountability framework?":
    "Ou bezwen pi gwo kad rann kont lan?",
  "Financial transparency, governance, and security practices are all part of the same public accountability model.":
    "Transparans finansye, gouvènans ak pratik sekirite fè pati menm modèl rann kont piblik la.",
  "Read financial transparency": "Li sou transparans finansye",
  "Visit security": "Gade paj sekirite a",
  Security: "Sekirite",
  "Report privately, never in a public issue":
    "Fè rapò an prive, pa janm nan yon pwoblèm piblik",
  "These are the website's main protections and the confidential way to report a problem.":
    "Men prensipal pwoteksyon sit la ak fason konfidansyèl pou rapòte yon pwoblèm.",
  Reporting: "Rapò",
  "Where to send a vulnerability report":
    "Kote pou voye rapò sou yon vilnerabilite",
  "Email:": "Imèl:",
  "For a sensitive issue, use the private address above and never share personal data, a private key, or a recovery phrase.":
    "Pou yon pwoblèm sansib, sèvi ak adrès prive ki anwo a; pa janm pataje done pèsonèl, kle prive oswa fraz rekiperasyon.",
  "This website": "Sit sa a",
  Practices: "Pratik",
  "Security headers are configured for supported hosts; static hosting uses the public host policy in":
    "Yo konfigire antèt sekirite pou sèvè ki sipòte yo; hosting estatik sèvi ak politik sèvè piblik ki nan",
  "No secrets committed - environment variables only":
    "Pa gen sekrè nan kòd la — varyab anviwònman sèlman",
  "Dependency and repository security practices are documented in the public GitHub organization and repository policies.":
    "Pratik sekirite depandans ak depo yo dokimante nan òganizasyon GitHub piblik la ak politik depo yo.",
  "The dApp and contracts": "DApp la ak kontra yo",
  "OpenZeppelin’s audited AccessControl, Pausable, and ReentrancyGuard base contracts":
    "Kontra baz AccessControl, Pausable ak ReentrancyGuard OpenZeppelin verifye yo",
  "DonationManager’s platform fee is hard-capped at 5% directly in the contract code":
    "Kòd kontra a fikse plafon frè platfòm DonationManager a dirèkteman nan 5%",
  "Contract deployment and test claims are maintained in the dedicated smart-contract repository, not represented as website activity.":
    "Enfòmasyon sou deplwaman kontra ak tès yo rete nan depo kontra entelijan an; nou pa prezante yo kòm aktivite sit la.",
  "User protection": "Pwoteksyon itilizatè",
  "Simple, verifiable rules": "Règ senp ki ka verifye",
  "CeloHT never asks for a recovery phrase, private key, or password. The":
    "CeloHT pa janm mande fraz rekiperasyon, kle prive oswa modpas. Paj",
  Support: "Sipò",
  Contact: "Kontak",
  "show the right channels for each request.":
    "montre bon chanèl pou chak demann.",
  "Risks and Protections": "Risk ak Pwoteksyon",
  "The main user, wallet, smart-contract, and adoption risks CeloHT documents and the protections around them.":
    "Prensipal risk itilizatè, bous, kontra entelijan ak adopsyon CeloHT dokimante yo ansanm ak pwoteksyon ki asosye.",
  "CeloHT is built around financial and blockchain tools that carry real risks. Clear education, cautious product claims, and private vulnerability reporting are part of the protection model.":
    "CeloHT sèvi ak zouti finansye ak blòkchèn ki gen risk reyèl. Edikasyon klè, deklarasyon pridan sou pwodwi yo ak rapò prive sou vilnerabilite fè pati modèl pwoteksyon an.",
  "Wallet and user risk": "Risk bous ak itilizatè",
  "A lost seed phrase, leaked private key, phishing message, or mistaken transaction can cause irreversible loss. CeloHT never asks for wallet secrets and directs sensitive security reports to":
    "Pèdi fraz rekiperasyon, kle prive ki koule, mesaj magouy oswa move tranzaksyon ka lakòz pèt irevokab. CeloHT pa janm mande sekrè bous epi li voye rapò sekirite sansib yo bay",
  "Smart-contract and network risk": "Risk kontra entelijan ak rezo",
  "Protection practices": "Pratik pwoteksyon",
  "Content Security Policy and security headers for the website.":
    "Politik sekirite kontni ak antèt sekirite pou sit la.",
  "Automated typecheck, lint, tests, and build verification in the project workflow; additional host or repository controls should be verified in the relevant public configuration.":
    "Tès otomatik kalite tip, lint, tès ak verifikasyon konstriksyon nan pwosesis pwojè a; verifye lòt kontwòl sèvè oswa depo yo nan konfigirasyon piblik ki konsène a.",
  "Education that explains risks before encouraging use.":
    "Edikasyon ki esplike risk yo anvan ankouraje itilizasyon.",
  "Public governance and transparency pages that make policy changes inspectable.":
    "Paj piblik sou gouvènans ak transparans ki pèmèt moun egzamine chanjman politik yo.",
  "Continue to the full policy": "Kontinye nan politik konplè a",
  "Read the": "Li",
  " for reporting instructions and the ": "pou enstriksyon rapò a ak",
  " for project boundaries.": "pou limit pwojè a.",
  "Funding model": "Modèl finansman",
  "Open Source": "Open Source",
  "CeloHT Open Source | Official Public Documentation & Transparency Center":
    "Open Source CeloHT | Sant Ofisyèl Dokimantasyon Piblik ak Transparans",
  "CeloHT Open Source": "Open Source CeloHT",
  "CeloHT's public code, documentation, governance, research, and infrastructure ecosystem.":
    "Ekosistèm piblik CeloHT ki gen kòd, dokimantasyon, gouvènans, rechèch ak enfrastrikti.",
  "Open by design. Documented for transparency. Built for long-term public value.":
    "Louvri depi nan konsepsyon. Dokimante pou transparans. Bati pou valè piblik alontèm.",
  "CeloHT develops and documents its public infrastructure, research, policies and ecosystem resources through an open and transparent model designed to make the project understandable, inspectable and accountable.":
    "CeloHT devlope epi dokimante enfrastrikti piblik, rechèch, politik ak resous ekosistèm li yo ak yon modèl ouvè ak transparan ki fè pwojè a fasil pou konprann, egzamine epi rann kont.",
  "Explore Public Resources →": "Dekouvri Resous Piblik →",
  "Read the Documentation": "Li Dokimantasyon an",
  "Our Open Source Principles": "Prensip Open Source nou yo",
  "Standards guiding our work": "Nòm ki gide travay nou",
  "What We Make Public": "Sa nou rann piblik",
  "Nine areas of public transparency": "Nèf domèn transparans piblik",
  "CeloHT maintains a public ecosystem of code, documentation, research, and infrastructure. Each project serves a specific role and carries a status designation indicating its current state.":
    "CeloHT kenbe yon ekosistèm piblik kòd, dokimantasyon, rechèch ak enfrastrikti. Chak pwojè gen yon wòl espesifik ak yon etikèt sitiyasyon ki montre eta aktyèl li.",
  "The public stack": "Kouch piblik yo",
  "Explore the ecosystem by layer": "Dekouvri ekosistèm nan pa kouch",
  "View repository": "Gade depo a",
  "Status language": "Sans sitiyasyon yo",
  "Repository presence is not a production claim":
    "Yon depo egziste pa vle di li pare pou pwodiksyon",
  "“Live” means the repository is an active public reference or operating public layer. “In development” identifies infrastructure that is being built or verified and should not be read as a promise of production availability. Pilot and planned work are labeled separately as it matures.":
    "“An fonksyon” vle di depo a se yon referans piblik aktif oswa yon kouch piblik k ap fonksyone. “An devlopman” vle di y ap konstwi oswa verifye enfrastrikti a; sa pa pwomèt li pare pou pwodiksyon. Nou make travay pilòt ak travay planifye apa pandan y ap devlope.",
  "Read the project context": "Li kontèks pwojè a",
  "The Open Source center connects these repositories to CeloHT's policies, governance, research, and transparency commitments.":
    "Sant Open Source la konekte depo sa yo ak politik, gouvènans, rechèch ak angajman transparans CeloHT.",
  "Open Source center": "Sant Open Source",
  "Visit the GitHub organization": "Vizite òganizasyon GitHub la",
  "CeloHT is more than a website or a dApp.":
    "CeloHT plis pase yon sit oswa yon DApp.",
  "CeloHT is built as an open-source ecosystem of public software, applications, and infrastructure. Its work is rooted in Haiti and designed around practical real-world access, while its open architecture can evolve beyond a single geography. Each repository has a defined role and an honest maturity label.":
    "CeloHT se yon ekosistèm lojisyèl, aplikasyon ak enfrastrikti piblik ki ouvè. Travay li anrasinen ann Ayiti epi li fèt pou aksè pratik nan lavi reyèl, pandan achitekti ouvè a ka depase yon sèl zòn jewografik. Chak depo gen yon wòl defini ak yon etikèt matirite ki onèt.",
  "Core & Public Layer": "Nwayo ak Kouch Piblik",
  "Production Infrastructure": "Enfrastrikti Pwodiksyon",
  "Governance, Research & Ecosystem": "Gouvènans, Rechèch ak Ekosistèm",
  Live: "An fonksyon",
  "In development": "An devlopman",
  "In Development": "An devlopman",
  Planned: "Planifye",
  Pilot: "Pilòt",
  Archived: "Achive",
  Role: "Wòl",
  Operational: "Operasyonèl",
  Completed: "Fini",
  Active: "Aktif",
  "Near-Term": "Nan yon ti tan",
  "Long-Term": "Alontèm",
  "Brand Resources": "Resous Mak la",
  "Official visual identity and media": "Idantite vizyèl ofisyèl ak medya",
  "Public Resources Directory": "Anyè Resous Piblik",
  "Where to find information": "Kote pou jwenn enfòmasyon",
  "Complete directory of public CeloHT information. All resources are internal to the CeloHT website and do not require external navigation.":
    "Anyè konplè enfòmasyon piblik CeloHT. Tout resous yo sou sit CeloHT la; pa bezwen ale sou lòt sit.",
  "Ready to explore CeloHT's public infrastructure?":
    "Ou pare pou dekouvri enfrastrikti piblik CeloHT?",
  "Everything you need to understand CeloHT's open development, transparency, and public resources is available here. No GitHub account required.":
    "Tout sa ou bezwen pou konprann devlopman ouvè, transparans ak resous piblik CeloHT la disponib isit la. Ou pa bezwen kont GitHub.",
  "Explore Public Resources": "Dekouvri Resous Piblik",
  "Read Full Documentation": "Li tout dokimantasyon an",
  "CeloHT's governance is public and documented. Organizational structure, decision-making principles, and governance frameworks are maintained in public repositories and accessible through CeloHT's official documentation.":
    "Gouvènans CeloHT la piblik epi dokimante. Estrikti òganizasyonèl, prensip desizyon ak kad gouvènans yo nan depo piblik epi yo aksesib nan dokimantasyon ofisyèl CeloHT.",
  "Transparency is not optional at CeloHT. We distinguish current work from planned work, maintain public documentation, and preserve a history of decisions and organizational development.":
    "Transparans pa opsyonèl nan CeloHT. Nou separe travay aktyèl ak travay planifye, kenbe dokimantasyon piblik epi konsève istwa desizyon ak devlopman òganizasyon an.",
  "CeloHT documents its security practices and maintains a responsible disclosure process for vulnerability reporting. Security information is publicly available to enable community review and verification.":
    "CeloHT dokimante pratik sekirite li yo epi li gen yon pwosesis divilgasyon responsab pou rapò vilnerabilite. Enfòmasyon sekirite yo piblik pou kominote a ka egzamine epi verifye yo.",
  "Public security practices and responsible disclosure":
    "Pratik sekirite piblik ak divilgasyon responsab",
  "Technical analysis and evidence-based work":
    "Analiz teknik ak travay ki baze sou prèv",
  "CeloHT publishes research papers, technical specifications, RFCs, and evidence-based analysis. Research is organized and made accessible through public repositories and documentation.":
    "CeloHT pibliye atik rechèch, espesifikasyon teknik, RFC ak analiz ki baze sou prèv. Rechèch yo òganize epi aksesib nan depo piblik ak dokimantasyon.",
  "Explore Research Repository →": "Dekouvri Depo Rechèch la →",
  "Public rules and frameworks": "Règ ak kad piblik",
  "CeloHT maintains public policies governing governance, security, privacy, accessibility, community standards, and other relevant areas. These policies are regularly reviewed and updated to reflect the project's evolution.":
    "CeloHT kenbe politik piblik sou gouvènans, sekirite, vi prive, aksè, nòm kominotè ak lòt domèn enpòtan. Nou revize epi mete politik sa yo ajou regilyèman pou yo mache ak evolisyon pwojè a.",
  "Public development direction": "Direksyon devlopman piblik",
  "CeloHT maintains a public roadmap distinguishing completed work, current work, near-term plans, and longer-term vision. This allows the community to understand our development direction and progress.":
    "CeloHT kenbe yon plan piblik ki separe travay fini, travay aktyèl, plan pou pi devan ak vizyon alontèm. Sa pèmèt kominote a konprann direksyon devlopman nou ak pwogrè a.",
  "CeloHT's brand resources, including logos, visual identity, typography, and brand story, are publicly available for reference and approved uses.":
    "Resous mak CeloHT yo, tankou logo, idantite vizyèl, tipografi ak istwa mak la, disponib piblikman pou konsiltasyon ak itilizasyon ki apwouve.",
  "Projects & Public Infrastructure": "Pwojè ak Enfrastrikti Piblik",
  "Explore the public repositories and infrastructure that make up the CeloHT open-source ecosystem.":
    "Dekouvri depo piblik ak enfrastrikti ki fòme ekosistèm open source CeloHT la.",
  "The CeloHT ecosystem": "Ekosistèm CeloHT la",
  "Public accountability and decision-making":
    "Rann kont piblik ak pran desizyon",
  "How we maintain public accountability": "Kijan nou asire rann kont piblik",
  "Important public information is documented and made accessible.":
    "Nou dokimante enfòmasyon piblik ki enpòtan epi nou rann yo aksesib.",
  Verifiability: "Verifikasyon endepandan",
  "Public claims should be supported by information that can be independently examined.":
    "Enfòmasyon ki ka verifye poukont yo dwe soutni deklarasyon piblik yo.",
  "Project decisions, policies and development status should be clearly documented.":
    "Nou dwe dokimante desizyon, politik ak sitiyasyon devlopman pwojè a aklè.",
  "Important knowledge should exist in durable public documentation.":
    "Konesans enpòtan dwe rete nan dokimantasyon piblik ki dire.",
  "Open Development": "Devlopman Ouvè",
  "The project should distinguish publicly between current work, planned work and completed work.":
    "Pwojè a dwe separe travay aktyèl, travay planifye ak travay fini yon fason piblik.",
  "Long-Term Sustainability": "Dirabilite Alontèm",
  "Public documentation and infrastructure should remain understandable and maintainable over time.":
    "Dokimantasyon ak enfrastrikti piblik dwe rete fasil pou konprann ak antreteni sou tan.",
  "Source Code": "Kòd Sous",
  "Public software and technical infrastructure.":
    "Lojisyèl piblik ak enfrastrikti teknik.",
  "Architecture, technical references, educational resources and project documentation.":
    "Achitekti, referans teknik, resous edikasyon ak dokimantasyon pwojè a.",
  "Public governance principles, decision frameworks and organizational documentation.":
    "Prensip gouvènans piblik, kad desizyon ak dokimantasyon òganizasyonèl.",
  "Security policies, responsible disclosure and security practices.":
    "Politik sekirite, divilgasyon responsab ak pratik sekirite.",
  "Technical research, specifications, analysis and evidence-based work.":
    "Rechèch teknik, espesifikasyon, analiz ak travay ki baze sou prèv.",
  "Educational resources related to blockchain, digital finance and CeloHT programs.":
    "Resous edikasyon sou blòkchèn, finans dijital ak pwogram CeloHT yo.",
  "Public rules covering governance, security, privacy, accessibility and other relevant areas.":
    "Règ piblik sou gouvènans, sekirite, vi prive, aksè ak lòt domèn enpòtan.",
  "Public development direction and project planning.":
    "Direksyon devlopman piblik ak planifikasyon pwojè.",
  "Official visual identity, brand story and public media resources.":
    "Idantite vizyèl ofisyèl, istwa mak la ak resous medya piblik.",
  "Flagship CeloHT repository containing the project's institutional context, governance, technical direction, policies, roadmap, and ecosystem documentation.":
    "Depo prensipal CeloHT ki gen kontèks enstitisyonèl pwojè a, gouvènans, direksyon teknik, politik, plan devlopman ak dokimantasyon ekosistèm.",
  "Core project and institutional reference":
    "Pwojè prensipal ak referans enstitisyonèl",
  "Official public website for CeloHT, providing the public information, transparency, documentation, ecosystem and community communication layer.":
    "Sit piblik ofisyèl CeloHT ki bay enfòmasyon piblik, transparans, dokimantasyon, ekosistèm ak kominikasyon kominotè.",
  "Public information layer": "Kouch enfòmasyon piblik",
  "Central technical documentation covering architecture, governance, APIs, developer resources, education, research, policies and ecosystem documentation.":
    "Dokimantasyon teknik santral sou achitekti, gouvènans, API, resous devlopè, edikasyon, rechèch, politik ak ekosistèm.",
  "Technical knowledge base": "Baz konesans teknik",
  "CeloHT's public application layer connecting users with education, digital payments, wallet functionality, agent infrastructure and ecosystem services.":
    "Kouch aplikasyon piblik CeloHT ki konekte itilizatè yo ak edikasyon, peman dijital, fonksyon bous, enfrastrikti ajan ak sèvis ekosistèm.",
  "Public application layer": "Kouch aplikasyon piblik",
  "Experimental interactive demonstration of CeloHT workflows, interfaces and ecosystem concepts.":
    "Demonstrasyon entèaktif eksperimantal sou pwosesis CeloHT, entèfas ak konsèp ekosistèm.",
  "Experimental demonstration": "Demonstrasyon eksperimantal",
  "Backend service layer providing authenticated APIs and application services connecting the CeloHT frontend, data layer and blockchain infrastructure.":
    "Kouch sèvis backend ki bay API otantifye epi konekte entèfas CeloHT, kouch done ak enfrastrikti blòkchèn.",
  "Backend application infrastructure": "Enfrastrikti aplikasyon backend",
  "Blockchain indexing infrastructure responsible for processing relevant Celo network activity and making indexed data available to CeloHT application services.":
    "Enfrastrikti endeksasyon blòkchèn ki trete aktivite rezo Celo ki enpòtan epi mete done yo disponib pou sèvis aplikasyon CeloHT yo.",
  "Blockchain data infrastructure": "Enfrastrikti done blòkchèn",
  "Persistent data infrastructure containing database schema, migrations, Row Level Security and supporting data-layer configuration for CeloHT services.":
    "Enfrastrikti done pèmanan ki gen estrikti baz done, migrasyon, Row Level Security ak konfigirasyon kouch done pou sèvis CeloHT yo.",
  "Persistent data layer": "Kouch done pèmanan",
  "Administrative interface for authorized CeloHT operators and governance-controlled operational workflows.":
    "Entèfas administrasyon pou operatè CeloHT ki otorize ak pwosesis operasyon gouvènans kontwole.",
  "Administrative operations layer": "Kouch operasyon administratif",
  "On-chain smart contract infrastructure supporting CeloHT programs and blockchain-integrated functionality.":
    "Enfrastrikti kontra entelijan sou chèn ki soutni pwogram CeloHT ak fonksyon ki konekte ak blòkchèn.",
  "On-chain infrastructure": "Enfrastrikti sou chèn",
  "Dedicated governance infrastructure for CeloHT decision-making, proposals, authorization, governance workflows and community-controlled operations.":
    "Enfrastrikti gouvènans dedye pou desizyon, pwopozisyon, otorizasyon, pwosesis gouvènans ak operasyon kominote a kontwole nan CeloHT.",
  "Governance infrastructure": "Enfrastrikti gouvènans",
  "Public research repository containing technical research, specifications, RFCs, security analysis and evidence-based work related to the CeloHT ecosystem.":
    "Depo rechèch piblik ki gen rechèch teknik, espesifikasyon, RFC, analiz sekirite ak travay ki baze sou prèv sou ekosistèm CeloHT.",
  "Research and technical analysis": "Rechèch ak analiz teknik",
  "Official visual identity, logos, typography, colors, brand guidelines and approved visual resources.":
    "Idantite vizyèl ofisyèl, logo, tipografi, koulè, gid mak ak resous vizyèl ki apwouve.",
  "Brand and visual infrastructure": "Enfrastrikti mak ak vizyèl",
  "Public institutional and ecosystem information resource explaining the CeloHT project, its model, development, infrastructure and opportunities for ecosystem support.":
    "Resous piblik sou enstitisyon ak ekosistèm ki esplike pwojè CeloHT, modèl li, devlopman, enfrastrikti ak fason pou soutni ekosistèm nan.",
  "Institutional and ecosystem resource": "Resous enstitisyonèl ak ekosistèm",
  "Organization-wide GitHub community health files, contribution standards, security policies, issue templates and repository governance defaults.":
    "Fichye GitHub pou sante kominotè òganizasyon an, nòm kontribisyon, politik sekirite, modèl pwoblèm ak règ gouvènans depo yo.",
  "Organization-level open-source infrastructure":
    "Enfrastrikti open source nan nivo òganizasyon",
  "How the public CeloHT ecosystem is structured.":
    "Kijan ekosistèm piblik CeloHT la òganize.",
  "System Architecture": "Achitekti Sistèm",
  "Technical Documentation": "Dokimantasyon Teknik",
  "Technical concepts and implementation documentation.":
    "Konsèp teknik ak dokimantasyon aplikasyon.",
  "API Reference": "Referans API",
  "Governance Documentation": "Dokimantasyon Gouvènans",
  "Public governance information.": "Enfòmasyon piblik sou gouvènans.",
  "Governance Framework": "Kad Gouvènans",
  "Security Documentation": "Dokimantasyon Sekirite",
  "Security policies and procedures.": "Politik ak pwosedi sekirite.",
  "Security Policy": "Politik Sekirite",
  "Educational resources.": "Resous edikasyon.",
  "Education Resources": "Resous Edikasyon",
  "Research and technical analysis.": "Rechèch ak analiz teknik.",
  "Research Repository": "Depo Rechèch",
  "Organizational Structure": "Estrikti Òganizasyonèl",
  "CeloHT's organization is documented in the public governance repository.":
    "Òganizasyon CeloHT dokimante nan depo gouvènans piblik la.",
  "Decision-Making Principles": "Prensip pou Pran Desizyon",
  "Public principles guide decision-making and organizational evolution.":
    "Prensip piblik yo gide pran desizyon ak evolisyon òganizasyon an.",
  "Full governance documentation is publicly available.":
    "Tout dokimantasyon gouvènans lan disponib piblikman.",
  "Project Transparency": "Transparans Pwojè",
  "Current work is distinguished from planned work and completed work.":
    "Nou fè diferans ant travay aktyèl, travay planifye ak travay fini.",
  "Documentation Transparency": "Transparans Dokimantasyon",
  "Important project documentation is publicly accessible.":
    "Dokimantasyon enpòtan pwojè a aksesib piblikman.",
  "Development Transparency": "Transparans Devlopman",
  "Public project status and development history are available.":
    "Sitiyasyon piblik pwojè a ak istwa devlopman an disponib.",
  "Policy Transparency": "Transparans Politik",
  "Relevant policies are accessible to the public.":
    "Politik ki enpòtan yo aksesib pou piblik la.",
  "Vulnerability Reporting": "Rapò Vilnerabilite",
  "Public security reporting and handling procedures.":
    "Pwosedi piblik pou rapòte ak jere pwoblèm sekirite.",
  "Responsible disclosure process for security vulnerabilities.":
    "Pwosesis divilgasyon responsab pou vilnerabilite sekirite yo.",
  "Wallet Safety": "Sekirite Bous",
  "Security resources for users.": "Resous sekirite pou itilizatè yo.",
  "Smart Contract Security": "Sekirite Kontra Entelijan",
  "Smart contract security practices and documentation.":
    "Pratik sekirite ak dokimantasyon kontra entelijan.",
  "Dependency Security": "Sekirite Depandans",
  "Dependency management and security practices.":
    "Jesyon depandans ak pratik sekirite.",
  "Governance Policy": "Politik Gouvènans",
  "Public governance framework and decision-making processes.":
    "Kad gouvènans piblik ak pwosesis pou pran desizyon.",
  "Security practices and vulnerability reporting.":
    "Pratik sekirite ak rapò vilnerabilite.",
  "Privacy Policy": "Politik Vi Prive",
  "Privacy and data handling practices.":
    "Pratik sou vi prive ak tretman done.",
  "Accessibility Policy": "Politik Aksesibilite",
  "Commitment to accessible design and inclusive practices.":
    "Angajman pou konsepsyon aksesib ak pratik enklizif.",
  "Community standards and expected behavior.":
    "Nòm kominotè ak konpòtman moun dwe genyen.",
  "CeloHT's public position on no-token governance and financial accountability.":
    "Pozisyon piblik CeloHT sou gouvènans san jeton ak responsablite finansye.",
  "Launched public website and documentation":
    "Lanse sit piblik la ak dokimantasyon an",
  "Established governance framework": "Mete kad gouvènans lan an plas",
  "Published brand guidelines": "Pibliye gid mak la",
  "Released initial DApp": "Lage premye DApp la",
  "Current Work": "Travay K ap Fèt Kounye a",
  "Expanding education resources": "Elaji resous edikasyon yo",
  "Scaling agent network infrastructure": "Ogmante enfrastrikti rezo ajan an",
  "Enhancing documentation": "Amelyore dokimantasyon an",
  "Building community partnerships": "Kreye patenarya kominotè",
  "Near-Term (Next 6 months)": "Nan Kout Tèm (6 pwochen mwa yo)",
  "Advanced smart contract functionality": "Fonksyon avanse kontra entelijan",
  "Enhanced DApp features": "Fonksyon DApp amelyore",
  "Research publication plan": "Plan piblikasyon rechèch",
  "Community governance expansion": "Elajisman gouvènans kominotè",
  "Longer-Term (6-12+ months)": "Alontèm (6–12 mwa oswa plis)",
  "Advanced on-chain infrastructure": "Enfrastrikti avanse sou chèn",
  "Full decentralized governance implementation":
    "Aplikasyon konplè gouvènans desantralize",
  "Extended research initiatives": "Elajisman inisyativ rechèch yo",
  "Broader ecosystem partnerships": "Patenarya pi laj nan ekosistèm nan",
  "Brand Identity": "Idantite Mak",
  "Official CeloHT brand guidelines and usage standards.":
    "Gid mak ofisyèl CeloHT ak nòm itilizasyon.",
  "Logo & Visual Assets": "Logo ak Resous Vizyèl",
  "Logos, icons, and visual identity components.":
    "Logo, ikòn ak eleman idantite vizyèl.",
  "Color Palette": "Palèt Koulè",
  "Official color specifications and usage guidelines.":
    "Espesifikasyon koulè ofisyèl ak gid itilizasyon.",
  Typography: "Tipografi",
  "Typography standards and font guidelines.": "Nòm tipografi ak gid polis.",
  "Brand Story": "Istwa Mak la",
  "CeloHT's mission, vision, and public narrative.":
    "Misyon, vizyon ak istwa piblik CeloHT.",
  "Responsible Disclosure": "Divilgasyon Responsab",
  "Technical Papers": "Dokiman Teknik",
  "Analysis & Specs": "Analiz ak Espesifikasyon",
  "All Policies": "Tout Politik yo",
  Brand: "Mak",
  "Logo & Assets": "Logo ak Resous",
  "Celo and Valora are our current standard, but we’re aware the crypto ecosystem keeps evolving. Any change to this foundational technology has to go through our governance process and be documented publicly.":
    "Celo ak Valora se estanda nou itilize kounye a, men nou konnen ekosistèm kriptomonnen an ap kontinye evolye. Nenpòt chanjman nan teknoloji fondamantal sa a dwe suiv pwosesis gouvènans nou epi dokimante piblikman.",
  "Smart Contract Layer": "Kouch Kontra Entelijan",
  "CeloHT Smart Contracts": "Kontra entelijan CeloHT",
  "CeloHT Users": "Itilizatè CeloHT",
  Wallets: "Bous",
  "CeloHT uses smart contracts as a programmable infrastructure layer for coordinating digital payments, agent-based services, education initiatives, donations, and impact-oriented activities. The architecture is designed to provide transparent, verifiable, and permission-aware interactions onchain.":
    "CeloHT sèvi ak kontra entelijan kòm yon kouch enfrastrikti pwogramab pou kowòdone peman dijital, sèvis ajan, inisyativ edikasyon, don ak aktivite ki gen enpak. Achitekti a fèt pou bay entèraksyon transparan, verifyab epi ki respekte otorizasyon sou chèn nan.",
  "Modular by design": "Modilè depi nan konsepsyon",
  "Permission-aware": "Ki respekte otorizasyon",
  "The CeloHT smart-contract layer is organized around modular components that support different parts of the ecosystem while maintaining clear separation of responsibilities.":
    "Kouch kontra entelijan CeloHT la òganize an konpozan modilè ki soutni diferan pati ekosistèm nan pandan yo kenbe responsablite yo byen separe.",
  "User / Agent": "Itilizatè / Ajan",
  "CeloHT Application": "Aplikasyon CeloHT",
  Wallet: "Bous",
  "Celo Network": "Rezo Celo",
  "Onchain Events & Records": "Evènman ak dosye sou chèn",
  Community: "Kominote",
  Services: "Sèvis",
  "CeloHT applications interact with the smart-contract layer through wallet-based transactions and onchain calls. Contract events and transaction records can provide a transparent foundation for applications, analytics, and impact tracking.":
    "Aplikasyon CeloHT yo kominike ak kouch kontra entelijan an atravè tranzaksyon ki fèt ak bous ak apèl sou chèn. Evènman kontra ak dosye tranzaksyon yo ka bay yon baz transparan pou aplikasyon, analiz ak swivi enpak.",
  "The CeloHT architecture emphasizes non-custodial interaction patterns where appropriate, allowing users and agents to interact through their own wallets while smart contracts provide programmable coordination and verification.":
    "Lè sa apwopriye, achitekti CeloHT la mete aksan sou entèraksyon kote pèsonn pa kenbe aktif itilizatè yo; itilizatè ak ajan sèvi ak pwòp bous yo, epi kontra entelijan yo bay kowòdinasyon ak verifikasyon pwogramab.",
  "This architecture-level description does not assume that every component follows the same custody model. The appropriate interaction pattern depends on the service and its documented contract responsibilities.":
    "Deskripsyon achitekti sa a pa sipoze tout konpozan yo suiv menm modèl gad aktif. Fason entèraksyon an fèt depann de sèvis la ak responsablite kontra li dokimante.",
  "Security is treated as a core architectural concern. The contract layer uses explicit roles and bounded responsibilities, with test-driven contract development supporting review of behavior and invariants. Critical production contracts should be designed for independent security review and audit; this architecture overview does not claim that such a review has occurred.":
    "Sekirite se yon aspè santral nan achitekti a. Kouch kontra a sèvi ak wòl klè ak responsablite limite; devlopman kontra ak tès ede verifye konpòtman ak règ ki dwe toujou vre. Kontra enpòtan pou pwodiksyon ta dwe fèt pou revizyon ak odit sekirite endepandan; apèsi sa a pa di revizyon sa a deja fèt.",
  "Blockchain transactions provide publicly verifiable records of contract interactions. The architecture can support transparent application and impact records without relying on private reporting alone.":
    "Tranzaksyon blòkchèn yo bay dosye piblik moun ka verifye sou entèraksyon kontra yo. Achitekti a ka soutni dosye aplikasyon ak enpak ki transparan san li pa konte sèlman sou rapò prive.",
  "Separating components allows CeloHT to evolve individual services without unnecessarily coupling every application feature to a single contract. Each domain can retain a clear responsibility while sharing a coherent access-control and payment model.":
    "Lè konpozan yo separe, CeloHT ka fè sèvis yo evolye san li pa mare chak fonksyon aplikasyon ak yon sèl kontra san nesesite. Chak domèn ka kenbe responsablite pa li pandan yo pataje yon modèl kontwòl aksè ak peman ki mache ansanm.",
  "CeloHT DApp / Applications": "DApp CeloHT / Aplikasyon",
  "CeloHT Smart Contract Layer": "Kouch Kontra Entelijan CeloHT",
  "USDm / CELO ecosystem infrastructure": "Enfrastrikti ekosistèm USDm / CELO",
  "Designed to connect CeloHT's real-world initiatives with programmable blockchain infrastructure.":
    "Fèt pou konekte inisyativ reyèl CeloHT yo ak enfrastrikti blòkchèn pwogramab.",
  "Explore the CeloHT Smart Contract Code":
    "Dekouvri Kòd Kontra Entelijan CeloHT",
  "Explore the open-source smart-contract architecture and implementation.":
    "Dekouvri achitekti ak aplikasyon kontra entelijan open source la.",
  "Explore the DApp": "Dekouvri DApp la",
  "View the Smart Contracts Repository": "Gade Depo Kontra Entelijan yo",
  "Agent Network": "Rezo Ajan",
  "What agents do": "Sa ajan yo fè",
  "How it works": "Kijan sa fonksyone",
  "No-Token Policy": "Politik San Jeton",
  "for the public reporting model and": "pou modèl rapò piblik la ak",
  "for decision responsibilities.": "pou responsablite nan pran desizyon.",
  and: "ak",
  "Smart contracts, wallets, RPC providers, stablecoins, and the Celo network can change or fail. The project publishes contract status and addresses only when verified, and separates planned deployments from live deployments.":
    "Kontra entelijan, bous, founisè RPC, stablecoin ak rezo Celo a ka chanje oswa sispann mache. Pwojè a pibliye sitiyasyon ak adrès kontra sèlman lè yo verifye, epi li separe deplwaman planifye ak deplwaman ki aktif.",
  "for reporting instructions and the": "pou enstriksyon rapò a ak",
  "for project boundaries.": "pou limit pwojè a.",
  Research: "Rechèch",
  Policies: "Politik",
  "Code of Conduct": "Kòd Konduit",
  Governance: "Gouvènans",
  Education: "Edikasyon",
  Experimental: "Eksperimantal",
  "CeloHT smart contract layer connected to six protocol components":
    "Kouch kontra entelijan CeloHT konekte ak sis konpozan pwotokòl",
};

const es: Record<string, string> = {
  Technology: "Tecnología",
  "How CeloHT uses Celo, CELO, USDm, Valora, MiniPay, and WalletConnect as wallet and payment infrastructure we build on, not products we own.":
    "Cómo CeloHT utiliza Celo, CELO, USDm, Valora, MiniPay y WalletConnect como infraestructura de billeteras y pagos sobre la que construimos, no como productos propios.",
  "Base network": "Red base",
  "A public Layer-1 blockchain built for mobile-first access, using Proof-of-Stake consensus and EVM compatibility. CeloHT uses it as the base chain for agent-network transactions and reforestation rewards.":
    "Una blockchain pública de capa 1 diseñada para el acceso móvil, que utiliza consenso Proof-of-Stake y es compatible con EVM. CeloHT la usa como cadena base para las transacciones de la red de agentes y las recompensas de reforestación.",
  "Stable-value payments": "Pagos de valor estable",
  "A stablecoin pegged to the US dollar, used for everyday transactions - cash-in/cash-out, transfers, and rewards - because price stability makes it practical for daily use.":
    "Una stablecoin vinculada al dólar estadounidense, utilizada para transacciones cotidianas —depósitos y retiros de efectivo, transferencias y recompensas— porque la estabilidad de su precio facilita el uso diario.",
  "Network utility": "Utilidad de la red",
  "The network's native asset, used for transaction fees and governance within the Celo protocol itself. We teach users what it is without positioning it as our primary product.":
    "El activo nativo de la red, utilizado para pagar transacciones y participar en la gobernanza del protocolo Celo. Enseñamos a los usuarios qué es sin presentarlo como nuestro producto principal.",
  "Mobile wallet": "Billetera móvil",
  "A mobile wallet built for simplicity, letting users send and receive USDm and CELO without needing to understand everything under the hood. CeloHT does not own or operate it.":
    "Una billetera móvil sencilla que permite enviar y recibir USDm y CELO sin tener que comprender toda la tecnología subyacente. CeloHT no la posee ni la opera.",
  "Infrastructure we use, not infrastructure we own":
    "Infraestructura que usamos, no que poseemos",
  "Celo, CELO, USDm, and Valora are our technical foundation. CeloHT doesn't operate any of them  -  we build the education and community process that makes them accessible.":
    "Celo, CELO, USDm y Valora son nuestra base técnica. CeloHT no opera ninguno de ellos; desarrollamos los procesos educativos y comunitarios que los hacen accesibles.",
  "Core infrastructure": "Infraestructura central",
  "The infrastructure layer": "La capa de infraestructura",
  "Not a permanent, exclusive choice":
    "Una elección que no es permanente ni exclusiva",
  "Governed, not assumed": "Gobernado, no dado por sentado",
  "See the architecture behind it": "Conoce la arquitectura que lo sustenta",
  "Our public documentation covers the technical layers of the CeloHT ecosystem in full detail.":
    "Nuestra documentación pública describe en detalle las capas técnicas del ecosistema CeloHT.",
  "Read technical documentation": "Leer la documentación técnica",
  "View governance": "Ver la gobernanza",
  "Technology Architecture": "Arquitectura tecnológica",
  "A plain-language explanation of how CeloHT connects education, wallets, community agents, and reforestation within the Celo ecosystem.":
    "Una explicación clara de cómo CeloHT conecta la educación, las billeteras, los agentes comunitarios y la reforestación dentro del ecosistema Celo.",
  Architecture: "Arquitectura",
  "A clear system, not a mysterious stack":
    "Un sistema claro, no una arquitectura misteriosa",
  "CeloHT uses a simple layered model: people, digital tools, wallet access, public blockchain infrastructure, and local community programs.":
    "CeloHT utiliza un modelo sencillo por capas: personas, herramientas digitales, acceso a billeteras, infraestructura pública de blockchain y programas comunitarios locales.",
  "For everyone": "Para todos",
  "How the ecosystem works": "Cómo funciona el ecosistema",
  "Technical description": "Descripción técnica",
  "How the system is organized": "Cómo se organiza el sistema",
  "Application layer": "Capa de aplicaciones",
  "The public-facing website and the DApp provide access points for information, onboarding, education, community coordination, and product interactions. They are designed to communicate clearly before code becomes the primary experience.":
    "El sitio web público y la DApp ofrecen acceso a información, incorporación, educación, coordinación comunitaria e interacciones con el producto. Están diseñados para comunicar con claridad antes de que el código se convierta en la experiencia principal.",
  "Wallet and chain layer": "Capa de billeteras y cadena",
  "Celo provides the underlying blockchain environment. Wallet support and stablecoin use are part of the practical user experience, while CeloHT focuses on education, access, and human coordination rather than operating the chain itself.":
    "Celo proporciona el entorno blockchain subyacente. La compatibilidad con billeteras y el uso de stablecoins forman parte de la experiencia práctica, mientras CeloHT se centra en la educación, el acceso y la coordinación humana, no en operar la cadena.",
  "Community layer": "Capa comunitaria",
  "Agents and local participants turn technical access into practical literacy and local trust. This is where the system becomes useful in real communities.":
    "Los agentes y participantes locales convierten el acceso técnico en conocimientos prácticos y confianza local. Aquí es donde el sistema resulta útil en comunidades reales.",
  "Impact and verification layer": "Capa de impacto y verificación",
  "Public data, verifiable records, and a transparent reporting model help distinguish action from aspiration. The architecture is designed so evidence can be checked by participants and observers.":
    "Los datos públicos, los registros verificables y un modelo de informes transparente permiten distinguir las acciones de las aspiraciones. La arquitectura permite que participantes y observadores comprueben las pruebas.",
  "Go deeper into the technical stack":
    "Profundizar en la arquitectura técnica",
  "Learn how the smart contracts and DApp fit into the design and governance model.":
    "Descubre cómo los contratos inteligentes y la DApp encajan en el modelo de diseño y gobernanza.",
  "Review smart contracts": "Revisar los contratos inteligentes",
  "Open the DApp": "Abrir la DApp",
  "CeloHT Smart Contracts | Programmable Blockchain Infrastructure":
    "Contratos inteligentes de CeloHT | Infraestructura blockchain programable",
  "Explore the CeloHT smart-contract architecture for programmable payments, agents, education, donations, reforestation, governance, and measurable impact on the Celo ecosystem.":
    "Explora la arquitectura de contratos inteligentes de CeloHT para pagos programables, agentes, educación, donaciones, reforestación, gobernanza e impacto medible en el ecosistema Celo.",
  "Agent Registry": "Registro de agentes",
  "Provides an onchain structure for registering and managing CeloHT agents and their operational status.":
    "Proporciona una estructura en cadena para registrar y administrar agentes de CeloHT y su estado operativo.",
  "Service Payments": "Pagos de servicios",
  "Provides programmable infrastructure for service-related payments and community transactions using supported assets within the Celo ecosystem.":
    "Proporciona infraestructura programable para pagos de servicios y transacciones comunitarias mediante activos compatibles del ecosistema Celo.",
  "Supports blockchain-based education infrastructure, including verifiable participation, learning records, and credential-oriented functionality where applicable.":
    "Admite infraestructura educativa basada en blockchain, incluida la participación verificable, los registros de aprendizaje y funciones de acreditación cuando corresponda.",
  "Donations & Impact": "Donaciones e impacto",
  "Provides programmable mechanisms for connecting contributions with CeloHT community and impact initiatives while enabling transparent onchain records.":
    "Proporciona mecanismos programables para vincular contribuciones con iniciativas comunitarias y de impacto de CeloHT, con registros transparentes en cadena.",
  Reforestation: "Reforestación",
  "Supports onchain structures for recording and coordinating environmental initiatives and measurable reforestation-related impact.":
    "Admite estructuras en cadena para registrar y coordinar iniciativas ambientales y medir el impacto de la reforestación.",
  "Governance & Access Control": "Gobernanza y control de acceso",
  "Provides permission and administrative controls for managing authorized protocol operations and protecting privileged functionality.":
    "Proporciona permisos y controles administrativos para gestionar operaciones autorizadas del protocolo y proteger funciones privilegiadas.",
  "Onchain interactions should be independently verifiable.":
    "Las interacciones en cadena deben poder verificarse de forma independiente.",
  "Contract responsibilities should remain clearly separated.":
    "Las responsabilidades de los contratos deben estar claramente separadas.",
  "Privileged operations should be protected by explicit access controls.":
    "Los controles de acceso explícitos deben proteger las operaciones privilegiadas.",
  "The architecture should integrate with the Celo ecosystem and compatible wallets and applications.":
    "La arquitectura debe integrarse con el ecosistema Celo y con aplicaciones y billeteras compatibles.",
  "User interactions should avoid unnecessary custody of user assets.":
    "Las interacciones deben evitar la custodia innecesaria de los activos de los usuarios.",
  "Changes to critical contract logic should follow controlled review, testing, and governance processes.":
    "Los cambios en la lógica crítica de los contratos deben seguir procesos controlados de revisión, pruebas y gobernanza.",
  "Smart Contracts": "Contratos inteligentes",
  "Programmable infrastructure": "Infraestructura programable",
  "Programmable infrastructure for transparent digital payments, community services, education, and measurable impact across the Celo ecosystem.":
    "Infraestructura programable para pagos digitales transparentes, servicios comunitarios, educación e impacto medible en todo el ecosistema Celo.",
  "Core components": "Componentes principales",
  "Smart Contract Architecture": "Arquitectura de contratos inteligentes",
  "Interaction model": "Modelo de interacción",
  "How CeloHT Smart Contracts Connect the Ecosystem":
    "Cómo los contratos inteligentes de CeloHT conectan el ecosistema",
  "User-controlled interaction": "Interacción controlada por el usuario",
  "Designed for Transparent, Non-Custodial Interactions":
    "Diseñado para interacciones transparentes y sin custodia",
  "Celo-native payment layer": "Capa de pagos nativa de Celo",
  "Built on the Celo Ecosystem": "Desarrollado sobre el ecosistema Celo",
  "The underlying network environment for CeloHT applications and contract interactions.":
    "El entorno de red subyacente para las aplicaciones e interacciones con contratos de CeloHT.",
  "Used for network and gas functionality where applicable, not as a CeloHT-issued asset.":
    "Se utiliza para funciones de red y gas cuando corresponde, no como un activo emitido por CeloHT.",
  "The CeloHT payment and stable-value asset where applicable. CeloHT does not introduce its own cryptocurrency or token.":
    "El activo de pago y valor estable de CeloHT cuando corresponde. CeloHT no crea su propia criptomoneda ni token.",
  "Protection by design": "Protección desde el diseño",
  "Security by Architecture": "Seguridad mediante la arquitectura",
  "Role-based permissions": "Permisos basados en roles",
  "Controlled administrative operations":
    "Operaciones administrativas controladas",
  "Separation of responsibilities": "Separación de responsabilidades",
  "Multisignature governance where applicable":
    "Gobernanza multifirma cuando corresponda",
  "Least-privilege principles": "Principios de privilegio mínimo",
  "Transparent onchain execution": "Ejecución transparente en cadena",
  "Technical foundation": "Fundamento técnico",
  "Technology Stack": "Pila tecnológica",
  "Publicly inspectable foundations": "Fundamentos de consulta pública",
  "Onchain Transparency": "Transparencia en cadena",
  "Transaction verification": "Verificación de transacciones",
  "Event tracking": "Seguimiento de eventos",
  "Agent activity records": "Registros de actividad de los agentes",
  "Payment records": "Registros de pagos",
  "Impact records": "Registros de impacto",
  "Application analytics": "Analítica de aplicaciones",
  "Composable foundation": "Fundamento componible",
  "Modular by Design": "Modular desde el diseño",
  "Design principles": "Principios de diseño",
  "Smart Contract Development Principles":
    "Principios de desarrollo de contratos inteligentes",
  "From people to protocol": "De las personas al protocolo",
  "Ecosystem Connection": "Conexión con el ecosistema",
  "CeloHT DApp": "DApp de CeloHT",
  "The CeloHT DApp is the product layer for digital payments, learning, agent support, donations, and community participation on Celo.":
    "La DApp de CeloHT es la capa de producto para pagos digitales, aprendizaje, apoyo de agentes, donaciones y participación comunitaria en Celo.",
  "Wallet connection": "Conexión de billetera",
  "Connect an approved wallet and use the app in a way that matches the Celo ecosystem’s mobile-first access model.":
    "Conecta una billetera aprobada y usa la aplicación según el modelo de acceso móvil del ecosistema Celo.",
  "USDm contributions": "Contribuciones en USDm",
  "The current product path supports USDm contributions on Celo Sepolia, subject to wallet, network, and contract availability.":
    "El flujo actual del producto admite contribuciones en USDm en Celo Sepolia, sujeto a la disponibilidad de la billetera, la red y los contratos.",
  "Education and onboarding": "Educación e incorporación",
  "The DApp fits within a wider learning model, combining use of USDm, wallet safety, and practical financial literacy.":
    "La DApp forma parte de un modelo de aprendizaje más amplio que combina el uso de USDm, la seguridad de las billeteras y la alfabetización financiera práctica.",
  "Agent support": "Apoyo de agentes",
  "The agent model ties into the product experience by helping users understand how to access assistance locally.":
    "El modelo de agentes complementa la experiencia del producto y ayuda a los usuarios a encontrar asistencia local.",
  "Service payments": "Pagos de servicios",
  "The current contract stack includes service-payment flows; the public DApp and contracts repositories remain the source of truth for availability.":
    "La pila actual de contratos incluye flujos de pago de servicios; los repositorios públicos de la DApp y los contratos son la referencia sobre su disponibilidad.",
  "Reforestation and impact": "Reforestación e impacto",
  "Environment and impact tracking are part of the public-facing value proposition and should be independently readable in context.":
    "El seguimiento ambiental y del impacto forma parte de la propuesta de valor pública y debe poder consultarse de forma independiente y contextualizada.",
  "The product layer for the ecosystem": "La capa de producto del ecosistema",
  "The CeloHT DApp is the user-facing application where the education, payment, agent, donation, and impact model come together.":
    "La DApp de CeloHT es la aplicación para usuarios que reúne el modelo de educación, pagos, agentes, donaciones e impacto.",
  "What it does": "Qué hace",
  "Built to help real people participate":
    "Diseñada para facilitar la participación de las personas",
  "Product positioning": "Posicionamiento del producto",
  "A core CeloHT experience, not a side feature":
    "Una experiencia central de CeloHT, no una función secundaria",
  Launch: "Lanzamiento",
  "Try the product": "Probar el producto",
  "Need the bigger picture?": "¿Quieres conocer el panorama completo?",
  "Read the ecosystem architecture, impact model, and governance before using the DApp in context.":
    "Consulta la arquitectura del ecosistema, el modelo de impacto y la gobernanza antes de utilizar la DApp.",
  "Explore technology": "Explorar la tecnología",
  "Read governance": "Leer sobre gobernanza",
  "The DApp is not a technical appendix to the website. It is one of the core public experiences through which people can learn, connect, transact, support initiatives, and participate in community processes.":
    "La DApp no es un apéndice técnico del sitio web. Es una de las experiencias públicas centrales para aprender, conectarse, realizar transacciones, apoyar iniciativas y participar en los procesos comunitarios.",
  "It works best in relation to the wider CeloHT ecosystem: education teaches the fundamentals, agents provide trusted local support, payments flow through wallet-compatible tools, and transparent reporting keeps the larger mission understandable.":
    "Funciona mejor dentro del ecosistema CeloHT: la educación enseña los fundamentos, los agentes brindan apoyo local confiable, los pagos se realizan con herramientas compatibles con billeteras y los informes transparentes mantienen clara la misión general.",
  "Use the DApp to explore the product experience, connect a wallet, and continue into the broader CeloHT ecosystem with appropriate wallet and network guidance.":
    "Usa la DApp para explorar el producto, conectar una billetera y conocer el ecosistema CeloHT con orientación adecuada sobre billeteras y redes.",
  "Open directly": "Abrir directamente",
  "DApp Deployment and Availability": "Despliegue y disponibilidad de la DApp",
  "What CeloHT publishes about DApp availability, network context, and deployment status.":
    "Información publicada por CeloHT sobre la disponibilidad de la DApp, el contexto de red y el estado del despliegue.",
  "DApp technical documentation": "Documentación técnica de la DApp",
  "Deployment and Availability": "Despliegue y disponibilidad",
  "CeloHT separates a public product entry point from claims about deployment status. This page explains what users can verify and where availability may still be limited.":
    "CeloHT distingue el punto de acceso público al producto de las afirmaciones sobre el estado del despliegue. Esta página explica qué pueden verificar los usuarios y dónde la disponibilidad puede ser limitada.",
  "The public entry point": "El punto de acceso público",
  "Network and deployment status": "Estado de la red y del despliegue",
  "Availability guidance": "Información sobre disponibilidad",
  "DApp services": "Servicios de la DApp",
  "Technical architecture": "Arquitectura técnica",
  "The current website provides a single Launch CeloHT DApp destination. Use it to open the product and review the wallet, network, and safety context before taking action.":
    "El sitio actual ofrece un único acceso para iniciar la DApp de CeloHT. Ábrela y revisa la información sobre la billetera, la red y la seguridad antes de actuar.",
  "The current DApp and contract deployment path is documented as Celo Sepolia, chain ID 11142220. Consult the official smart-contract repository for the current deployment manifest and verification evidence. Mainnet is not enabled or claimed; any future deployment requires independent audit and operational approval.":
    "El despliegue actual de la DApp y los contratos está documentado en Celo Sepolia, identificador de cadena 11142220. Consulta el repositorio oficial de contratos inteligentes para ver el manifiesto de despliegue y las pruebas de verificación vigentes. Mainnet no está habilitada ni se afirma que lo esté; cualquier despliegue futuro requerirá una auditoría independiente y aprobación operativa.",
  "Review contract deployment evidence":
    "Revisar las pruebas del despliegue de contratos",
  "Check the live network status bar for current Celo RPC verification.":
    "Consulta la barra de estado de la red para verificar el RPC actual de Celo.",
  "Never share a private key, seed phrase, or wallet password with anyone claiming to represent CeloHT.":
    "Nunca compartas una clave privada, frase semilla ni contraseña de billetera con alguien que diga representar a CeloHT.",
  "When a service is unavailable, return to the documentation and support channels rather than assuming a transaction succeeded.":
    "Si un servicio no está disponible, consulta la documentación y los canales de asistencia; no supongas que una transacción se realizó correctamente.",
  "DApp Services": "Servicios de la DApp",
  "The documented CeloHT DApp services for learning, wallet access, payments, agents, donations, and impact.":
    "Servicios documentados de la DApp de CeloHT para aprendizaje, acceso a billeteras, pagos, agentes, donaciones e impacto.",
  "The CeloHT DApp is the product layer where education, wallet-compatible payments, community support, donations, and impact information meet.":
    "La DApp de CeloHT es la capa de producto donde convergen la educación, los pagos compatibles con billeteras, el apoyo comunitario, las donaciones y la información de impacto.",
  "Wallets and payments": "Billeteras y pagos",
  "Agents, donations, and impact": "Agentes, donaciones e impacto",
  Deployment: "Despliegue",
  "The product experience is connected to CeloHT's Haitian Creole financial literacy and Web3 curriculum. Users should be able to understand wallet safety, USDm, CELO network fees, and the limits of a digital payment tool before using it.":
    "La experiencia del producto está vinculada al plan de alfabetización financiera en criollo haitiano y Web3 de CeloHT. Antes de usarla, los usuarios deben comprender la seguridad de las billeteras, USDm, las comisiones de la red CELO y los límites de los pagos digitales.",
  "The DApp is designed around wallet-compatible access in the Celo ecosystem. Transfer and payment flows use the relevant network assets and services; CeloHT does not own the Celo blockchain, CELO, USDm, or Valora.":
    "La DApp está diseñada para ofrecer acceso compatible con billeteras en el ecosistema Celo. Las transferencias y los pagos utilizan los activos y servicios de red pertinentes; CeloHT no posee la blockchain Celo, CELO, USDm ni Valora.",
  "Community agents provide human support around access and education. Donation and impact features are documented as separate responsibilities so users can distinguish a planned capability from an operational result.":
    "Los agentes comunitarios brindan apoyo humano para el acceso y la educación. Las funciones de donación e impacto se documentan por separado para distinguir las capacidades planificadas de los resultados operativos.",
  Home: "Inicio",
  Documentation: "Documentación",
  "Documentation navigation": "Navegación de la documentación",
  "Agent Network": "Red de agentes",
  "A planned, designed, and in-development community support network for local onboarding, education, digital payment assistance, and trusted service flows.":
    "Una red comunitaria de apoyo planificada y en desarrollo para facilitar la incorporación local, la educación, la asistencia con pagos digitales y servicios confiables.",
  "Pillar 02 · Agent Network": "Pilar 02 · Red de agentes",
  "Trust is a human problem, not just a design problem":
    "La confianza es un asunto humano, no solo de diseño",
  "An app alone doesn't build confidence in a new financial tool. A trained person in the community does  -  that's what CeloHT's agent network is for. Current Agent Network work remains planned and in development, with operational status reported only when supported by clear public evidence.":
    "Una aplicación por sí sola no genera confianza en una nueva herramienta financiera; sí puede hacerlo una persona capacitada de la comunidad. Para eso existe la red de agentes de CeloHT. El trabajo de la red sigue planificado y en desarrollo; el estado operativo solo se comunicará con pruebas públicas claras.",
  "What an agent does": "Qué hace un agente",
  "Four responsibilities": "Cuatro responsabilidades",
  "Supports local onboarding and education for digital finance tools":
    "Apoya la incorporación local y la educación sobre herramientas financieras digitales",
  "Helps new participants set up and understand supported wallets, including Valora where applicable":
    "Ayuda a los nuevos participantes a configurar y comprender las billeteras admitidas, incluida Valora cuando corresponda",
  "Provides peer-to-peer support and local service-flow guidance":
    "Ofrece apoyo entre pares y orientación sobre los servicios locales",
  "Acts as a local point of contact for ongoing questions and responsible access":
    "Es un contacto local para consultas y un acceso responsable",
  "Operating standards": "Normas operativas",
  "How agents work": "Cómo trabajan los agentes",
  "Fee transparency": "Transparencia de tarifas",
  "Any fee must be disclosed clearly before a transaction happens.":
    "Toda tarifa debe comunicarse claramente antes de realizar una transacción.",
  "Identity verification": "Verificación de identidad",
  "A lightweight process adapted to local context, reducing fraud without creating unreasonable barriers.":
    "Un proceso sencillo y adaptado al contexto local que reduce el fraude sin crear barreras poco razonables.",
  "Ongoing training": "Formación continua",
  "Regular refresher sessions, not a one-time certification.":
    "Sesiones periódicas de actualización, no una certificación única.",
  "Code of conduct": "Código de conducta",
  "Specific standards designed to protect users from exploitation.":
    "Normas específicas para proteger a los usuarios de la explotación.",
  "Becoming an agent": "Cómo convertirse en agente",
  "Four steps": "Cuatro pasos",
  "Complete the full education program": "Completar el programa educativo",
  "Demonstrate a solid understanding of the basics  -  Valora, seed-phrase security":
    "Demostrar un buen conocimiento de los conceptos básicos: Valora y seguridad de la frase semilla",
  "Commit to the community's operational standards":
    "Comprometerse con las normas operativas de la comunidad",
  "Get sign-off from a local network coordinator":
    "Obtener la aprobación de un coordinador local de la red",
  "Connection to Reforestation": "Vínculo con la reforestación",
  "Many agents wear two hats": "Muchos agentes cumplen dos funciones",
  "Some community agents also take on responsibility for coordinating local reforestation activity, creating a direct operational link between financial inclusion and environmental sustainability.":
    "Algunos agentes comunitarios también coordinan actividades locales de reforestación, creando un vínculo operativo directo entre la inclusión financiera y la sostenibilidad ambiental.",
  "Interested in becoming an agent?": "¿Te interesa convertirte en agente?",
  "Reach out through our community channels to learn about the current education cohort in your area.":
    "Comunícate a través de nuestros canales comunitarios para conocer la formación disponible actualmente en tu zona.",
  "Get involved": "Participar",
  "See the reforestation link": "Ver el vínculo con la reforestación",
  "CeloHT’s community agent network supports cash-in and cash-out, education, digital payment assistance, and trusted local access to the ecosystem.":
    "La red de agentes comunitarios de CeloHT apoya los depósitos y retiros de efectivo, la educación, la asistencia con pagos digitales y el acceso local confiable al ecosistema.",
  "Cash-in and cash-out assistance":
    "Asistencia con depósitos y retiros de efectivo",
  "Digital payment guidance and wallet onboarding":
    "Orientación sobre pagos digitales e incorporación de billeteras",
  "User education and basic digital security support":
    "Educación de usuarios y apoyo básico en seguridad digital",
  "Local community support for onboarding and troubleshooting":
    "Apoyo comunitario local para la incorporación y la resolución de problemas",
  "Help connecting people to the broader CeloHT ecosystem":
    "Ayuda para conectar a las personas con el ecosistema CeloHT",
  "Human trust first": "La confianza humana es lo primero",
  "The agent model is built around people who can explain the system clearly and support new users without pressure or confusion.":
    "El modelo de agentes se basa en personas que pueden explicar el sistema con claridad y ayudar a nuevos usuarios sin presiones ni confusión.",
  "Practical support": "Apoyo práctico",
  "Agents help people safely move from understanding to usage, especially in contexts where a first transaction feels unfamiliar.":
    "Los agentes ayudan a pasar de la comprensión al uso de forma segura, especialmente cuando una primera transacción resulta desconocida.",
  "Local accountability": "Responsabilidad local",
  "An agent does more than facilitate transactions; they help maintain trust in the learning and onboarding process.":
    "Los agentes no solo facilitan transacciones; también ayudan a mantener la confianza en el aprendizaje y la incorporación.",
  "People who make digital access understandable":
    "Personas que hacen comprensible el acceso digital",
  "The CeloHT agent model is a community-driven access layer for education, wallet use, and local support. It helps put the ecosystem in the hands of people who can explain it clearly.":
    "El modelo de agentes de CeloHT es una capa de acceso comunitaria para la educación, el uso de billeteras y el apoyo local. Pone el ecosistema en manos de personas que pueden explicarlo con claridad.",
  "Core responsibilities": "Responsabilidades principales",
  "A local, trusted bridge": "Un vínculo local de confianza",
  Participation: "Participación",
  "How someone can become an agent": "Cómo convertirse en agente",
  "The exact agent recruitment and training process is documented as part of the project’s public governance and program material. At this stage, the model is designed to be community-based and locally accountable.":
    "El proceso exacto de selección y formación de agentes está documentado en el material público de gobernanza y programas del proyecto. En esta etapa, el modelo está diseñado para basarse en la comunidad y rendir cuentas a nivel local.",
  "A prospective agent should expect to complete onboarding, receive core training, and be prepared to support users with attention to security, trust, and community context. A formal revenue or commission model is not presented here as a confirmed public policy; that information is still described as under development or not yet finalized where appropriate.":
    "Los aspirantes a agentes deben completar la incorporación, recibir formación básica y estar preparados para apoyar a los usuarios teniendo en cuenta la seguridad, la confianza y el contexto comunitario. No se presenta aquí un modelo formal de ingresos o comisiones como política pública confirmada; aún está en desarrollo o pendiente de finalizar.",
  "Coming soon: finalized agent operating policy, onboarding requirements, and compensation framework.":
    "Próximamente: política operativa definitiva para agentes, requisitos de incorporación y marco de compensación.",
  "Ready to learn more?": "¿Quieres saber más?",
  "The agent model is connected to education, wallets, digital payment access, and governance.":
    "El modelo de agentes está vinculado a la educación, las billeteras, el acceso a pagos digitales y la gobernanza.",
  "Explore education": "Explorar la educación",
  "Read the roadmap": "Leer la hoja de ruta",
  "Financial literacy": "Alfabetización financiera",
  "Budgeting, saving, risk management, and the difference between helpful tools and risky shortcuts.":
    "Presupuestos, ahorro, gestión de riesgos y diferencias entre herramientas útiles y atajos arriesgados.",
  "Any digital financial workflow": "Cualquier proceso financiero digital",
  "Web3 & blockchain fundamentals": "Fundamentos de Web3 y blockchain",
  "Plain-language explanations of wallets, onchain records, transaction basics, and digital trust.":
    "Explicaciones sencillas sobre billeteras, registros en cadena, conceptos básicos de transacciones y confianza digital.",
  "Wallet setup": "Configuración de billeteras",
  "Wallet safety & digital security":
    "Seguridad de billeteras y seguridad digital",
  "Seed phrases, scam awareness, account recovery, and safe use of supported wallets such as Valora, MiniPay, or WalletConnect-compatible options where applicable.":
    "Frases semilla, detección de estafas, recuperación de cuentas y uso seguro de billeteras admitidas, como Valora, MiniPay u opciones compatibles con WalletConnect cuando corresponda.",
  "Any live transaction": "Cualquier transacción en vivo",
  "Practical Celo education": "Educación práctica sobre Celo",
  "How the Celo ecosystem fits into digital payments, community services, and responsible everyday access.":
    "Cómo se integra el ecosistema Celo con los pagos digitales, los servicios comunitarios y el acceso cotidiano responsable.",
  "Operational participation": "Participación operativa",
  "Pillar 01 · Education": "Pilar 01 · Educación",
  "Understanding comes before access": "Comprender antes de acceder",
  "Give communities the financial, blockchain, and digital skills they need to use digital financial services with real confidence  -  before they're ever handed a specific tool or workflow.":
    "Ofrecer a las comunidades las habilidades financieras, digitales y de blockchain necesarias para usar servicios financieros digitales con confianza, antes de entregarles una herramienta o un proceso específico.",
  Curriculum: "Plan de estudios",
  "Four modules, in order": "Cuatro módulos, en orden",
  Delivery: "Modalidad",
  "Written, visual, and in person": "Escrita, visual y presencial",
  "Delivered before:": "Impartido antes de:",
  "Material combines written guides, visual diagrams, and in-person community sessions - deliberately not confined to a single digital channel, since not every participant has reliable connectivity at the point they need the material most.":
    "El material combina guías escritas, diagramas visuales y sesiones comunitarias presenciales. No se limita a un único canal digital, ya que no todos tienen una conexión confiable cuando más necesitan el material.",
  "Measuring effectiveness": "Medir la eficacia",
  "What we track": "Qué medimos",
  "Number of people who complete at least one training module":
    "Número de personas que completan al menos un módulo de formación",
  "Pass rate on a basic knowledge assessment":
    "Tasa de aprobación de una evaluación básica de conocimientos",
  "Structured community feedback collected after each session":
    "Comentarios estructurados de la comunidad recopilados después de cada sesión",
  "Education leads into the agent network":
    "La educación conduce a la red de agentes",
  "Once someone completes core training, the next step is understanding how community agents put that knowledge to work.":
    "Una vez completada la formación básica, el siguiente paso es comprender cómo aplican esos conocimientos los agentes comunitarios.",
  "Meet the agent network": "Conocer la red de agentes",
  "See the technology behind it": "Conocer la tecnología que la sustenta",
  "Funding Model": "Modelo de financiación",
  "CeloHT's published funding model, allocation principles, and long-term sustainability approach.":
    "El modelo de financiación publicado por CeloHT, sus principios de asignación y su enfoque de sostenibilidad a largo plazo.",
  "Security and funding": "Seguridad y financiación",
  "CeloHT documents how support may reach education, agent operations, reforestation, and public infrastructure without offering a native project token or investment product.":
    "CeloHT documenta cómo los recursos pueden apoyar la educación, las operaciones de agentes, la reforestación y la infraestructura pública, sin ofrecer un token propio ni productos de inversión.",
  "Published sources": "Fuentes publicadas",
  "Celo ecosystem grants and aligned programs.":
    "Subvenciones del ecosistema Celo y programas afines.",
  "Strategic partnerships tied to specific project work.":
    "Alianzas estratégicas vinculadas a trabajos específicos del proyecto.",
  "Voluntary community contributions.": "Aportes voluntarios de la comunidad.",
  "Direct donations routed to a specific registered project where the DApp flow supports it.":
    "Donaciones directas asignadas a un proyecto registrado específico cuando lo permite el flujo de la DApp.",
  "What funding is not": "Qué no es la financiación",
  "CeloHT does not raise funds by selling a native project token, running an ICO or IDO, or offering an investment product. The":
    "CeloHT no recauda fondos mediante la venta de un token propio, una ICO o IDO, ni ofrece productos de inversión. La",
  "is the dedicated public statement.": "es la declaración pública específica.",
  "Allocation and sustainability": "Asignación y sostenibilidad",
  "Published policy identifies education material, agent-network operations, and reforestation as core uses. The long-term direction is to reduce dependence on grants through reasonable, transparent service fees within the agent network while keeping claims tied to verified reporting.":
    "La política publicada identifica los materiales educativos, las operaciones de la red de agentes y la reforestación como usos principales. A largo plazo, se busca reducir la dependencia de subvenciones mediante tarifas de servicio razonables y transparentes, con afirmaciones respaldadas por informes verificados.",
  Accountability: "Rendición de cuentas",
  "Financial transparency is connected to governance and public reporting. See":
    "La transparencia financiera está vinculada a la gobernanza y los informes públicos. Consulta",
  " for the public reporting model and":
    "para conocer el modelo de informes públicos y",
  " for decision responsibilities.":
    "para conocer las responsabilidades de decisión.",
  "Risks and protections": "Riesgos y protecciones",
  Impact: "Impacto",
  "How CeloHT measures success across education, the agent network, and reforestation  -  in concrete, verifiable terms.":
    "Cómo mide CeloHT los resultados de la educación, la red de agentes y la reforestación con criterios concretos y verificables.",
  "Public evidence, not inflated claims":
    "Pruebas públicas, no afirmaciones exageradas",
  "CeloHT measures impact in concrete, verifiable terms rather than broad claims. Real public reporting only appears when there is an official reporting period and supporting evidence.":
    "CeloHT mide el impacto con criterios concretos y verificables, no con afirmaciones generales. Los informes públicos se publican únicamente durante períodos oficiales y con pruebas que los respalden.",
  "Current phase": "Fase actual",
  "Foundation, 2026": "Fundación, 2026",
  "Current roadmap phase": "Fase actual de la hoja de ruta",
  "Pilot region": "Región piloto",
  "Curriculum language": "Idioma del plan de estudios",
  "Permanent pillars": "Pilares permanentes",
  "What we measure": "Qué medimos",
  "Training completion and participation records":
    "Registros de participación y finalización de la formación",
  "Knowledge-check results and learning progress":
    "Resultados de evaluaciones y progreso del aprendizaje",
  "Session feedback and material relevance":
    "Comentarios sobre las sesiones y pertinencia del material",
  "Onboarding and training status": "Estado de incorporación y formación",
  "Service-related activity and local support patterns":
    "Actividad de servicios y modalidades de apoyo local",
  "Retention and operational quality over time":
    "Retención y calidad operativa a lo largo del tiempo",
  "Planting records and supporting evidence":
    "Registros de plantación y pruebas de respaldo",
  "Verification status and monitoring observations":
    "Estado de verificación y observaciones de seguimiento",
  "Public reporting tied to official reporting periods":
    "Informes públicos vinculados a períodos oficiales",
  "Public reporting": "Informes públicos",
  "Starting in Phase 3": "A partir de la fase 3",
  "CeloHT commits to an annual transparency and impact report covering all three pillars, in addition to recurring monthly community updates. See":
    "CeloHT se compromete a publicar un informe anual de transparencia e impacto que cubra los tres pilares, además de actualizaciones comunitarias mensuales. Consulta",
  "for how we report, and": "para saber cómo informamos y",
  "for the timeline.": "para consultar el calendario.",
  "Follow along as numbers become real":
    "Sigue el progreso a medida que se concreten los resultados",
  "Impact data will populate this page as programs move from pilot to verified practice.":
    "Los datos de impacto aparecerán aquí a medida que los programas pasen de piloto a prácticas verificadas.",
  "See how we report": "Cómo presentamos nuestros informes",
  Transparency: "Transparencia",
  "Radical transparency isn't a slogan here  -  it's a mechanism":
    "Aquí la transparencia radical no es un eslogan: es un mecanismo",
  "An organization asking communities to trust it with financial education should be auditable, not opaque. Here's specifically how we keep it that way.":
    "Una organización que pide a las comunidades confiarle su educación financiera debe ser auditable, no opaca. Así es como lo garantizamos.",
  "What's public today": "Qué es público hoy",
  "Open by default": "Abierto por defecto",
  "Public repositories covering the core project, website, dApp, infrastructure, governance, research, and documentation":
    "Repositorios públicos del proyecto principal, el sitio web, la DApp, la infraestructura, la gobernanza, la investigación y la documentación",
  "Automated checks used for delivery quality and security":
    "Controles automatizados de calidad y seguridad de las entregas",
  "All Pull Request and Issue history":
    "Todo el historial de solicitudes de incorporación y problemas",
  "Governance decisions, discussed publicly before being applied":
    "Decisiones de gobernanza debatidas públicamente antes de aplicarse",
  "Every smart contract’s source code and test suite":
    "Código fuente y conjunto de pruebas de cada contrato inteligente",
  "Infrastructure register": "Registro de infraestructura",
  "Inspect the public system": "Examinar el sistema público",
  "Projects and infrastructure are listed with their role and maturity so that a repository is not mistaken for a production guarantee. Live data, deployment evidence, and credentials remain separate concerns.":
    "Los proyectos y la infraestructura se presentan con su función y madurez para evitar confundir un repositorio con una garantía de producción. Los datos en vivo, las pruebas de despliegue y las credenciales son aspectos distintos.",
  "View Projects & Public Infrastructure":
    "Ver proyectos e infraestructura pública",
  "Inspect the GitHub organization": "Examinar la organización de GitHub",
  "Reporting cadence": "Periodicidad de los informes",
  "Two recurring commitments": "Dos compromisos recurrentes",
  "Monthly community updates": "Actualizaciones comunitarias mensuales",
  "A recurring, dated summary of progress across all three pillars, shared through our social channels and repositories.":
    "Un resumen periódico y fechado del progreso de los tres pilares, compartido en nuestras redes sociales y repositorios.",
  "Annual transparency & impact report":
    "Informe anual de transparencia e impacto",
  "Starting in Phase 3 of our roadmap: a published, dated report covering education, agent network, and reforestation metrics together.":
    "A partir de la fase 3 de la hoja de ruta: un informe publicado y fechado que reúne métricas de educación, la red de agentes y reforestación.",
  "Financial transparency": "Transparencia financiera",
  "No token, no hidden allocation": "Sin token ni asignaciones ocultas",
  "CeloHT is a community-driven initiative, not a company issuing equity or promising returns, and it has never created a token. Funding comes from ecosystem grants, partnerships, and voluntary community contributions - see our":
    "CeloHT es una iniciativa comunitaria, no una empresa que emite acciones o promete rendimientos, y nunca ha creado un token. Se financia con subvenciones, alianzas y aportes voluntarios de la comunidad. Consulta nuestra",
  "public documentation": "documentación pública",
  "for the funding model documented alongside the codebase.":
    "para conocer el modelo de financiación documentado junto al código.",
  "See what we've committed to": "Conoce nuestros compromisos",
  "Our roadmap lists dated milestones and honest status markers  -  done, in progress, or planned.":
    "Nuestra hoja de ruta incluye hitos fechados y estados claros: completado, en curso o planificado.",
  "View the roadmap": "Ver la hoja de ruta",
  "Read our values": "Leer nuestros valores",
  "Funding model and grant or partnership support":
    "Modelo de financiación y apoyo mediante subvenciones o alianzas",
  "Donation flows and project-level allocation where applicable":
    "Flujos de donaciones y asignación por proyecto cuando corresponda",
  "Expense categories and operational disclosure in public summaries":
    "Categorías de gastos e información operativa en resúmenes públicos",
  "Public approval and decision processes for significant use of funds":
    "Aprobación pública y procesos de decisión para usos importantes de fondos",
  "Conflict-of-interest controls and responsible governance":
    "Controles de conflictos de intereses y gobernanza responsable",
  Financial: "Finanzas",
  "Clear public reporting without sharing sensitive private detail":
    "Informes públicos claros sin divulgar detalles privados sensibles",
  "CeloHT is not a token project and does not promise financial returns. This page explains how the organization addresses funding, donations, and allocation in a way that is understandable and accountable.":
    "CeloHT no es un proyecto de tokens ni promete rendimientos financieros. Esta página explica cómo la organización gestiona la financiación, las donaciones y su asignación de forma comprensible y responsable.",
  "What this includes": "Qué incluye",
  "The public-facing model": "El modelo público",
  "Key principle": "Principio clave",
  "No hidden allocation": "Sin asignaciones ocultas",
  "Transparency is more important than perfect reporting in one moment. The goal is to make the logic of funding and allocation understandable to ordinary users, even when a project does not publish every internal financial detail in public.":
    "La transparencia importa más que lograr un informe perfecto en un momento dado. El objetivo es que cualquier usuario comprenda la lógica de financiación y asignación, aunque un proyecto no publique todos sus detalles financieros internos.",
  "That means distinguishing between genuinely public information, operationally sensitive information, and future reporting priorities. CeloHT does not invent revenue, user growth, or treasury figures it cannot verify.":
    "Esto implica distinguir la información realmente pública, la información operativa sensible y las prioridades de informes futuros. CeloHT no inventa cifras de ingresos, crecimiento de usuarios ni tesorería que no pueda verificar.",
  "Need the governance context?":
    "¿Necesitas conocer el contexto de gobernanza?",
  "Budgeting, decision-making, and public accountability are tied directly to the project’s governance model.":
    "La elaboración de presupuestos, la toma de decisiones y la rendición de cuentas públicas están directamente vinculadas al modelo de gobernanza del proyecto.",
  "On-chain Transparency": "Transparencia en cadena",
  "Smart contract deployment and verification where confirmed":
    "Despliegue y verificación de contratos inteligentes cuando se hayan confirmado",
  "Wallet transactions that are publicly visible on the Celo network":
    "Transacciones de billetera visibles públicamente en la red Celo",
  "Public donation flows when publicly verifiable":
    "Flujos públicos de donaciones cuando sean verificables",
  "Impact records where they are transparently published":
    "Registros de impacto cuando se publiquen de forma transparente",
  "Governance records when available and published":
    "Registros de gobernanza cuando estén disponibles y publicados",
  "On-chain": "En cadena",
  "On-chain transparency": "Transparencia en cadena",
  "Public records, when the data is genuinely public":
    "Registros públicos, cuando los datos sean realmente públicos",
  "CeloHT’s transparency model relies on public accountability and honest clarity about what is independently verifiable versus what remains off-chain or unpublished.":
    "El modelo de transparencia de CeloHT se basa en la rendición de cuentas pública y en explicar con claridad qué puede verificarse de forma independiente y qué permanece fuera de la cadena o sin publicar.",
  "What is verifiable": "Qué es verificable",
  "Independent checks we can point to":
    "Verificaciones independientes disponibles",
  "Important caveat": "Advertencia importante",
  "Not everything is public by default": "No todo es público por defecto",
  "Some actions are inherently public on a blockchain, but not every project decision, personal record, or operational detail is intended for public disclosure. Transparent governance means publishing what can be responsibly shared without exposing sensitive information or creating security risks.":
    "Algunas acciones son públicas por naturaleza en una blockchain, pero no todas las decisiones del proyecto, los datos personales o los detalles operativos deben divulgarse. Una gobernanza transparente publica lo que puede compartirse responsablemente sin exponer información sensible ni crear riesgos de seguridad.",
  "The project does not claim on-chain data where it has not been published or verified. Where addresses or explorer links are not yet confirmed, this website will clearly state that the information is pending publication rather than inventing it.":
    "El proyecto no afirma que existan datos en cadena si no se han publicado o verificado. Si las direcciones o enlaces al explorador aún no están confirmados, el sitio indicará claramente que la publicación está pendiente, en vez de inventarlos.",
  "Need the broader accountability framework?":
    "¿Necesitas conocer el marco general de rendición de cuentas?",
  "Financial transparency, governance, and security practices are all part of the same public accountability model.":
    "La transparencia financiera, la gobernanza y las prácticas de seguridad forman parte del mismo modelo de rendición de cuentas pública.",
  "Read financial transparency": "Leer sobre transparencia financiera",
  "Visit security": "Visitar la sección de seguridad",
  Security: "Seguridad",
  "How to report a vulnerability, and the security practices behind CeloHT's repositories.":
    "Cómo informar sobre vulnerabilidades y las prácticas de seguridad de los repositorios de CeloHT.",
  "Report privately, never in a public issue":
    "Informa en privado, nunca en un problema público",
  "These are the website's main protections and the confidential way to report a problem.":
    "Estas son las principales protecciones del sitio y la forma confidencial de informar sobre un problema.",
  Reporting: "Informes",
  "Where to send a vulnerability report":
    "Dónde enviar un informe de vulnerabilidad",
  "Email:": "Correo electrónico:",
  "For a sensitive issue, use the private address above and never share personal data, a private key, or a recovery phrase.":
    "Para asuntos sensibles, utiliza la dirección privada indicada arriba y nunca compartas datos personales, una clave privada ni una frase de recuperación.",
  "This website": "Este sitio web",
  Practices: "Prácticas",
  "Security headers are configured for supported hosts; static hosting uses the public host policy in":
    "Los encabezados de seguridad están configurados para los proveedores compatibles; el alojamiento estático utiliza la política pública del proveedor en",
  "No secrets committed - environment variables only":
    "No se incluyen secretos en el repositorio: solo variables de entorno",
  "Dependency and repository security practices are documented in the public GitHub organization and repository policies.":
    "Las prácticas de seguridad de dependencias y repositorios están documentadas en la organización pública de GitHub y en las políticas de los repositorios.",
  "The dApp and contracts": "La DApp y los contratos",
  "OpenZeppelin’s audited AccessControl, Pausable, and ReentrancyGuard base contracts":
    "Contratos base AccessControl, Pausable y ReentrancyGuard auditados de OpenZeppelin",
  "DonationManager’s platform fee is hard-capped at 5% directly in the contract code":
    "La comisión de plataforma de DonationManager está limitada al 5 % directamente en el código del contrato",
  "Contract deployment and test claims are maintained in the dedicated smart-contract repository, not represented as website activity.":
    "La información sobre el despliegue y las pruebas de contratos se mantiene en el repositorio específico de contratos inteligentes, no como actividad del sitio web.",
  "User protection": "Protección de usuarios",
  "Simple, verifiable rules": "Reglas sencillas y verificables",
  "CeloHT never asks for a recovery phrase, private key, or password. The":
    "CeloHT nunca solicita una frase de recuperación, clave privada o contraseña. Las secciones de",
  Support: "Asistencia",
  Contact: "Contacto",
  "show the right channels for each request.":
    "indican los canales adecuados para cada consulta.",
  "Risks and Protections": "Riesgos y protecciones",
  "The main user, wallet, smart-contract, and adoption risks CeloHT documents and the protections around them.":
    "Principales riesgos para usuarios, billeteras, contratos inteligentes y adopción que documenta CeloHT, y sus medidas de protección.",
  "CeloHT is built around financial and blockchain tools that carry real risks. Clear education, cautious product claims, and private vulnerability reporting are part of the protection model.":
    "CeloHT se basa en herramientas financieras y de blockchain que conllevan riesgos reales. La educación clara, las afirmaciones prudentes sobre el producto y la notificación privada de vulnerabilidades forman parte de las protecciones.",
  "Wallet and user risk": "Riesgos de billeteras y usuarios",
  "A lost seed phrase, leaked private key, phishing message, or mistaken transaction can cause irreversible loss. CeloHT never asks for wallet secrets and directs sensitive security reports to":
    "Perder una frase semilla, filtrar una clave privada, recibir un mensaje de suplantación o cometer un error en una transacción puede causar pérdidas irreversibles. CeloHT nunca solicita secretos de billeteras y dirige los informes de seguridad sensibles a",
  "Smart-contract and network risk":
    "Riesgos de contratos inteligentes y de red",
  "Protection practices": "Prácticas de protección",
  "Content Security Policy and security headers for the website.":
    "Política de seguridad de contenido y encabezados de seguridad del sitio web.",
  "Automated typecheck, lint, tests, and build verification in the project workflow; additional host or repository controls should be verified in the relevant public configuration.":
    "Comprobaciones automatizadas de tipos, lint, pruebas y compilación en el flujo del proyecto; los controles adicionales del proveedor o repositorio deben verificarse en la configuración pública correspondiente.",
  "Education that explains risks before encouraging use.":
    "Educación que explica los riesgos antes de fomentar el uso.",
  "Public governance and transparency pages that make policy changes inspectable.":
    "Páginas públicas de gobernanza y transparencia que permiten examinar los cambios de políticas.",
  "Continue to the full policy": "Consultar la política completa",
  "Read the": "Leer la",
  " for reporting instructions and the ":
    "para obtener instrucciones de notificación y la",
  " for project boundaries.": "para conocer los límites del proyecto.",
  "Open Source": "Código abierto",
  "CeloHT Open Source | Official Public Documentation & Transparency Center":
    "Código abierto de CeloHT | Centro oficial de documentación pública y transparencia",
  "Explore CeloHT's open-source code, governance, research, and public infrastructure rooted in Haiti and designed for practical real-world access.":
    "Explora el código abierto, la gobernanza, la investigación y la infraestructura pública de CeloHT, arraigados en Haití y diseñados para un acceso práctico en el mundo real.",
  "CeloHT Open Source": "Código abierto de CeloHT",
  "CeloHT's public code, documentation, governance, research, and infrastructure ecosystem.":
    "Ecosistema público de código, documentación, gobernanza, investigación e infraestructura de CeloHT.",
  "Open by design. Documented for transparency. Built for long-term public value.":
    "Abierto desde el diseño. Documentado para la transparencia. Construido para generar valor público a largo plazo.",
  "CeloHT develops and documents its public infrastructure, research, policies and ecosystem resources through an open and transparent model designed to make the project understandable, inspectable and accountable.":
    "CeloHT desarrolla y documenta su infraestructura pública, investigación, políticas y recursos del ecosistema mediante un modelo abierto y transparente que facilita comprender, examinar y exigir responsabilidades al proyecto.",
  "Explore Public Resources →": "Explorar recursos públicos →",
  "Read the Documentation": "Leer la documentación",
  "Our Open Source Principles": "Nuestros principios de código abierto",
  "Standards guiding our work": "Normas que guían nuestro trabajo",
  "What We Make Public": "Qué hacemos público",
  "Nine areas of public transparency": "Nueve áreas de transparencia pública",
  "CeloHT maintains a public ecosystem of code, documentation, research, and infrastructure. Each project serves a specific role and carries a status designation indicating its current state.":
    "CeloHT mantiene un ecosistema público de código, documentación, investigación e infraestructura. Cada proyecto cumple una función específica y tiene un estado que indica su situación actual.",
  "The public stack": "La infraestructura pública",
  "Explore the ecosystem by layer": "Explorar el ecosistema por capas",
  "View repository": "Ver repositorio",
  "Status language": "Definición de estados",
  "Repository presence is not a production claim":
    "La existencia de un repositorio no implica que esté en producción",
  "“Live” means the repository is an active public reference or operating public layer. “In development” identifies infrastructure that is being built or verified and should not be read as a promise of production availability. Pilot and planned work are labeled separately as it matures.":
    "«Activo» significa que el repositorio es una referencia pública vigente o una capa operativa. «En desarrollo» identifica infraestructura en construcción o verificación y no garantiza su disponibilidad en producción. Los pilotos y el trabajo planificado se etiquetan por separado.",
  "Read the project context": "Leer el contexto del proyecto",
  "The Open Source center connects these repositories to CeloHT's policies, governance, research, and transparency commitments.":
    "El centro de código abierto conecta estos repositorios con las políticas, la gobernanza, la investigación y los compromisos de transparencia de CeloHT.",
  "Open Source center": "Centro de código abierto",
  "Visit the GitHub organization": "Visitar la organización de GitHub",
  "CeloHT is more than a website or a dApp.":
    "CeloHT es mucho más que un sitio web o una DApp.",
  "CeloHT is built as an open-source ecosystem of public software, applications, and infrastructure. Its work is rooted in Haiti and designed around practical real-world access, while its open architecture can evolve beyond a single geography. Each repository has a defined role and an honest maturity label.":
    "CeloHT es un ecosistema de software, aplicaciones e infraestructura pública de código abierto. Su trabajo está arraigado en Haití y diseñado para el acceso práctico en el mundo real, con una arquitectura abierta que puede crecer más allá de una sola región. Cada repositorio tiene una función definida y un estado de madurez honesto.",
  "Core & Public Layer": "Núcleo y capa pública",
  "Production Infrastructure": "Infraestructura de producción",
  "Governance, Research & Ecosystem": "Gobernanza, investigación y ecosistema",
  "The CeloHT ecosystem": "El ecosistema CeloHT",
  "Public accountability and decision-making":
    "Rendición de cuentas pública y toma de decisiones",
  "How we maintain public accountability":
    "Cómo mantenemos la rendición de cuentas pública",
  Live: "Activo",
  "In development": "En desarrollo",
  "In Development": "En desarrollo",
  Planned: "Planificado",
  Pilot: "Piloto",
  Archived: "Archivado",
  Role: "Función",
  Operational: "Operativo",
  Completed: "Completado",
  Active: "Activo",
  "Near-Term": "Corto plazo",
  "Long-Term": "Largo plazo",
  "Brand Resources": "Recursos de marca",
  "Official visual identity and media":
    "Identidad visual oficial y recursos multimedia",
  "Public Resources Directory": "Directorio de recursos públicos",
  "Where to find information": "Dónde encontrar información",
  "Complete directory of public CeloHT information. All resources are internal to the CeloHT website and do not require external navigation.":
    "Directorio completo de información pública de CeloHT. Todos los recursos están en el sitio web de CeloHT y no requieren navegación externa.",
  "Ready to explore CeloHT's public infrastructure?":
    "¿Quieres explorar la infraestructura pública de CeloHT?",
  "Everything you need to understand CeloHT's open development, transparency, and public resources is available here. No GitHub account required.":
    "Aquí encontrarás todo lo necesario para comprender el desarrollo abierto, la transparencia y los recursos públicos de CeloHT. No necesitas una cuenta de GitHub.",
  "Explore Public Resources": "Explorar recursos públicos",
  "Read Full Documentation": "Leer toda la documentación",
  "CeloHT's governance is public and documented. Organizational structure, decision-making principles, and governance frameworks are maintained in public repositories and accessible through CeloHT's official documentation.":
    "La gobernanza de CeloHT es pública y está documentada. La estructura organizativa, los principios de toma de decisiones y los marcos de gobernanza se mantienen en repositorios públicos y en la documentación oficial de CeloHT.",
  "Transparency is not optional at CeloHT. We distinguish current work from planned work, maintain public documentation, and preserve a history of decisions and organizational development.":
    "La transparencia es imprescindible en CeloHT. Diferenciamos el trabajo actual del planificado, mantenemos documentación pública y conservamos un historial de decisiones y desarrollo organizativo.",
  "CeloHT documents its security practices and maintains a responsible disclosure process for vulnerability reporting. Security information is publicly available to enable community review and verification.":
    "CeloHT documenta sus prácticas de seguridad y mantiene un proceso de divulgación responsable de vulnerabilidades. La información de seguridad es pública para que la comunidad pueda revisarla y verificarla.",
  "Public security practices and responsible disclosure":
    "Prácticas públicas de seguridad y divulgación responsable",
  "Technical analysis and evidence-based work":
    "Análisis técnico y trabajo basado en pruebas",
  "CeloHT publishes research papers, technical specifications, RFCs, and evidence-based analysis. Research is organized and made accessible through public repositories and documentation.":
    "CeloHT publica artículos de investigación, especificaciones técnicas, RFC y análisis basados en pruebas. La investigación se organiza y se ofrece mediante repositorios públicos y documentación.",
  "Explore Research Repository →": "Explorar el repositorio de investigación →",
  "Public rules and frameworks": "Normas y marcos públicos",
  "CeloHT maintains public policies governing governance, security, privacy, accessibility, community standards, and other relevant areas. These policies are regularly reviewed and updated to reflect the project's evolution.":
    "CeloHT mantiene políticas públicas sobre gobernanza, seguridad, privacidad, accesibilidad, normas comunitarias y otras áreas relevantes. Se revisan y actualizan periódicamente para reflejar la evolución del proyecto.",
  "Public development direction": "Dirección pública del desarrollo",
  "CeloHT maintains a public roadmap distinguishing completed work, current work, near-term plans, and longer-term vision. This allows the community to understand our development direction and progress.":
    "CeloHT mantiene una hoja de ruta pública que distingue el trabajo completado, el actual, los planes a corto plazo y la visión a largo plazo. Así, la comunidad puede comprender nuestra dirección y progreso.",
  "CeloHT's brand resources, including logos, visual identity, typography, and brand story, are publicly available for reference and approved uses.":
    "Los recursos de marca de CeloHT —logotipos, identidad visual, tipografía e historia de marca— están disponibles públicamente para consulta y usos autorizados.",
  "Projects & Public Infrastructure": "Proyectos e infraestructura pública",
  "Explore the public repositories and infrastructure that make up the CeloHT open-source ecosystem.":
    "Explora los repositorios públicos y la infraestructura que componen el ecosistema de código abierto de CeloHT.",
  "Important public information is documented and made accessible.":
    "La información pública importante se documenta y se hace accesible.",
  Verifiability: "Verificabilidad",
  "Public claims should be supported by information that can be independently examined.":
    "Las afirmaciones públicas deben estar respaldadas por información que pueda examinarse de forma independiente.",
  "Project decisions, policies and development status should be clearly documented.":
    "Las decisiones, políticas y el estado de desarrollo del proyecto deben documentarse claramente.",
  "Important knowledge should exist in durable public documentation.":
    "El conocimiento importante debe conservarse en documentación pública duradera.",
  "Open Development": "Desarrollo abierto",
  "The project should distinguish publicly between current work, planned work and completed work.":
    "El proyecto debe distinguir públicamente el trabajo actual, el planificado y el completado.",
  "Long-Term Sustainability": "Sostenibilidad a largo plazo",
  "Public documentation and infrastructure should remain understandable and maintainable over time.":
    "La documentación y la infraestructura públicas deben seguir siendo comprensibles y mantenibles.",
  "Source Code": "Código fuente",
  "Public software and technical infrastructure.":
    "Software público e infraestructura técnica.",
  "Architecture, technical references, educational resources and project documentation.":
    "Arquitectura, referencias técnicas, recursos educativos y documentación del proyecto.",
  "Public governance principles, decision frameworks and organizational documentation.":
    "Principios de gobernanza pública, marcos de decisión y documentación organizativa.",
  "Security policies, responsible disclosure and security practices.":
    "Políticas de seguridad, divulgación responsable y prácticas de seguridad.",
  "Technical research, specifications, analysis and evidence-based work.":
    "Investigación técnica, especificaciones, análisis y trabajo basado en pruebas.",
  "Educational resources related to blockchain, digital finance and CeloHT programs.":
    "Recursos educativos sobre blockchain, finanzas digitales y programas de CeloHT.",
  "Public rules covering governance, security, privacy, accessibility and other relevant areas.":
    "Normas públicas sobre gobernanza, seguridad, privacidad, accesibilidad y otras áreas relevantes.",
  "Public development direction and project planning.":
    "Dirección pública del desarrollo y planificación del proyecto.",
  "Official visual identity, brand story and public media resources.":
    "Identidad visual oficial, historia de marca y recursos multimedia públicos.",
  "Flagship CeloHT repository containing the project's institutional context, governance, technical direction, policies, roadmap, and ecosystem documentation.":
    "Repositorio principal de CeloHT con el contexto institucional, la gobernanza, la dirección técnica, las políticas, la hoja de ruta y la documentación del ecosistema.",
  "Core project and institutional reference":
    "Referencia institucional y del proyecto central",
  "Official public website for CeloHT, providing the public information, transparency, documentation, ecosystem and community communication layer.":
    "Sitio web público oficial de CeloHT que ofrece la capa de información pública, transparencia, documentación, ecosistema y comunicación comunitaria.",
  "Public information layer": "Capa de información pública",
  "Central technical documentation covering architecture, governance, APIs, developer resources, education, research, policies and ecosystem documentation.":
    "Documentación técnica central sobre arquitectura, gobernanza, API, recursos para desarrolladores, educación, investigación, políticas y el ecosistema.",
  "Technical knowledge base": "Base de conocimientos técnicos",
  "CeloHT's public application layer connecting users with education, digital payments, wallet functionality, agent infrastructure and ecosystem services.":
    "Capa de aplicaciones públicas de CeloHT que conecta a los usuarios con educación, pagos digitales, funciones de billetera, infraestructura de agentes y servicios del ecosistema.",
  "Public application layer": "Capa de aplicaciones públicas",
  "Experimental interactive demonstration of CeloHT workflows, interfaces and ecosystem concepts.":
    "Demostración interactiva experimental de los flujos de trabajo, interfaces y conceptos del ecosistema CeloHT.",
  "Experimental demonstration": "Demostración experimental",
  "Backend service layer providing authenticated APIs and application services connecting the CeloHT frontend, data layer and blockchain infrastructure.":
    "Capa de servicios backend que proporciona API autenticadas y conecta la interfaz de CeloHT, la capa de datos y la infraestructura blockchain.",
  "Backend application infrastructure":
    "Infraestructura de aplicaciones backend",
  "Blockchain indexing infrastructure responsible for processing relevant Celo network activity and making indexed data available to CeloHT application services.":
    "Infraestructura de indexación blockchain que procesa la actividad pertinente de la red Celo y pone los datos indexados a disposición de los servicios de CeloHT.",
  "Blockchain data infrastructure": "Infraestructura de datos blockchain",
  "Persistent data infrastructure containing database schema, migrations, Row Level Security and supporting data-layer configuration for CeloHT services.":
    "Infraestructura de datos persistentes con esquema de base de datos, migraciones, Row Level Security y configuración de la capa de datos de los servicios CeloHT.",
  "Persistent data layer": "Capa de datos persistentes",
  "Administrative interface for authorized CeloHT operators and governance-controlled operational workflows.":
    "Interfaz administrativa para operadores autorizados de CeloHT y flujos operativos controlados por la gobernanza.",
  "Administrative operations layer": "Capa de operaciones administrativas",
  "On-chain smart contract infrastructure supporting CeloHT programs and blockchain-integrated functionality.":
    "Infraestructura de contratos inteligentes en cadena que respalda los programas de CeloHT y las funciones integradas con blockchain.",
  "On-chain infrastructure": "Infraestructura en cadena",
  "Dedicated governance infrastructure for CeloHT decision-making, proposals, authorization, governance workflows and community-controlled operations.":
    "Infraestructura de gobernanza dedicada a la toma de decisiones, propuestas, autorizaciones, flujos de gobernanza y operaciones comunitarias de CeloHT.",
  "Governance infrastructure": "Infraestructura de gobernanza",
  "Public research repository containing technical research, specifications, RFCs, security analysis and evidence-based work related to the CeloHT ecosystem.":
    "Repositorio público de investigación con estudios técnicos, especificaciones, RFC, análisis de seguridad y trabajo basado en pruebas sobre el ecosistema CeloHT.",
  "Research and technical analysis": "Investigación y análisis técnico",
  "Official visual identity, logos, typography, colors, brand guidelines and approved visual resources.":
    "Identidad visual oficial, logotipos, tipografía, colores, guías de marca y recursos visuales aprobados.",
  "Brand and visual infrastructure": "Infraestructura de marca y visual",
  "Public institutional and ecosystem information resource explaining the CeloHT project, its model, development, infrastructure and opportunities for ecosystem support.":
    "Recurso público institucional y del ecosistema que explica el proyecto CeloHT, su modelo, desarrollo, infraestructura y oportunidades de apoyo.",
  "Institutional and ecosystem resource":
    "Recurso institucional y del ecosistema",
  "Organization-wide GitHub community health files, contribution standards, security policies, issue templates and repository governance defaults.":
    "Archivos de salud comunitaria de GitHub para toda la organización, normas de contribución, políticas de seguridad, plantillas de incidencias y valores predeterminados de gobernanza de repositorios.",
  "Organization-level open-source infrastructure":
    "Infraestructura de código abierto a nivel organizativo",
  "How the public CeloHT ecosystem is structured.":
    "Estructura del ecosistema público de CeloHT.",
  "System Architecture": "Arquitectura del sistema",
  "Technical Documentation": "Documentación técnica",
  "Technical concepts and implementation documentation.":
    "Conceptos técnicos y documentación de implementación.",
  "API Reference": "Referencia de API",
  "Governance Documentation": "Documentación de gobernanza",
  "Public governance information.": "Información pública de gobernanza.",
  "Governance Framework": "Marco de gobernanza",
  "Security Documentation": "Documentación de seguridad",
  "Security policies and procedures.":
    "Políticas y procedimientos de seguridad.",
  "Security Policy": "Política de seguridad",
  "Educational resources.": "Recursos educativos.",
  "Education Resources": "Recursos educativos",
  "Research and technical analysis.": "Investigación y análisis técnico.",
  "Research Repository": "Repositorio de investigación",
  "Organizational Structure": "Estructura organizativa",
  "CeloHT's organization is documented in the public governance repository.":
    "La organización de CeloHT está documentada en el repositorio público de gobernanza.",
  "Decision-Making Principles": "Principios de toma de decisiones",
  "Public principles guide decision-making and organizational evolution.":
    "Los principios públicos guían la toma de decisiones y la evolución organizativa.",
  "Full governance documentation is publicly available.":
    "Toda la documentación de gobernanza está disponible públicamente.",
  "Project Transparency": "Transparencia del proyecto",
  "Current work is distinguished from planned work and completed work.":
    "El trabajo actual se distingue del planificado y del completado.",
  "Documentation Transparency": "Transparencia de la documentación",
  "Important project documentation is publicly accessible.":
    "La documentación importante del proyecto es de acceso público.",
  "Development Transparency": "Transparencia del desarrollo",
  "Public project status and development history are available.":
    "El estado público del proyecto y su historial de desarrollo están disponibles.",
  "Policy Transparency": "Transparencia de políticas",
  "Relevant policies are accessible to the public.":
    "Las políticas pertinentes están disponibles para el público.",
  "Vulnerability Reporting": "Notificación de vulnerabilidades",
  "Public security reporting and handling procedures.":
    "Procedimientos públicos para informar y gestionar problemas de seguridad.",
  "Responsible disclosure process for security vulnerabilities.":
    "Proceso de divulgación responsable de vulnerabilidades de seguridad.",
  "Wallet Safety": "Seguridad de billeteras",
  "Security resources for users.": "Recursos de seguridad para usuarios.",
  "Smart Contract Security": "Seguridad de contratos inteligentes",
  "Smart contract security practices and documentation.":
    "Prácticas y documentación de seguridad de contratos inteligentes.",
  "Dependency Security": "Seguridad de dependencias",
  "Dependency management and security practices.":
    "Gestión de dependencias y prácticas de seguridad.",
  "Governance Policy": "Política de gobernanza",
  "Public governance framework and decision-making processes.":
    "Marco público de gobernanza y procesos de toma de decisiones.",
  "Security practices and vulnerability reporting.":
    "Prácticas de seguridad y notificación de vulnerabilidades.",
  "Privacy Policy": "Política de privacidad",
  "Privacy and data handling practices.":
    "Privacidad y prácticas de tratamiento de datos.",
  "Accessibility Policy": "Política de accesibilidad",
  "Commitment to accessible design and inclusive practices.":
    "Compromiso con el diseño accesible y las prácticas inclusivas.",
  "Community standards and expected behavior.":
    "Normas comunitarias y comportamiento esperado.",
  "CeloHT's public position on no-token governance and financial accountability.":
    "Posición pública de CeloHT sobre gobernanza sin token y responsabilidad financiera.",
  "Launched public website and documentation":
    "Lanzamiento del sitio web público y la documentación",
  "Established governance framework": "Establecimiento del marco de gobernanza",
  "Published brand guidelines": "Publicación de las guías de marca",
  "Released initial DApp": "Lanzamiento de la DApp inicial",
  "Current Work": "Trabajo actual",
  "Expanding education resources": "Ampliación de recursos educativos",
  "Scaling agent network infrastructure":
    "Ampliación de la infraestructura de la red de agentes",
  "Enhancing documentation": "Mejora de la documentación",
  "Building community partnerships": "Creación de alianzas comunitarias",
  "Near-Term (Next 6 months)": "Corto plazo (próximos 6 meses)",
  "Advanced smart contract functionality":
    "Funciones avanzadas de contratos inteligentes",
  "Enhanced DApp features": "Mejora de las funciones de la DApp",
  "Research publication plan": "Plan de publicación de investigaciones",
  "Community governance expansion": "Ampliación de la gobernanza comunitaria",
  "Longer-Term (6-12+ months)": "Largo plazo (6-12 meses o más)",
  "Advanced on-chain infrastructure": "Infraestructura avanzada en cadena",
  "Full decentralized governance implementation":
    "Implementación completa de la gobernanza descentralizada",
  "Extended research initiatives": "Ampliación de iniciativas de investigación",
  "Broader ecosystem partnerships": "Alianzas más amplias en el ecosistema",
  "Brand Identity": "Identidad de marca",
  "Official CeloHT brand guidelines and usage standards.":
    "Guías oficiales de marca de CeloHT y normas de uso.",
  "Logo & Visual Assets": "Logotipo y recursos visuales",
  "Logos, icons, and visual identity components.":
    "Logotipos, iconos y componentes de identidad visual.",
  "Color Palette": "Paleta de colores",
  "Official color specifications and usage guidelines.":
    "Especificaciones oficiales de color y pautas de uso.",
  Typography: "Tipografía",
  "Typography standards and font guidelines.":
    "Normas tipográficas y pautas de fuentes.",
  "Brand Story": "Historia de marca",
  "CeloHT's mission, vision, and public narrative.":
    "Misión, visión y relato público de CeloHT.",
  "Responsible Disclosure": "Divulgación responsable",
  "Technical Papers": "Documentos técnicos",
  "Analysis & Specs": "Análisis y especificaciones",
  "All Policies": "Todas las políticas",
  Brand: "Marca",
  "Logo & Assets": "Logotipos y recursos",
  "Celo and Valora are our current standard, but we’re aware the crypto ecosystem keeps evolving. Any change to this foundational technology has to go through our governance process and be documented publicly.":
    "Celo y Valora son nuestros estándares actuales, pero sabemos que el ecosistema de las criptomonedas sigue evolucionando. Todo cambio en esta tecnología fundamental debe pasar por nuestro proceso de gobernanza y documentarse públicamente.",
  "Smart Contract Layer": "Capa de contratos inteligentes",
  "CeloHT Smart Contracts": "Contratos inteligentes de CeloHT",
  "CeloHT Users": "Usuarios de CeloHT",
  Wallets: "Billeteras",
  "CeloHT uses smart contracts as a programmable infrastructure layer for coordinating digital payments, agent-based services, education initiatives, donations, and impact-oriented activities. The architecture is designed to provide transparent, verifiable, and permission-aware interactions onchain.":
    "CeloHT utiliza contratos inteligentes como una capa de infraestructura programable para coordinar pagos digitales, servicios de agentes, iniciativas educativas, donaciones y actividades de impacto. La arquitectura busca ofrecer interacciones transparentes, verificables y sujetas a permisos en cadena.",
  "Modular by design": "Modular desde el diseño",
  "Permission-aware": "Con gestión de permisos",
  "The CeloHT smart-contract layer is organized around modular components that support different parts of the ecosystem while maintaining clear separation of responsibilities.":
    "La capa de contratos inteligentes de CeloHT se organiza en componentes modulares que respaldan distintas partes del ecosistema y mantienen responsabilidades claramente separadas.",
  "User / Agent": "Usuario / Agente",
  "CeloHT Application": "Aplicación de CeloHT",
  Wallet: "Billetera",
  "Celo Network": "Red Celo",
  "Onchain Events & Records": "Eventos y registros en cadena",
  Community: "Comunidad",
  Services: "Servicios",
  "CeloHT applications interact with the smart-contract layer through wallet-based transactions and onchain calls. Contract events and transaction records can provide a transparent foundation for applications, analytics, and impact tracking.":
    "Las aplicaciones de CeloHT interactúan con la capa de contratos inteligentes mediante transacciones desde billeteras y llamadas en cadena. Los eventos de contratos y los registros de transacciones pueden ofrecer una base transparente para aplicaciones, analítica y seguimiento del impacto.",
  "The CeloHT architecture emphasizes non-custodial interaction patterns where appropriate, allowing users and agents to interact through their own wallets while smart contracts provide programmable coordination and verification.":
    "Cuando corresponde, la arquitectura de CeloHT favorece interacciones sin custodia: usuarios y agentes operan desde sus propias billeteras, mientras los contratos inteligentes permiten coordinación y verificación programables.",
  "This architecture-level description does not assume that every component follows the same custody model. The appropriate interaction pattern depends on the service and its documented contract responsibilities.":
    "Esta descripción arquitectónica no presupone que todos los componentes sigan el mismo modelo de custodia. El patrón de interacción adecuado depende del servicio y de las responsabilidades documentadas de sus contratos.",
  "Security is treated as a core architectural concern. The contract layer uses explicit roles and bounded responsibilities, with test-driven contract development supporting review of behavior and invariants. Critical production contracts should be designed for independent security review and audit; this architecture overview does not claim that such a review has occurred.":
    "La seguridad es una preocupación central de la arquitectura. La capa de contratos utiliza roles explícitos y responsabilidades delimitadas, y el desarrollo guiado por pruebas facilita revisar el comportamiento y las invariantes. Los contratos críticos de producción deben diseñarse para una revisión y auditoría de seguridad independientes; este resumen no afirma que ya se hayan realizado.",
  "Blockchain transactions provide publicly verifiable records of contract interactions. The architecture can support transparent application and impact records without relying on private reporting alone.":
    "Las transacciones blockchain proporcionan registros verificables públicamente de las interacciones con contratos. La arquitectura puede respaldar registros transparentes de aplicaciones e impacto sin depender únicamente de informes privados.",
  "Separating components allows CeloHT to evolve individual services without unnecessarily coupling every application feature to a single contract. Each domain can retain a clear responsibility while sharing a coherent access-control and payment model.":
    "La separación de componentes permite que CeloHT evolucione servicios individuales sin vincular innecesariamente cada función a un solo contrato. Cada área conserva responsabilidades claras y comparte un modelo coherente de control de acceso y pagos.",
  "CeloHT DApp / Applications": "DApp de CeloHT / Aplicaciones",
  "CeloHT Smart Contract Layer": "Capa de contratos inteligentes de CeloHT",
  "USDm / CELO ecosystem infrastructure":
    "Infraestructura del ecosistema USDm / CELO",
  "Designed to connect CeloHT's real-world initiatives with programmable blockchain infrastructure.":
    "Diseñado para conectar las iniciativas reales de CeloHT con una infraestructura blockchain programable.",
  "Explore the CeloHT Smart Contract Code":
    "Explorar el código de contratos inteligentes de CeloHT",
  "Explore the open-source smart-contract architecture and implementation.":
    "Explorar la arquitectura y la implementación de contratos inteligentes de código abierto.",
  "Explore the DApp": "Explorar la DApp",
  "View the Smart Contracts Repository":
    "Ver el repositorio de contratos inteligentes",
  "What agents do": "Qué hacen los agentes",
  "How it works": "Cómo funciona",
  "No-Token Policy": "Política de no emitir tokens",
  "for the public reporting model and":
    "para conocer el modelo de informes públicos y",
  "for decision responsibilities.":
    "para conocer las responsabilidades de decisión.",
  and: "y",
  "Smart contracts, wallets, RPC providers, stablecoins, and the Celo network can change or fail. The project publishes contract status and addresses only when verified, and separates planned deployments from live deployments.":
    "Los contratos inteligentes, las billeteras, los proveedores de RPC, las stablecoins y la red Celo pueden cambiar o fallar. El proyecto publica el estado y las direcciones de contratos solo cuando están verificados, y distingue los despliegues planificados de los activos.",
  "for reporting instructions and the":
    "para obtener instrucciones de notificación y la",
  "for project boundaries.": "para conocer los límites del proyecto.",
  Research: "Investigación",
  Policies: "Políticas",
  "Code of Conduct": "Código de conducta",
  Governance: "Gobernanza",
  Education: "Educación",
  Roadmap: "Hoja de ruta",
  Experimental: "Experimental",
  "CeloHT smart contract layer connected to six protocol components":
    "Capa de contratos inteligentes de CeloHT conectada a seis componentes del protocolo",
};

export const technicalPageTranslations: Record<
  Locale,
  Record<string, string>
> = { en: {}, fr, ht, es, pt: {} };

function useTechnicalLocale() {
  return getLocaleFromPathname(usePathname());
}

export function translateTechnicalPageText(text: string, locale: Locale) {
  return technicalPageTranslations[locale][text] ?? translateText(text, locale);
}

export function TechnicalPageText({ text }: { text: string }) {
  const locale = useTechnicalLocale();
  return createElement(
    LocalizedText,
    null,
    translateTechnicalPageText(text, locale),
  );
}

type HeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  tone?: "navy" | "forest" | "gold";
};

export function TechnicalPageHero({ eyebrow, title, lead, tone }: HeroProps) {
  const locale = useTechnicalLocale();
  return createElement(PageHero, {
    eyebrow: translateTechnicalPageText(eyebrow, locale),
    title: translateTechnicalPageText(title, locale),
    lead: translateTechnicalPageText(lead, locale),
    tone,
  });
}

type Crumb = { label: string; href?: string };

export function TechnicalBreadcrumbs({ items }: { items: Crumb[] }) {
  const locale = useTechnicalLocale();
  const crumbs = items.map((item, index) => {
    const label = translateTechnicalPageText(item.label, locale);
    return createElement(
      "li",
      { key: item.label, className: "flex items-center gap-1" },
      createElement("span", { "aria-hidden": true }, "/"),
      item.href && index < items.length - 1
        ? createElement(
            LocalizedLink,
            { href: item.href, className: "hover:text-navy-900" },
            createElement(LocalizedText, null, label),
          )
        : createElement(
            "span",
            { "aria-current": "page", className: "text-navy-900" },
            createElement(LocalizedText, null, label),
          ),
    );
  });
  return createElement(
    "nav",
    {
      "aria-label": translateText("Breadcrumb", locale),
      className: "mx-auto max-w-6xl px-4 pt-6 text-sm sm:px-6",
    },
    createElement(
      "ol",
      { className: "flex flex-wrap items-center gap-1 text-muted" },
      createElement(
        "li",
        null,
        createElement(
          LocalizedLink,
          { href: "/", className: "hover:text-navy-900" },
          createElement(TechnicalPageText, { text: "Home" }),
        ),
      ),
      ...crumbs,
    ),
  );
}

type CtaProps = {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  external?: boolean;
};

export function TechnicalCTASection(props: CtaProps) {
  const locale = useTechnicalLocale();
  return createElement(CTASection, {
    ...props,
    title: translateTechnicalPageText(props.title, locale),
    description: translateTechnicalPageText(props.description, locale),
    primary: {
      ...props.primary,
      label: translateTechnicalPageText(props.primary.label, locale),
    },
    secondary: props.secondary
      ? {
          ...props.secondary,
          label: translateTechnicalPageText(props.secondary.label, locale),
        }
      : undefined,
  });
}

type SectionProps = {
  title?: ReactNode;
  eyebrow?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
};

export function TechnicalPageSection({
  title,
  eyebrow,
  ...props
}: SectionProps) {
  const locale = useTechnicalLocale();
  const translateNode = (node: ReactNode) =>
    typeof node === "string"
      ? createElement(
          LocalizedText,
          null,
          translateTechnicalPageText(node, locale),
        )
      : node;
  return createElement(Section, {
    ...props,
    title: title === undefined ? undefined : translateNode(title),
    eyebrow: eyebrow === undefined ? undefined : translateNode(eyebrow),
  });
}

type ArticleProps = {
  eyebrow: string;
  title: string;
  lead: string;
  sections: { title: string; eyebrow?: string; children: ReactNode }[];
  previous?: { label: string; href: string };
  next?: { label: string; href: string };
};

export function TechnicalDocumentationArticle({
  eyebrow,
  title,
  lead,
  sections,
  previous,
  next,
}: ArticleProps) {
  const locale = useTechnicalLocale();
  const sectionElements = sections.map((section) => (
    <Section
      key={section.title}
      eyebrow={
        section.eyebrow ? (
          <TechnicalPageText text={section.eyebrow} />
        ) : undefined
      }
      title={<TechnicalPageText text={section.title} />}
    >
      {section.children}
    </Section>
  ));
  const documentationNav = createElement(
    "nav",
    {
      "aria-label": translateTechnicalPageText(
        "Documentation navigation",
        locale,
      ),
      className:
        "mx-auto flex max-w-6xl flex-col gap-4 border-t border-parchment-100/10 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6",
    },
    createElement(
      LocalizedLink,
      {
        href: previous?.href ?? "/documentation",
        className: "text-sm font-semibold text-gold-300 hover:text-gold-500",
      },
      "← ",
      createElement(TechnicalPageText, {
        text: previous?.label ?? "Documentation",
      }),
    ),
    createElement(
      LocalizedLink,
      {
        href: "/",
        className: "text-sm text-parchment-100/70 hover:text-parchment-50",
      },
      createElement(TechnicalPageText, { text: "Home" }),
    ),
    createElement(
      LocalizedLink,
      {
        href: next?.href ?? "/documentation",
        className: "text-sm font-semibold text-gold-300 hover:text-gold-500",
      },
      createElement(TechnicalPageText, {
        text: next?.label ?? "Documentation",
      }),
      " →",
    ),
  );
  return createElement(
    Fragment,
    null,
    createElement(TechnicalBreadcrumbs, {
      items: [
        { label: "Documentation", href: "/documentation" },
        { label: title },
      ],
    }),
    createElement(TechnicalPageHero, { eyebrow, title, lead }),
    ...sectionElements,
    documentationNav,
  );
}

export function TechnicalPageLabeledDiv({
  label,
  ...props
}: HTMLAttributes<HTMLDivElement> & { label: string }) {
  const locale = useTechnicalLocale();
  return createElement("div", {
    ...props,
    "aria-label": translateTechnicalPageText(label, locale),
  });
}
