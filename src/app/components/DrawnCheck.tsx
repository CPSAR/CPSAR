/** A tick that draws itself once, after something was sent successfully. */
export function DrawnCheck({ className = "size-12" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className={`cpsar-draw cpsar-draw-quick ${className}`}>
      <circle pathLength={1} cx="24" cy="24" r="21" />
      <path pathLength={1} style={{ animationDelay: "320ms" }} d="M15 24.5l6.5 6.5L34 18" />
    </svg>
  );
}
