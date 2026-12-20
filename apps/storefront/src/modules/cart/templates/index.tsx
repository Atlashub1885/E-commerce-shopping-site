
import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <main className="bg-[#faf9f6] py-12 sm:py-16">
      <div className="content-container" data-testid="cart-container">
        <div className="mb-10 border-b border-[#e9e3d9] pb-8">
          <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
            Abdo Supermarket
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-[#292722] sm:text-4xl">
            Your Shopping Bag
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#77736b]">
            Review your selected items before proceeding to checkout.
          </p>
        </div>

        {cart?.items?.length ? (
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-16">
            <div className="flex min-w-0 flex-col gap-y-6">
              {!customer && (
                <>
                  <SignInPrompt />
                  <Divider />
                </>
              )}

              <ItemsTemplate cart={cart} />
            </div>

            <aside className="relative">
              {cart && cart.region && (
                <div className="sticky top-12 border border-[#e9e3d9] bg-white p-6 sm:p-8">
                  <Summary cart={cart} />
                </div>
              )}
            </aside>
          </div>
        ) : (
          <div className="py-8">
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </main>
  )
}

export default CartTemplate
