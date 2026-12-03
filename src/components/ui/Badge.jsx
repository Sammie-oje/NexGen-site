import {cn} from "../../lib/cn.js";

export function Badge({ children, className, ...props }) {
  return (
    <span
      className={cn(
        "bg-raised-strong border border-stroke px-gutter py-1 rounded-tile type-caption text-body-strong",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
