type TableSkeletonProps = {
  rows?: number;
  columns?: number;
  showActions?: boolean;
};

const widths = ["w-3/4", "w-1/2", "w-4/5", "w-2/3"];

export default function TableSkeleton({
  rows = 8,
  columns = 5,
  showActions = true,
}: TableSkeletonProps) {
  if (rows <= 0 || columns <= 0) return null;

  const rowItems = Array.from({ length: rows });
  const columnItems = Array.from({ length: columns });

  return (
    <div
      role="status"
      className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white"
    >
      <span className="sr-only">Cargando registros...</span>

      <table
        aria-hidden="true"
        className="w-full table-fixed animate-pulse motion-reduce:animate-none"
        style={{ minWidth: columns * 140 + (showActions ? 80 : 0) }}
      >
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr>
            {columnItems.map((_, index) => (
              <th key={index} className="px-3 py-3 sm:px-4 sm:py-4 lg:px-5">
                <div className="h-4 w-2/3 rounded-md bg-gray-200" />
              </th>
            ))}

            {showActions && (
              <th className="w-20 px-3 py-3 sm:px-4 sm:py-4 lg:px-5">
                <div className="h-4 w-full rounded-md bg-gray-200" />
              </th>
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {rowItems.map((_, rowIndex) => (
            <tr key={rowIndex}>
              {columnItems.map((_, columnIndex) => (
                <td key={columnIndex} className="p-3 sm:p-4 lg:p-5">
                  <div
                    className={`
                      my-0.5 h-4 rounded-md bg-gray-200
                      ${widths[(rowIndex + columnIndex) % widths.length]}
                    `}
                  />
                </td>
              ))}

              {showActions && (
                <td className="p-3 sm:p-4 lg:p-5">
                  <div className="flex items-center justify-center gap-1">
                    <div className="size-1.5 rounded-full bg-gray-300" />
                    <div className="size-1.5 rounded-full bg-gray-300" />
                    <div className="size-1.5 rounded-full bg-gray-300" />
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
