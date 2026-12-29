
"use client"

import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  return (
    <article
      className="overflow-hidden rounded-sm border border-[#e8e2d8] bg-white"
      data-testid="order-card"
    >
      <div className="flex flex-col gap-4 border-b border-[#eee9e1] bg-[#faf9f6] px-5 py-5 small:flex-row small:items-center small:justify-between">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#9a7951]">
            Order number
          </p>
          <h2 className="text-lg font-semibold tracking-wide text-[#252525]">
            #
            <span data-testid="order-display-id">{order.display_id}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 small:flex small:items-center small:gap-8">
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-wider text-[#8a8580]">
              Date placed
            </p>
            <p
              className="text-sm text-[#383532]"
              data-testid="order-created-at"
            >
              {new Date(order.created_at).toDateString()}
            </p>
          </div>

          <div>
            <p className="mb-1 text-[11px] uppercase tracking-wider text-[#8a8580]">
              Total
            </p>
            <p
              className="text-sm font-semibold text-[#252525]"
              data-testid="order-amount"
            >
              {convertToLocale({
                amount: order.total,
                currency_code: order.currency_code,
              })}
            </p>
          </div>

          <div>
            <p className="mb-1 text-[11px] uppercase tracking-wider text-[#8a8580]">
              Items
            </p>
            <p className="text-sm text-[#383532]">
              {numberOfLines} {numberOfLines === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
      </div>

      <div className="p-5">
        {numberOfProducts > 0 ? (
          <div className="grid grid-cols-2 gap-4 small:grid-cols-4">
            {order.items?.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex min-w-0 flex-col gap-2"
                data-testid="order-item"
              >
                <div className="overflow-hidden rounded-sm bg-[#f5f3ef]">
                  <Thumbnail
                    thumbnail={item.thumbnail}
                    images={[]}
                    size="full"
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-medium text-[#302e2b]"
                    data-testid="item-title"
                    title={item.title}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#8a8580]">
                    Quantity:{" "}
                    <span data-testid="item-quantity">{item.quantity}</span>
                  </p>
                </div>
              </div>
            ))}

            {numberOfProducts > 4 && (
              <div className="flex min-h-24 flex-col items-center justify-center rounded-sm bg-[#f5f3ef] text-center">
                <span className="text-xl font-semibold text-[#302e2b]">
                  +{numberOfProducts - 4}
                </span>
                <span className="text-xs text-[#8a8580]">
                  more products
                </span>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-[#8a8580]">No product details available.</p>
        )}

        <div className="mt-6 flex justify-end border-t border-[#eee9e1] pt-4">
          <LocalizedClientLink
            href={`/account/orders/details/${order.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#302e2b] transition-colors hover:text-[#9a7951]"
          >
            View order details
            <span aria-hidden="true">→</span>
          </LocalizedClientLink>
        </div>
      </div>
    </article>
  )
}

export default OrderCard
