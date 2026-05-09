import { cn } from "../../utils/cn";

const Button = ({ 
  children, 
  className, 
  variant = "primary", 
  size = "md",
  ...props 
}) => {
  const variants = {
    primary: "bg-primary text-on-primary hover:bg-primary-fixed-dim shadow-[0_0_20px_rgba(78,222,163,0.3)]",
    outline: "border border-primary text-primary hover:bg-primary/10",
    ghost: "text-on-surface-variant hover:text-primary transition-colors",
  };

  const sizes = {
    sm: "px-4 py-2 text-label-sm h-10",
    md: "px-8 py-4 text-label-lg h-touch-target-min",
    lg: "px-12 py-5 text-label-lg h-16",
  };

  return (
    <button
      className={cn(
        "rounded-full font-label-lg transition-all active:scale-95 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
