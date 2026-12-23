
import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <aside className="sticky top-8 flex flex-col gap-y-6">
      <div className="border border-[#e9e3d9] bg-white p-5 sm:p-7">
        <div className="mb-6 border-b border-[#e9e3d9] pb-5">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
            Abdo Supermarket
          </span>

          <h2 className="text-xl font-semibold tracking-tight text-[#292722]">
            Your Order
          </h2>

          <p className="mt-2 text-xs leading-5 text-[#77736b]">
            A final look at your selected items.
          </p>
        </div>

        <ItemsPreviewTemplate cart={cart} />

        <Divider className="my-6" />

        <div className="text-[#292722]">
          <CartTotals totals={cart} />
        </div>

        <Divider className="my-6" />

        <div>
          <span className="mb-3 block text-xs font-semibold text-[#292722]">
            Have a discount code?
          </span>

          <DiscountCode cart={cart} />
        </div>
      </div>

      <p className="text-center text-[10px] leading-5 tracking-wide text-[#77736b]">
        Thank you for shopping with Abdo Supermarket.
      </p>
    </aside>
  )
}

export default CheckoutSummary
