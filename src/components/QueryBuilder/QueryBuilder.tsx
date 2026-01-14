'use client'

import { useEffect, useState } from 'react'
import {
  Field,
  QueryBuilder,
  RuleGroupTypeIC,
  RuleGroupTypeAny,
  ActionProps,
  CombinatorSelectorProps,
} from 'react-querybuilder'
import CustomFieldSelector from '../QueryBuilder/CustomFieldSelector'
import AddRuleAction from './AddRuleAction'
import AddGroupAction from './AddGroupAction'
import CustomOperatorSelector from './CustomOperatorSelector'
import InlineRuleCombinator from './InlineRuleCombinator'
import CombinatorToggle from './CombinatorToggle'
import CustomValueEditor from './CustomValueEditor'
import Table from '../common/Table'
import dummyData from '../../data/users.json'
import { useRuleManagement } from '../../hooks/useRuleManagement'
import { useFilteredUsers } from '../../hooks/useFilteredUsers'
import { fields } from '@/constants/fields'

// Decided to use RuleGroupTypeIC (Independent Combinators) instead of standard RuleGroupType
// This allows each AND/OR to work independently between rules, matching Mixpanel's behavior
// In IC format, combinators are stored as strings in the rules array: [rule, 'and', rule, 'or', rule]
const initialQuery: RuleGroupTypeIC = {
  rules: [
    {
      rules: [],
    },
  ],
}

export default function CustomQueryBuilder() {
  const [query, setQuery] = useState<RuleGroupTypeIC>(initialQuery)
  const [isClient, setIsClient] = useState(false)

  // Type compatibility wrapper for react-querybuilder
  // The library uses RuleGroupTypeAny internally but we need RuleGroupTypeIC for independent combinators
  const setQueryWrapper = (newQuery: RuleGroupTypeAny) => {
    setQuery(newQuery as RuleGroupTypeIC)
  }

  const { handleFieldSelect } = useRuleManagement(query, setQueryWrapper)
  const filteredUsers = useFilteredUsers(query, dummyData)

  // Wrap AddRuleAction to inject field selection handler from our custom hook
  const CustomAddRuleAction = (props: ActionProps) => (
    <AddRuleAction path={props.path} onFieldSelect={handleFieldSelect} />
  )

  // Wrap AddGroupAction to inject clear all functionality
  const CustomAddGroupActionWithButtons = (props: ActionProps) => (
    <AddGroupAction
      path={props.path}
      handleOnClick={props.handleOnClick}
      onClearAll={() => setQuery(initialQuery)}
    />
  )

  // I use different combinator components based on nesting level
  // This solves the challenge of having both toggle buttons (between groups) and inline dropdowns (between rules)
  // Path length indicates nesting: <= 1 is group-level, > 1 is rule-level
  const CustomCombinatorSelector = (props: CombinatorSelectorProps) => {
    const isGroupLevel = props.path && props.path.length <= 1
    if (isGroupLevel) {
      return <CombinatorToggle {...props} />
    }
    return <InlineRuleCombinator {...props} />
  }

  const controlElements = {
    fieldSelector: CustomFieldSelector,
    operatorSelector: CustomOperatorSelector,
    combinatorSelector: CustomCombinatorSelector,
    valueEditor: CustomValueEditor,
    addRuleAction: CustomAddRuleAction,
    addGroupAction: CustomAddGroupActionWithButtons,
  }

  // Client-side only rendering to avoid hydration issues with localStorage (recent fields)
  // since react-querybuilder created id for its component in SSR and Client-side render
  // this will result in mismatch (the hydration issue)
  useEffect(() => {
    setIsClient(true)
    if (!query.rules || query.rules.length === 0) {
      setQuery(initialQuery)
    }
  }, [])

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <div className="py-6">
          <h1 className="text-text-primary mb-2 text-2xl font-semibold">
            Users
          </h1>
          <p className="text-text-secondary">{`${filteredUsers.length} Users`}</p>
        </div>

        <div className="px-0 py-4">
          {isClient && (
            <QueryBuilder
              fields={fields}
              query={query}
              onQueryChange={setQuery}
              controlElements={controlElements}
              showCombinatorsBetweenRules={true} // Required for independent combinators to render between rules
              enableDragAndDrop={false} // Disabled (dont have much time to implement DND)
            />
          )}
        </div>

        <Table users={filteredUsers} />
      </div>
    </div>
  )
}
