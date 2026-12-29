
import { Heading } from "@modules/common/components/ui"
import { cookies as nextCookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const cookies = await nextCookies()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#f7f5f0] py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-4 sm:px-6">
        {isOnboarding && <OnboardingCta orderId={order.id} />}

        <div
          className="w-full border border-[#e9e3d9] bg-white px-5 py-8 sm:px-10 sm:py-12"
          data-testid="order-complete-container"
        >
          <div className="mb-10 border-b border-[#e9e3d9] pb-9 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#d9c8ad] bg-[#f7f5f0]">
              <span className="text-2xl font-medium text-[#8b663e]">✓</span>
            </div>

            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b663e]">
              Abdo Supermarket
            </span>

            <Heading
              level="h1"
              className="mb-3 flex flex-col gap-2 text-2xl font-semibold tracking-tight text-[#292722] sm:text-3xl"
            >
              <span>Thank you!</span>
              <span>Your order was placed successfully.</span>
            </Heading>

            <p className="mx-auto max-w-md text-sm leading-6 text-[#77736b]">
              We appreciate your order. Your purchase details are provided
              below for your reference.
            </p>
          </div>

          <section className="mb-10">
            <div className="mb-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
                Confirmation
              </span>

              <Heading
                level="h2"
                className="text-xl font-semibold tracking-tight text-[#292722]"
              >
                Order Details
              </Heading>
            </div>

            <OrderDetails order={order} />
          </section>

          <section className="mb-10 border-t border-[#e9e3d9] pt-8">
            <div className="mb-6">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
                Your purchase
              </span>

              <Heading
                level="h2"
                className="text-xl font-semibold tracking-tight text-[#292722]"
              >
                Order Summary
              </Heading>
            </div>

            <Items order={order} />

            <div className="mt-6 border-t border-[#e9e3d9] pt-6">
              <CartTotals totals={order} />
            </div>
          </section>

          <section className="mb-10 border-t border-[#e9e3d9] pt-8">
            <div className="mb-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
                Delivery
              </span>

              <Heading
                level="h2"
                className="text-xl font-semibold tracking-tight text-[#292722]"
              >
                Shipping Details
              </Heading>
            </div>

            <ShippingDetails order={order} />
          </section>

          <section className="mb-10 border-t border-[#e9e3d9] pt-8">
            <div className="mb-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
                Transaction
              </span>

              <Heading
                level="h2"
                className="text-xl font-semibold tracking-tight text-[#292722]"
              >
                Payment Details
              </Heading>
            </div>

            <PaymentDetails order={order} />
          </section>

          <div className="border-t border-[#e9e3d9] pt-8">
            <Help />
          </div>
        </div>

        <p className="text-center text-[10px] tracking-wide text-[#77736b]">
          Thank you for choosing Abdo Supermarket.
        </p>
      </div>
    </main>
  )
}
