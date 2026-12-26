import clsx from "clsx";


type TagListProps<T> = {
  items: T[];
  getKey: (item: T) => string | number;
  getLabel: (item: T) => string;
  onRemove?: (item: T) => void;
  maxVisible?: number;
  variant?: "default" | "primary";
  className?: string;
  wrap?: boolean
};

type TagProps = {
  children: React.ReactNode;
  onRemove?: () => void;
  variant?: "default" | "primary";
  className?: string;
};

export function Tag({ children, onRemove, variant = "default", className }: TagProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs h-6",
        variant === "default" && "bg-[#FFF8E7] text-gray-700",
        variant === "primary" && "bg-primary/10 text-primary",
        className
      )}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Quitar"
          className="cursor-pointer rounded-full hover:bg-black/10 px-1 leading-none"
        >
          ×
        </button>
      )}
    </span>
  );
}

export default function TagList<T>({items, getKey, getLabel, onRemove,
maxVisible, variant = "default", className, wrap = true}: TagListProps<T> ){
    const visible = maxVisible ? items.slice(0, maxVisible) : items;
    const extra = maxVisible ? items.length - maxVisible : 0;
    const tagClassName = wrap ? undefined : "shrink-0 whitespace-nowrap";
    return (
    <div className={clsx("flex gap-2", wrap ? "flex-wrap" : "flex-nowrap", className, 'min-h-8')}>
      {visible.map((item) => (
        <Tag
          key={getKey(item)}
          variant={variant}
          className={tagClassName}
          onRemove={onRemove ? () => onRemove(item) : undefined}
        >
          {getLabel(item)}
        </Tag>
      ))}
      {extra > 0 && <Tag variant={variant} className={tagClassName}>+ {extra}</Tag>}
    </div>
  );

}
