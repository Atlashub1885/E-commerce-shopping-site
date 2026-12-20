
import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  name: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  name,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <fieldset className="flex flex-col gap-y-4" disabled={disabled}>
      <legend className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#77736b]">
        Select {title}
      </legend>

      <div
        className="flex flex-wrap gap-2"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          const id = `${name}-${v}`.replace(/[^A-Za-z0-9_-]/g, "-")
          const isSelected = v === current

          return (
            <div key={v}>
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={isSelected}
                onChange={() => updateOption(option.id, v)}
                className="peer sr-only"
              />

              <label
                htmlFor={id}
                className={clx(
                  "flex min-w-[64px] cursor-pointer items-center justify-center rounded-sm border px-5 py-3 text-sm font-medium transition-all duration-200",
                  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#a17b50]",
                  "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                  {
                    "border-[#292722] bg-[#292722] text-white": isSelected,
                    "border-[#e5dfd5] bg-[#faf9f6] text-[#4b4841] hover:border-[#a17b50]":
                      !isSelected,
                  }
                )}
                data-testid="option-button"
              >
                {v}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default OptionSelect
