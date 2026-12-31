// All page copy and links. Fees and services come from wave.com/fr: check them there before publishing.
const site = "https://www.wave.com/fr";

export const links = {
  playStore: "https://play.google.com/store/apps/details?id=com.wave.personal",
  appStore: "https://itunes.apple.com/sn/app/wave-mobile-money/id1523884528",
  english: "https://www.wave.com/en/",
  business: "/business",
  sales: "https://wkf.ms/3yzaobQ",
  about: "/about",
  contact: "/contact",
  phone: "tel:200600",
  email: "complaints@wave.com",
  complaints: `${site}/complaints-policy/`,
  careers: `${site}/careers/`,
  blog: `${site}/blog/`,
};

export const features = [
  {
    id: "money",
    number: "01",
    title: ["Dépôts et", "retraits"],
    tag: "100 % gratuits",
    image: "/images/funding.webp",
    alt: "Une femme en pull vert sous un ciel bleu",
    description: "Votre argent entre et sort sans frais.",
    body: "Déposez et retirez de l’argent avec Wave sans payer de frais. Ce que vous confiez à votre compte reste à vous.",
    points: ["Dépôts gratuits", "Retraits gratuits", "Aucun frais de tenue de compte"],
  },
  {
    id: "transfer",
    number: "02",
    title: ["Transferts", "à 1 %"],
    tag: "envoyez à vos proches",
    image: "/images/impact.webp",
    alt: "Deux mains qui se rejoignent au-dessus d’une île verdoyante",
    description: "Un seul tarif, facile à retenir.",
    body: "Envoyez de l’argent depuis votre téléphone pour 1 % du montant. Vous savez ce que vous payez avant d’envoyer.",
    points: ["Frais de 1 % par envoi", "Depuis votre téléphone", "Un tarif clair"],
  },
  {
    id: "bills",
    number: "03",
    title: ["Factures et", "crédit"],
    tag: "au quotidien",
    image: "/images/community.webp",
    alt: "Une femme allongée devant des collines verdoyantes",
    description: "Réglez l’essentiel en quelques gestes.",
    body: "Payez vos factures gratuitement et achetez du crédit téléphonique instantanément, sur tous les réseaux.",
    points: ["Paiement de factures gratuit", "Achat de crédit instantané", "Tous les réseaux"],
  },
];

export const fees = [
  { label: "Dépôts", value: "Gratuit" },
  { label: "Retraits", value: "Gratuit" },
  { label: "Paiement de factures", value: "Gratuit" },
  { label: "Transferts d’argent", value: "1 %" },
];

export const steps = [
  {
    title: "Téléchargez Wave",
    text: "Installez l’application depuis Google Play ou l’App Store et créez votre compte.",
  },
  { title: "Déposez de l’argent", text: "Rendez-vous chez un agent Wave. Le dépôt est gratuit." },
  {
    title: "Envoyez et payez",
    text: "Transférez à vos proches, réglez vos factures ou achetez du crédit.",
  },
];

export const business = [
  {
    title: "Paiements de masse",
    text: "Envoyez de l’argent à partir d’un simple numéro. L’expéditeur paie 1 %, le bénéficiaire ne paie rien.",
  },
  {
    title: "Paiements en magasin",
    text: "Les premiers 20 000 F CFA encaissés chaque jour sont gratuits, puis 1 %.",
  },
  {
    title: "Collecte d’argent",
    text: "Vos clients déposent chez un agent Wave et vous recevez les fonds instantanément.",
  },
  {
    title: "API de paiement",
    text: "Acceptez les paiements sur votre site grâce à l’API Checkout.",
  },
];

export const faq = [
  { q: "Combien coûtent les dépôts et les retraits ?", a: "Ils sont gratuits." },
  { q: "Combien coûte un transfert d’argent ?", a: "Les frais sont de 1 % du montant envoyé." },
  {
    q: "Le paiement des factures est-il payant ?",
    a: "Non, le paiement des factures est gratuit.",
  },
  {
    q: "Puis-je acheter du crédit téléphonique ?",
    a: "Oui, instantanément et sur tous les réseaux.",
  },
  {
    q: "Mon argent est-il protégé ?",
    a: "Wave s’appuie sur un système de sécurité conçu selon les standards internationaux.",
  },
];

export const footer = [
  {
    title: "Wave",
    items: [
      ["Particuliers", `${site}/`],
      ["Entreprises", links.business],
      ["À propos", links.about],
      ["Contact", links.contact],
      ["Carrières", links.careers],
      ["Blog", links.blog],
    ],
  },
  {
    title: "Légal",
    items: [
      ["Conditions générales", `${site}/terms_and_conditions/`],
      ["Confidentialité", `${site}/privacy/`],
      ["Réclamations", `${site}/complaints-policy/`],
      ["Divulgation responsable", `${site}/security/responsible_disclosure`],
      ["Wave Digital Finance", `${site}/wdf/`],
    ],
  },
  {
    title: "L’application",
    items: [
      ["Google Play", links.playStore],
      ["App Store", links.appStore],
      ["English", links.english],
    ],
  },
] as const;

// Shown as round avatars in the hero. Without a `photo`, the initials are shown.
export const founders: { name: string; initials: string; photo?: string }[] = [
  { name: "Drew Durbin", initials: "DD", photo: "/images/founders/drew.webp" },
  { name: "Chris", initials: "C", photo: "/images/founders/chris.webp" },
];
