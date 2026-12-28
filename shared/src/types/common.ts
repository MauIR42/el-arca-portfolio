// API timestamps are serialized as ISO 8601 strings.

export type Timestamp = string;

export type JsonValue =
    | string
    | number
    | boolean
    | null
    | JsonValue[]
    | { [key: string]: JsonValue };


    export type Image = {
        id?: number
        url: string
        name: string
        width?: number
        height?: number
        order?:number,
        size?: number
    }

    export const MEDIA_STATUSES = [
        "pending",
        "uploaded",
        "processing",
        "completed",
        "failed",
        "expired",
    ] as const;

    export type ProductStatus = typeof MEDIA_STATUSES[number];

    export type ImageDB = {
        id: number;
        sortOrder: number | null;
        altText: string | null;
        media: {
            bucket: string;
            objectKey: string;
            width: number | null;
            height: number | null;
        };
    }

export interface BaseCatalog {
    name: string,
    id: number,
    slug?: string,
    createdAt?: Timestamp,
    updatedAt?: Timestamp
}

export type PagginationResponse<T> = {
    items: T[],
    pagination: {
        page:number
        limit: number
        totalItems: number
        totalPages: number
    }

}

