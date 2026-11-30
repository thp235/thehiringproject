export function Eyebrow({ children }: { children: React.ReactNode }) {
  // text-cobalt-hover (not the resting cobalt) — at this size/weight the
  // brand's resting cobalt lands just under WCAG AA (4.46:1 vs 4.5:1
  // required); the hover shade is already part of the token set and clears it.
  return <p className="eyebrow text-cobalt-hover">{children}</p>;
}
