import { cn } from "@/lib/cn";

type DecorativeShapeProps = {
  className?: string;
  variant?: "orb" | "wave";
};

export function DecorativeShape({ className, variant = "orb" }: DecorativeShapeProps) {
  if (variant === "wave") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 480 320"
        className={cn("pointer-events-none absolute opacity-70", className)}
      >
        <path
          d="M28 207c53-73 139-117 224-131 89-14 165 26 200 86 28 49 19 110-18 154H28v-109z"
          fill="rgba(18, 166, 150, 0.12)"
        />
        <path
          d="M92 181c45-57 111-92 177-103 66-10 122 13 155 54 29 36 40 84 18 124H92v-75z"
          fill="rgba(18, 166, 150, 0.08)"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      className={cn("pointer-events-none absolute opacity-70", className)}
    >
      <circle cx="160" cy="160" r="124" fill="rgba(18, 166, 150, 0.12)" />
      <circle cx="232" cy="98" r="38" fill="rgba(18, 166, 150, 0.2)" />
      <circle cx="104" cy="222" r="46" fill="rgba(16, 33, 39, 0.08)" />
    </svg>
  );
}

