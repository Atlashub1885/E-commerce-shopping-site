
import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Table } from "@modules/common/components/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items

  return (
    <section className="w-full min-w-0">
      <div className="mb-6 flex items-center justify-between border-b border-[#e9e3d9] pb-4">
        <h2 className="text-lg font-semibold tracking-tight text-[#292722]">
          Your Items
        </h2>

        <span className="text-xs text-[#77736b]">
          {items ? `${items.length} ${items.length === 1 ? "item" : "items"}` : ""}
        </span>
      </div>

      <Table>
        <Table.Header className="border-t-0">
          <Table.Row className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b663e]">
            <Table.HeaderCell className="!pl-0">
              Product
            </Table.HeaderCell>

            <Table.HeaderCell />

            <Table.HeaderCell>
              Quantity
            </Table.HeaderCell>

            <Table.HeaderCell className="hidden small:table-cell">
              Price
            </Table.HeaderCell>

            <Table.HeaderCell className="!pr-0 text-right">
              Total
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {items
            ? items
              .filter(
                (item): item is HttpTypes.StoreCartLineItem => Boolean(item)
              )
              .sort((a, b) =>
                (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              )
              .map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  currencyCode={cart?.currency_code ?? ""}
                />
              ))
            : repeat(5).map((i) => (
              <SkeletonLineItem key={i} />
            ))}
        </Table.Body>
      </Table>
    </section>
  )
}

export default ItemsTemplate
