import ProductCardSkeleton from './product-card'

export default function ProductGridSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <span className="sr-only">Loading products…</span>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

