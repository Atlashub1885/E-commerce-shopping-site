
"use client"

import { Table, Text, clx } from "@modules/common/components/ui"
import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import CartItemSelect from "@modules/cart/components/cart-item-select"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { useState } from "react"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
}

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)

    await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  // TODO: Replace with actual inventory-based quantity limits.
  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory
    ? 10
    : maxQtyFromInventory

  return (
    <Table.Row
      className="w-full border-b border-[#e9e3d9] transition-colors"
      data-testid="product-row"
    >
      <Table.Cell className="!pl-0 py-5 pr-3 w-20 sm:w-28">
        <LocalizedClientLink
          href={`/products/${item.product_handle}`}
          className={clx("flex", {
            "w-16": type === "preview",
            "small:w-24 w-16": type === "full",
          })}
        >
          <Thumbnail
            thumbnail={item.thumbnail}
            images={item.variant?.product?.images}
            size="square"
          />
        </LocalizedClientLink>
      </Table.Cell>

      <Table.Cell className="py-5 text-left">
        <LocalizedClientLink
          href={`/products/${item.product_handle}`}
          className="group"
        >
          <Text
            className="text-sm font-semibold leading-5 text-[#292722] transition-colors group-hover:text-[#8b663e]"
            data-testid="product-title"
          >
            {item.product_title}
          </Text>
        </LocalizedClientLink>

        <div className="mt-2 text-xs leading-5 text-[#77736b]">
          <LineItemOptions
            variant={item.variant}
            data-testid="product-variant"
          />
        </div>

        {type === "full" && (
          <div className="mt-3 small:hidden">
            <LineItemUnitPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </div>
        )}
      </Table.Cell>

      {type === "full" && (
        <Table.Cell className="py-5">
          <div className="flex w-28 items-center gap-2">
            <DeleteButton
              id={item.id}
              data-testid="product-delete-button"
            />

            <CartItemSelect
              value={item.quantity}
              onChange={(value) =>
                changeQuantity(parseInt(value.target.value))
              }
              className="h-10 w-14 rounded-sm border border-[#e9e3d9] bg-[#faf9f6] p-2 text-sm text-[#292722] focus:border-[#8b663e] focus:outline-none"
              data-testid="product-select-button"
            >
              {Array.from(
                { length: Math.min(maxQuantity, 10) },
                (_, i) => (
                  <option value={i + 1} key={i + 1}>
                    {i + 1}
                  </option>
                )
              )}
            </CartItemSelect>

            {updating && (
              <span className="text-[#8b663e]">
                <Spinner />
              </span>
            )}
          </div>

          <ErrorMessage
            error={error}
            data-testid="product-error-message"
          />
        </Table.Cell>
      )}

      {type === "full" && (
        <Table.Cell className="hidden py-5 small:table-cell">
          <LineItemUnitPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </Table.Cell>
      )}

      <Table.Cell className="!pr-0 py-5 text-right">
        <span
          className={clx("!pr-0", {
            "flex h-full flex-col items-end justify-center": type === "preview",
          })}
        >
          {type === "preview" && (
            <span className="flex gap-x-1 text-xs text-[#77736b]">
              <Text className="text-[#77736b]">{item.quantity}x</Text>
              <LineItemUnitPrice
                item={item}
                style="tight"
                currencyCode={currencyCode}
              />
            </span>
          )}

          <span className="text-sm font-semibold text-[#292722]">
            <LineItemPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </span>
        </span>
      </Table.Cell>
    </Table.Row>
  )
}

export default Item
