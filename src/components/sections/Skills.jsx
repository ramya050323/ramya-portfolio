import { Code2, Layout, Server, Database, Cloud, BrainCircuit } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import { SKILLS } from "../../data/portfolio";

const GROUP_ICON = {
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  Cloud: Cloud,
  "AI/ML": BrainCircuit,
};

function groupSkills(skills) {
  const groups = {};
  skills.forEach((s) => {
    if (!groups[s.group]) groups[s.group] = [];
    groups[s.group].push(s);
  });
  return groups;
}

export default function Skills() {
  const groups = groupSkills(SKILLS);

  return (
    <section id="skills" className="px-6 md:px-10 pt-16 pb-20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index="02" eyebrow="ARSENAL">
          Technical Skills
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(groups).map(([group, items], i) => {
            const Icon = GROUP_ICON[group] ?? Code2;
            return (
              <Reveal key={group} delay={(i % 3) * 0.08}>
                <div className="bg-panel border border-lineSoft p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={18} className="text-aqua" strokeWidth={1.6} />
                    <h3 className="font-display font-bold text-sm tracking-wide text-textHi uppercase">
                      {group}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s.name}
                        className="font-mono text-[11px] tracking-wide px-2.5 py-1.5 border border-line text-textLo"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
