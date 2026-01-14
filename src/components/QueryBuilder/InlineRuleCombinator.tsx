import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react'
import type { CombinatorSelectorProps } from 'react-querybuilder'

// Created inline combinator dropdown for rules within a group
// This component is used for rule-level combinators (path length > 1)
export default function InlineRuleCombinator({
  value,
  handleOnChange,
  options,
}: CombinatorSelectorProps) {
  const selectedOption =
    options.find((opt) => 'name' in opt && opt.name === value) || options[0]

  return (
    <Listbox value={value} onChange={handleOnChange}>
      <div className="relative inline-block">
        <ListboxButton className="text-text-secondary hover:text-text-primary inline-flex items-center gap-1 text-sm font-medium transition-colors">
          <span className="lowercase">{selectedOption.label}</span>
        </ListboxButton>

        <ListboxOptions
          anchor="bottom start"
          className="z-50 mt-1 w-24 rounded-lg border border-gray-200 bg-white p-2 shadow-lg focus:outline-none"
        >
          {options.map((option) => {
            if (!('name' in option)) return null
            return (
              <ListboxOption
                key={option.name}
                value={option.name}
                className="data-selected:text-background data-selected:bg-blue-1 data-focus:bg-bg-secondary data-focus:text-blue-1 cursor-pointer rounded-lg px-3 py-2 text-sm lowercase"
              >
                {option.label}
              </ListboxOption>
            )
          })}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
