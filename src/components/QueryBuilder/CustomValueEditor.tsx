import type { ValueEditorProps } from 'react-querybuilder'

export default function CustomValueEditor(props: ValueEditorProps) {
  const { value, handleOnChange, fieldData, operator } = props

  return (
    <input
      type={fieldData.inputType || 'text'}
      value={value || ''}
      onChange={(e) => handleOnChange(e.target.value)}
      placeholder=""
      className="bg-bg-secondary hover:bg-background hover:border-blue-1 focus:border-blue-1 focus:bg-background focus:ring-blue-1 max-h-8 rounded-md border border-transparent px-3 py-2 text-sm transition-colors focus:ring-2 focus:outline-none"
    />
  )
}
