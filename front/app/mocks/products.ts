import type { Product } from "@el-arca/shared/types/product"

export const products: Product[] =[{
        id: 1,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [{id:1, name:"cumpleaños"}, {id:2,name:"prueba"}],
        name: "test1",
        description: "Personalized wooden portraits hand-carved with precision. Perfect for birthdays, anniversaries, and special celebrations. Each piece is unique and crafted to capture your precious moments.",
        images: [
            {id: 1, "url":"/images/creation1.jpg", "name":"test1"},
            {id: 2, "url":"/images/creation2.jpg", "name":"test1"},
            {id: 3, "url":"/images/creation3.jpg", "name":"test1"}
        ],
        category: {
            id: 1,
            name: "Muebles"
        }

    },{
        id: 2,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 4, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 5, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 6, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    },{
        id: 3,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 7, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 8, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 9, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    },{
        id: 4,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 10, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 11, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 12, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    },{
        id: 5,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 13, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 14, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 15, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    },{
        id: 6,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 16, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 17, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 18, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    },{
        id: 7,
        dimensions: { width: 20, height: 25, depth: 2 },
        minimumQuantity: 1,
        basePrice: 120,
        active: true,
        tags: [],
        name: "test1",
        description: "test1 description",
        images: [
            {id: 19, url: "/images/creation1.jpg", name: "Product front view" },
            {id: 20, url: "/images/creation2.jpg", name: "Product side view" },
            {id: 21, url: "/images/creation3.jpg", name: "Product detail" }
        ],
        category: {
            id: 1,
            name: "Muebles"
        }
    }]

    export const productsPromie = Promise.resolve(products)