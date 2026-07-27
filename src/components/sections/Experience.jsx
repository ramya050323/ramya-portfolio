import { Briefcase } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import { EXPERIENCE } from "../../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-10 pt-16 pb-20">
      <div className="max-w-4xl mx-auto">
        <SectionTitle index="04" eyebrow="EXPERIENCE">
          Professional Journey
        </SectionTitle>

        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.1}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-b border-line py-7">
              <div className="flex items-start gap-5">
                <div
                  className="w-11 h-11 rounded-full border border-violet flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <Briefcase size={18} className="text-violet" />
                </div>
                <div>
                  <span className="font-mono text-xs tracking-wide text-aqua">{e.period}</span>
                  <h3 className="font-display font-bold text-xl text-textHi mt-1 tracking-wide uppercase">
                    {e.company}
                  </h3>
                  <span className="font-mono text-xs tracking-wide text-violet">
                    {e.role} · {e.location}
                  </span>
                  <p className="font-body text-[14.5px] leading-[1.7] text-textLo mt-2.5 max-w-[560px]">
                    {e.desc}
                  </p>
                  {e.stack?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {e.stack.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] tracking-wide px-2 py-1 border border-line text-aqua"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <span className="font-mono text-[10px] tracking-wide px-3.5 py-1.5 border border-aqua text-aqua whitespace-nowrap self-start">
                {e.status}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
