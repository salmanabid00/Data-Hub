# 🗄️ DataHub

A multi-page data explorer app built with **React.js + Vite + TailwindCSS** that fetches and displays real data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) REST API.

---

## 🚀 Live Demo

> Run locally using the steps below.

---

## 📸 Features

- 📄 **Posts Page** — Browse 100 posts with real-time search by title or body
- 👤 **Users Page** — Explore 10 users with name, email, phone, website & company
- ✅ **Todos Page** — View 200 todos with filter (All / Completed / Pending) and progress bar
- 🌙 **Dark Mode** — Toggle between light and dark theme, persists across pages
- 📱 **Fully Responsive** — Mobile hamburger menu, tablet 2-col, desktop 3-col grid
- ⚡ **Skeleton Loading** — Animated placeholders while data loads
- 🔴 **Error Handling** — Red alert if API fails
- 🟢 **Live API Indicator** — Pulsing green dot showing real API connection

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite | Build tool & dev server |
| TailwindCSS v4 | Utility-first styling |
| React Router DOM v6 | Client-side routing |
| JSONPlaceholder API | Free fake REST API |
| Context API | Global state management |
| Custom Hooks | Reusable data fetching logic |

---

## 📁 Folder Structure

```
src/
├── api/
│   └── services.js          ← All API fetch functions (single source of truth)
├── context/
│   └── AppContext.jsx        ← Global state (theme, currentUser)
│   └── useAppContext.js      ← Custom hook to consume context
├── hooks/
│   ├── usePosts.js           ← Fetches posts from API
│   ├── useUsers.js           ← Fetches users from API
│   └── useTodos.js           ← Fetches todos + completedCount
├── pages/
│   ├── PostsPage.jsx         ← Posts grid with search
│   ├── UsersPage.jsx         ← Users grid with search
│   └── TodosPage.jsx         ← Todos list with filter + progress bar
├── components/
│   ├── Navbar.jsx            ← Sticky navbar with dark mode + mobile menu
│   ├── StatBar.jsx           ← 4 stat cards (posts, users, todos, completed)
│   ├── PostCard.jsx          ← Individual post card UI
│   ├── UserCard.jsx          ← Individual user card UI
│   └── TodoItem.jsx          ← Individual todo row with toggle
├── App.jsx                   ← Root component — Router + Context + Layout
└── main.jsx                  ← Vite entry point
```

---

## ⚙️ Getting Started

### 1 — Clone the project

```bash
git clone https://github.com/your-username/datahub.git
cd datahub
```

### 2 — Install dependencies

```bash
npm install
```

### 3 — Install React Router DOM

```bash
npm install react-router-dom
```

### 4 — Start development server

```bash
npm run dev
```

### 5 — Open in browser

```
http://localhost:5173
```

> ✅ No backend needed — app uses JSONPlaceholder public API directly.

---

## 🔌 API Endpoints Used

| Endpoint | Data | Used In |
|----------|------|---------|
| `/posts` | 100 blog posts | PostsPage |
| `/users` | 10 users | UsersPage, Navbar avatar |
| `/todos` | 200 todo items | TodosPage |
| `/posts/:id` | Single post | services.js (future use) |
| `/users/:id` | Single user | services.js (future use) |

Base URL: `https://jsonplaceholder.typicode.com`

---

## 🧠 Key Concepts Used

### Context API — Global State
```jsx
// AppContext provides theme and currentUser to entire app
const { theme, toggleTheme, currentUser } = useAppContext();
```

### Custom Hooks — Data Fetching
```jsx
// Each hook handles loading, error, and data automatically
const { posts, loading, error } = usePosts();
const { users, loading, error } = useUsers();
const { todos, loading, error, completedCount } = useTodos();
```

### Services Layer — Single API Source
```js
// All fetch calls in one file — easy to maintain
export const fetchPosts = () =>
  fetch(`${BASE_URL}/posts`).then(r => r.json());
```

### Responsive Design
```
Mobile  → 1 column grid + hamburger menu
Tablet  → 2 column grid
Desktop → 3 column grid + full navbar
```

---

## 🌙 Dark Mode

Dark mode is controlled via `AppContext`:
- Theme state stored globally
- `useEffect` adds/removes `dark` class on `<html>` element
- TailwindCSS `dark:` variant classes handle all color changes

```js
// index.css
@custom-variant dark (&:where(.dark, .dark *));
```

---

## 🧪 Manual Testing Checklist

| Test | Expected |
|------|----------|
| App loads at `/posts` | ✅ Posts page visible |
| Skeleton shows on load | ✅ Animated gray cards |
| Real data loads | ✅ 100 post cards |
| StatBar numbers | ✅ Posts:100, Users:10, Todos:200 |
| Posts search | ✅ Filters by title and body |
| Users search | ✅ Filters by name and email |
| Todos — All filter | ✅ Shows all 200 todos |
| Todos — Completed filter | ✅ Shows only completed |
| Todos — Pending filter | ✅ Shows only pending |
| Todo click toggle | ✅ Checkbox toggles locally |
| Progress bar | ✅ Updates on toggle |
| Dark mode toggle | ✅ Full app goes dark |
| Mobile hamburger | ✅ Menu opens/closes |
| Responsive grid | ✅ 1/2/3 cols on mobile/tablet/desktop |

---

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🔮 Future Improvements

- [ ] Post detail page (`/posts/:id`)
- [ ] User profile page (`/users/:id`)
- [ ] Pagination for posts and todos
- [ ] Persist dark mode in localStorage
- [ ] Add animations with Framer Motion
- [ ] Unit tests with Vitest

---

## 👨‍💻 Author

**Salman**
- GitHub: [@your-username](https://github.com/your-username)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built as a learning project to practice React.js concepts including  
> Context API, Custom Hooks, API Integration, and Responsive Design.