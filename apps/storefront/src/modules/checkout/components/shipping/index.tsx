
"use client"

import { Radio, RadioGroup } from "@headlessui/react"
import { setShippingMethod } from "@lib/data/cart"
import { calculatePriceForShippingOption } from "@lib/data/fulfillment"
import { convertToLocale } from "@lib/util/money"
import { CheckCircleSolid, Loader } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "@modules/checkout/components/error-message"
import Divider from "@modules/common/components/divider"
import MedusaRadio from "@modules/common/components/radio"
import { Button, clx, Text } from "@modules/common/components/ui"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

const PICKUP_OPTION_ON = "__PICKUP_ON"
const PICKUP_OPTION_OFF = "__PICKUP_OFF"

type ShippingProps = {
  cart: HttpTypes.StoreCart
  availableShippingMethods: HttpTypes.StoreCartShippingOption[] | null
}

function formatAddress(address: HttpTypes.StoreCartAddress) {
  if (!address) {
    return ""
  }

  let ret = ""

  if (address.address_1) {
    ret += ` ${address.address_1}`
  }

  if (address.address_2) {
    ret += `, ${address.address_2}`
  }

  if (address.postal_code) {
    ret += `, ${address.postal_code} ${address.city}`
  }

  if (address.country_code) {
    ret += `, ${address.country_code.toUpperCase()}`
  }

  return ret
}

const Shipping: React.FC<ShippingProps> = ({
  cart,
  availableShippingMethods,
}) => {
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPrices, setIsLoadingPrices] = useState(true)

  const [showPickupOptions, setShowPickupOptions] =
    useState<string>(PICKUP_OPTION_OFF)

  const [calculatedPricesMap, setCalculatedPricesMap] = useState<
    Record<string, number>
  >({})

  const [error, setError] = useState<string | null>(null)

  const [shippingMethodId, setShippingMethodId] = useState<string | null>(
    cart.shipping_methods?.at(-1)?.shipping_option_id || null
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "delivery"

  const _shippingMethods = availableShippingMethods?.filter(
    (sm) =>
      (
        sm as unknown as {
          service_zone?: {
            fulfillment_set?: {
              type?: string
              location?: { address: HttpTypes.StoreCartAddress }
            }
          }
        }
      ).service_zone?.fulfillment_set?.type !== "pickup"
  )

  const _pickupMethods = availableShippingMethods?.filter(
    (sm) =>
      (
        sm as unknown as {
          service_zone?: {
            fulfillment_set?: {
              type?: string
              location?: { address: HttpTypes.StoreCartAddress }
            }
          }
        }
      ).service_zone?.fulfillment_set?.type === "pickup"
  )

  const hasPickupOptions = !!_pickupMethods?.length

  useEffect(() => {
    setIsLoadingPrices(true)

    if (_shippingMethods?.length) {
      const promises = _shippingMethods
        .filter((sm) => sm.price_type === "calculated")
        .map((sm) => calculatePriceForShippingOption(sm.id, cart.id))

      if (promises.length) {
        Promise.allSettled(promises).then((res) => {
          const pricesMap: Record<string, number> = {}

          res
            .filter((r) => r.status === "fulfilled")
            .forEach((p) => {
              if (p.value?.id) {
                pricesMap[p.value.id] = p.value.amount ?? 0
              }
            })

          setCalculatedPricesMap(pricesMap)
          setIsLoadingPrices(false)
        })
      } else {
        setIsLoadingPrices(false)
      }
    } else {
      setIsLoadingPrices(false)
    }

    if (_pickupMethods?.find((m) => m.id === shippingMethodId)) {
      setShowPickupOptions(PICKUP_OPTION_ON)
    }
  }, [availableShippingMethods])

  const handleEdit = () => {
    router.push(pathname + "?step=delivery", { scroll: false })
  }

  const handleSubmit = () => {
    router.push(pathname + "?step=payment", { scroll: false })
  }

  const handleSetShippingMethod = async (
    id: string,
    variant: "shipping" | "pickup"
  ) => {
    setError(null)

    if (variant === "pickup") {
      setShowPickupOptions(PICKUP_OPTION_ON)
    } else {
      setShowPickupOptions(PICKUP_OPTION_OFF)
    }

    let currentId: string | null = null
    setIsLoading(true)

    setShippingMethodId((prev) => {
      currentId = prev
      return id
    })

    await setShippingMethod({ cartId: cart.id, shippingMethodId: id })
      .catch((err) => {
        setShippingMethodId(currentId)
        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  return (
    <section className="border border-[#e9e3d9] bg-white p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-[#e9e3d9] pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-[#e9e3d9] text-xs font-semibold text-[#8b663e]">
            02
          </span>

          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
              Checkout
            </span>

            <h2
              className={clx(
                "mt-1 text-lg font-semibold tracking-tight text-[#292722]",
                {
                  "opacity-50 pointer-events-none select-none":
                    !isOpen && cart.shipping_methods?.length === 0,
                }
              )}
            >
              Delivery
            </h2>
          </div>

          {!isOpen && (cart.shipping_methods?.length ?? 0) > 0 && (
            <span className="ml-1 text-[#8b663e]">
              <CheckCircleSolid />
            </span>
          )}
        </div>

        {!isOpen &&
          cart?.shipping_address &&
          cart?.billing_address &&
          cart?.email && (
            <button
              onClick={handleEdit}
              className="text-xs font-semibold text-[#8b663e] transition-colors hover:text-[#292722]"
              data-testid="edit-delivery-button"
            >
              Edit
            </button>
          )}
      </div>

      {isOpen ? (
        <>
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-[#292722]">
              Choose your delivery method
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#77736b]">
              Select the shipping option that works best for you.
            </p>
          </div>

          <div data-testid="delivery-options-container">
            <div className="pb-6 pt-2">
              {hasPickupOptions && (
                <RadioGroup
                  value={showPickupOptions}
                  onChange={() => {
                    const id = _pickupMethods.find(
                      (option) => !option.insufficient_inventory
                    )?.id

                    if (id) {
                      handleSetShippingMethod(id, "pickup")
                    }
                  }}
                >
                  <Radio
                    value={PICKUP_OPTION_ON}
                    data-testid="delivery-option-radio"
                    className={clx(
                      "mb-3 flex cursor-pointer items-center justify-between border px-4 py-5 transition-colors hover:border-[#8b663e] sm:px-6",
                      {
                        "border-[#8b663e] bg-[#faf9f6]":
                          showPickupOptions === PICKUP_OPTION_ON,
                        "border-[#e9e3d9]":
                          showPickupOptions !== PICKUP_OPTION_ON,
                      }
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <MedusaRadio
                        checked={showPickupOptions === PICKUP_OPTION_ON}
                      />

                      <span className="text-sm font-medium text-[#292722]">
                        Pick up your order
                      </span>
                    </div>

                    <span className="text-sm text-[#77736b]">-</span>
                  </Radio>
                </RadioGroup>
              )}

              <RadioGroup
                value={shippingMethodId}
                onChange={(v) => {
                  if (v) {
                    handleSetShippingMethod(v, "shipping")
                  }
                }}
              >
                {_shippingMethods?.map((option) => {
                  const isDisabled =
                    option.price_type === "calculated" &&
                    !isLoadingPrices &&
                    typeof calculatedPricesMap[option.id] !== "number"

                  const isSelected = option.id === shippingMethodId

                  return (
                    <Radio
                      key={option.id}
                      value={option.id}
                      data-testid="delivery-option-radio"
                      disabled={isDisabled}
                      className={clx(
                        "mb-3 flex cursor-pointer items-center justify-between border px-4 py-5 transition-colors sm:px-6",
                        {
                          "border-[#8b663e] bg-[#faf9f6]": isSelected,
                          "border-[#e9e3d9] hover:border-[#8b663e]":
                            !isSelected && !isDisabled,
                          "cursor-not-allowed opacity-50": isDisabled,
                        }
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <MedusaRadio checked={isSelected} />

                        <span className="text-sm font-medium text-[#292722]">
                          {option.name}
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-[#292722]">
                        {option.price_type === "flat" ? (
                          convertToLocale({
                            amount: option.amount!,
                            currency_code: cart?.currency_code,
                          })
                        ) : calculatedPricesMap[option.id] !== undefined ? (
                          convertToLocale({
                            amount: calculatedPricesMap[option.id],
                            currency_code: cart?.currency_code,
                          })
                        ) : isLoadingPrices ? (
                          <Loader />
                        ) : (
                          "-"
                        )}
                      </span>
                    </Radio>
                  )
                })}
              </RadioGroup>
            </div>
          </div>

          {showPickupOptions === PICKUP_OPTION_ON && (
            <div className="mb-6 border-t border-[#e9e3d9] pt-6">
              <h3 className="mb-2 text-sm font-semibold text-[#292722]">
                Choose a pickup location
              </h3>

              <p className="mb-5 text-xs text-[#77736b]">
                Select an available store for collection.
              </p>

              <div data-testid="delivery-options-container">
                <RadioGroup
                  value={shippingMethodId}
                  onChange={(v) => {
                    if (v) {
                      handleSetShippingMethod(v, "pickup")
                    }
                  }}
                >
                  {_pickupMethods?.map((option) => (
                    <Radio
                      key={option.id}
                      value={option.id}
                      disabled={option.insufficient_inventory}
                      data-testid="delivery-option-radio"
                      className={clx(
                        "mb-3 flex cursor-pointer items-center justify-between border px-4 py-5 transition-colors sm:px-6",
                        {
                          "border-[#8b663e] bg-[#faf9f6]":
                            option.id === shippingMethodId,
                          "border-[#e9e3d9] hover:border-[#8b663e]":
                            option.id !== shippingMethodId &&
                            !option.insufficient_inventory,
                          "cursor-not-allowed opacity-50":
                            option.insufficient_inventory,
                        }
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <MedusaRadio
                          checked={option.id === shippingMethodId}
                        />

                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-[#292722]">
                            {option.name}
                          </span>

                          <span className="mt-1 text-xs leading-5 text-[#77736b]">
                            {formatAddress(
                              (
                                option as unknown as {
                                  service_zone?: {
                                    fulfillment_set?: {
                                      location?: {
                                        address: HttpTypes.StoreCartAddress
                                      }
                                    }
                                  }
                                }
                              ).service_zone?.fulfillment_set?.location
                                ?.address as HttpTypes.StoreCartAddress
                            )}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-semibold text-[#292722]">
                        {convertToLocale({
                          amount: option.amount!,
                          currency_code: cart?.currency_code,
                        })}
                      </span>
                    </Radio>
                  ))}
                </RadioGroup>
              </div>
            </div>
          )}

          <ErrorMessage
            error={error}
            data-testid="delivery-option-error-message"
          />

          <Button
            size="large"
            className="mt-6 h-12 w-full bg-[#292722] text-sm font-semibold text-white transition-colors hover:bg-[#8b663e] sm:w-auto sm:min-w-56"
            onClick={handleSubmit}
            isLoading={isLoading}
            disabled={!cart.shipping_methods?.[0]}
            data-testid="submit-delivery-option-button"
          >
            Continue to payment
          </Button>
        </>
      ) : (
        <div className="text-sm">
          {(cart.shipping_methods?.length ?? 0) > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b663e]">
                Selected delivery method
              </span>

              <Text className="text-sm text-[#77736b]">
                {cart.shipping_methods!.at(-1)!.name}{" "}
                {convertToLocale({
                  amount: cart.shipping_methods!.at(-1)!.amount!,
                  currency_code: cart?.currency_code,
                })}
              </Text>
            </div>
          )}
        </div>
      )}

      <Divider className="mt-8" />
    </section>
  )
}

export default Shipping
