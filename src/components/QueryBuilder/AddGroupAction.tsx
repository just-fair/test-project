import { Button } from '@headlessui/react'
import { PlusIcon } from '@heroicons/react/24/outline'
import ActionButton from '../common/ActionButton'

interface AddGroupActionProps {
  path: number[]
  handleOnClick: () => void
  onClearAll: () => void
}

// Show "Group", "Clear all", and "Save as" buttons only at root level
// This matches Mixpanel's UX where these actions are global, not per-group
export default function AddGroupAction({
  path,
  handleOnClick,
  onClearAll,
}: AddGroupActionProps) {
  const isRootGroup = !path || path.length === 0

  if (!isRootGroup) {
    return null
  }

  return (
    <div className="mt-3 flex w-full items-center justify-between">
      <div className="w-24">
        <ActionButton onClick={handleOnClick} icon={<PlusIcon />}>
          Group
        </ActionButton>
      </div>

      <div className="flex gap-3">
        <Button
          className="text-text-secondary hover:text-blue-1 hover:bg-blue-3 rounded-md px-3 py-2 text-sm font-medium"
          onClick={onClearAll}
        >
          Clear all
        </Button>
        <Button className="bg-blue-1 rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-[#463dbb]">
          Save as
        </Button>
      </div>
    </div>
  )
}
