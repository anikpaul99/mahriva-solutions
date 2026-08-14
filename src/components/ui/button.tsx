import { cn } from "@/lib/utils";
import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-amber text-white hover:bg-accent-amber-dark shadow-md hover:shadow-lg",
  secondary:
    "bg-brand-navy text-white hover:bg-brand-blue shadow-md hover:shadow-lg",
  ghost: "text-ink-950 hover:bg-slate-100",
  outline:
    "border border-brand-navy/20 text-brand-navy hover:border-brand-navy/40 hover:bg-brand-navy/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-[12px]",
  md: "px-6 py-3 text-[15px] rounded-[16px]",
  lg: "px-8 py-4 text-base rounded-[16px]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    children,
    className,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 ease-out cursor-pointer",
    "active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-brand-navy focus-visible:outline-offset-2",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (props.as === "a") {
    const { as: _as, variant: _v, size: _s, ...anchorProps } = props as ButtonAsAnchor;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, ...buttonProps } = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
