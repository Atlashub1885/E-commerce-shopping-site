
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const profileCompletion = getProfileCompletion(customer)
  const addressCount = customer?.addresses?.length || 0

  return (
    <div
      className="w-full"
      data-testid="overview-page-wrapper"
    >
      <div className="mb-8 border-b border-[#e9e3d9] pb-7">
        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8b663e]">
          Abdo Supermarket
        </span>

        <h1
          className="text-2xl font-semibold tracking-tight text-[#292722] sm:text-3xl"
          data-testid="welcome-message"
          data-value={customer?.first_name}
        >
          Hello {customer?.first_name}
        </h1>

        <p className="mt-2 text-sm text-[#77736b]">
          Welcome to your personal account dashboard.
        </p>

        <p className="mt-4 text-xs text-[#77736b]">
          Signed in as:{" "}
          <span
            className="font-semibold text-[#292722]"
            data-testid="customer-email"
            data-value={customer?.email}
          >
            {customer?.email}
          </span>
        </p>
      </div>

      <section className="mb-10">
        <div className="mb-5">
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b663e]">
            Your account
          </span>

          <h2 className="text-lg font-semibold text-[#292722]">
            Account Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-[#e9e3d9] bg-white p-5 sm:p-6">
            <span className="text-xs font-medium text-[#77736b]">
              Profile completion
            </span>

            <div className="mt-4 flex items-baseline gap-2">
              <span
                className="text-3xl font-semibold tracking-tight text-[#292722]"
                data-testid="customer-profile-completion"
                data-value={profileCompletion}
              >
                {profileCompletion}%
              </span>

              <span className="text-[10px] uppercase tracking-wider text-[#8b663e]">
                Completed
              </span>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden bg-[#eee9e1]">
              <div
                className="h-full bg-[#8b663e] transition-all"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            <p className="mt-3 text-xs leading-5 text-[#77736b]">
              Keep your personal information up to date.
            </p>
          </div>

          <div className="border border-[#e9e3d9] bg-white p-5 sm:p-6">
            <span className="text-xs font-medium text-[#77736b]">
              Saved addresses
            </span>

            <div className="mt-4 flex items-baseline gap-2">
              <span
                className="text-3xl font-semibold tracking-tight text-[#292722]"
                data-testid="addresses-count"
                data-value={addressCount}
              >
                {addressCount}
              </span>

              <span className="text-[10px] uppercase tracking-wider text-[#8b663e]">
                Saved
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#77736b]">
              Manage your delivery and billing addresses.
            </p>

            <LocalizedClientLink
              href="/account/addresses"
              className="mt-3 inline-block text-xs font-semibold text-[#8b663e] underline underline-offset-4 transition-colors hover:text-[#292722]"
            >
              Manage addresses
            </LocalizedClientLink>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b663e]">
              Purchase history
            </span>

            <h2 className="text-lg font-semibold text-[#292722]">
              Recent Orders
            </h2>
          </div>

          <LocalizedClientLink
            href="/account/orders"
            className="text-xs font-semibold text-[#8b663e] underline underline-offset-4 transition-colors hover:text-[#292722]"
          >
            View all orders
          </LocalizedClientLink>
        </div>

        <ul
          className="flex flex-col gap-3"
          data-testid="orders-wrapper"
        >
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                data-testid="order-wrapper"
                data-value={order.id}
              >
                <LocalizedClientLink
                  href={`/account/orders/details/${order.id}`}
                  className="group block border border-[#e9e3d9] bg-white p-4 transition-colors hover:border-[#c5ad8d] sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3">
                      <div>
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#8b663e]">
                          Date placed
                        </span>

                        <span
                          className="text-xs text-[#292722]"
                          data-testid="order-created-date"
                        >
                          {new Date(order.created_at).toDateString()}
                        </span>
                      </div>

                      <div>
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#8b663e]">
                          Order number
                        </span>

                        <span
                          className="text-xs font-semibold text-[#292722]"
                          data-testid="order-id"
                          data-value={order.display_id}
                        >
                          #{order.display_id}
                        </span>
                      </div>

                      <div>
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#8b663e]">
                          Total amount
                        </span>

                        <span
                          className="text-xs font-semibold text-[#292722]"
                          data-testid="order-amount"
                        >
                          {convertToLocale({
                            amount: order.total,
                            currency_code: order.currency_code,
                          })}
                        </span>
                      </div>
                    </div>

                    <span
                      className="flex items-center justify-between border-t border-[#eee9e1] pt-3 text-xs font-semibold text-[#8b663e] transition-colors group-hover:text-[#292722] sm:border-0 sm:pt-0"
                      data-testid="open-order-button"
                    >
                      View order
                      <span aria-hidden="true">→</span>
                      <span className="sr-only">
                        Go to order #{order.display_id}
                      </span>
                    </span>
                  </div>
                </LocalizedClientLink>
              </li>
            ))
          ) : (
            <li
              className="border border-[#e9e3d9] bg-white px-5 py-10 text-center"
              data-testid="no-orders-message"
            >
              <p className="text-sm font-medium text-[#292722]">
                No recent orders
              </p>

              <p className="mt-2 text-xs text-[#77736b]">
                Your purchases will appear here once you place an order.
              </p>

              <LocalizedClientLink
                href="/store"
                className="mt-4 inline-block text-xs font-semibold text-[#8b663e] underline underline-offset-4"
              >
                Explore the collection
              </LocalizedClientLink>
            </li>
          )}
        </ul>
      </section>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
