
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return (
      <div className="h-9 w-32 animate-pulse rounded-sm bg-[#f3f1ec]" />
    )
  }

  const isSale = selectedPrice.price_type === "sale"

  return (
    <div className="flex flex-col gap-y-2 text-[#292722]">
      <div className="flex flex-wrap items-baseline gap-x-2">
        {!variant && (
          <span className="text-sm text-[#77736b]">From</span>
        )}

        <span
          className={`text-2xl font-semibold tracking-tight ${
            isSale ? "text-[#a17b50]" : "text-[#292722]"
          }`}
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {selectedPrice.calculated_price}
        </span>
      </div>

      {isSale && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-[#77736b]">
            Original:
          </span>

          <span
            className="text-sm text-[#99948a] line-through"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>

          <span className="rounded-sm bg-[#f1e9dd] px-2 py-1 text-xs font-semibold text-[#8b663e]">
            Save {selectedPrice.percentage_diff}%
          </span>
        </div>
      )}
    </div>
  )
}
