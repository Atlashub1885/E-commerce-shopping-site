
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const getAmount = (amount?: number | null) => {
    if (amount == null) {
      return convertToLocale({
        amount: 0,
        currency_code: order.currency_code,
      })
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  return (
    <section className="border border-[#e8e2d8] bg-white p-5 small:p-7">
      <div className="mb-6 border-b border-[#eee9e1] pb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
          Payment breakdown
        </p>

        <h2 className="text-xl font-semibold text-[#252525]">
          Order Summary
        </h2>
      </div>

      <div className="flex flex-col gap-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#77716b]">Subtotal</span>
          <span className="font-medium text-[#302e2b]">
            {getAmount(order.subtotal)}
          </span>
        </div>

        {order.discount_total > 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#77716b]">Discount</span>
            <span className="font-medium text-[#71836a]">
              - {getAmount(order.discount_total)}
            </span>
          </div>
        )}

        {order.gift_card_total > 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#77716b]">Gift card</span>
            <span className="font-medium text-[#71836a]">
              - {getAmount(order.gift_card_total)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <span className="text-[#77716b]">Shipping</span>
          <span className="font-medium text-[#302e2b]">
            {getAmount(order.shipping_total)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-[#77716b]">Taxes</span>
          <span className="font-medium text-[#302e2b]">
            {getAmount(order.tax_total)}
          </span>
        </div>

        <div className="my-2 border-t border-dashed border-[#d9d1c6]" />

        <div className="flex items-center justify-between gap-4">
          <span className="text-base font-semibold text-[#252525]">
            Total
          </span>
          <span
            className="text-xl font-semibold text-[#252525]"
            data-testid="order-total"
          >
            {getAmount(order.total)}
          </span>
        </div>

        <p className="text-xs leading-5 text-[#8a8580]">
          All amounts are displayed in your order currency.
        </p>
      </div>
    </section>
  )
}

export default OrderSummary
