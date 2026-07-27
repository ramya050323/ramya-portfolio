import { useMemo, useState } from "react";
import { Github, ExternalLink, Star } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import CornerFrame from "../ui/CornerFrame";
import { PROJECTS } from "../../data/portfolio";

function useTechFilters(projects) {
  const allTech = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.stack.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [projects]);

  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.stack.includes(active));
  }, [projects, active]);

  return { allTech, active, setActive, filtered };
}

function ProjectCard({ project, delay }) {
  return (
    <Reveal delay={delay}>
      <CornerFrame accent="#1a1c38" className="h-full">
        <div className="bg-panel border border-line p-6 h-full flex flex-col transition-transform duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-wide text-violet">{project.tag}</span>
            {project.featured && (
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-wide text-ember">
                <Star size={11} fill="currentColor" /> FEATURED
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-textHi mt-2.5 tracking-wide uppercase">
            {project.title}
          </h3>
          <p className="font-body text-sm leading-[1.65] text-textLo mt-3 flex-grow">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {project.stack.map((t) => (
              <span key={t} className="font-mono text-[10px] tracking-wide px-2 py-1 border border-line text-aqua">
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between mt-6 border-t border-lineSoft pt-3.5">
            <span className="font-mono text-[10px] tracking-wide text-textLo">{project.period}</span>
            <span className="font-mono text-[10px] tracking-wide text-textLo">{project.role}</span>
          </div>
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-lineSoft">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-textLo hover:text-aqua transition-colors"
                  aria-label={`${project.title} on GitHub`}
                >
                  <Github size={14} /> Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-textLo hover:text-aqua transition-colors"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </CornerFrame>
    </Reveal>
  );
}

export default function Projects() {
  const { allTech, active, setActive, filtered } = useTechFilters(PROJECTS);

  return (
    <section id="projects" className="px-6 md:px-10 pt-16 pb-20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index="03" eyebrow="BUILD LOG">
          Selected Projects
        </SectionTitle>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter projects by technology">
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              aria-pressed={active === t}
              className={`font-mono text-[11px] tracking-wide uppercase px-3 py-1.5 border transition-colors ${
                active === t
                  ? "border-aqua text-aqua bg-aqua/10"
                  : "border-line text-textLo hover:border-textLo"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-body text-textLo">No projects use that technology yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={(i % 3) * 0.08} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
