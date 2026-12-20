
import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
    >
      <div data-testid="product-wrapper">

        {/* Product image */}
        <div className="overflow-hidden bg-[#f3f1ec]">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            alt={product.title}
            size="full"
            isFeatured={isFeatured}
          />
        </div>

        {/* Product information */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Text
              className="text-sm font-medium tracking-wide text-[#34312d] transition-colors group-hover:text-[#a47c50]"
              data-testid="product-title"
            >
              {product.title}
            </Text>

            <span className="text-[10px] uppercase tracking-[0.14em] text-[#999187]">
              Abdo Supermarket
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-x-2 text-sm text-[#34312d]">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>

      </div>
    </LocalizedClientLink>
  )
}
