"use client"

import { ArrowLeft } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  return (
    <div className="bg-[#faf9f6]">
      <div className="content-container py-8 small:py-12">
        <div className="mb-8 flex flex-col gap-5 small:flex-row small:items-end small:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#9a7951]">
              Your account
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-[#252525] small:text-4xl">
              Order details
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#77716b]">
              Review your purchase, delivery information, and payment summary.
            </p>
          </div>

          <LocalizedClientLink
            href="/account/orders"
            className="inline-flex w-fit items-center gap-2 border border-[#e8e2d8] bg-white px-4 py-3 text-sm font-medium text-[#302e2b] transition-colors hover:border-[#9a7951] hover:text-[#9a7951]"
            data-testid="back-to-overview-button"
          >
            <ArrowLeft />
            Back to orders
          </LocalizedClientLink>
        </div>

        <div
          className="flex w-full flex-col gap-5"
          data-testid="order-details-container"
        >
          <OrderDetails order={order} showStatus />

          <Items order={order} />

          <ShippingDetails order={order} />

          <OrderSummary order={order} />

          <Help />
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsTemplate