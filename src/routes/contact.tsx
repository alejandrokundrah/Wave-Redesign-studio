import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Briefcase, FileText, Mail, Phone } from "lucide-react";
import type { FormEvent } from "react";
import { External, Footer, Logo } from "@/components/site";
import { useMotion } from "@/components/motion";
import { links } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Wave" },
      {
        name: "description",
        content:
          "Contactez Wave au Sénégal : service client au 200600, réclamations et équipe commerciale.",
      },
      { property: "og:title", content: "Contacter Wave" },
      {
        property: "og:description",
        content: "Service client, réclamations et équipe commerciale.",
      },
    ],
  }),
  component: Contact,
});

// The site has no server for messages: this opens the visitor's own mail app.
function writeEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(String(data.get("subject")));
  const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}`);
  window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
}

// A padlock with a hidden code, for the "never share your code" warning.
function LockArt() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M15 23v-7a9 9 0 0 1 18 0v7"
        fill="none"
        stroke="#0b8fd1"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="8" y="21" width="32" height="23" rx="8" fill="#ffc933" />
      <rect x="12" y="27" width="24" height="11" rx="5.5" fill="#fff" />
      <circle cx="18" cy="32.5" r="2.3" fill="#111" />
      <circle cx="24" cy="32.5" r="2.3" fill="#111" />
      <circle cx="30" cy="32.5" r="2.3" fill="#111" />
    </svg>
  );
}

function Contact() {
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
              <span>Parlons</span>
            </span>
            <span className="headline-row">
              <span>ensemble.</span>
            </span>
          </h1>
          <p>
            Une question sur votre compte, une transaction ou votre activité ? Voici comment nous
            joindre.
          </p>
          <div className="store-buttons">
            <a className="pill-button" href={links.phone}>
              <Phone size={16} /> Appeler le 200600
            </a>
            <a className="pill-button" href="#message">
              Écrire un message <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <img
          src="/images/business/collections.webp"
          alt="Une cliente au guichet d’une agence Wave"
          width={656}
          height={437}
        />
      </section>

      <section className="page-section">
        <h2>
          Nous <span className="blue-word">joindre</span>
        </h2>
        <ul className="card-grid contact-grid">
          <li>
            <Phone className="contact-icon" />
            <h4>Service client</h4>
            <p>Au Sénégal, appelez gratuitement le 200600.</p>
            <a className="pill-button" href={links.phone}>
              200600
            </a>
          </li>
          <li>
            <Mail className="contact-icon" />
            <h4>Un problème ?</h4>
            <p>Écrivez à {links.email}.</p>
            <a className="pill-button" href={`mailto:${links.email}`}>
              Envoyer un e-mail
            </a>
          </li>
          <li>
            <Briefcase className="contact-icon" />
            <h4>Entreprises</h4>
            <p>Parlez de vos besoins à l’équipe commerciale.</p>
            <External className="pill-button" href={links.sales}>
              Contacter <ArrowUpRight size={16} />
            </External>
          </li>
          <li>
            <FileText className="contact-icon" />
            <h4>Réclamations</h4>
            <p>Consultez la procédure et le formulaire officiel.</p>
            <External className="pill-button" href={links.complaints}>
              Voir la procédure <ArrowUpRight size={16} />
            </External>
          </li>
        </ul>
      </section>

      <section className="page-section tinted about-story" id="message">
        <div>
          <h2>
            Écrivez-<span className="outline-word">nous</span>
          </h2>
          <p>Pour une transaction, indiquez la date, le type, le montant et la référence.</p>
          <p className="secret-note">
            <span className="lock-art">
              <LockArt />
            </span>{" "}
            Ne communiquez jamais votre code secret.
          </p>
          <p>
            Wave vise une première réponse sous 2 jours ouvrés et une résolution sous 15 jours
            ouvrés.
          </p>
        </div>
        <form className="contact-form" onSubmit={writeEmail}>
          <label>
            Votre nom
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Sujet
            <input name="subject" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button className="pill-button" type="submit">
            Préparer l’e-mail <span className="accent-dot" />
          </button>
          <small>Le message s’ouvre dans votre application e-mail, où vous pouvez l’envoyer.</small>
        </form>
      </section>

      <Footer />
    </main>
  );
}
