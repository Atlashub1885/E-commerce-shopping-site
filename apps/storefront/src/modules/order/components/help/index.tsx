import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Help = () => {
  return (
    <section className="border border-[#e8e2d8] bg-white p-5 small:p-7">
      <div className="mb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
          Customer care
        </p>
        <h2 className="text-xl font-semibold text-[#252525]">
          Need help?
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#77716b]">
          We're here to help with your order and any questions you may have.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-[#eee9e1]">
        <LocalizedClientLink
          href="/contact"
          className="flex items-center justify-between py-4 text-sm font-medium text-[#302e2b] transition-colors hover:text-[#9a7951]"
        >
          Contact our team
          <span aria-hidden="true">→</span>
        </LocalizedClientLink>

        <LocalizedClientLink
          href="/contact"
          className="flex items-center justify-between py-4 text-sm font-medium text-[#302e2b] transition-colors hover:text-[#9a7951]"
        >
          Returns & Exchanges
          <span aria-hidden="true">→</span>
        </LocalizedClientLink>
      </div>
    </section>
  )
}

export default Help