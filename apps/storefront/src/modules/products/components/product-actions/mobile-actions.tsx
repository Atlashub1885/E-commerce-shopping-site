
import { Dialog, Transition } from "@headlessui/react"
import { Button, clx } from "@modules/common/components/ui"
import React, { Fragment, useMemo } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import ChevronDown from "@modules/common/icons/chevron-down"
import X from "@modules/common/icons/x"

import { getProductPrice } from "@lib/util/get-product-price"
import OptionSelect from "./option-select"
import { HttpTypes } from "@medusajs/types"
import { isSimpleProduct } from "@lib/util/product"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
  options: Record<string, string | undefined>
  updateOptions: (title: string, value: string) => void
  inStock?: boolean
  handleAddToCart: () => void
  isAdding?: boolean
  show: boolean
  optionsDisabled: boolean
}

const MobileActions: React.FC<MobileActionsProps> = ({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}) => {
  const { state, open, close } = useToggleState()

  const price = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = useMemo(() => {
    if (!price) {
      return null
    }

    const { variantPrice, cheapestPrice } = price
    return variantPrice || cheapestPrice || null
  }, [price])

  const isSimple = isSimpleProduct(product)

  return (
    <>
      <div
        className={clx("fixed inset-x-0 bottom-0 z-50 lg:hidden", {
          "pointer-events-none": !show,
        })}
      >
        <Transition
          as={Fragment}
          show={show}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div
            className="flex w-full flex-col items-center justify-center gap-y-3 border-t border-[#e9e3d9] bg-[#faf9f6] p-4 shadow-[0_-8px_24px_rgba(41,39,34,0.06)]"
            data-testid="mobile-actions"
          >
            <div className="flex w-full items-center justify-between gap-3">
              <span
                className="min-w-0 truncate text-sm font-medium text-[#292722]"
                data-testid="mobile-title"
              >
                {product.title}
              </span>

              {selectedPrice && (
                <div className="flex shrink-0 items-center gap-2">
                  {selectedPrice.price_type === "sale" && (
                    <span className="text-xs text-[#99948a] line-through">
                      {selectedPrice.original_price}
                    </span>
                  )}

                  <span
                    className={`text-base font-semibold ${
                      selectedPrice.price_type === "sale"
                        ? "text-[#a17b50]"
                        : "text-[#292722]"
                    }`}
                  >
                    {selectedPrice.calculated_price}
                  </span>
                </div>
              )}
            </div>

            <div
              className={clx("grid w-full grid-cols-2 gap-3", {
                "!grid-cols-1": isSimple,
              })}
            >
              {!isSimple && (
                <Button
                  type="button"
                  onClick={open}
                  variant="secondary"
                  className="h-12 w-full rounded-sm border-[#dcd5c9] bg-white text-sm text-[#292722]"
                  data-testid="mobile-actions-button"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="truncate">
                      {variant
                        ? Object.values(options).join(" / ")
                        : "Select Options"}
                    </span>
                    <ChevronDown />
                  </div>
                </Button>
              )}

              <Button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock || !variant}
                className="h-12 w-full rounded-sm bg-[#292722] text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#8b663e] disabled:cursor-not-allowed disabled:opacity-50"
                isLoading={isAdding}
                data-testid="mobile-cart-button"
              >
                {!variant
                  ? "Select variant"
                  : !inStock
                  ? "Out of stock"
                  : "Add to cart"}
              </Button>
            </div>
          </div>
        </Transition>
      </div>

      <Transition appear show={state} as={Fragment}>
        <Dialog as="div" className="relative z-[75]" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-[#292722]/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-x-0 bottom-0">
            <div className="flex h-full min-h-full items-center justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="translate-y-full"
                enterTo="translate-y-0"
                leave="ease-in duration-200"
                leaveFrom="translate-y-0"
                leaveTo="translate-y-full"
              >
                <Dialog.Panel
                  className="flex max-h-[85vh] w-full flex-col gap-y-5 overflow-y-auto rounded-t-xl bg-[#faf9f6] px-6 pb-10 pt-5 text-left shadow-xl"
                  data-testid="mobile-actions-modal"
                >
                  <div className="flex items-center justify-between border-b border-[#e9e3d9] pb-4">
                    <Dialog.Title className="text-sm font-semibold uppercase tracking-[0.14em] text-[#292722]">
                      Select Options
                    </Dialog.Title>

                    <button
                      onClick={close}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0ede7] text-[#292722] transition-colors hover:bg-[#e5dfd5]"
                      data-testid="close-modal-button"
                      aria-label="Close"
                    >
                      <X />
                    </button>
                  </div>

                  {(product.variants?.length ?? 0) > 1 && (
                    <div className="flex flex-col gap-y-7">
                      {(product.options || []).map((option) => (
                        <div key={option.id}>
                          <OptionSelect
                            option={option}
                            current={options[option.id]}
                            updateOption={updateOptions}
                            title={option.title ?? ""}
                            name={`mobile-options[${option.id}]`}
                            disabled={optionsDisabled}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileActions
