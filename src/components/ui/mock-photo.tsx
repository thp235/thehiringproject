import { PortraitIcon, HandshakeIcon, BriefcaseIcon } from "@/components/ui/icons";

// MOCK — replace with a real, licensed photo (Unsplash/Pexels) matching
// `searchTerm`. This environment can't verify real-world photo content —
// faces, composition, cultural appropriateness — so it ships a styled
// placeholder instead of guessing. Keep `alt` when you swap the image in.

type MockPhotoKind = "person" | "call" | "building" | "group";

type MockPhotoProps = {
  alt: string;
  searchTerm: string;
  kind?: MockPhotoKind;
  className?: string;
  tone?: "light" | "navy";
};

const kindIcon: Record<MockPhotoKind, typeof PortraitIcon> = {
  person: PortraitIcon,
  call: PortraitIcon,
  building: BriefcaseIcon,
  group: HandshakeIcon,
};

export function MockPhoto({
  alt,
  searchTerm,
  kind = "person",
  className = "",
  tone = "light",
}: MockPhotoProps) {
  const Icon = kindIcon[kind];
  const toneClasses =
    tone === "navy"
      ? "bg-gradient-to-br from-navy via-navy to-cobalt text-white/70"
      : "bg-gradient-to-br from-cobalt-pale via-cobalt-pale to-white text-navy/40";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-card-lg ${toneClasses} ${className}`}
    >
      <Icon className="h-10 w-10" />
      <span className="absolute left-3 top-3 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
        Mock photo
      </span>
      <span className="absolute bottom-3 left-3 right-3 line-clamp-1 text-center text-[11px] text-current/70">
        &ldquo;{searchTerm}&rdquo;
      </span>
    </div>
  );
}
