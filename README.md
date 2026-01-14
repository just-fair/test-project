# Mixpanel-Style Query Builder

A Next.js application featuring a Mixpanel-inspired query builder for filtering user data with complex AND/OR logic.

## What I Built

### Tech Stack

- **Next.js 15** with TypeScript
- **Tailwind CSS** for styling
- **react-querybuilder** - Core query builder library
- **HeadlessUI** - Opensource UI component library
- **json-logic-js** - Query execution engine (dont have much time time to implement my own logic)
- **Heroicons** - Icon library

### Features Implemented

- ✅ Mixpanel-style UI matching their design system (not exacly, I tried to finish what I can do in a week)
- ✅ Independent AND/OR combinators between rules
- ✅ Single nested rule groups to match mixpanel filter box structure
- ✅ 3-panel field selector (Categories, Fields, Description)
- ✅ Recent fields tracking with localStorage
- ✅ Real-time filtering with json-logic-js
- ✅ Custom components for all query builder elements
- ✅ Type-safe implementation (newbie in TS)
- ✅ Tried to use Inline combinators for rules, toggle buttons for groups

### Components Created

- `QueryBuilder.tsx` - Main component
- `CustomFieldSelector.tsx` - Field dropdown with recent fields
- `FieldSelectorDropdown.tsx` - 3-panel field selector UI
- `CustomOperatorSelector.tsx` - Operator dropdown (Is, Is not, etc.)
- `CustomValueEditor.tsx` - Value input with type-aware inputs
- `InlineRuleCombinator.tsx` - Inline AND/OR dropdown for rules
- `CombinatorToggle.tsx` - Toggle button for group-level combinators
- `AddRuleAction.tsx` - Add rule button
- `AddGroupAction.tsx` - Add group with Clear/Save buttons
- `ActionButton.tsx` - Reusable button component
- `SearchBar.tsx` - Reusable search input
- `Table.tsx` - Results table

### Custom Hooks

- `useRuleManagement.ts` - Handles adding rules to nested groups
- `useFilteredUsers.ts` - Executes queries and filters data

## Developer Notes

### Background

Built while learning Next.js, TypeScript, and Tailwind CSS with rusty React skills. Succeeded (for me, I think it's a win) by breaking down problems, reading documentation thoroughly, and testing frequently.

### Logical Decisions

#### 1. Independent Combinators (RuleGroupTypeIC)

**Why**: Mixpanel allows each AND/OR to work independently. IC(Independen Combinators) format stores combinators as strings: `[rule, 'and', rule, 'or', rule]`

#### 2. json-logic-js for Query Execution

**Why**: react-querybuilder has built-in `formatQuery()` to format query in different types. This avoids reinventing the wheel and handles complex nested logic automatically.

#### 3. Path-Based Component Selection

**Why**: Path length determines combinator type - toggle button for groups (path ≤ 1), inline dropdown for rules (path > 1).

#### 4. localStorage for Recent Fields

**Why**: Improves UX by storing recent used fields for quick access.

#### 5. Type Guards (isField, isOptionGroup)

**Why**: react-querybuilder returns various option formats. Type guards safely narrow types and filter unwanted formats.

#### 6. Deep Cloning Query State

**Why**: React requires immutable updates. `JSON.parse(JSON.stringify(query))` prevents state mutation bugs.

#### 7. Empty Value Checking

**Why**: Show all data when rules exist but have no values yet, instead of empty results.

#### 8. Conditional Button Visibility

**Why**: "Filter" only in groups, "Group/Clear all/Save as" only at root - matches Mixpanel's UX.

#### 9. Operator Label Mapping

**Why**: Map symbols to readable labels (= → "Is") for better UX.

#### 10. Custom Hooks for Logic Separation

**Why**: Extract complex logic from UI components for better maintainability and testability.

#### 11. Reusable Components

**Why**: Created `ActionButton` and `SearchBar` to avoid code duplication and maintain consistency.

### Problems Encountered & Solutions

**TypeScript Errors**: Read library's type definitions, created type guards, used `FullField` and `FullOption` types.

**Inline Combinators**: Used DevTools to study DOM structure, still not solved though.

**Nested Groups**: Created `useRuleManagement` hook, used path array to navigate (`[0, 2]` = `rules[0].rules[2]`).

**Recent Fields**: Used localStorage with SSR safety checks and try-catch for unavailable storage.

**Empty Results**: Added logic to check if rules have actual values before filtering.

### Learning Approach

1. Read documentation first (react-querybuilder, HeadlessUI, NextJS)
2. Build one component at a time
3. Let TypeScript guide me - errors show what I misunderstood
4. Use DevTools to understand library's DOM structure
5. Create reusable components (`ActionButton`, `SearchBar`)
6. Extract complex logic into custom hooks
