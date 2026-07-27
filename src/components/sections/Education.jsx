import { GraduationCap } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import CornerFrame from "../ui/CornerFrame";
import { EDUCATION } from "../../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="px-6 md:px-10 pt-16 pb-20">
      <div className="max-w-4xl mx-auto">
        <SectionTitle index="05" eyebrow="FOUNDATION">
          Education
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION.map((ed, i) => (
            <Reveal key={ed.school} delay={i * 0.08} className="h-full">
              <CornerFrame accent="#1a1c38" className="h-full">
                <div className="bg-panel border border-line p-6 h-full">
                  <GraduationCap size={24} className="text-aqua" strokeWidth={1.6} />
                  <div className="font-mono text-xs tracking-wide text-violet mt-3.5">{ed.period}</div>
                  <h3 className="font-display font-bold text-[15px] text-textHi mt-2 leading-snug">
                    {ed.school}
                  </h3>
                  <p className="font-body text-[13.5px] text-textLo mt-2">{ed.detail}</p>
                </div>
              </CornerFrame>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
