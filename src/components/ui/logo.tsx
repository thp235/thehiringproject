// The Hiring Project wordmark — sharp-cornered frame, open at the top-right,
// a cobalt arrow breaking out through the gap, and "the / hiring / project"
// stacked in heavy lowercase inside. Vectorised from the client-supplied
// logo artwork so it stays crisp at any size and recolors for light/dark use.

type LogoProps = {
  variant?: "navy" | "white";
  className?: string;
};

export function Logo({ variant = "navy", className }: LogoProps) {
  const frameColor = variant === "navy" ? "#0F1E45" : "#FFFFFF";
  const textColor = variant === "navy" ? "#0F1E45" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Frame — sharp corners, open at top-right */}
      <path
        d="M127 20H24V140H141V34"
        stroke={frameColor}
        strokeWidth="6"
        strokeLinecap="square"
      />
      {/* Arrow breaking out of the gap */}
      <path d="M121 39L155 7" stroke="#5B5BFF" strokeWidth="7.5" strokeLinecap="round" />
      <path
        d="M155 7V23M155 7H139"
        stroke="#5B5BFF"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wordmark — sized to stay inside the frame's right edge even for
          "project" (the longest word) at this bold weight */}
      <text
        x="33"
        y="58"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-0.3"
        fill={textColor}
      >
        the
      </text>
      <text
        x="33"
        y="93"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-0.3"
        fill={textColor}
      >
        hiring
      </text>
      <text
        x="33"
        y="128"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-0.3"
        fill={textColor}
      >
        project
      </text>
    </svg>
  );
}
