import { useLayoutEffect, useRef, type Ref } from "react";
import { Navigate, useParams } from "react-router";

import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/context/language";
import { copy } from "./data/copy";
import { services } from "./data/services";
import { AllServicesLink } from "./AllServicesLink";
import { RelatedServices } from "./RelatedServices";
import { ServiceLinks } from "./ServiceLinks";

// "Alle tjenester" scrolls away, the service links stick under the top nav
// (siblings in the page container: sticky only sticks inside its parent)
function ServiceNav({ ref }: { ref: Ref<HTMLElement> }) {
  return (
    <>
      <AllServicesLink />

      {/* bg so content scrolls under it; -mx-4 px-4 covers the side gutters on mobile */}
      <nav
        ref={ref}
        className="sticky top-[var(--nav-height)] z-10 -mx-4 mt-4 bg-ground px-4 py-4"
      >
        <ServiceLinks keepScroll />
      </nav>
    </>
  );
}

export function Service() {
  const { id } = useParams();

  const { lang } = useLanguage();
  const t = copy[lang].service;

  const navRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const diagram = diagramRef.current;
    if (!nav || !diagram) return;

    const overlap =
      nav.getBoundingClientRect().bottom - diagram.getBoundingClientRect().top;
    if (overlap > 0) window.scrollBy(0, -overlap);
  }, [id]);

  const section = services[lang].find((s) => s.id === id);
  if (!section) return <Navigate to="/services" replace />;

  return (
    <div key={id} className="tab-container max-w-6xl">
      <ServiceNav ref={navRef} />
      <header className="mt-6 in-from-right-subtle">
        <h1 className="text-5xl">{section.title}</h1>
      </header>
      <div
        ref={diagramRef}
        className={cn(
          "flex mx-auto py-8 bg-transparent border-y border-line/40 rounded-none overflow-clip in-from-right-subtle",
          "md:border md:bg-lowered/40 md:rounded-sm",
        )}
      >
        <div className="max-w-160 w-full mx-auto">{section.diagrams.hero}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 in-from-right-subtle">
        <section>
          <span className="eyebrow">{t.overview}</span>

          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-subtle text-lg">
            {section.overview.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* <section
        className={cn("mt-16 p-6", "bg-lowered border border-line rounded")}
      >
        <SvgPlaceholder label="Diagram" width={450} height={200} />
      </section> */}

        {section.relatedServices && (
          <RelatedServices relatedServices={section.relatedServices} />
        )}
      </div>
    </div>
  );
}
