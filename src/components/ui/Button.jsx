const baseStyles =
  "inline-flex items-center justify-center rounded-xl font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900/10 focus-visible:outline-none focus-visible:ring-offset-slate-50 disabled:pointer-events-none disabled:opacity-60 dark:focus-visible:ring-slate-100/20 dark:focus-visible:ring-offset-slate-950";

const variants = {
  primary:
    "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 focus-visible:outline-blue-500",
  secondary:
    "bg-white text-slate-900 border border-slate-200 shadow-sm hover:bg-slate-50 focus-visible:outline-slate-300 dark:bg-slate-900 dark:text-slate-100 dark:border-slate-800 dark:hover:bg-slate-800",
  ghost:
    "bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const variantStyles = variants[variant] ?? variants.primary;
  const sizeStyles = sizes[size] ?? sizes.md;
  const classes = [baseStyles, variantStyles, sizeStyles, className]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={classes} {...props} />;
}

