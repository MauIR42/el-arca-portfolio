'use client';
import { useTableSorting } from '@/app/hooks/use-table-sorting';
import { createSortedRowModel, rowSortingFeature, sortFns, tableFeatures, useTable } from '@tanstack/react-table'
import type { ColumnDef } from '@tanstack/react-table'
import clsx from 'clsx';

import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";


const features = tableFeatures({
    rowSortingFeature, // enables sorting APIs and state
    // sortedRowModel: createSortedRowModel(), // client-side sorting
    // sortFns,
})

export type TableColumn<T extends { id: number }> =
  ColumnDef<typeof features, T>;


export default function Table<T extends {id:number}>({keyTable,columns,data}: {keyTable:string, columns:Array<ColumnDef<typeof features, T>>, data:T[]}) {
  const table = useTable({
    key: keyTable,
    features,
    columns,
    data,
    manualSorting: true,
  })
  const { sort, direction, toggleSort } = useTableSorting();

  // 6. Render markup from the table instance APIs
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
    <table className="w-full table-fixed text-left text-sm text-gray-700" style={{ minWidth: columns.length * 140 }}>
      <thead className="border-b border-gray-200 bg-gray-50">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id} className=" text-center border-l-1 border-gray-200">
                {header.isPlaceholder ? null : (
                  <button
                    type='button'
                    className={clsx({
                      cursor: header.column.getCanSort()
                        ? 'pointer'
                        : undefined,
                    }, "w-full flex justify-center gap-2 items-center h-full px-3 py-3 sm:px-4 sm:py-4 lg:px-5")}
                    onClick={()=> toggleSort(header.column.id)}
                  >
                    <table.FlexRender header={header} />
                     {sort === header.column.id ? (
                        <span>{direction === "asc" ? <FaAngleUp></FaAngleUp> : <FaAngleDown></FaAngleDown>}</span>
                      ) : <FaAngleUp className='text-white'></FaAngleUp>}
                   </button>
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody className="divide-y divide-gray-100 ">
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id} className="p-3 break-words sm:p-4 lg:p-5 border-l-1 border-gray-200">
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  )
}
