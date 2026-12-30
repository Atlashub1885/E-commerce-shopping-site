
import { HttpTypes } from "@medusajs/types"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")
    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  return (
    <section className="border border-[#e8e2d8] bg-white p-5 small:p-7">
      <div className="mb-6 border-b border-[#eee9e1] pb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
          Purchase confirmation
        </p>

        <h2 className="text-xl font-semibold text-[#252525]">
          Order information
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77716b]">
          Confirmation details have been sent to{" "}
          <span
            className="font-semibold text-[#302e2b]"
            data-testid="order-email"
          >
            {order.email}
          </span>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 small:grid-cols-2">
        <div>
          <p className="mb-1 text-xs uppercase tracking-wider text-[#8a8580]">
            Order number
          </p>
          <p
            className="text-base font-semibold text-[#252525]"
            data-testid="order-id"
          >
            #{order.display_id}
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs uppercase tracking-wider text-[#8a8580]">
            Order date
          </p>
          <p
            className="text-sm text-[#383532]"
            data-testid="order-date"
          >
            {new Date(order.created_at).toDateString()}
          </p>
        </div>
      </div>

      {showStatus && (
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#eee9e1] pt-5 small:grid-cols-2">
          <div className="bg-[#faf9f6] p-4">
            <p className="mb-2 text-xs uppercase tracking-wider text-[#8a8580]">
              Order status
            </p>
            <p
              className="text-sm font-semibold text-[#302e2b]"
              data-testid="order-status"
            >
              {formatStatus(order.fulfillment_status)}
            </p>
          </div>

          <div className="bg-[#faf9f6] p-4">
            <p className="mb-2 text-xs uppercase tracking-wider text-[#8a8580]">
              Payment status
            </p>
            <p
              className="text-sm font-semibold text-[#302e2b]"
              data-testid="order-payment-status"
            >
              {formatStatus(order.payment_status)}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export default OrderDetails
