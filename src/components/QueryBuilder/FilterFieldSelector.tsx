import { useState, useEffect } from 'react'
import { FullField } from 'react-querybuilder'
import FieldSelectorDropdown from './FieldSelector/FieldSelectorDropdown'
import { fields } from '@/constants/fields'

const RECENT_FIELDS_KEY = 'querybuilder-recent-fields'

// Get recent fields from localStorage
const getRecentFields = (): string[] => {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(RECENT_FIELDS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

// Save recent fields to localStorage
const saveRecentFields = (fields: string[]) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(RECENT_FIELDS_KEY, JSON.stringify(fields))
  } catch {
    // Ignore errors
  }
}

interface FilterFieldSelectorProps {
  onFieldSelect: (fieldName: string) => void
  onClose: () => void
  buttonRef?: React.RefObject<HTMLElement>
}

export default function FilterFieldSelector({
  onFieldSelect,
  onClose,
  buttonRef,
}: FilterFieldSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [hoveredField, setHoveredField] = useState<string | null>(null)
  const [recentFields, setRecentFields] = useState<string[]>([])

  const isField = (option: unknown): option is FullField => {
    return (
      typeof option === 'object' &&
      option !== null &&
      'name' in option &&
      'label' in option &&
      !('options' in option)
    )
  }

  // Load recent fields on mount
  useEffect(() => {
    setRecentFields(getRecentFields())
  }, [])

  // Handle field selection and update recent fields
  const handleFieldSelect = (fieldName: string) => {
    const updatedRecent = [
      fieldName,
      ...recentFields.filter((f) => f !== fieldName),
    ].slice(0, 5)
    setRecentFields(updatedRecent)
    saveRecentFields(updatedRecent)

    onFieldSelect(fieldName)
    onClose()
  }

  const filteredOptions = fields.filter(
    (option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'all' || selectedCategory === 'users')
  )

  // Get recent field options
  const recentFieldOptions = recentFields
    .map((fieldName) => fields.find((opt) => opt.name === fieldName))
    .filter(
      (option): option is { name: string; label: string; inputType: string } =>
        option !== undefined
    )
    .filter((option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, 3)

  return (
    <FieldSelectorDropdown
      options={fields}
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
  )
}
