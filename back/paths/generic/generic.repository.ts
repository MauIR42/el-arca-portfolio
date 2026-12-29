import { db } from "@/db/client";
import type { BasicListQuery } from "@/shared/schemas";
import type { BaseCatalog } from "@el-arca/shared/types/common";
import { and, asc, desc, eq, ilike, or, SQL } from "drizzle-orm";
import type { AnyPgColumn, AnyPgTable, PgColumn, PgInsertValue, PgUpdateSetSource } from "drizzle-orm/pg-core";


export type RepositoryTable = AnyPgTable & {
    id: AnyPgColumn<{ data: number; notNull: true }>;
    name: AnyPgColumn<{ data: string; notNull: true }>;
    active: AnyPgColumn<{ data: boolean; notNull: true }>;
    slug?: AnyPgColumn<{ data: string; notNull: true }>;
  
}

type OrderByDict = Record<string,PgColumn>;

function catalogColumns({ id, name, active, slug }: RepositoryTable) {
    return { id, name, active, ...(slug && { slug }) };
}

export class  GenericRepositoryBuilder<TTable  extends RepositoryTable> {
    table: TTable

    orderBy: OrderByDict

    public constructor(table: TTable){
        this.table = table;

        this.orderBy = {
            id: this.table.id,
            name: this.table.name,
            ...( this.table.slug && {slug: this.table.slug})
        }
    }

    public findMany(options: BasicListQuery){
            let {sort, direction} = options;
            const conditions = this.buildConditions(options);
            const main = db.select(catalogColumns(this.table))
            .from(this.table).where(and(conditions)).orderBy(this.buildOrderBy(this.orderBy, sort,direction ));
            return main;
    }


    public async findManyPagination( options: BasicListQuery){
    let main = this.findMany(options);
    let {limit, page} = options;
    const full = main.limit(limit!).offset( (page! - 1) * limit!)
    const conditions = this.buildConditions(options);
    let count = db.$count(this.table, conditions);
    let result = await Promise.all([full,count]);
    let totalItems = result[1];
    return {
        items: result[0],
        pagination: {
            page: page!,
            limit: limit!,
            totalItems,
            totalPages: Math.ceil(totalItems / limit!)
        }
    };
}

    private buildConditions( options: BasicListQuery): SQL | undefined {
      let {activeOnly, query} = options.filters; 
        return and(
            activeOnly ? eq(this.table.active, true) : undefined,
            query ? or(ilike(this.table.name, `%${query}%`), this.table.slug ? ilike(this.table.slug!, `%${query}%`) : undefined  )  : undefined
        );
    }

    private buildOrderBy(orderDict: OrderByDict, sort: string = 'id', direction: 'asc' | 'desc' | undefined ){
        sort = sort ?? 'id'
        let func = direction == "desc" ? desc : asc;
        return func(orderDict[sort])
    }

    public async create(raw: PgInsertValue<TTable>) {
        const [row] = await db.insert(this.table).values(raw).returning(catalogColumns(this.table));
        return row;
    }

    public async patch(id: number, raw: PgUpdateSetSource<TTable>) {
        const [row] = await db.update(this.table)
            .set(raw)
            .where(eq(this.table.id, id))
            .returning(catalogColumns(this.table));
        return row;
    }

    public async doDelete(id: number): Promise<boolean> {
        let res = await db.delete(this.table).where(and(eq(this.table.id, id)))
        return true
    }

}


    
