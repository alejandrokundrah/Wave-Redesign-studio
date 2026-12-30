import type { ReactNode } from "react";
import { footer, links } from "@/lib/content";

export function Logo() {
  return (
    <img className="brand-logo" src="/images/wave-logo.png" alt="Wave" width={230} height={101} />
  );
}

export function External({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Logo />
        <p>Votre allié mobile money.</p>
      </div>
      {footer.map((column) => (
        <nav key={column.title} aria-label={column.title}>
          <h4>{column.title}</h4>
          <ul>
            {column.items.map(([label, href]) => (
              <li key={label}>
                {href === links.about ? (
                  <a href="/about">{label}</a>
                ) : (
                  <External href={href}>{label}</External>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <p className="footer-bottom">© {new Date().getFullYear()} Wave</p>
    </footer>
  );
}
