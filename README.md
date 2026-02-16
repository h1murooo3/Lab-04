# Lab 04: Event Handling & Reusable Components

## Student Information
- **Student Name:** [Mazat Yersultan]
- **Student ID:** [Your ID]
- **Date:** 17.02.2026

## Project Structure

```
Lab_04/
├── task1/          # Lab 4.1: Event Handling — Form & Validation
│   ├── src/
│   │   ├── components/
│   │   │   └── RegistrationForm.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
└── task2/          # Lab 4.2: Refactoring - ArticleList, ArticleItem, AddArticle
    ├── src/
    │   ├── components/
    │   │   ├── ArticleManager.jsx
    │   │   ├── AddArticle.jsx
    │   │   ├── ArticleList.jsx
    │   │   └── ArticleItem.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── README.md
```

## Lab 4.1: Event Handling — Form & Validation (50 Points)

### Overview
Implements a user registration form with real-time validation using React event handling patterns.

### Key Features
- Controlled components (value + onChange)
- Inline event handlers
- Synthetic event objects
- Real-time validation on input change
- Form submission with preventDefault

### Running
```bash
cd task1
npm install
npm run dev
```

See `task1/README.md` for detailed documentation.

## Lab 4.2: Refactoring - ArticleList, ArticleItem, AddArticle (50 Points)

### Overview
Demonstrates refactoring a monolithic component into smaller, reusable components.

### Key Features
- Component extraction and separation of concerns
- Props pattern for data flow
- Local state management in child components
- Reusable component architecture

### Running
```bash
cd task2
npm install
npm run dev
```

See `task2/README.md` for detailed documentation.

## Code Quality Standards

### Naming Conventions
- ✅ Consistent camelCase for variables and functions
- ✅ PascalCase for component names
- ✅ Descriptive names that indicate purpose

### Comments
- ✅ Meaningful comments explaining component purpose
- ✅ JSDoc-style comments for functions
- ✅ Inline comments for complex logic

## Submission Checklist

- [x] Lab 4.1: RegistrationForm component with validation
- [x] Lab 4.2: ArticleManager, AddArticle, ArticleList, ArticleItem components
- [x] README files for both tasks
- [x] Code runs without errors
- [x] Proper folder structure (task1/, task2/)
- [x] Comments throughout code
- [x] Consistent naming conventions

## References

- React and React Native, Fifth Edition by Sakhniuk & Boduch (Packt 2024)
- Chapter 4: "Event Handling in the React Way"
- Chapter 5: "Crafting Reusable Components"

