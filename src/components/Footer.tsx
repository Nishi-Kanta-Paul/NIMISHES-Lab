import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import LogoMark from "./LogoMark";
import LogoWordmark from "./LogoWordmark";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 shrink-0" />
            <LogoWordmark className="h-8 shrink-0" />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            An independent AI and machine learning research lab building efficient, explainable models for high-stakes domains.
          </p>
          <p className="text-sm italic text-foreground/80">&ldquo;Quick to see, slow to trust.&rdquo;</p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm mb-3">Research</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/research" className="hover:text-primary transition-colors">Research Areas</Link>
            <Link to="/publications" className="hover:text-primary transition-colors">Publications</Link>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm mb-3">Lab</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/people" className="hover:text-primary transition-colors">People</Link>
            <Link to="/join" className="hover:text-primary transition-colors">Join Us</Link>
            <Link to="/news" className="hover:text-primary transition-colors">News</Link>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm mb-3">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href="mailto:nimisheslab72@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors"><Mail size={14} /> nimisheslab72@gmail.com</a>
            <span className="flex items-center gap-2"><MapPin size={14} /> Bangladesh (Remote)</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-8 pt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} NIMISHES Lab. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
