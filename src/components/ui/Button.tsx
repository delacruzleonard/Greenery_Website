import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "brass" | "ghost" | "paper";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const styles = {
  primary:
    "bg-leaf text-ivory hover:bg-forest border border-leaf hover:border-forest",
  outline:
    "bg-transparent text-forest border border-forest hover:bg-forest hover:text-ivory",
  brass:
    "bg-transparent text-brass border border-brass hover:bg-brass hover:text-ivory",
  ghost: "bg-transparent text-forest border border-transparent hover:text-leaf",
  paper:
    "bg-paper text-forest border border-hairline hover:border-forest",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classNames = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 rounded-[2px] disabled:pointer-events-none disabled:opacity-50",
    styles[variant],
    className,
  );

  if (href) {
    const external =
      href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (external) {
      return (
        <a href={href} className={classNames} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classNames} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classNames} disabled={disabled}>
      {children}
    </button>
  );
}
