import { Listbox, ListboxButton, ListboxOptions } from '@headlessui/react'
import { PlusIcon } from '@heroicons/react/24/outline'
import ActionButton from '../common/ActionButton'
import FilterFieldSelector from './FilterFieldSelector'

interface AddRuleActionProps {
  path: number[]
  onFieldSelect: (fieldName: string, path: number[]) => void
}

// Hide "Filter" button at root level to match Mixpanel's UI
// Only show it inside rule groups where users can actually add rules
export default function AddRuleAction({
  path,
  onFieldSelect,
}: AddRuleActionProps) {
  const isRootGroup = !path || path.length === 0

  if (isRootGroup) {
    return null
  }

  return (
    <div className="relative w-28">
      <Listbox value="" onChange={() => {}}>
        <ListboxButton className="w-full">
          <ActionButton
            icon={<PlusIcon />}
            color={'text-text-primary'}
            asDiv={true}
          >
            Filter
          </ActionButton>
        </ListboxButton>

        <ListboxOptions>
          <FilterFieldSelector
            onFieldSelect={(fieldName) => onFieldSelect(fieldName, path)}
            onClose={() => {}}
          />
        </ListboxOptions>
      </Listbox>
    </div>
  )
}
