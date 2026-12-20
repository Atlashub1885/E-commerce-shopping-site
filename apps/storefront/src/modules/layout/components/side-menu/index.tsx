
"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import { Fragment } from "react"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"

const SideMenuItems = {
  Home: "/",
  Shop: "/store",
  Account: "/account",
  Cart: "/cart",
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#34312d] transition-colors duration-200 hover:text-[#a47c50] focus:outline-none"
                >
                  {open ? "Close" : "Menu"}
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/30 backdrop-blur-sm"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 -translate-x-4"
                enterTo="opacity-100 translate-x-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 -translate-x-4"
              >
                <PopoverPanel className="fixed left-0 top-0 z-[51] flex h-screen w-full flex-col text-[#34312d] sm:w-[420px]">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex h-full flex-col justify-between border-r border-[#e9e3d9] bg-[#faf9f6] p-8"
                  >
                    <div>
                      <div className="mb-16 flex items-center justify-between border-b border-[#e9e3d9] pb-6">
                        <LocalizedClientLink
                          href="/"
                          onClick={close}
                          className="text-sm font-semibold uppercase tracking-[0.16em] text-[#292722]"
                        >
                          Abdo Supermarket
                        </LocalizedClientLink>

                        <button
                          data-testid="close-menu-button"
                          onClick={close}
                          aria-label="Close menu"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e9e3d9] transition-colors hover:bg-[#eeeae2]"
                        >
                          <XMark />
                        </button>
                      </div>

                      <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.22em] text-[#a47c50]">
                        Explore our store
                      </p>

                      <ul className="flex flex-col items-start gap-7">
                        {Object.entries(SideMenuItems).map(([name, href]) => (
                          <li key={name}>
                            <LocalizedClientLink
                              href={href}
                              className="text-3xl font-light tracking-tight text-[#292722] transition-colors hover:text-[#a47c50]"
                              onClick={close}
                              data-testid={`${name.toLowerCase()}-link`}
                            >
                              {name}
                            </LocalizedClientLink>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-y-6 border-t border-[#e9e3d9] pt-7">
                      {!!locales?.length && (
                        <div
                          className="flex items-center justify-between"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}

                      <div
                        className="flex items-center justify-between"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>

                      <Text className="txt-compact-small text-[#8a847a]">
                        © {new Date().getFullYear()} Abdo Supermarket. All
                        rights reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
