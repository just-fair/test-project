import { Listbox, ListboxButton, ListboxOptions } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { FieldSelectorProps, FullField } from 'react-querybuilder'
import { useState, useEffect } from 'react'
import FieldSelectorDropdown from '../QueryBuilder/FieldSelector/FieldSelectorDropdown'

// Store recent fields in localStorage
// Users can quickly access their most-used fields, matching Mixpanel's behavior
const RECENT_FIELDS_KEY = 'querybuilder-recent-fields'

const getRecentFields = (): string[] => {
  if (typeof window === 'undefined') return [] // SSR safety check
  try {
    const stored = localStorage.getItem(RECENT_FIELDS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const saveRecentFields = (fields: string[]) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(RECENT_FIELDS_KEY, JSON.stringify(fields))
  } catch (error) {
    console.log(error)
  }
}

export default function CustomFieldSelector({
  options,
  value,
  handleOnChange,
}: FieldSelectorProps) {
  // Use type guard to filter out OptionGroups from react-querybuilder options
  // The library can return OptionGroups which don't have name/label properties
  // We check for 'options' property to distinguish groups from fields
  const isField = (option: unknown): option is FullField => {
    return (
      typeof option === 'object' &&
      option !== null &&
      'name' in option &&
      'label' in option &&
      !('options' in option) // OptionGroups have 'options' property
    )
  }

  const selectedField = options.find(
    (opt) => isField(opt) && opt.name === value
  )
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [hoveredField, setHoveredField] = useState<string | null>(null)
  const [recentFields, setRecentFields] = useState<string[]>([])

  // Load recent fields on mount
  useEffect(() => {
    setRecentFields(getRecentFields())
  }, [])

  // Update recent fields on selection
  // Move selected field to top and limit to 5 most recent
  const handleFieldSelect = (fieldName: string) => {
    handleOnChange(fieldName)

    const updatedRecent = [
      fieldName,
      ...recentFields.filter((f) => f !== fieldName),
    ].slice(0, 5) // Keep only top 5
    setRecentFields(updatedRecent)
    saveRecentFields(updatedRecent)
  }

  // Filter options based on search term and category
  const filteredOptions = options.filter(
    (option) =>
      isField(option) &&
      option.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'all' || selectedCategory === 'users')
  )

  // Get recent field options that match current search
  // Limit to 3 to keep the UI clean
  const recentFieldOptions = recentFields
    .map((fieldName) =>
      options.find((opt) => isField(opt) && opt.name === fieldName)
    )
    .filter(Boolean)
    .filter(
      (option) =>
        isField(option) &&
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, 3)

  return (
    <div className="relative">
      <Listbox value={value} onChange={handleOnChange}>
        <ListboxButton className="data-open:border-blue-1 bg-bg-secondary hover:bg-background hover:border-blue-1 hover:text-blue-1 data-open:text-blue-1 flex max-h-8 min-w-30 items-center gap-2 rounded-md border border-transparent px-3 py-2 text-sm">
          <span className="text-text-secondary">User&nbsp;▸</span>
          <span className="font-semibold">
            {selectedField?.label || 'Select field'}
          </span>
          <ChevronDownIcon className="text-text-muted ml-auto h-4 w-4" />
        </ListboxButton>

        <ListboxOptions>
          <FieldSelectorDropdown
            options={options}
            recentFieldOptions={recentFieldOptions}
            filteredOptions={filteredOptions}
            recentFields={recentFields}
            hoveredField={hoveredField}
            onHoveredFieldChange={setHoveredField}
            onFieldSelect={handleFieldSelect}
            isField={isField}
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onSelectedCategoryChange={setSelectedCategory}
          />
        </ListboxOptions>
      </Listbox>
    </div>
  )
}
