
"use client"

import OrderCard from "../order-card"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  if (orders?.length) {
    return (
      <div className="flex w-full flex-col gap-6">
        <div className="flex flex-col gap-2 border-b border-[#e8e2d8] pb-5 small:flex-row small:items-end small:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
              Your purchase history
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#252525]">
              Your Orders
            </h2>
            <p className="mt-2 text-sm text-[#77716b]">
              Review your purchases and find the details of each order.
            </p>
          </div>

          <p className="text-sm text-[#77716b]">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {orders.map((order) => (
            <div key={order.id}>
              <OrderCard order={order} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex w-full flex-col items-center rounded-sm border border-[#e8e2d8] bg-white px-6 py-16 text-center"
      data-testid="no-orders-container"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f3ef]">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#9a7951]"
          aria-hidden="true"
        >
          <path d="M6 7h12l1 13H5L6 7Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      </div>

      <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
        Your shopping journey starts here
      </p>

      <h2 className="text-xl font-semibold text-[#252525]">
        Nothing to see here yet
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-[#77716b]">
        You haven&apos;t placed any orders yet. Discover something you love and
        your purchases will appear here.
      </p>

      <LocalizedClientLink
        href="/store"
        className="mt-7 inline-flex items-center justify-center bg-[#252525] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9a7951]"
        data-testid="continue-shopping-button"
      >
        Explore the collection
      </LocalizedClientLink>
    </div>
  )
}

export default OrderOverview
