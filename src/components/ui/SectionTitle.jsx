export function Eyebrow({ index, children }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <span className="w-7 h-px bg-line" />
      <span className="font-mono text-xs tracking-[3px] text-aqua">
        {index} — {children}
      </span>
      <span className="w-7 h-px bg-line" />
    </div>
  );
}

export default function SectionTitle({ index, eyebrow, children }) {
  return (
    <div className="text-center mb-16">
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.4rem)] text-textHi tracking-wide uppercase">
        {children}
      </h2>
    </div>
  );
}
