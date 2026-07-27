import { Github, Linkedin, Download } from "lucide-react";
import CornerFrame from "../ui/CornerFrame";
import Button from "../ui/Button";
import { PROFILE, SOCIAL } from "../../data/portfolio";

export default function Hero() {
  return (
    <section id="hero" className="px-6 md:px-10 pt-[88px] pb-24">
      <div className="flex flex-col lg:flex-row items-center gap-14 max-w-6xl mx-auto">
        <div className="flex-1">
          <div className="inline-block px-3 py-1 mb-6 border border-line font-mono text-xs tracking-[2px] text-aqua">
            ▸ {PROFILE.title.toUpperCase()}
          </div>

          <h1
            className="font-display font-black text-[clamp(2.6rem,7vw,4.6rem)] leading-[1.02] tracking-wide uppercase"
            style={{
              background: "linear-gradient(90deg, #eef0fb, #8b7cf6 55%, #45e0d0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {PROFILE.firstName}
            <br />
            {PROFILE.lastName}
          </h1>

          <div className="mt-5 mb-5 border-l-[3px] border-violet pl-3.5 font-mono text-[13px] tracking-[2px] text-textLo uppercase">
            {PROFILE.tagline}
          </div>

          <p className="font-body text-[16.5px] leading-[1.7] text-textLo max-w-[560px]">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
            <Button href="/resume.pdf" variant="secondary" download>
              <Download size={14} /> Resume
            </Button>
            <Button href={SOCIAL.github} variant="secondary" target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub
            </Button>
            <Button href={SOCIAL.linkedin} variant="secondary" target="_blank" rel="noreferrer">
              <Linkedin size={14} /> LinkedIn
            </Button>
          </div>
        </div>

        <div className="flex-1 flex justify-center w-full">
          <CornerFrame accent="#8b7cf6" className="w-full max-w-[380px]">
            <div className="bg-panel border border-line p-8">
              <div className="flex flex-col items-center">
                <div
                  className="w-[108px] h-[108px] flex items-center justify-center font-display font-extrabold text-3xl"
                  style={{
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    background: "linear-gradient(145deg, #8b7cf6, #45e0d0)",
                    color: "#06060f",
                  }}
                >
                  {PROFILE.initials}
                </div>
                <h3 className="font-display font-bold text-[22px] mt-[18px] tracking-wide text-textHi">
                  {PROFILE.firstName.toUpperCase()} {PROFILE.lastName.toUpperCase()}
                </h3>
                <span className="font-mono text-xs tracking-[2px] text-aqua mt-1">
                  {PROFILE.title.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-8">
                {PROFILE.heroStats.map(({ num, label }) => (
                  <div key={label} className="text-center">
                    <div className="font-display font-extrabold text-[22px] text-violet">{num}</div>
                    <div className="font-mono text-[9px] tracking-wide text-textLo mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2 mt-8">
                {PROFILE.heroSkillChips.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] tracking-wide px-2.5 py-1 border border-line text-textLo"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </CornerFrame>
        </div>
      </div>
    </section>
  );
}
