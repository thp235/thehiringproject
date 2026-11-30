import { icons, type IconName } from "@/components/ui/icons";

type ArtefactCardProps = {
  kind: IconName;
  label: string;
  className?: string;
};

/**
 * Stylised placeholder for a "career artefact" (resume, LinkedIn header,
 * interview invite, etc). Swap the icon tile for a real screenshot/photo
 * once assets are supplied — the label is marked where that's needed.
 */
export function ArtefactCard({ kind, label, className = "" }: ArtefactCardProps) {
  const Icon = icons[kind];
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-card-lg bg-card p-6 text-center shadow-card ${className}`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cobalt-pale text-navy">
        <Icon className="h-7 w-7" />
      </span>
      <span className="text-xs font-semibold text-ink/70">{label}</span>
    </div>
  );
}
