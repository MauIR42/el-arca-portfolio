import type { Timestamp, Image, BaseCatalog } from "./common";


export type Tag ={
    id: number;
    name: string;
    slug?: string;
    active?: boolean;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export type Product = {
    id: number
    name: string
    dimensions: Dimension
    minimumQuantity: number
    description: string
    basePrice: number
    active: boolean
    tags: Tag[]
    images: Image[]
    category: Category
}

export type Category = BaseCatalog

export type Dimension = {
    width: number
    height: number
    depth?: number
}

export type ProductMaterial = {
    materialId: Material["id"];
    productId: Product["id"];
};

export type Material = {
    id: number;
    name: string;
};

export type ProductTag = {
    tagId: Tag["id"];
    productId: Product["id"];
};
