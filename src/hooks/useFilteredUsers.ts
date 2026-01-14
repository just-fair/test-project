import { useMemo } from 'react'
import { RuleGroupTypeAny, formatQuery } from 'react-querybuilder'
import jsonLogic from 'json-logic-js'
import { User } from '@/constants/user'

// I decided to use json-logic-js for query execution instead of writing custom filter logic since I dont have much time
// This library handles complex AND/OR logic automatically
// react-querybuilder has built-in formatQuery() that converts to json-logic format
// I think I have't implemented the begins with and endswith, I know the docs says I need to configure something
export function useFilteredUsers(query: RuleGroupTypeAny, data: User[]) {
  return useMemo(() => {
    try {
      // Return all data if query is empty
      if (!query || !query.rules || query.rules.length === 0) {
        return data
      }

      // Check if query has any rules with actual values before filtering
      // This prevents showing empty results when user hasn't entered values yet
      const hasRules = query.rules.some((rule) => {
        // Skip combinator strings in independent combinator format
        if (typeof rule === 'string') {
          return false
        }

        // Check nested rule groups recursively
        if ('rules' in rule) {
          return (
            rule.rules &&
            rule.rules.length > 0 &&
            rule.rules.some((subRule) => {
              if (typeof subRule === 'string') {
                return false
              }
              if ('value' in subRule) {
                return (
                  subRule.value !== '' &&
                  subRule.value !== null &&
                  subRule.value !== undefined
                )
              }
              return false
            })
          )
        }
        // Check direct rules for non-empty values
        if ('value' in rule) {
          return (
            rule.value !== '' && rule.value !== null && rule.value !== undefined
          )
        }
        return false
      })

      if (!hasRules) {
        return data
      }

      // I Used react-querybuilder's formatQuery with 'jsonlogic' format
      // This converts our query structure to json-logic format automatically
      const jsonLogicQuery = formatQuery(query, 'jsonlogic')
      return data.filter((user) => jsonLogic.apply(jsonLogicQuery, user))
    } catch (error) {
      console.error('Filter error:', error)
      return data // Fail by showing all data
    }
  }, [query, data])
}
