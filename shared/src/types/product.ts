import type { Timestamp, Image, BaseCatalog } from "./common";


export type Tag = BaseCatalog


export type BaseProduct = {
    id: number
    name: string
    dimensions: Dimension
    minimumQuantity: number
    description: string
    basePrice: number
    active: boolean
    categoryId: number
    images?: {objectKey:string, bucket: string, contentType: string}[]
    status?:  ProductStatus
}

export type ProductResponse = Omit<BaseProduct, "images"> & {
    images: string[]
}

export type Product = Omit<BaseProduct, 'categoryId' | 'images'> & {
    tags: Tag[]
    images: Image[],
    materials: Material[]
    category: Category
    
}

export type DBRawProduct = Omit<Product,'images'> & {
    images: DBRawImage[]
}

export type DBRawImage = {
    id: number;
        sortOrder: number | null;
        altText: string | null;
        media: {
            width: number | null;
            height: number | null;
            objectKey: string;
            bucket: string;
        };

}

export type Category = BaseCatalog

export type Dimension = {
    width: number
    height: number
    depth?: number
    unit?: "cm" | "m" | "mm" | "inch" | "ft"
}

export type ProductMaterial = {
    materialId: Material["id"];
    productId: Product["id"];
};

export type Material = {
    id: number;
    name: string;
    active: boolean;
};

export type ProductTag = {
    tagId: Tag["id"];
    productId: Product["id"];
};

export const PRODUCT_STATUSES = [
    "draft",
    "ready",
    "archived",
] as const;

export type ProductStatus = typeof PRODUCT_STATUSES[number];