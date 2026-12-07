export default function FilterSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando filtros"
      className="grid min-w-0 animate-pulse gap-4 rounded-3xl bg-white p-4 shadow-md motion-reduce:animate-none sm:grid-cols-2 sm:p-5 lg:sticky lg:top-20 lg:grid-cols-1"
    >
      <div className="flex h-7 items-center justify-between gap-2 sm:col-span-2 lg:col-span-1">
        <div className="h-5 w-16 rounded bg-gray-200" />
        <div className="h-3 w-20 rounded bg-gray-200" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-16 rounded bg-gray-200" />
        <div className="flex flex-wrap gap-2 lg:flex-col">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-9 w-24 rounded-lg bg-gray-200 lg:w-full" />
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-14 rounded bg-gray-200" />
        <div className="flex flex-wrap gap-2 lg:flex-col">
          <div className="h-9 w-20 rounded-full bg-gray-200" />
          <div className="h-9 w-24 rounded-full bg-gray-200" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-20 rounded bg-gray-200" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 rounded-lg bg-gray-200" />
          <div className="h-10 rounded-lg bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
