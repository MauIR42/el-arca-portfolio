export type repositoryOptions = {

    page: number,
    limit: number,
    filters? : {
        search?: string
        activeOnly?: boolean
        tags?: string[]
        category?: string
        priceMin? : number
        priceMax? : number
    }
    
}
