import { cn } from "../../utils/cn";

const Badge = ({ children, className, icon, ...props }) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/50",
        className
      )}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-primary text-sm">
          {icon}
        </span>
      )}
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
        {children}
      </span>
    </div>
  );
};

export default Badge;
