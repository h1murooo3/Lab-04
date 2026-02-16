# Lab 4.2: Refactoring - ArticleList, ArticleItem, AddArticle

## Student Information
- **Student Name:** [Mazat Yersultan]
- **Date:** 17.02.2026

## Overview
This project demonstrates refactoring a monolithic component into smaller, reusable components following React Chapter 5 patterns.

## Refactoring Approach

### Component Responsibilities

#### ArticleManager (Parent Component)
- **Responsibility**: Manages articles state and coordinates child components
- **State**: Articles array, form inputs (title, summary)
- **Handlers**: onClickAdd, onClickRemove
- **Pattern**: Container component that passes data and handlers as props

#### AddArticle Component
- **Responsibility**: Handles form inputs for adding new articles
- **Props**: name, title, summary, onChangeTitle, onChangeSummary, onClickAdd
- **Pattern**: Presentational component, receives all data via props

#### ArticleList Component
- **Responsibility**: Renders list of articles
- **Props**: articles array, onClickRemove handler
- **Pattern**: List container component that maps over data

#### ArticleItem Component
- **Responsibility**: Displays individual article with toggle functionality
- **Props**: article object, onClickRemove handler
- **State**: Local `isOpened` state for expansion (moved from parent)
- **Pattern**: Self-contained component with local state management

### Key Refactoring Decisions

1. **State Localization**: Moved `isOpened` state from parent's `article.display` to `ArticleItem`'s local `useState`
   - **Benefit**: Better performance, each item manages its own state
   - **Reference**: Ch. 5 examples for component managing its own display state

2. **Component Extraction**: Broke down monolithic JSX into separate components
   - **Benefit**: Reusability, maintainability, single responsibility principle

3. **Props Passing**: Data and handlers passed down from parent to children
   - **Benefit**: Clear data flow, easy to trace state changes

## Component Structure

```
ArticleManager (container)
├── AddArticle (form inputs)
└── ArticleList (list container)
    └── ArticleItem[] (individual items with local state)
```

## Requirements Met

✅ **Task 1 - Monolithic Component (10 points)**
- Working monolithic component with articles state (5 points)
- Form inputs (3 points)
- List with toggle/remove (2 points)

✅ **Task 2 - AddArticle (10 points)**
- AddArticle component with correct props (6 points)
- Integrated in ArticleManager (4 points)

✅ **Task 3 - ArticleList/Item (20 points)**
- ArticleList component (6 points)
- ArticleItem component with local state (10 points)
- ArticleManager updated (4 points)

## Running the Project

```bash
cd task2
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Key Concepts Demonstrated

1. **Component Refactoring**: Breaking down monolithic components into smaller, focused components
2. **Props Pattern**: Passing data and handlers from parent to children
3. **Local State Management**: Moving state closer to where it's used (ArticleItem)
4. **Reusability**: Components can be reused in different contexts
5. **Single Responsibility**: Each component has one clear purpose

## Component Responsibilities Summary

- **ArticleManager**: State management and coordination
- **AddArticle**: Form input handling
- **ArticleList**: List rendering
- **ArticleItem**: Individual article display and interaction

