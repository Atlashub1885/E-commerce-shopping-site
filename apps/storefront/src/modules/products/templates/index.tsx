
import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      {/* Main product section */}
      <div
        className="content-container grid grid-cols-1 gap-10 py-10 small:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)] small:gap-16 small:py-16"
        data-testid="product-container"
      >
        {/* Product gallery */}
        <div className="w-full min-w-0">
          <VariantImageGallery product={product} />
        </div>

        {/* Product information and purchasing */}
        <div className="flex w-full min-w-0 flex-col gap-8 small:sticky small:top-28 small:self-start">
          <ProductInfo product={product} />

          <div className="h-px w-full bg-[#e9e3d9]" />

          <ProductActions product={product} region={region} />
        </div>
      </div>

      {/* Additional product information */}
      <div className="content-container border-t border-[#e9e3d9] py-12 small:py-16">
        <ProductTabs product={product} />
      </div>

      {/* Related products */}
      <div
        className="content-container my-16 small:my-24"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
