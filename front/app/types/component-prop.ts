import { CatalogMap, WritableCatalog } from "../lib/common-api";


export type FormComponentProps<T> = {
  data?: T;
  onClose: () => void;
  catalog?: WritableCatalog
};