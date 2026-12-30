import { Product } from "@el-arca/shared/types/product";
import { TableColumn } from "../components/table";
import Image from "next/image";
import { ActionButtons } from "../components/table-actions";
import { handleDelete } from "../actions";

export const ProductColumns: TableColumn<Product>[] = [
    {
        header: "Imagen",
        enableSorting: false,
        cell: ({row}) => {
            let image = row.original.images?.[0] ?? null;

            return ( <>
                {image && <Image src={image.url} width={image.width} height={image.height} alt={image.name} className="aspect-[4/3] w-full object-contain" />}
            </>)
        }
    },
    {
        accessorKey: 'name',
        header: 'Nombre',
        enableSorting: true
    },
    {
        header: "Dimensiones",
        enableSorting: false,
        cell: ({row}) => {
            let product = row.original
            let {width, height, depth, unit} = product.dimensions;
            return (
            <div className="flex justify-around">
                <p>Ancho: {depth} {unit} </p>
                <p>Alto: {height} {unit} </p>
                <p>Largo: {width} {unit}</p>
            </div>
        )}
    },
    {
            id: 'actions',
            header: "Acciones",
            cell: ({row}) => (
                <ActionButtons<Product> actions={{delete: {'table':'Categorias', 'title': (row: Product)=> row.name, action: (id) => handleDelete("category", id) }, edit: {type:'link', link:`/admin/product/${row.original.id}/edit`}}} rowData={row.original}></ActionButtons>
            ),
            enableSorting: false,
        }]