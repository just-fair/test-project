import { Button } from '@headlessui/react'
import type { CombinatorSelectorProps } from 'react-querybuilder'

// I create toggle button for group-level combinators (path length <= 1)
// AND state: Absolute positioned to overlap groups (no gap)
// OR state: Normal flow with margin to create visual separation
// matches Mixpanel's visual design where AND groups are tightly connected
export default function CombinatorToggle(props: CombinatorSelectorProps) {
  const { value, handleOnChange, ruleGroup } = props
  const isAnd = value === 'and'

  return (
    <div
      className={`flex justify-center ${isAnd ? 'absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform' : 'my-2'}`}
    >
      <Button
        onClick={() => handleOnChange(isAnd ? 'or' : 'and')}
        className={`h-5.5 rounded-md px-3 text-sm font-semibold uppercase transition-colors ${
          isAnd
            ? 'text-background bg-blue-1 border border-gray-300 shadow-md'
            : 'text-text-primary bg-gray-2 hover:text-blue-1'
        } `}
      >
        {isAnd ? 'and' : 'or'}
      </Button>
    </div>
  )
}
