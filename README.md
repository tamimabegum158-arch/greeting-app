# Greeting App

A modern, animated greeting web application built with React, TypeScript, and Vite.

## Features

- **Label**: "Enter Your Name" displayed on load
- **Text Input**: Placeholder "Type your name here"
- **Greet Button**: Triggers greeting and random animation
- **Dynamic Greeting**: Displays "Hello [name]" below the button (uses "Friend" if empty)
- **3 Background Animations** (randomly triggered on each click):
  - **Confetti**: Colorful confetti burst
  - **Party Popper**: Emoji particles (🎉🎊✨) exploding outward
  - **Glowing Burst**: Purple radial glow expansion
- Animations clear properly before the next one runs (no overlap)
- Centered, attractive dark theme UI

## Prerequisites

- **Node.js** (v18 or later) - [Download](https://nodejs.org/)
- **npm** (included with Node.js)

## Commands to Run

### 1. Install dependencies (first time)
```bash
cd c:\Users\karee\Desktop\GREETINGAPP
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Then open **http://localhost:5173** in your browser.

### 3. Run tests
```bash
npm run test
```

### 4. Build for production
```bash
npm run build
```

### 5. Preview production build
```bash
npm run preview
```
Then open **http://localhost:4173** in your browser.

## Project Structure

```
GREETINGAPP/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── hooks/
│   │   ├── useAnimations.ts
│   │   └── useAnimations.test.ts
│   ├── styles/
│   │   ├── index.css
│   │   └── App.css
│   └── test/
│       └── setup.ts
└── README.md
```

## Test Coverage

The test suite verifies:
- Label "Enter Your Name" is displayed on load
- Text input with placeholder "Type your name here"
- Button labeled "Greet" is present
- Greeting displays "Hello [name]" when button is clicked
- Empty input shows "Hello Friend"
- Whitespace is trimmed from names
- Greeting updates on subsequent clicks
- Enter key triggers greeting
- Animation triggers without errors
- Three animation types are randomly selectable
- Animations clear before next trigger
