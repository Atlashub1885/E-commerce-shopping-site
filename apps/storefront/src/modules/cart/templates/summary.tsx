
"use client"

import { Button } from "@modules/common/components/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-6">
      <div className="border-b border-[#e9e3d9] pb-5">
        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
          Your order
        </span>

        <h2 className="text-xl font-semibold tracking-tight text-[#292722]">
          Order Summary
        </h2>

        <p className="mt-2 text-xs leading-5 text-[#77736b]">
          Review your order details before checkout.
        </p>
      </div>

      <div className="flex flex-col gap-y-4">
        <DiscountCode cart={cart} />
      </div>

      <Divider />

      <div className="text-[#292722]">
        <CartTotals totals={cart} />
      </div>

      <div className="border-t border-[#e9e3d9] pt-5">
        <LocalizedClientLink
          href={"/checkout?step=" + step}
          data-testid="checkout-button"
        >
          <Button className="h-12 w-full bg-[#292722] text-sm font-semibold text-white transition-colors hover:bg-[#8b663e]">
            Proceed to Checkout
          </Button>
        </LocalizedClientLink>

        <p className="mt-4 text-center text-[10px] leading-5 tracking-wide text-[#77736b]">
          Secure checkout · Your order is almost complete
        </p>
      </div>
    </div>
  )
}

export default Summary
