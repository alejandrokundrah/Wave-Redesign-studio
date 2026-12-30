import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { External, Footer, Logo } from "@/components/site";
import { useMotion } from "@/components/motion";
import { links } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Wave" },
      {
        name: "description",
        content: "La mission de Wave : faire de l’Afrique le premier continent sans cash.",
      },
      { property: "og:title", content: "À propos — Wave" },
      { property: "og:description", content: "Des services financiers accessibles à tous." },
    ],
  }),
  component: About,
});

const values = [
  {
    title: "Abordable",
    text: "Aucun frais de tenue de compte, des dépôts et retraits gratuits et des transferts à 1 %.",
  },
  {
    title: "Disponible",
    text: "Un réseau de services financiers accessible instantanément et largement.",
  },
  { title: "Sûr", text: "Une sécurité conçue selon les standards internationaux." },
];

const investors = [
  "Sequoia",
  "Stripe",
  "Founders Fund",
  "Y Combinator",
  "Ribbit Capital",
  "Partech",
];

function About() {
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
              <span>Une Afrique</span>
            </span>
            <span className="headline-row">
              <span>sans</span>
              <span>cash.</span>
            </span>
          </h1>
          <p>
            Wave veut faire de l’Afrique le premier continent sans cash, avec des services
            financiers accessibles à tous.
          </p>
          <a className="pill-button" href="#mission">
            Notre mission <ArrowRight size={16} />
          </a>
        </div>
        <img
          src="/images/agent.webp"
          alt="Un homme en t-shirt Wave au guichet d’une boutique"
          width={1000}
          height={666}
          fetchPriority="high"
        />
      </section>

      <section className="page-section about-story" id="mission">
        <div>
          <h2>
            Pourquoi <span className="blue-word">Wave</span>
          </h2>
          <p>
            Plus de la moitié de la population africaine n’a pas de compte bancaire. La plupart des
            Africains n’ont toujours pas d’outils abordables pour épargner, envoyer de l’argent ou
            emprunter.
          </p>
          <p>
            Au Kenya, le succès du mobile money a aidé près d’un million de personnes à sortir de la
            pauvreté. Wave veut apporter des services financiers utiles au plus grand nombre.
          </p>
        </div>
        <img
          src="/images/pay-with-wave.webp"
          alt="Des commerçants présentant le paiement par code QR Wave"
          loading="lazy"
        />
      </section>

      <section className="page-section tinted">
        <h2>
          Ce qui nous <span className="outline-word">guide</span>
        </h2>
        <ul className="card-grid three">
          {values.map((value) => (
            <li key={value.title}>
              <h4>{value.title}</h4>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section">
        <h2>
          Ils nous <span className="blue-word">soutiennent</span>
        </h2>
        <ul className="investor-list">
          {investors.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className="page-section cta-grid">
        <div className="cta-card">
          <h2>Découvrez nos services</h2>
          <p>Dépôts, transferts, factures et crédit téléphonique.</p>
          <a className="pill-button" href="/#services">
            Voir les services <ArrowRight size={16} />
          </a>
        </div>
        <div className="cta-card dark-card">
          <h2>Rejoignez Wave</h2>
          <p>Découvrez les postes ouverts.</p>
          <External className="pill-button" href={links.careers}>
            Voir les offres <ArrowUpRight size={16} />
          </External>
        </div>
      </section>

      <Footer />
    </main>
  );
}
