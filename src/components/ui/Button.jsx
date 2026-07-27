const base =
  "font-mono text-[13px] tracking-[2px] uppercase px-6 py-3 transition-colors duration-200 inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  primary: "bg-violet text-[#080814] font-semibold border border-violet hover:bg-violet/90",
  secondary: "bg-transparent text-textHi border border-line hover:border-aqua",
};

/**
 * Shared button styling for CTAs across the site. Renders an <a> when `href`
 * is given, otherwise a <button>.
 */
export default function Button({ href, variant = "primary", className = "", children, ...rest }) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
