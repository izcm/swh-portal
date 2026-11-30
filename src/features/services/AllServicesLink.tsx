import { Link } from "react-router";

import { useLanguage } from "@/lib/context/language";
import { copy } from "./data/copy";

export function AllServicesLink() {
  const { lang } = useLanguage();
  const t = copy[lang].serviceNav;

  return (
    <Link
      to="/services"
      className="self-start eyebrow text-xs tracking-[0.25em] underline decoration-accent/50 decoration-1 underline-offset-8 hover:text-fg"
    >
      {t.allServices}
    </Link>
  );
}
