import { sized } from "@/data/icons";

type Props = { name: string; size?: number; opacity?: number; className?: string };

/** Renders one Firicon icon inline, so it takes the colour of its parent (currentColor). */
export function Icon({ name, size = 24, opacity, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 ${className ?? ""}`}
      style={size ? { width: size, height: size } : undefined}
      dangerouslySetInnerHTML={{ __html: sized(name, size, opacity) }}
    />
  );
}
