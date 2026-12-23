
import InteractiveLink from "@modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <section
      className="flex min-h-[480px] flex-col items-center justify-center px-4 py-24 text-center"
      data-testid="empty-cart-message"
    >
      <span className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8b663e]">
        Abdo Supermarket
      </span>

      <h1 className="text-3xl font-semibold tracking-tight text-[#292722] sm:text-4xl">
        Your bag is waiting.
      </h1>

      <p className="mt-5 max-w-md text-sm leading-7 text-[#77736b]">
        It looks like you haven&apos;t discovered your next favorite item yet.
        Explore our collection and find something exceptional.
      </p>

      <div className="mt-9">
        <InteractiveLink href="/store">
          Explore the collection
        </InteractiveLink>
      </div>

      <div className="mt-16 h-px w-20 bg-[#c6a477]" />
    </section>
  )
}

export default EmptyCartMessage
