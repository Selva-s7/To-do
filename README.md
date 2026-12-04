#  Todo App

A clean, responsive todo app built with React. Add tasks, mark them complete, delete them, and filter by status. Everything persists in your browser, so there's no backend or account needed.



##  Features
- Add tasks, with validation that blocks empty or whitespace-only input
- Mark tasks as completed (strikethrough styling)
- Delete individual tasks
- Filter by **All**, **Active**, or **Completed**
- Empty-state message when there's nothing to show
- Tasks persist across page reloads using `localStorage`
- Responsive layout that works on desktop and mobile

## Built With
- React (function components and hooks)
- Vite
- CSS3 (custom properties, flexbox)
- Browser `localStorage` API

##  Component Structure
```
App                 → owns the todos list and the active filter
├── AddToDoForm     → owns the text being typed, sends finished todos up
├── ToDoList        → displays the list it's given
│   └── TodoItem    → displays one todo (toggle and delete)

State lives in the lowest component that needs it. Data flows **down** as props, and events flow **up** through callback functions.
```
## Getting Started


git clone https://github.com/Selva-s7/To-do.git
cd your-repo-name
npm install
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).
```
## 🧠 What I Learned
- Structuring a React app into components and deciding where each piece of state should live
- Lifting state up and passing callback props so child components can update the parent
- Updating state immutably with the spread operator, `.map()` and `.filter()` instead of mutating arrays
- Using `useEffect` to sync state to `localStorage`
- Loading saved data through a lazy `useState` initializer, which avoids a bug where an empty initial state overwrites saved data on first render
- Rendering lists with stable, unique `key` values
- Debugging layout issues with browser DevTools (a class on the wrong wrapper turned a vertical layout into a flex row)

## 📌 Future Improvements
- Edit existing tasks
- Due dates and priorities
- Drag-and-drop reordering
- Dark mode
- Clear-completed button

---
My first React project, built while learning React from the ground up 
