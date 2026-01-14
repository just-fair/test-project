import { Button } from '@headlessui/react'

interface ActionButtonProps {
  onClick?: () => void
  children: React.ReactNode
  icon?: React.ReactNode
  color?: string
  asDiv?: boolean
}

export default function ActionButton({
  onClick,
  children,
  icon,
  color = 'text-[var(--text-primary)]',
  asDiv = false,
}: ActionButtonProps) {
  const className = `hover:bg-blue-2 hover:text-blue-1 focus:bg-blue-2 focus:text-blue-1 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-1 text-sm font-medium whitespace-nowrap ${color} transition-colors`

  if (asDiv) {
    return (
      <div onClick={onClick} className={className}>
        {icon && <span className={`h-4 w-4 ${color}`}>{icon}</span>}
        {children}
      </div>
    )
  }

  return (
    <Button onClick={onClick} className={className}>
      {icon && <span className={`h-4 w-4 ${color}`}>{icon}</span>}
      {children}
    </Button>
  )
}
