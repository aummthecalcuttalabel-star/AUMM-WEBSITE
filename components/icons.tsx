type P = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const SearchIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);

export const UserIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
  </svg>
);

export const BagIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6.5a3 3 0 016 0V8" />
  </svg>
);

export const HeartIcon = ({
  className = "h-5 w-5",
  filled = false,
}: P & { filled?: boolean }) => (
  <svg {...base} className={className} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z" />
  </svg>
);

export const ArrowRight = ({ className = "h-4 w-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const CloseIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/* Craftsmanship section ke gold icons */
export const FlowerIcon = ({ className = "h-9 w-9" }: P) => (
  <svg {...base} strokeWidth={1} className={className}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 9.8C10.2 8 10.2 4.5 12 3c1.8 1.5 1.8 5 0 6.8zM12 14.2c1.8 1.8 1.8 5.3 0 6.8-1.8-1.5-1.8-5 0-6.8zM9.8 12C8 13.8 4.5 13.8 3 12c1.5-1.8 5-1.8 6.8 0zM14.2 12c1.8-1.8 5.3-1.8 6.8 0-1.5 1.8-5 1.8-6.8 0z" />
  </svg>
);

export const ScissorsIcon = ({ className = "h-9 w-9" }: P) => (
  <svg {...base} strokeWidth={1} className={className}>
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <path d="M8.5 8l11 9.5M8.5 16l11-9.5" />
  </svg>
);

export const DiamondIcon = ({ className = "h-9 w-9" }: P) => (
  <svg {...base} strokeWidth={1} className={className}>
    <path d="M7 4h10l4 5-9 11L3 9l4-5z" />
    <path d="M3 9h18M9.5 4L8 9l4 11 4-11-1.5-5" />
  </svg>
);

/* Social icons */
export const InstagramIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r=".6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 00-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V8.5z" />
  </svg>
);

export const PinterestIcon = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M11 8.5c2.8-.6 4.5 1.2 4 3.5-.4 1.8-1.8 2.8-3 2.3-.7-.3-.9-1-.7-1.9L12 9M11.3 14l-.9 4.5" />
  </svg>
);

export function SocialIcon({
  name,
  className,
}: {
  name: "instagram" | "facebook" | "pinterest";
  className?: string;
}) {
  if (name === "instagram") return <InstagramIcon className={className} />;
  if (name === "facebook") return <FacebookIcon className={className} />;
  return <PinterestIcon className={className} />;
}
