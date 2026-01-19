# 📝 ToDo App with Theme Switcher

A responsive **ToDo application** built with **React, TypeScript, and Vite**.  
When you open the page, you will see a **theme toggle in the top‑right corner** (☀️/🌙) and a **styled task list** with interactive buttons powered by JavaScript.

## 🚀 Features
- Add new tasks to the list  
- Mark tasks as done ✔ or delete them ❌  
- Filter tasks: **All / Active / Done**  
- Theme switcher (Light/Dark) with localStorage support  
- Responsive design for mobile and desktop  
- Tasks and theme preference are saved automatically in LocalStorage  

## 🛠️ Tech Stack
- **React** (Hooks, Functional Components)  
- **TypeScript**  
- **Vite** (fast dev server and optimized build tool)  
- **CSS3** (styling, responsive design)  
- **LocalStorage API**  

## 📂 Project Structure
```
src/
├── components/               # UI parts (Header, TaskList, Filters, etc.)
│    ├── Counter.tsx 
│    ├── Filters.tsx
│    ├── Header.tsx
│    ├── TaskForm.tsx
│    └── TaskList.tsx
├── hooks/                    # Custom React hooks (useLocalStorage, useTheme)
│    ├── useLocalStorage.ts
│    └── useTheme.ts
├── types/                    # The central place for TypeScript types, ensuring consistency across the app.
│    └── task.ts
├── App.css
│
├── App.tsx                   # Main application entry point
│
└── main.tsx
```

---

## ⚙️ Installation & Run
```bash
# Clone the repository
git clone https://github.com/<username>/ToDo-app.git
cd todo-app

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---

## 🔍 Code Example

### Header
 ```tsx
 import { useTheme } from '../hooks/useTheme';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header>
      <h1>My website ...</h1>
      <div className="theme-switch-wrapper">
        <span>☀️</span>
        <label className="theme-switch" htmlFor="checkbox">
            {/*<span className="sr-only">Переключить тему</span>*/}
          <input
            type="checkbox"
            id="checkbox"
            checked={theme === 'dark'}
            onChange={toggle}
          />
          <div className="slider round"></div>
        </label>
        <span>🌙</span>
      </div>
    </header>
  );
}
```