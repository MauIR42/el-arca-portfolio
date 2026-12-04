export type optionLabel = {
  key: string
  label: string
} 

export type ListFilterConfig = {
  key: string;           // e.g. "category", "occasion" (URL-safe)
  label: string;         // e.g. "Categoría", "Ocasión"
  type: "list";
  options: optionLabel[];     // or { value: string; label: string }[]
  multiple?: boolean;
  style?: "list" | "capsules";
};

export type RangeFilterConfig = {
  key: string;           // e.g. "price"
  label: string;         // e.g. "Precio base"
  type: "range";
  min: number;
  max: number;
  step?: number;
};

export type BooleanFilterConfig = {
  key: string;           // e.g. "inStock"
  label: string;
  type: "boolean";
};

export type FilterConfig =
  | ListFilterConfig
  | RangeFilterConfig
  | BooleanFilterConfig;