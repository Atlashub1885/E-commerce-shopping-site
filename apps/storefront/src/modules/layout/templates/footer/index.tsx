
import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { Text, clx } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const [{ collections }, productCategories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields:
        "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])

  return (
    <footer className="w-full border-t border-[#e9e3d9] bg-[#faf9f6] text-[#34312d]">
      <div className="content-container flex w-full flex-col">

        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:py-24">

          {/* Brand */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <LocalizedClientLink
              href="/"
              className="text-xl font-semibold uppercase tracking-[0.16em] text-[#292722]"
            >
              Abdo Supermarket
            </LocalizedClientLink>

            <p className="max-w-xs text-sm leading-7 text-[#817b72]">
              Everyday essentials. Exceptionally chosen.
              Discover a thoughtful selection of products
              for everyday living.
            </p>
          </div>

          {/* Categories */}
          {productCategories && productCategories.length > 0 && (
            <div className="flex flex-col gap-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                Categories
              </h3>

              <ul
                className="flex flex-col gap-3 text-sm text-[#817b72]"
                data-testid="footer-categories"
              >
                {productCategories.slice(0, 6).map((category) => {
                  if (category.parent_category_id) {
                    return null
                  }

                  return (
                    <li key={category.id}>
                      <LocalizedClientLink
                        href={`/categories/${category.handle}`}
                        className="transition-colors hover:text-[#a47c50]"
                        data-testid="category-link"
                      >
                        {category.name}
                      </LocalizedClientLink>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {/* Collections */}
          {collections && collections.length > 0 && (
            <div className="flex flex-col gap-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                Collections
              </h3>

              <ul
                className="flex flex-col gap-3 text-sm text-[#817b72]"
              >
                {collections.slice(0, 6).map((collection) => (
                  <li key={collection.id}>
                    <LocalizedClientLink
                      href={`/collections/${collection.handle}`}
                      className="transition-colors hover:text-[#a47c50]"
                    >
                      {collection.title}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Customer service */}
          <div className="flex flex-col gap-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em]">
              Customer care
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-[#817b72]">
              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/shipping"
                >
                  Shipping information
                </LocalizedClientLink>
              </li>

              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/returns"
                >
                  Return policy
                </LocalizedClientLink>
              </li>

              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/terms"
                >
                  Terms of service
                </LocalizedClientLink>
              </li>

              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/privacy"
                >
                  Privacy policy
                </LocalizedClientLink>
              </li>

              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/contact"
                >
                  Contact us
                </LocalizedClientLink>
              </li>

              <li>
                <LocalizedClientLink
                  className="transition-colors hover:text-[#a47c50]"
                  href="/search"
                >
                  Search
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-4 border-t border-[#e9e3d9] py-7 text-[#817b72] sm:flex-row sm:items-center sm:justify-between">
          <Text className="text-xs">
            © {new Date().getFullYear()} Abdo Supermarket. All rights reserved.
          </Text>

          <Text className="text-xs">
            Everyday essentials. Exceptionally chosen.
          </Text>
        </div>
      </div>
    </footer>
  )
}
