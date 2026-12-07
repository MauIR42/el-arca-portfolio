export default function SearchBarSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando búsqueda"
      className="flex h-[46px] w-full animate-pulse items-center gap-2 rounded-full border border-white bg-white px-3 shadow-md motion-reduce:animate-none sm:h-[42px]"
    >
      <div className="size-[18px] shrink-0 rounded-full bg-gray-200" />
      <div className="h-4 w-48 max-w-full rounded bg-gray-200" />
    </div>
  );
}
