import { useState } from 'react'
import { RuleGroupTypeAny } from 'react-querybuilder'

// Extract rule management logic into a custom hook for reusability also component file is too crowded
// This hook handles the complex logic of adding rules to nested groups
// Since filter button needs to select fields first before createing the rule, mixpanel refernce
export function useRuleManagement(
  query: RuleGroupTypeAny,
  setQuery: (query: RuleGroupTypeAny) => void
) {
  const [pendingRuleGroupPath, setPendingRuleGroupPath] = useState<
    number[] | null
  >(null)

  const handleFieldSelect = (fieldName: string, ruleGroupPath: number[]) => {
    // Deep clone query to avoid mutating state directly
    const updatedQuery = JSON.parse(JSON.stringify(query))
    let targetGroup = updatedQuery

    // Navigate to the target rule group using the path array
    // Path is like [0, 2] meaning rules[0].rules[2]
    for (const index of ruleGroupPath) {
      if (
        targetGroup.rules &&
        targetGroup.rules[index] &&
        'rules' in targetGroup.rules[index]
      ) {
        targetGroup = targetGroup.rules[index] as RuleGroupTypeAny
      }
    }

    // Create new rule with default operator and empty value
    const newRule = {
      id: `rule-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      field: fieldName,
      operator: '=',
      value: '',
    }

    if (!targetGroup.rules) {
      targetGroup.rules = []
    }

    // For RuleGroupTypeIC, add combinator string before new rule
    // This is required for independent combinators format
    // Format: [rule, 'and', rule, 'or', rule]
    if (targetGroup.rules.length > 0) {
      targetGroup.rules.push('and')
    }

    targetGroup.rules.push(newRule)

    setQuery(updatedQuery)
    setPendingRuleGroupPath(null)
  }

  return {
    pendingRuleGroupPath,
    setPendingRuleGroupPath,
    handleFieldSelect,
  }
}
