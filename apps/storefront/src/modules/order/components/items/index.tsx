
import { HttpTypes } from "@medusajs/types"

import Item from "@modules/order/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsProps = {
  order: HttpTypes.StoreOrder
}

const Items = ({ order }: ItemsProps) => {
  const items = order.items

  const totalItems =
    items?.reduce((total, item) => total + item.quantity, 0) ?? 0

  return (
    <section
      className="border border-[#e8e2d8] bg-white p-5 small:p-7"
      data-testid="products-table"
    >
      <div className="mb-5 flex flex-col gap-2 border-b border-[#eee9e1] pb-5 small:flex-row small:items-end small:justify-between">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
            Your purchase
          </p>
          <h2 className="text-xl font-semibold text-[#252525]">
            Order items
          </h2>
        </div>

        <p className="text-sm text-[#77716b]">
          {totalItems} {totalItems === 1 ? "item" : "items"} in this order
        </p>
      </div>

      <div className="w-full">
        {items?.length ? (
          <div className="flex flex-col">
            {[...items]
              .sort((a, b) => {
                return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              })
              .map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  currencyCode={order.currency_code}
                />
              ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }, (_, index) => (
              <SkeletonLineItem key={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Items
