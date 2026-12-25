
"use client"

import { RadioGroup } from "@headlessui/react"
import { getPaymentInfo, isStripeLike } from "@lib/constants"
import { initiatePaymentSession } from "@lib/data/cart"
import { CheckCircleSolid, CreditCard } from "@medusajs/icons"
import ErrorMessage from "@modules/checkout/components/error-message"
import PaymentContainer, {
  StripePaymentContainer,
} from "@modules/checkout/components/payment-container"
import Divider from "@modules/common/components/divider"
import {
  Button,
  Container,
  Text,
  clx,
} from "@modules/common/components/ui"
import { HttpTypes } from "@medusajs/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"

const Payment = ({
  cart,
  availablePaymentMethods,
}: {
  cart: HttpTypes.StoreCart
  availablePaymentMethods: { id: string }[]
}) => {
  const activeSession = cart.payment_collection?.payment_sessions?.find(
    (paymentSession) => paymentSession.status === "pending"
  )

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    activeSession?.provider_id ?? ""
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "payment"

  const setPaymentMethod = async (method: string) => {
    setError(null)
    setSelectedPaymentMethod(method)

    if (isStripeLike(method)) {
      await initiatePaymentSession(cart, {
        provider_id: method,
      })
    }
  }

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards &&
    (
      (cart as unknown as Record<string, unknown>)
        ?.gift_cards as unknown[]
    )?.length > 0 &&
    cart?.total === 0
  )

  const paymentReady =
    (activeSession && (cart?.shipping_methods?.length ?? 0) !== 0) ||
    paidByGiftcard

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  const handleEdit = () => {
    router.push(pathname + "?" + createQueryString("step", "payment"), {
      scroll: false,
    })
  }

  const handleSubmit = async () => {
    setIsLoading(true)

    try {
      const shouldInputPaymentDetails =
        isStripeLike(selectedPaymentMethod) && !activeSession

      const checkActiveSession =
        activeSession?.provider_id === selectedPaymentMethod

      if (!checkActiveSession) {
        await initiatePaymentSession(cart, {
          provider_id: selectedPaymentMethod,
        })
      }

      if (!shouldInputPaymentDetails) {
        return router.push(
          pathname + "?" + createQueryString("step", "review"),
          {
            scroll: false,
          }
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  return (
    <section className="border-t border-[#e9e3d9] pt-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#e9e3d9] bg-[#f7f5f0] text-xs font-semibold text-[#8b663e]">
            03
          </span>

          <div>
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b663e]">
              Secure checkout
            </span>

            <h2
              className={clx(
                "text-xl font-semibold tracking-tight text-[#292722]",
                {
                  "pointer-events-none select-none opacity-50":
                    !isOpen && !paymentReady,
                }
              )}
            >
              Payment
            </h2>
          </div>

          {!isOpen && paymentReady && (
            <CheckCircleSolid className="text-[#8b663e]" />
          )}
        </div>

        {!isOpen && paymentReady && (
          <button
            onClick={handleEdit}
            className="text-xs font-semibold text-[#8b663e] underline underline-offset-4 transition-colors hover:text-[#292722]"
            data-testid="edit-payment-button"
          >
            Edit
          </button>
        )}
      </div>

      <div>
        <div className={isOpen ? "block" : "hidden"}>
          {!paidByGiftcard && availablePaymentMethods?.length > 0 && (
            <div className="border border-[#e9e3d9] bg-white p-4 sm:p-6">
              <p className="mb-5 text-sm leading-6 text-[#77736b]">
                Choose your preferred payment method to complete your order.
              </p>

              <RadioGroup
                value={selectedPaymentMethod}
                onChange={(value: string) => setPaymentMethod(value)}
                className="space-y-3"
              >
                {availablePaymentMethods.map((paymentMethod) => (
                  <div
                    key={paymentMethod.id}
                    className="border-b border-[#eee9e1] pb-3 last:border-0 last:pb-0"
                  >
                    {isStripeLike(paymentMethod.id) ? (
                      <StripePaymentContainer
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                        setError={setError}
                        setPaymentComplete={setPaymentComplete}
                      />
                    ) : (
                      <PaymentContainer
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                      />
                    )}
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {paidByGiftcard && (
            <div className="border border-[#e9e3d9] bg-[#f7f5f0] p-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                Payment method
              </span>
              <Text className="text-sm font-medium text-[#292722]">
                Gift card
              </Text>
            </div>
          )}

          <ErrorMessage
            error={error}
            data-testid="payment-method-error-message"
          />

          <Button
            size="large"
            className="mt-6 w-full !bg-[#292722] !text-white transition-colors hover:!bg-[#8b663e]"
            onClick={handleSubmit}
            isLoading={isLoading}
            disabled={
              (isStripeLike(selectedPaymentMethod) && !paymentComplete) ||
              (!selectedPaymentMethod && !paidByGiftcard)
            }
            data-testid="submit-payment-button"
          >
            {!activeSession && isStripeLike(selectedPaymentMethod)
              ? "Enter payment details"
              : "Continue to review"}
          </Button>

          <p className="mt-4 text-center text-[10px] leading-5 tracking-wide text-[#77736b]">
            Your payment information is handled securely by the selected payment provider.
          </p>
        </div>

        <div className={isOpen ? "hidden" : "block"}>
          {cart && paymentReady && activeSession ? (
            <div className="grid grid-cols-1 gap-5 border border-[#e9e3d9] bg-white p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                  Payment method
                </span>

                <Text
                  className="text-sm font-medium text-[#292722]"
                  data-testid="payment-method-summary"
                >
                  {getPaymentInfo(activeSession?.provider_id)?.title ||
                    activeSession?.provider_id}
                </Text>
              </div>

              <div>
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                  Payment details
                </span>

                <div
                  className="flex items-center gap-3 text-sm text-[#77736b]"
                  data-testid="payment-details-summary"
                >
                  <Container className="flex h-9 w-9 items-center justify-center border border-[#e9e3d9] bg-[#f7f5f0] p-2 text-[#8b663e]">
                    {getPaymentInfo(selectedPaymentMethod)?.icon || (
                      <CreditCard />
                    )}
                  </Container>

                  <Text className="text-xs text-[#77736b]">
                    Another step will appear
                  </Text>
                </div>
              </div>
            </div>
          ) : paidByGiftcard ? (
            <div className="border border-[#e9e3d9] bg-[#f7f5f0] p-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                Payment method
              </span>

              <Text
                className="text-sm font-medium text-[#292722]"
                data-testid="payment-method-summary"
              >
                Gift card
              </Text>
            </div>
          ) : null}
        </div>
      </div>

      <Divider className="mt-8" />
    </section>
  )
}

export default Payment
