import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="p-2">
      <div className="relative">
        <MagnifyingGlassIcon className="text-text-muted absolute top-2 left-3 h-5 w-5" />
        <input
          type="text"
          placeholder={placeholder}
          className="focus:border-blue-1 focus:ring-blue-1 hover:border-blue-1 focus:bg-background bg-bg-secondary w-full rounded-xl border-transparent py-2 pr-3 pl-10 text-sm focus:ring-1 focus:outline-none"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}