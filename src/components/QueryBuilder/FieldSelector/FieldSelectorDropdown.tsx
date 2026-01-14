import { Radio, RadioGroup } from '@headlessui/react'
import {
  CalendarIcon,
  UserIcon,
  ClockIcon,
  ChartPieIcon,
  BoltIcon,
  HashtagIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline'
import { FullField } from 'react-querybuilder'
import SearchBar from '../../common/SearchBar'

const categories = [
  {
    id: 'all',
    name: 'All',
    icon: <ChatBubbleLeftRightIcon className="h-5 w-5 text-current" />,
  },
  {
    id: 'users',
    name: 'Users',
    icon: <UserIcon className="h-5 w-5 text-current" />,
  },
]

const fieldDescriptions: Record<string, string> = {
  firstName: 'The first name of the user as provided during registration',
  lastName: 'The last name of the user as provided during registration',
  age: 'The age of the user in years',
  email: 'The email address associated with the user account',
  signupDate: 'The date when the user first signed up for the service',
}

const getFieldIcon = (fieldName: string, inputType?: string | null) => {
  if (inputType === 'number' || fieldName === 'age') {
    return <HashtagIcon className="h-5 w-5 text-current" />
  }
  if (inputType === 'date' || fieldName.includes('Date')) {
    return <CalendarIcon className="h-5 w-5 text-current" />
  }
  return <ChatBubbleLeftRightIcon className="h-5 w-5 text-current" /> // No "Aa" icon in hero icons
}

// I use unknown[] for flexibility with react-querybuilder's option types
// The library can return various option formats, so I decided use type guards to narrow
interface FieldSelectorDropdownProps {
  options: unknown[]
  recentFieldOptions: unknown[]
  filteredOptions: unknown[]
  recentFields: string[]
  hoveredField: string | null
  onHoveredFieldChange: (field: string | null) => void
  onFieldSelect: (fieldName: string) => void
  isField: (option: unknown) => option is FullField
  searchTerm: string
  onSearchTermChange: (term: string) => void
  selectedCategory: string
  onSelectedCategoryChange: (category: string) => void
}

// Created 3-panel dropdown matching Mixpanel's field selector design
// Left: Categories, Center: Fields list, Right: Field description
// This provides context and helps users understand what they're selecting
export default function FieldSelectorDropdown({
  options,
  recentFieldOptions,
  filteredOptions,
  recentFields,
  hoveredField,
  onHoveredFieldChange,
  onFieldSelect,
  isField,
  searchTerm,
  onSearchTermChange,
  selectedCategory,
  onSelectedCategoryChange,
}: FieldSelectorDropdownProps) {
  return (
    <div
      className="bg-background absolute z-50 mt-1 flex flex-col overflow-auto rounded-md border border-gray-200 shadow-lg"
      style={{
        width: '700px',
        minHeight: '64px',
        maxHeight: 'min(410px, calc(100vh - 100px))',
      }}
    >
      <SearchBar
        value={searchTerm}
        onChange={onSearchTermChange}
        placeholder="Search..."
      />

      <div className="flex min-h-0 flex-1">
        {/* Left Panel - Categories */}
        <div className="w-32 border-r border-gray-200 bg-white p-2">
          <RadioGroup
            value={selectedCategory}
            onChange={onSelectedCategoryChange}
          >
            {categories.map((category) => (
              <Radio
                key={category.id}
                value={category.id}
                className={({ checked }) =>
                  `hover:bg-blue-3 hover:text-blue-1 flex w-full cursor-pointer items-center gap-2 rounded px-3 py-1.5 text-left text-sm font-medium ${
                    checked
                      ? 'bg-blue-3 text-blue-1 font-medium'
                      : 'text-text-secondary font-medium'
                  }`
                }
              >
                {category.icon}
                {category.name}
              </Radio>
            ))}
          </RadioGroup>
        </div>

        {/* Center Panel - Fields with Recents section */}
        <div className="max-h-80 flex-1 overflow-y-auto bg-white p-2">
          {recentFieldOptions.length > 0 && (
            <>
              <div className="mb-3">
                <h3 className="text-text-muted mb-2 px-2 text-[10px] font-bold tracking-wider">
                  Recents
                </h3>
                <div className="space-y-1">
                  {recentFieldOptions.map((option) => {
                    const field = isField(option) ? option : null
                    if (!field) return null // Skip non-field options
                    return (
                      <div
                        key={field.name}
                        className="hover:bg-blue-3 hover:text-blue-1 text-text-primary flex cursor-pointer items-center gap-2 rounded px-2 py-1.5"
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          lineHeight: 'normal',
                        }}
                        onMouseEnter={() =>
                          onHoveredFieldChange(field ? field.name : '')
                        }
                        onClick={() => field && onFieldSelect(field.name)}
                      >
                        {field && getFieldIcon(field.name, field.inputType)}
                        {field.label}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="my-1 border-t border-gray-200"></div>
            </>
          )}

          <div>
            <h3 className="text-text-muted mb-1 p-2 text-xs font-medium tracking-wider">
              All Properties
            </h3>
            <div className="space-y-1">
              {filteredOptions.map((option) => {
                const field = isField(option) ? option : null
                if (!field) return null
                return (
                  <div
                    key={field.name}
                    className="hover:bg-blue-3 hover:text-blue-1 text-text-primary flex cursor-pointer items-center gap-2 rounded px-2 py-1.5"
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      lineHeight: 'normal',
                    }}
                    onMouseEnter={() =>
                      onHoveredFieldChange(field ? field.name : '')
                    }
                    onClick={() => field && onFieldSelect(field.name)}
                  >
                    {field && getFieldIcon(field.name, field.inputType)}
                    {field.label}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Panel - Field description and metadata */}
        <div
          className="flex h-full w-70 flex-col border-l border-gray-200 bg-white"
          style={{ width: '280px' }}
        >
          {hoveredField && fieldDescriptions[hoveredField] ? (
            <>
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="shrink-0">
                    {(() => {
                      const field = options.find(
                        (opt) => isField(opt) && opt.name === hoveredField
                      )
                      return field && isField(field)
                        ? getFieldIcon(field.name, field.inputType)
                        : null
                    })()}
                  </div>
                  <div className="flex-1">
                    <div className="text-text-primary text-sm font-medium">
                      <span className="text-text-secondary">User&nbsp;▸ </span>
                      <span>
                        {(() => {
                          const field = options.find(
                            (opt) => isField(opt) && opt.name === hoveredField
                          )
                          return field && isField(field) ? field.label : ''
                        })()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {/* Show "Recently used" banner if field is in recent list */}
                {recentFields.includes(hoveredField) && (
                  <div
                    className="mb-4 flex items-center gap-2 rounded-md bg-green-100 px-3 py-2 text-xs"
                    style={{
                      backgroundColor: 'rgba(33, 148, 100, 0.1)',
                      color: 'var(--green1)',
                    }}
                  >
                    <ClockIcon className="h-4 w-4" />
                    <span>Recently used by you</span>
                  </div>
                )}

                <div className="mb-4">
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {fieldDescriptions[hoveredField]}
                  </p>
                </div>

                <div className="my-4 border-t border-gray-200"></div>

                <div className="space-y-3">
                  <div>
                    <div className="text-text-muted mb-1 text-xs font-medium tracking-wider uppercase">
                      Example
                    </div>
                    <div className="text-text-primary rounded px-2 py-1 text-sm">
                      {hoveredField === 'firstName' && 'John'}
                      {hoveredField === 'lastName' && 'Doe'}
                      {hoveredField === 'age' && '25'}
                      {hoveredField === 'email' && 'john@example.com'}
                      {hoveredField === 'signupDate' && '2023-01-15'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Static Metrics */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <ChartPieIcon className="text-text-muted h-4 w-4" />
                      <span className="text-text-muted text-sm">-</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BoltIcon className="text-text-secondary h-4 w-4" />
                      <span className="text-text-primary text-sm font-medium">
                        5
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center p-4">
              <div className="text-text-muted text-center">
                <p className="text-sm">
                  Hover over a property to see its description
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
