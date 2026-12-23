
"use client"

import { setAddresses } from "@lib/data/cart"
import useToggleState from "@lib/hooks/use-toggle-state"
import compareAddresses from "@lib/util/compare-addresses"
import { CheckCircleSolid } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import Divider from "@modules/common/components/divider"
import { Text } from "@modules/common/components/ui"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useActionState } from "react"
import BillingAddress from "../billing_address"
import ErrorMessage from "../error-message"
import ShippingAddress from "../shipping-address"
import { SubmitButton } from "../submit-button"

const Addresses = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "address"

  const { state: sameAsBilling, toggle: toggleSameAsBilling } = useToggleState(
    cart?.shipping_address && cart?.billing_address
      ? compareAddresses(cart.shipping_address, cart.billing_address)
      : true
  )

  const handleEdit = () => {
    router.push(pathname + "?step=address")
  }

  const [message, formAction] = useActionState(setAddresses, null)

  return (
    <section className="border border-[#e9e3d9] bg-white p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-[#e9e3d9] pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-[#e9e3d9] text-xs font-semibold text-[#8b663e]">
            01
          </span>

          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
              Checkout
            </span>

            <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#292722]">
              Shipping Address
            </h2>
          </div>

          {!isOpen && (
            <span className="ml-1 text-[#8b663e]">
              <CheckCircleSolid />
            </span>
          )}
        </div>

        {!isOpen && cart?.shipping_address && (
          <button
            onClick={handleEdit}
            className="text-xs font-semibold text-[#8b663e] transition-colors hover:text-[#292722]"
            data-testid="edit-address-button"
          >
            Edit
          </button>
        )}
      </div>

      {isOpen ? (
        <form action={formAction}>
          <div className="pb-2">
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
            />

            {!sameAsBilling && (
              <div className="mt-8 border-t border-[#e9e3d9] pt-7">
                <h3 className="mb-6 text-base font-semibold text-[#292722]">
                  Billing Address
                </h3>

                <BillingAddress cart={cart} />
              </div>
            )}

            <SubmitButton
              className="mt-8 h-12 w-full bg-[#292722] text-sm font-semibold text-white transition-colors hover:bg-[#8b663e] sm:w-auto sm:min-w-56"
              data-testid="submit-address-button"
            >
              Continue to delivery
            </SubmitButton>

            <ErrorMessage
              error={message}
              data-testid="address-error-message"
            />
          </div>
        </form>
      ) : (
        <div className="text-sm">
          {cart?.shipping_address ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
              <div
                className="flex flex-col gap-1"
                data-testid="shipping-address-summary"
              >
                <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                  Delivery Address
                </h3>

                <Text className="font-medium text-[#292722]">
                  {cart.shipping_address.first_name}{" "}
                  {cart.shipping_address.last_name}
                </Text>

                <Text className="text-[#77736b]">
                  {cart.shipping_address.address_1}{" "}
                  {cart.shipping_address.address_2}
                </Text>

                <Text className="text-[#77736b]">
                  {cart.shipping_address.postal_code},{" "}
                  {cart.shipping_address.city}
                </Text>

                <Text className="text-[#77736b]">
                  {cart.shipping_address.country_code?.toUpperCase()}
                </Text>
              </div>

              <div
                className="flex flex-col gap-1"
                data-testid="shipping-contact-summary"
              >
                <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                  Contact Details
                </h3>

                <Text className="text-[#77736b]">
                  {cart.shipping_address.phone}
                </Text>

                <Text className="text-[#77736b]">
                  {cart.email}
                </Text>
              </div>

              <div
                className="flex flex-col gap-1"
                data-testid="billing-address-summary"
              >
                <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                  Billing Address
                </h3>

                {sameAsBilling ? (
                  <Text className="text-[#77736b]">
                    Same as delivery address.
                  </Text>
                ) : (
                  <>
                    <Text className="font-medium text-[#292722]">
                      {cart.billing_address?.first_name}{" "}
                      {cart.billing_address?.last_name}
                    </Text>

                    <Text className="text-[#77736b]">
                      {cart.billing_address?.address_1}{" "}
                      {cart.billing_address?.address_2}
                    </Text>

                    <Text className="text-[#77736b]">
                      {cart.billing_address?.postal_code},{" "}
                      {cart.billing_address?.city}
                    </Text>

                    <Text className="text-[#77736b]">
                      {cart.billing_address?.country_code?.toUpperCase()}
                    </Text>
                  </>
                )}
              </div>
            </div>
          ) : (
            <Spinner />
          )}
        </div>
      )}

      <Divider className="mt-8" />
    </section>
  )
}

export default Addresses
