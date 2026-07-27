import { Mail, Phone, Linkedin, Github, MapPin, ExternalLink } from "lucide-react";
import { Eyebrow } from "../ui/SectionTitle";
import ContactForm from "./ContactForm";
import { CONTACT_LINKS, PROFILE } from "../../data/portfolio";

const ICON = { mail: Mail, phone: Phone, linkedin: Linkedin, github: Github };

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-10 pt-[70px] pb-16">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-14">
        <div className="flex-1 w-full">
          <Eyebrow index="07">CONNECT</Eyebrow>
          <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] tracking-wide text-textHi uppercase text-center lg:text-left">
            Let&apos;s Build
            <br />
            <span className="text-violet">Together.</span>
          </h2>
          <p className="font-body text-[15.5px] text-textLo mt-[22px] max-w-[460px] leading-[1.7] text-center lg:text-left mx-auto lg:mx-0">
            Open to full-stack developer roles, internship opportunities, and collaborative projects
            in web development, cloud, and applied ML.
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-2 mt-6">
            <MapPin size={16} className="text-aqua" />
            <span className="font-mono text-xs tracking-wide text-textLo">
              {PROFILE.location.toUpperCase()}
            </span>
          </div>

          <div className="mt-10">
            {CONTACT_LINKS.map((c) => {
              const Icon = ICON[c.icon];
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center justify-between gap-4 border-b border-line py-5 no-underline group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-line flex items-center justify-center flex-shrink-0">
                      <Icon size={17} className="text-aqua" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[2px] text-textLo">{c.label}</div>
                      <div className="font-body text-[14.5px] text-textHi mt-0.5 break-words">{c.value}</div>
                    </div>
                  </div>
                  <ExternalLink size={15} className="text-textLo flex-shrink-0 group-hover:text-aqua transition-colors" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex-1 w-full">
          <div className="bg-panel border border-line p-6 md:p-8">
            <h3 className="font-display font-bold text-sm tracking-wide text-textHi uppercase mb-5">
              Send a Message
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 mt-16 border-t border-line pt-6">
        <span className="font-mono text-[11px] tracking-wide text-textLo">
          © {new Date().getFullYear()} {PROFILE.firstName.toUpperCase()} {PROFILE.lastName.toUpperCase()} —{" "}
          {PROFILE.title.toUpperCase()}
        </span>
        <span className="font-mono text-[11px] tracking-wide text-textLo">{PROFILE.location.toUpperCase()}</span>
      </div>
    </section>
  );
}
