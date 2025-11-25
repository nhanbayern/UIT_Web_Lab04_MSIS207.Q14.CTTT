# Lab 4: React Intermediate

**Student ID:** 23521084  
**Course:** Web Development - MSIS207.Q14.CTTT  
**Instructor:** MSc. Tran Vinh Khiem

## Overview

This project demonstrates comprehensive implementation of React intermediate concepts including hooks, routing, state management, and custom logic abstraction. The application serves as a practical reference for modern React development patterns following industry best practices.

## Technical Stack

- **Framework:** React 18.2.0
- **Build Tool:** Vite 5.0.8
- **Routing:** React Router v6.20.0
- **HTTP Client:** Axios 1.6.2
- **Language:** JavaScript (ES6+)

## Implemented Features

### 1. useEffect Hook

- External system synchronization (ChatRoom connection/disconnection)
- Timer management with setInterval cleanup
- Dependency array strategy and cleanup patterns
- Memory leak prevention with AbortController

### 2. useRef Hook

- DOM element access and manipulation (FocusInput)
- Mutable value persistence without re-renders (Stopwatch)
- Performance optimization for high-frequency updates (MouseTracker)

### 3. Advanced Data Fetching

- Native fetch API vs axios comparison
- Three-state pattern (loading, error, success)
- Real API integration with JSONPlaceholder
- Request cancellation with AbortController

### 4. Form Architecture

- Controlled components with state management
- Uncontrolled components with FormData API
- Validation strategies (inline, on-submit, HTML5)
- Form submission handling with preventDefault

### 5. React Router v6

- Modern createBrowserRouter pattern
- Dynamic routes with useParams
- Query string management with useSearchParams
- Protected routes with authentication
- Nested routes with Outlet component

### 6. Context API

- Global state management (AuthContext, ThemeContext)
- Provider pattern implementation
- Custom context hooks (useAuth, useTheme)
- Prop drilling solution without external libraries

### 7. Custom Hooks

- useFetch: Reusable data fetching with automatic cleanup
- useLocalStorage: State persistence with localStorage synchronization
- Logic abstraction following single responsibility principle

### 8. Enhanced Dashboard System

- Multi-user authentication (7 employee roles)
- Role-based access control (RBAC)
- Protected dashboard routes (admin-only access)
- Business intelligence reports (Business, Revenue, Tax)
- Dynamic user profiles with routing

## Installation

```bash
# Navigate to project directory
cd 23521084_Lab04_WebDevelopments

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
23521084_Lab04_WebDevelopments/
├── src/
│   ├── components/
│   │   ├── Section1_useEffect.jsx
│   │   ├── Section2_useRef.jsx
│   │   ├── Section3_DataFetching.jsx
│   │   ├── Section4_Forms.jsx
│   │   ├── Section5_Router.jsx
│   │   └── Section6_7_Demos.jsx
│   ├── contexts/
│   │   └── AppContext.jsx
│   ├── hooks/
│   │   └── customHooks.js
│   ├── router.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## Application Routes

### Main Application Routes

- `/` - Home page with navigation menu
- `/about` - About page
- `/users` - Employee directory (7 employees)
- `/users/:username` - Dynamic employee profile
- `/search` - Search functionality with query parameters
- `/login` - Authentication page
- `/dashboard/*` - Protected admin dashboard

### Demonstration Routes

- `/demos/useeffect` - useEffect hook demonstrations
- `/demos/useref` - useRef hook demonstrations
- `/demos/datafetching` - Data fetching patterns comparison
- `/demos/forms` - Form architecture comparison
- `/demos/theme` - Context API theme switching
- `/demos/usefetch` - Custom useFetch hook
- `/demos/localstorage` - Custom useLocalStorage hook

## Authentication System

### Employee Accounts

The system includes 7 pre-configured employee accounts with role-based permissions:

| Username  | Password | Role              | Permissions                  |
| --------- | -------- | ----------------- | ---------------------------- |
| admin     | password | Administrator     | All permissions + dashboard  |
| ceo       | ceo123   | CEO               | All permissions              |
| ketoan    | kt123    | Chief Accountant  | finance, tax, revenue        |
| kinhdoanh | kd123    | Sales Manager     | business, revenue, customers |
| nhansu    | ns123    | HR Manager        | hr, employees                |
| marketing | mk123    | Marketing Manager | marketing, business          |
| it        | it123    | IT Manager        | tech, system                 |

**Note:** Only the `admin` account has access to the dashboard reports.

## Key Architectural Patterns

### 1. Component-Based Architecture

All UI elements are encapsulated in functional components with clear separation of concerns.

### 2. Hook-Based State Management

- `useState` for component-level state
- `useEffect` for side effects and synchronization
- `useRef` for DOM access and mutable values
- `useContext` for global state access
- Custom hooks for reusable logic

### 3. Declarative Routing

Modern React Router v6 pattern with data-driven route configuration.

### 4. Protected Routes Pattern

Authentication checks at route level preventing unauthorized access.

### 5. Context Provider Pattern

Global state managed through React Context API without external dependencies.

## Development Guidelines

### Code Quality Standards

- Functional components with hooks (no class components)
- Proper cleanup in useEffect to prevent memory leaks
- AbortController for cancellable async operations
- Descriptive variable and function names
- Comments linking implementations to lab requirements

### Performance Considerations

- useRef for high-frequency updates avoiding re-renders
- Separate contexts for independent concerns
- Lazy loading for route components
- Memoization where appropriate

### Error Handling

- Try-catch blocks for async operations
- Error state management in data fetching
- 404 error page for undefined routes
- Form validation with user feedback

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript support required
- localStorage API support

## Known Limitations

- Authentication state stored in memory (resets on page refresh)
- No server-side implementation (frontend-only demo)
- Mock data for dashboard reports
- No persistent database

## Future Enhancements

- Backend API integration
- Persistent authentication with JWT
- Real-time data synchronization
- Unit and integration testing
- TypeScript migration
- Advanced state management (Zustand/Redux)
- Server-side rendering (Next.js)

## References

- React Official Documentation: https://react.dev/
- React Router Documentation: https://reactrouter.com/
- Vite Documentation: https://vitejs.dev/

## License

This project is created for educational purposes as part of the Web Development course at UIT.

---

**Report Date:** November 25, 2025  
**Lab Completion Status:** All 7 sections fully implemented and tested
