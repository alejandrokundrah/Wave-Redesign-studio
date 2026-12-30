import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { External, Footer, Logo } from "@/components/site";
import { useMotion } from "@/components/motion";
import { links } from "@/lib/content";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "Entreprises — Wave" },
      {
        name: "description",
        content:
          "Paiements de masse, encaissement, collecte et API de paiement avec Wave Business.",
      },
      { property: "og:title", content: "Wave pour les entreprises" },
      { property: "og:description", content: "Encaissez, payez et collectez avec Wave." },
    ],
  }),
  component: Business,
});

const services = [
  {
    id: "bulk",
    title: ["Paiements", "de masse"],
    text: "Envoyez de l’argent à partir d’un simple numéro de téléphone, que le destinataire ait Wave ou non. Il peut le retirer aussitôt chez un agent Wave.",
    points: ["1 % pour l’expéditeur", "Gratuit pour le bénéficiaire"],
    image: "/images/business/bulk-pay.svg",
    alt: "Écran de confirmation d’un paiement de masse sur le portail Wave Business",
  },
  {
    id: "app",
    title: ["L’appli", "Business"],
    text: "Encaissez les paiements de vos clients Wave directement en magasin.",
    points: [
      "Gratuit jusqu’à 20 000 F CFA encaissés par jour, puis 1 %",
      "Gratuit pour vos clients",
    ],
    image: "/images/business/merchant-scan.webp",
    alt: "Une pharmacienne encaisse un paiement par code QR",
  },
  {
    id: "collect",
    title: ["Collecte", "d’argent"],
    text: "Votre réseau dépose de l’argent chez les agents Wave et vous le recevez instantanément.",
    points: ["Réception instantanée", "Suivi en temps réel sur le portail Wave Business"],
    image: "/images/business/collections.webp",
    alt: "Une cliente fait une opération au guichet d’une agence Wave",
  },
  {
    id: "api",
    title: ["API", "Checkout"],
    text: "Intégrez le paiement Wave à votre site pour transformer plus de paniers en ventes.",
    points: ["Paiement en ligne avec Wave", "Intégré à votre propre parcours d’achat"],
    image: "/images/business/checkout.svg",
    alt: "Exemple de panier d’achat avec le paiement Wave sur un téléphone",
  },
];

function Business() {
  useMotion();
  return (
    <main className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <section className="about-hero">
        <div className="about-panel">
          <header className="about-nav">
            <a href="/" aria-label="Accueil">
              <Logo />
            </a>
            <a className="pill-button" href="/">
              Accueil <span className="accent-dot" />
            </a>
          </header>
          <h1>
            <span className="headline-row">
              <span>Wave pour les</span>
            </span>
            <span className="headline-row">
              <span>entreprises.</span>
            </span>
          </h1>
          <p>Payez, encaissez et collectez de l’argent avec les outils Wave Business.</p>
          <div className="store-buttons">
            <External className="pill-button" href={links.sales}>
              Contacter l’équipe commerciale <ArrowUpRight size={16} />
            </External>
            <a className="pill-button" href="#bulk">
              Voir les services <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="biz-hero-art">
          <img
            src="/images/business/portal.svg"
            alt="Tableau de bord du portail Wave Business"
            width={794}
            height={554}
          />
        </div>
      </section>

      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`page-section biz-row ${i % 2 ? "tinted flip" : ""}`}
        >
          <div>
            <span className="step-number">{i + 1}</span>
            <h2>
              {service.title[0]}{" "}
              <span className={i % 2 ? "outline-word" : "blue-word"}>{service.title[1]}</span>
            </h2>
            <p>{service.text}</p>
            <ul>
              {service.points.map((point) => (
                <li key={point}>
                  <Check size={16} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <figure className={`biz-art ${service.id}`}>
            <img src={service.image} alt={service.alt} loading="lazy" />
          </figure>
        </section>
      ))}

      <section className="page-section cta-grid">
        <div className="cta-card">
          <h2>Parlons de votre activité</h2>
          <p>Notre équipe commerciale vous répond.</p>
          <External className="pill-button" href={links.sales}>
            Contacter l’équipe <ArrowUpRight size={16} />
          </External>
        </div>
        <div className="cta-card dark-card">
          <h2>Et pour vous ?</h2>
          <p>Découvrez les services Wave pour les particuliers.</p>
          <a className="pill-button" href="/#services">
            Voir les services <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
