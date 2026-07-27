/**
 * Wraps children in a panel with four L-shaped corner accents — the site's
 * signature "bracketed" card treatment. `accent` sets the corner color.
 */
export default function CornerFrame({ accent = "#8b7cf6", children, className = "", style = {} }) {
  const corner = "absolute w-3.5 h-3.5";
  return (
    <div className={`relative ${className}`} style={style}>
      <span className={`${corner} top-[-1px] left-[-1px] border-t-2 border-l-2`} style={{ borderColor: accent }} />
      <span className={`${corner} top-[-1px] right-[-1px] border-t-2 border-r-2`} style={{ borderColor: accent }} />
      <span className={`${corner} bottom-[-1px] left-[-1px] border-b-2 border-l-2`} style={{ borderColor: accent }} />
      <span className={`${corner} bottom-[-1px] right-[-1px] border-b-2 border-r-2`} style={{ borderColor: accent }} />
      {children}
    </div>
  );
}
