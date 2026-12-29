
"use client"

import { Text, clx } from "@modules/common/components/ui"
import PaymentButton from "../payment-button"
import { useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

const Review = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards &&
    (
      (cart as unknown as Record<string, unknown>)
        ?.gift_cards as unknown[]
    )?.length > 0 &&
    cart?.total === 0
  )

  const previousStepsCompleted =
    cart.shipping_address &&
    (cart.shipping_methods?.length ?? 0) > 0 &&
    (cart.payment_collection || paidByGiftcard)

  return (
    <section className="border-t border-[#e9e3d9] pt-7">
      <div className="mb-6 flex items-center gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#e9e3d9] bg-[#f7f5f0] text-xs font-semibold text-[#8b663e]">
          04
        </span>

        <div>
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
            Almost there
          </span>

          <h2
            className={clx(
              "text-xl font-semibold tracking-tight text-[#292722]",
              {
                "pointer-events-none select-none opacity-50": !isOpen,
              }
            )}
          >
            Review & Place Order
          </h2>
        </div>
      </div>

      {isOpen && previousStepsCompleted && (
        <div className="border border-[#e9e3d9] bg-white p-5 sm:p-7">
          <div className="mb-6">
            <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b663e]">
              Final confirmation
            </span>

            <h3 className="text-lg font-semibold tracking-tight text-[#292722]">
              Everything looks good?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#77736b]">
              Please review your order details before placing your order.
            </p>
          </div>

          <div className="mb-6 border-t border-[#e9e3d9] pt-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3eee6] text-[#8b663e]">
                ✓
              </span>

              <div>
                <Text className="text-sm font-medium text-[#292722]">
                  Order terms and policies
                </Text>

                <Text className="mt-2 text-xs leading-6 text-[#77736b]">
                  By clicking the Place Order button, you confirm that you
                  have read, understand and accept our Terms of Use, Terms of
                  Sale and Returns Policy and acknowledge that you have read
                  Medusa Store&apos;s Privacy Policy.
                </Text>
              </div>
            </div>
          </div>

          <div className="border-t border-[#e9e3d9] pt-5">
            <PaymentButton
              cart={cart}
              data-testid="submit-order-button"
            />
          </div>

          <p className="mt-4 text-center text-[10px] leading-5 tracking-wide text-[#77736b]">
            Thank you for choosing Abdo Supermarket.
          </p>
        </div>
      )}
    </section>
  )
}

export default Review
