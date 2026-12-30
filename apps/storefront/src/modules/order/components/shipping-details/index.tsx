
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const address = order.shipping_address
  const shippingMethod = order.shipping_methods?.[0] as
    | { name?: string }
    | undefined

  return (
    <section className="border border-[#e8e2d8] bg-white p-5 small:p-7">
      <div className="mb-6 border-b border-[#eee9e1] pb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
          Delivery information
        </p>

        <h2 className="text-xl font-semibold text-[#252525]">
          Shipping Details
        </h2>

        <p className="mt-2 text-sm text-[#77716b]">
          Your delivery address and shipping information.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 small:grid-cols-3">
        <div
          className="flex flex-col gap-3"
          data-testid="shipping-address-summary"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f3ef] text-[#9a7951]">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>

            <h3 className="text-sm font-semibold text-[#252525]">
              Shipping Address
            </h3>
          </div>

          <div className="text-sm leading-6 text-[#77716b]">
            <p className="font-medium text-[#302e2b]">
              {address?.first_name} {address?.last_name}
            </p>

            {address?.company && <p>{address.company}</p>}
            {address?.address_1 && <p>{address.address_1}</p>}
            {address?.address_2 && <p>{address.address_2}</p>}

            <p>
              {[address?.postal_code, address?.city]
                .filter(Boolean)
                .join(", ")}
            </p>

            {address?.province && <p>{address.province}</p>}

            {address?.country_code && (
              <p>{address.country_code.toUpperCase()}</p>
            )}
          </div>
        </div>

        <div
          className="flex flex-col gap-3 border-t border-[#eee9e1] pt-5 small:border-l small:border-t-0 small:pl-5 small:pt-0"
          data-testid="shipping-contact-summary"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f3ef] text-[#9a7951]">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>
            </span>

            <h3 className="text-sm font-semibold text-[#252525]">
              Contact
            </h3>
          </div>

          <div className="text-sm leading-6 text-[#77716b]">
            {address?.phone && <p>{address.phone}</p>}
            <p className="break-all">{order.email}</p>
          </div>
        </div>

        <div
          className="flex flex-col gap-3 border-t border-[#eee9e1] pt-5 small:border-l small:border-t-0 small:pl-5 small:pt-0"
          data-testid="shipping-method-summary"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f3ef] text-[#9a7951]">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7h11v11H3z" />
                <path d="M14 11h4l3 3v4h-7z" />
                <circle cx="7.5" cy="18.5" r="1.5" />
                <circle cx="17.5" cy="18.5" r="1.5" />
              </svg>
            </span>

            <h3 className="text-sm font-semibold text-[#252525]">
              Delivery Method
            </h3>
          </div>

          <div className="text-sm leading-6 text-[#77716b]">
            <p className="font-medium text-[#302e2b]">
              {shippingMethod?.name || "Standard delivery"}
            </p>

            <p>
              {convertToLocale({
                amount: order.shipping_methods?.[0]?.total ?? 0,
                currency_code: order.currency_code,
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShippingDetails
