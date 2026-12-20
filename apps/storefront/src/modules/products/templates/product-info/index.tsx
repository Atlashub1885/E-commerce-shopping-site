
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="flex flex-col gap-y-5">
      {product.collection && (
        <LocalizedClientLink
          href={`/collections/${product.collection.handle}`}
          className="w-fit text-xs font-semibold uppercase tracking-[0.18em] text-[#a17b50] transition-colors hover:text-[#765735]"
        >
          {product.collection.title}
        </LocalizedClientLink>
      )}

      <h1
        className="text-3xl font-semibold leading-tight tracking-tight text-[#292722] small:text-4xl"
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {product.description && (
        <p
          className="max-w-xl whitespace-pre-line text-sm leading-7 text-[#77736b] small:text-base"
          data-testid="product-description"
        >
          {product.description}
        </p>
      )}
    </div>
  )
}

export default ProductInfo
