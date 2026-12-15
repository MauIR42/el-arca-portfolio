import type { FilterConfig } from "@el-arca/shared/types/filter";


export const filters: FilterConfig[] =  [
        {key:"category", label: "Categoría", type:"list", options: [{key:"shoefurniture", label:"zapateras"}, {key:"displays", label:"vitrinas"}, {key:"beds", label:"Bases de cama"}], style: "list"},
        {key:"price", label: "Precio base", type:"range", min: 0, max: 1000},
        {key:"tag", label: "Ocasión", type:"list", options: [{key:"shoefurniture", label:"zapateras"}, {key:"displays", label:"vitrinas"}, {key:"beds2", label:"Bases de cama"}, {key:"doors", label:"puertas"}, {key:"portrait", label:"portraretratos"}], multiple: true},
    ]


export const filterPromise = Promise.resolve(filters);