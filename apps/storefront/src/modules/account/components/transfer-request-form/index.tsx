
"use client"

import { createTransferRequest } from "@lib/data/orders"
import { CheckCircleMiniSolid, XCircleSolid } from "@medusajs/icons"
import { IconButton, Input } from "@modules/common/components/ui"
import { useActionState, useEffect, useState } from "react"
import { SubmitButton } from "@modules/checkout/components/submit-button"

export default function TransferRequestForm() {
  const [showSuccess, setShowSuccess] = useState(false)

  const [state, formAction] = useActionState(createTransferRequest, {
    success: false,
    error: null,
    order: null,
  })

  useEffect(() => {
    if (state.success && state.order) {
      setShowSuccess(true)
    }
  }, [state.success, state.order])

  return (
    <section className="w-full border border-[#e8e2d8] bg-white p-5 small:p-7">
      <div className="grid w-full items-center gap-6 small:grid-cols-2">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9a7951]">
            Account assistance
          </p>

          <h3 className="text-lg font-semibold text-[#252525]">
            Order transfers
          </h3>

          <p className="max-w-sm text-sm leading-6 text-[#77716b]">
            Can&apos;t find an order in your account? You can request to
            connect an existing order using its order ID.
          </p>
        </div>

        <form action={formAction} className="flex w-full flex-col gap-3">
          <label
            htmlFor="transfer-order-id"
            className="text-xs font-medium uppercase tracking-wider text-[#77716b]"
          >
            Order ID
          </label>

          <Input
            id="transfer-order-id"
            className="w-full !border-[#e8e2d8] !bg-[#faf9f6] focus:!border-[#9a7951]"
            name="order_id"
            placeholder="Enter your order ID"
            required
          />

          <div className="flex justify-start small:justify-end">
            <SubmitButton
              variant="primary"
              size="small"
              className="!bg-[#252525] !text-white hover:!bg-[#9a7951]"
            >
              Request transfer
            </SubmitButton>
          </div>
        </form>
      </div>

      {!state.success && state.error && (
        <div
          role="alert"
          className="mt-5 border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {state.error}
        </div>
      )}

      {showSuccess && (
        <div
          role="status"
          className="mt-6 flex w-full items-center justify-between gap-4 border border-[#dce8dc] bg-[#f5f9f4] p-4"
        >
          <div className="flex min-w-0 items-start gap-3">
            <CheckCircleMiniSolid className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />

            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-sm font-semibold text-[#252525]">
                Transfer request submitted
              </p>

              <p className="break-all text-xs leading-5 text-[#77716b]">
                Order {state.order?.id} requested. Confirmation email sent to{" "}
                {state.order?.email}.
              </p>
            </div>
          </div>

          <IconButton
            className="h-fit shrink-0"
            onClick={() => setShowSuccess(false)}
            aria-label="Dismiss success message"
          >
            <XCircleSolid className="h-4 w-4 text-[#8a8580]" />
          </IconButton>
        </div>
      )}
    </section>
  )
}
