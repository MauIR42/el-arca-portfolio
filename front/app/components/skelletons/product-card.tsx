export default function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="space-y-3 rounded-xl border border-gray-200 p-4 bg-white"
    >
      <div className="animate-pulse motion-reduce:animate-none">
        <div className="aspect-[4/3] rounded-lg bg-gray-200" />
        <div className="flex gap-2 justify-between">
            <div className="mt-4 h-5 w-2/5 rounded bg-gray-200" />
            <div className="mt-4 h-5 w-1/5 rounded bg-gray-200" />
        </div>
        
        <div className="mt-2 h-5 w-1/2 rounded bg-gray-200" />
        <div className="mt-2 h-8 w-full rounded bg-gray-200" />
        <div className="flex gap-2">
            <div className="mt-2 h-4 w-12 rounded-full bg-gray-200" />
            <div className="mt-2 h-4 w-12 rounded-full bg-gray-200" />
            <div className="mt-2 h-4 w-12 rounded-full bg-gray-200" />
            <div className="mt-2 h-4 w-12 rounded-full bg-gray-200" />
        </div>
      </div>
    </div>
  )
}