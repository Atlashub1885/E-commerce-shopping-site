
"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"
import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Product Information",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & Returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full border-t border-[#e9e3d9]">
      <Accordion type="multiple">
        {tabs.map((tab) => (
          <Accordion.Item
            key={tab.label}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const details = [
    { label: "Material", value: product.material || "-" },
    { label: "Country of origin", value: product.origin_country || "-" },
    { label: "Type", value: product.type?.value || "-" },
    { label: "Weight", value: product.weight ? `${product.weight} g` : "-" },
    {
      label: "Dimensions",
      value:
        product.length && product.width && product.height
          ? `${product.length}L × ${product.width}W × ${product.height}H`
          : "-",
    },
  ]

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="flex flex-col gap-y-2 border-b border-[#e9e3d9] pb-4"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
              {detail.label}
            </span>
            <p className="text-sm leading-6 text-[#292722]">
              {detail.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const ShippingInfoTab = () => {
  const services = [
    {
      title: "Fast delivery",
      description:
        "Your package will arrive in 3-5 business days at your pick up location or in the comfort of your home.",
      icon: <FastDelivery />,
    },
    {
      title: "Simple exchanges",
      description:
        "Is the fit not quite right? No worries - we'll exchange your product for a new one.",
      icon: <Refresh />,
    },
    {
      title: "Easy returns",
      description:
        "Just return your product and we'll refund your money. No questions asked - we'll do our best to make sure your return is hassle-free.",
      icon: <Back />,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <div key={service.title} className="flex items-start gap-x-4">
          <div className="mt-1 shrink-0 text-[#8b663e]">
            {service.icon}
          </div>
          <div className="flex flex-col gap-y-2">
            <span className="text-sm font-semibold text-[#292722]">
              {service.title}
            </span>
            <p className="text-sm leading-6 text-[#77736b]">
              {service.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductTabs
