import type { ComponentPropsWithoutRef, ReactNode } from "react";

const danger = "bg-destructive text-white hover:brightness-90";
const variants = {
  primary: "bg-primary text-white hover:brightness-90",
  secondary: "bg-muted text-foreground hover:brightness-95",
  outline: "border-primary bg-white text-primary hover:bg-muted",
  ghost: "text-primary hover:bg-muted",
  danger,
  destructive: danger,
};
const sizes = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({ type = "button", variant = "primary", size = "md", disabled,
  loading = false, icon, children, className = "", ...props }: ButtonProps) {
  return (
    <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || props["aria-busy"]}
      className={`inline-flex items-center justify-center gap-2 rounded-control border py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 ${variant === "outline" ? "" : "border-transparent"} ${variants[variant]} ${sizes[size]} ${className}`}>
      {loading ? <span aria-hidden="true" className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" /> :
        icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </button>
  );
}
