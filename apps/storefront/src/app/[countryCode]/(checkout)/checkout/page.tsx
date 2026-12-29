
import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Checkout | Abdo Supermarket",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <main className="min-h-screen bg-[#f7f5f0]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        <div className="mb-9 border-b border-[#e9e3d9] pb-7 sm:mb-12">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b663e]">
            Abdo Supermarket
          </span>

          <h1 className="text-2xl font-semibold tracking-tight text-[#292722] sm:text-3xl">
            Secure Checkout
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#77736b]">
            Complete your details below to finish your order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_416px] xl:gap-16">
          <div className="min-w-0">
            <PaymentWrapper cart={cart}>
              <CheckoutForm cart={cart} customer={customer} />
            </PaymentWrapper>
          </div>

          <div className="min-w-0 lg:sticky lg:top-8">
            <CheckoutSummary cart={cart} />
          </div>
        </div>

        <div className="mt-12 border-t border-[#e9e3d9] pt-6 text-center">
          <p className="text-[10px] tracking-wide text-[#77736b]">
            © {new Date().getFullYear()} Abdo Supermarket. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  )
}
