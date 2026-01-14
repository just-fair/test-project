import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/react'
import type { OperatorSelectorProps, FullOption } from 'react-querybuilder'

const operatorLabels: Record<string, string> = {
  '=': 'Is',
  '!=': 'Is not',
  '>': 'Greater than',
  '>=': 'Greater than or equal to',
  '<': 'Less than',
  '<=': 'Less than or equal to',
  contains: 'Contains',
  doesNotContain: 'Does not contain',
  beginsWith: 'Begins with',
  endsWith: 'Ends with',
  null: 'Is null',
  notNull: 'Is not null',
  in: 'In',
  notIn: 'Not in',
  between: 'Between',
  notBetween: 'Not between',
}

export default function CustomOperatorSelector(props: OperatorSelectorProps) {
  const { value, handleOnChange, options } = props

  // Get human-readable label for operator
  const getOperatorLabel = (op: FullOption | string) => {
    const opName = typeof op === 'string' ? op : op.name
    return (
      operatorLabels[opName] ||
      (typeof op === 'string' ? op : op.label || op.name)
    )
  }

  // Filter out OptionGroups from react-querybuilder
  // The library can return grouped options, but only need individual operators
  const isOptionGroup = (
    opt: unknown
  ): opt is { label: string; options: unknown[] } => {
    return (
      typeof opt === 'object' &&
      opt !== null &&
      'options' in opt &&
      Array.isArray((opt as { options: unknown[] }).options)
    )
  }

  const selectedOperator = options?.find(
    (op: unknown) =>
      !isOptionGroup(op) &&
      (typeof op === 'string' ? op : (op as FullOption).name) === value
  )
  const selectedLabel =
    selectedOperator && !isOptionGroup(selectedOperator)
      ? getOperatorLabel(selectedOperator as FullOption | string)
      : value

  return (
    <div className="relative">
      <Listbox value={value} onChange={handleOnChange}>
        <ListboxButton className="bg-bg-secondary text-text-primary hover:border-blue-1 hover:bg-background focus:ring-blue-1 focus:border-blue-1 data-open:ring-blue-1 data-open:text-blue-1 relative max-h-8 cursor-pointer rounded-md border border-transparent p-4 py-2 text-left focus:ring-2 focus:outline-none data-open:ring-2">
          <span className="font-semibold">{selectedLabel}</span>
        </ListboxButton>

        <ListboxOptions className="ring-opacity-5 absolute z-10 mt-2 max-h-60 w-full min-w-50 overflow-auto rounded-md bg-white p-3 text-sm shadow-lg transition-all duration-100 focus:outline-none data-closed:scale-95 data-closed:opacity-0">
          {options?.map((operator: unknown) => {
            if (isOptionGroup(operator)) return null // Skip option groups
            const operatorValue =
              typeof operator === 'string'
                ? operator
                : (operator as FullOption).name
            const operatorLabel = getOperatorLabel(
              operator as FullOption | string
            )

            return (
              <ListboxOption
                key={operatorValue}
                value={operatorValue}
                className="text-text-primary data-focus:bg-blue-2 data-focus:text-blue-1 data-selected:bg-blue-1 relative cursor-pointer rounded-md px-[8] py-[12] select-none data-selected:font-medium data-selected:text-white"
              >
                <div className="flex items-center">
                  <span className="block truncate">{operatorLabel}</span>
                </div>
              </ListboxOption>
            )
          })}
        </ListboxOptions>
      </Listbox>
    </div>
  )
}
