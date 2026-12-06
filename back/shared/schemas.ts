

export type FilterOptions = {
    search?: string
    activeOnly?: boolean
}

export type BasicGet = {
    page?: number,
    limit?: number,
    filters? : FilterOptions
}