import { Product } from "../types/product"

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
            {"url":"/images/creation1.jpg", "name":"test1"},
            {"url":"/images/creation2.jpg", "name":"test1"},
            {"url":"/images/creation3.jpg", "name":"test1"}
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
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
            { url: "/images/creation1.jpg", name: "Product front view" },
            { url: "/images/creation2.jpg", name: "Product side view" },
            { url: "/images/creation3.jpg", name: "Product detail" }
        ]
    }]

    export const productsPromie = Promise.resolve(products)