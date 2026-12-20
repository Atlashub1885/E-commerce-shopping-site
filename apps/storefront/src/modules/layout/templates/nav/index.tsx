
import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      <header className="relative h-20 border-b border-[#e9e3d9] bg-[#faf9f6]">
        <nav className="content-container flex h-full w-full items-center justify-between">

          {/* Left navigation */}
          <div className="flex h-full flex-1 basis-0 items-center gap-8">
            <SideMenu
              regions={regions}
              locales={locales}
              currentLocale={currentLocale}
            />

            <LocalizedClientLink
              href="/store"
              className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-[#34312d] transition-colors hover:text-[#a47c50] small:block"
            >
              Shop
            </LocalizedClientLink>
          </div>

          {/* Centered store name */}
          <div className="flex h-full items-center justify-center">
            <LocalizedClientLink
              href="/"
              className="whitespace-nowrap text-[17px] font-semibold uppercase tracking-[0.16em] text-[#292722] transition-colors hover:text-[#a47c50] small:text-[20px]"
              data-testid="nav-store-link"
            >
              Abdo Supermarket
            </LocalizedClientLink>
          </div>

          {/* Right navigation */}
          <div className="flex h-full flex-1 basis-0 items-center justify-end gap-4 text-[#34312d] small:gap-7">
            <Search />

            <LocalizedClientLink
              className="hidden text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#a47c50] small:block"
              href="/account"
              data-testid="nav-account-link"
            >
              Account
            </LocalizedClientLink>

            <Suspense
              fallback={
                <LocalizedClientLink
                  className="text-[11px] font-medium uppercase tracking-[0.12em] hover:text-[#a47c50]"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>

        </nav>
      </header>
    </div>
  )
}
