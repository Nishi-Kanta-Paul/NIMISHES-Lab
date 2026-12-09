import { Link } from "react-router-dom";
import LogoMark from "./LogoMark";
import LogoWordmark from "./LogoWordmark";

const LAB_EMAIL = "nimisheslab72@gmail.com";

const columns = [
  {
    title: "Research",
    links: [
      { to: "/research", label: "Research areas" },
      { to: "/publications", label: "Publications" },
    ],
  },
  {
    title: "Lab",
    links: [
      { to: "/about", label: "About" },
      { to: "/people", label: "People" },
      { to: "/news", label: "News" },
      { to: "/join", label: "Join us" },
    ],
  },
];

const linkClass = "text-sm text-foreground/80 transition-colors hover:text-primary";

const Footer = () => (
  <footer className="mt-24 border-t border-foreground lg:mt-32">
    <div className="shell py-14 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Link to="/" aria-label="NIMISHES Lab, home" className="inline-flex items-center gap-3">
            <LogoMark className="h-9 shrink-0" />
            <LogoWordmark className="h-7 shrink-0" />
          </Link>
          <p className="mt-8 font-display text-3xl font-light italic leading-tight">Quick to see, slow to trust.</p>
          <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
            An independent AI and machine learning research lab building efficient, explainable models for high-stakes
            domains.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_1.35fr] lg:col-span-7 lg:col-start-6">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="eyebrow">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="eyebrow">Contact</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${LAB_EMAIL}`} className={`${linkClass} break-words`}>
                  {LAB_EMAIL}
                </a>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact form
                </Link>
              </li>
              <li className="text-sm text-muted-foreground">Bangladesh (Remote)</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="mt-14 flex flex-col gap-2 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow">© {new Date().getFullYear()} NIMISHES Lab. All rights reserved.</p>
        <p className="eyebrow">Independent AI &amp; ML research</p>
      </div>
    </div>
  </footer>
);

export default Footer;
