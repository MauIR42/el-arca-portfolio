export default function PaginationSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando paginación"
      className="mx-auto flex w-fit animate-pulse items-center gap-1 py-1 motion-reduce:animate-none sm:gap-2"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="size-8 shrink-0 rounded-full bg-gray-200 sm:size-10" />
      ))}
    </div>
  );
}
