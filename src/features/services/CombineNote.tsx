import { Link } from "react-router";
import { Info } from "lucide-react";

import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/context/language";
import { copy } from "./data/copy";

export function CombineNote({ className }: { className?: string }) {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm text-subtle",
        className,
      )}
    >
      <Info size={16} strokeWidth={1.5} className="text-accent" />
      {t.combine} · {t.seeExample}
      <Link to="/work#hubben" className="text-accent underline">
        Hubben
      </Link>
    </span>
  );
}
