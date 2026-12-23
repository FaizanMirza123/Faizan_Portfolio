import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, NavLink, useParams } from "react-router-dom";
import CvDocument from "@/components/cv/CvDocument";
import { cvPdfHref, cvRoles, getCvRole, isRole } from "@/data/cv";
import type { Role } from "@/data/profile";

const SITE_TITLE = "Faizan Saleh, software engineer and research assistant";

function CvView({ role }: { role: Role }) {
  const cfg = getCvRole(role);
  const boxRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; width: number; height: number; avail: number } | null>(null);

  useEffect(() => {
    document.title = `Faizan Saleh, CV (${cfg.label})`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [cfg.label]);

  // On narrow screens the A4 sheet is scaled down to fit instead of scrolling sideways.
  useLayoutEffect(() => {
    const box = boxRef.current;
    const paper = paperRef.current;
    if (!box || !paper) return;
    const update = () => {
      const avail = box.clientWidth;
      const width = paper.offsetWidth;
      const height = paper.offsetHeight;
      setFit({ scale: Math.min(1, avail / width), width, height, avail });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(box);
    ro.observe(paper);
    return () => ro.disconnect();
  }, [role]);

  return (
    <div className="cv-screen">
      <header className="cv-toolbar">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 md:px-8">
          <Link to="/#cv" className="link text-sm">
            Back to the site
          </Link>
          <nav aria-label="CV role" className="flex flex-wrap gap-1">
            {cvRoles.map((r) => (
              <NavLink
                key={r.id}
                to={`/cv/${r.id}`}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm transition-colors ${isActive ? "bg-moon text-ink" : "text-fog hover:text-moon"}`
                }
              >
                {r.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex gap-2 md:ml-auto">
            <a href={cvPdfHref(role)} download className="btn-primary !px-4 !py-2 text-sm">
              Download PDF
            </a>
            <button type="button" onClick={() => window.print()} className="btn-ghost !px-4 !py-2 text-sm">
              Print
            </button>
          </div>
        </div>
      </header>
      <main className="cv-stage">
        <div ref={boxRef} className="cv-scale" style={fit ? { height: fit.height * fit.scale } : undefined}>
          <div
            ref={paperRef}
            className="cv-scale-inner"
            style={
              fit
                ? {
                    transform: `scale(${fit.scale})`,
                    marginLeft: Math.max(0, (fit.avail - fit.width * fit.scale) / 2),
                  }
                : undefined
            }
          >
            <CvDocument role={role} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function CvPage() {
  const { role } = useParams();
  if (!isRole(role)) return <Navigate to="/cv/research" replace />;
  return <CvView role={role} />;
}
