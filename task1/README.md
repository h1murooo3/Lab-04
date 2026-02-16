# Lab 4.1: Event Handling — Form & Validation

## Student Information
- **Student Name:** [Mazat Yersultan]
- **Date:** 17.02.2026

## Overview
This project implements a user registration form with real-time validation, demonstrating event handling patterns from React Chapter 4.

## Event Handling Approach

### Controlled Components
All form inputs use the controlled component pattern:
- Each input has a `value` prop bound to React state
- Each input has an `onChange` handler that updates state
- State changes trigger re-renders with new values

### Inline Event Handlers
Following Chapter 4 guidelines, onChange handlers use inline arrow functions:
```jsx
onChange={(e) => {
  const value = e.target.value
  setName(value)
  setNameError(validateName(value))
}}
```

### Synthetic Event Objects
The form submission handler uses React's synthetic event object:
- `e.preventDefault()` prevents default form submission
- `e.target.value` accesses input values
- Provides consistent interface across browsers

### Validation Strategy
- **On Change**: Validation runs immediately when user types (real-time feedback)
- **On Submit**: All fields validated before submission
- **Error Display**: Errors shown below each field using conditional rendering

## Component Structure

### RegistrationForm Component
- **State Management**: Uses `useState` for form fields and errors
- **Validation Functions**: Three separate validation functions (validateName, validateEmail, validateAge)
- **Event Handlers**: Inline onChange handlers, onSubmit handler with preventDefault

## Requirements Met

✅ **Task 1 - Form Structure (15 points)**
- Three inputs with `value`/`onChange` (8 points)
- `useState` for fields (4 points)
- Form element with submit button (3 points)

✅ **Task 2 - Validation (20 points)**
- Three validation functions (10 points)
- Validation on change (6 points)
- Error display (4 points)

✅ **Task 3 - Submission (15 points)**
- `onSubmit` handler with `preventDefault` (8 points)
- Validation on submit (4 points)
- Success message (3 points)

## Running the Project

```bash
cd task1
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Key Concepts Demonstrated

1. **Declarative Event Handling**: Events declared in JSX, not attached imperatively
2. **Synthetic Events**: React's wrapper around native browser events
3. **Controlled Components**: Form inputs controlled by React state
4. **Inline Handlers**: Arrow functions defined directly in JSX
5. **Event Prevention**: Using `preventDefault()` to stop default form submission

