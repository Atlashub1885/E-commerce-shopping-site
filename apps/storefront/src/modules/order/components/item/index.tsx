
import { HttpTypes } from "@medusajs/types"
import { Table } from "@modules/common/components/ui"

import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import Thumbnail from "@modules/products/components/thumbnail"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
  currencyCode: string
}

const Item = ({ item, currencyCode }: ItemProps) => {
  return (
    <Table.Row
      className="w-full border-b border-[#eee9e1] last:border-b-0"
      data-testid="product-row"
    >
      <Table.Cell className="!pl-0 !py-5 !pr-3 w-24">
        <div className="w-20 overflow-hidden rounded-sm bg-[#f5f3ef]">
          <Thumbnail thumbnail={item.thumbnail} size="square" />
        </div>
      </Table.Cell>

      <Table.Cell className="!py-5 text-left">
        <div className="flex min-w-0 flex-col gap-2">
          <p
            className="text-sm font-semibold leading-5 text-[#252525]"
            data-testid="product-name"
          >
            {item.product_title}
          </p>

          <div
            className="text-xs leading-5 text-[#8a8580]"
            data-testid="product-variant"
          >
            <LineItemOptions variant={item.variant} />
          </div>

          <p className="text-xs text-[#77716b]">
            Quantity:{" "}
            <span
              className="font-medium text-[#383532]"
              data-testid="product-quantity"
            >
              {item.quantity}
            </span>
          </p>
        </div>
      </Table.Cell>

      <Table.Cell className="!py-5 !pr-0 text-right">
        <div className="flex h-full flex-col items-end justify-center gap-1">
          <div className="text-xs text-[#8a8580]">
            <LineItemUnitPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
            <span className="ml-1">each</span>
          </div>

          <div className="text-sm font-semibold text-[#252525]">
            <LineItemPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </div>
        </div>
      </Table.Cell>
    </Table.Row>
  )
}

export default Item
