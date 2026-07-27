import { Trophy, Medal, Sparkles, ExternalLink } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import CornerFrame from "../ui/CornerFrame";
import { CERTIFICATIONS, ACHIEVEMENTS } from "../../data/portfolio";

const ACHIEVEMENT_ICON = { trophy: Trophy, medal: Medal, sparkles: Sparkles };

export default function Credentials() {
  return (
    <section id="credentials" className="px-6 md:px-10 pt-16 pb-20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index="06" eyebrow="CREDENTIALS">
          Certifications &amp; Awards
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <CornerFrame accent="#1a1c38">
                <div className="bg-panel border border-line p-6 flex gap-[18px]">
                  <span className="font-display font-extrabold text-2xl text-lineSoft">{c.no}</span>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-base text-textHi tracking-wide">{c.title}</h3>
                    <span className="font-mono text-[11px] tracking-[1.5px] text-aqua block mt-1.5">
                      {c.org.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] text-textLo block mt-0.5">{c.note}</span>
                    {c.credentialUrl && (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-violet hover:text-aqua transition-colors mt-2"
                      >
                        <ExternalLink size={12} /> Verify credential
                      </a>
                    )}
                  </div>
                </div>
              </CornerFrame>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = ACHIEVEMENT_ICON[a.icon] ?? Sparkles;
            return (
              <Reveal key={a.title} delay={i * 0.06} className="h-full">
                <CornerFrame accent="#ff6b81" className="h-full">
                  <div className="bg-panel2 border border-line p-6 h-full">
                    <Icon size={24} className="text-ember" strokeWidth={1.6} />
                    <h3 className="font-display font-bold text-[15px] text-textHi mt-3.5 leading-snug">
                      {a.title}
                    </h3>
                    <p className="font-body text-[13px] text-textLo mt-2">{a.org}</p>
                    {a.note && (
                      <span className="font-mono text-[11px] text-textLo mt-1.5 block">{a.note}</span>
                    )}
                  </div>
                </CornerFrame>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
