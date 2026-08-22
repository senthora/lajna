## Overview

The frontend is organized **by feature**, not by technical layers.

Each feature owns:

- UI components
- application logic

Shared infrastructure, reusable UI, and shared logic live in top-level modules.

**Project layout:**

```text
src/
  api/         # shared data access
  features/    # feature modules
  components/  # shared UI components
  hooks/       # shared reusable hooks (stateful logic)
  utils/       # shared pure utility functions
  App.tsx      # root UI
  main.tsx     # application bootstrap
```

## Styling

Frontend uses **CSS Modules** for component-level styling.

**Rules**

- Styles must be defined in `<component>.module.css`
- Components must import their styles explicitly
- Global CSS (`index.css`) is limited to base and reset styles
- Shared styling should be implemented through reusable components, not global classes

**Example**

```text
Button.tsx
Button.module.css
```

## Structure

### `api/`

Shared module for accessing external data sources.

**Responsibilities**

- Perform HTTP requests (e.g. `fetch`)
- Load external data (e.g., GeoJSON)
- Parse responses (e.g., JSON)

**Rules**

- All external data access should be centralized and reusable

### `components/`

Shared UI components are used across multiple features.

**Responsibilities**

- Provide reusable UI components
- Define application layout
- Implement shared navigation

**Rules**

- Components must remain presentation-focused
- Components must not contain business logic
- Components receive data via props
- Components must not import from `features/`

### `features/`

Feature modules represent application-bounded contexts.
Each feature contains UI components, state managed through hooks, and domain logic implemented as pure functions.

**Responsibilities**

- Define feature UI
- Implement feature state and application logic
- Integrate with the data access layer when needed

**Rules**

- All feature code must live inside its feature directory
- Features must not depend on other features
- External code must interact with a feature only through its public API (`features/<feature>/index.ts`)
- Deep imports into feature internals are not allowed

### `hooks/`

Shared React hooks provide reusable application behavior across features.

**Responsibilities**

- Encapsulate reusable stateful logic
- Implement cross-feature behaviors (e.g., polling, delayed loading)
- Coordinate UI behavior without rendering UI

**Rules**

- Hooks must not import from `features/`
- Hooks may use other hooks and utilities
- Hooks must be reusable across multiple features

### `utils/`

Shared pure utility functions used across the application.

**Responsibilities**

- Provide reusable, stateless logic
- Implement formatting, calculations, and data transformations

**Rules**

- Utilities must be pure (no side effects)
- Utilities must not use React or hooks
- Utilities must not import from `features/` or `components/`
- Utilities must be framework-agnostic where possible

### `App.tsx`

Root application component.

**Responsibilities**

- Define the global application layout
- Render feature pages
- Compose shared layout components
- Provide application-wide providers

### `main.tsx`

Application entry point.

**Responsibilities**

- Initialize the React application
- Mount `App` to the DOM
- Initialize global providers

## Imports

**Rules**

- A module is imported through its `index.ts`, never through an internal file path
- Applies to `api/`, `components/`, `hooks/`, `utils/`, and `features/<feature>/`

## Dependencies

Allowed module dependencies:

```text
features/   → api/
features/   → components/
features/   → hooks/
features/   → utils/

App.tsx     → features/
App.tsx     → components/

main.tsx    → App.tsx
```

**Rules**

- Features must not depend on other features
- Shared components must not import from `features/`
- Hooks and utilities must not depend on `features/`
