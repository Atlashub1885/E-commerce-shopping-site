
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const queryParams: HttpTypes.StoreProductListParams = {}

  if (region.id) {
    queryParams.region_id = region.id
  }

  if (product.collection_id) {
    queryParams.collection_id = [product.collection_id]
  }

  if (product.tags) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }

  queryParams.is_giftcard = false

  const products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) =>
    response.products.filter(
      (responseProduct) => responseProduct.id !== product.id
    )
  )

  if (!products.length) {
    return null
  }

  return (
    <section className="mt-20 border-t border-[#e9e3d9] pt-16">
      <div className="mb-12 flex flex-col items-start gap-y-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
          Continue exploring
        </span>

        <h2 className="text-2xl font-semibold tracking-tight text-[#292722] sm:text-3xl">
          You may also like
        </h2>

        <p className="max-w-lg text-sm leading-6 text-[#77736b]">
          Discover more carefully selected products from Abdo Supermarket.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
        {products.map((relatedProduct) => (
          <li key={relatedProduct.id}>
            <Product region={region} product={relatedProduct} />
          </li>
        ))}
      </ul>
    </section>
  )
}
